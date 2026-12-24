const mongoose = require("mongoose");
const transactionModel = require("../models/transaction.model");
const ledgerModel = require("../models/ledger.model");
const accountModel = require("../models/account.model");
const { sendTransactionEmail } = require("../services/email.service");

async function computeAccountBalance(accountId) {
  const balanceData = await ledgerModel.aggregate([
    { $match: { account: new mongoose.Types.ObjectId(accountId) } },
    {
      $group: {
        _id: null,
        totalDebit: { $sum: { $cond: [{ $eq: ["$type", "DEBIT"] }, "$amount", 0] } },
        totalCredit: { $sum: { $cond: [{ $eq: ["$type", "CREDIT"] }, "$amount", 0] } },
      },
    },
    {
      $project: {
        _id: 0,
        balance: { $subtract: ["$totalCredit", "$totalDebit"] },
      },
    },
  ]);

  return balanceData.length === 0 ? 0 : balanceData[0].balance;
}

async function createTransaction(req, res) {
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

  if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message: "fromAccount, toAccount, amount, and idempotencyKey are required",
    });
  }

  if (amount <= 0 || fromAccount === toAccount) {
    return res.status(400).json({ message: "Invalid transfer parameters" });
  }

  // 1. Idempotency check
  const existingTransaction = await transactionModel.findOne({ idempotencyKey });
  if (existingTransaction) {
    if (existingTransaction.status === "COMPLETED") {
      return res.status(200).json({
        message: "Transaction already processed",
        transaction: existingTransaction,
      });
    }
    if (existingTransaction.status === "PENDING") {
      return res.status(200).json({ message: "Transaction is still processing" });
    }
    return res.status(500).json({
      message: `Previous transaction ended with status: ${existingTransaction.status}`,
    });
  }

  // 2. Validate accounts & ownership
  const [fromUserAccount, toUserAccount] = await Promise.all([
    accountModel.findById(fromAccount),
    accountModel.findById(toAccount),
  ]);

  if (!fromUserAccount || !toUserAccount) {
    return res.status(404).json({ message: "Invalid sender or receiver account" });
  }

  if (fromUserAccount.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Forbidden: not account owner" });
  }

  if (fromUserAccount.status !== "ACTIVE" || toUserAccount.status !== "ACTIVE") {
    return res.status(400).json({ message: "Both accounts must be ACTIVE" });
  }

  // 3. Derive sender balance from ledger
  const balance = await computeAccountBalance(fromAccount);
  if (balance < amount) {
    return res.status(400).json({
      message: `Insufficient balance. Available: ${balance}, Requested: ${amount}`,
    });
  }

  // 4. Execute atomic MongoDB transaction
  const session = await mongoose.startSession();
  session.startTransaction();

  let transaction;
  try {
    [transaction] = await transactionModel.create(
      [{ fromAccount, toAccount, amount, idempotencyKey, status: "PENDING" }],
      { session }
    );

    await ledgerModel.create(
      [
        { account: fromAccount, amount, transaction: transaction._id, type: "DEBIT" },
        { account: toAccount, amount, transaction: transaction._id, type: "CREDIT" },
      ],
      { session, ordered: true }
    );

    transaction.status = "COMPLETED";
    await transaction.save({ session });

    await session.commitTransaction();
  } catch (err) {
    await session.abortTransaction();
    return res.status(500).json({ message: "Transaction failed", error: err.message });
  } finally {
    session.endSession();
  }

  // 5. Notify user after commit
  await sendTransactionEmail(req.user.email, req.user.name, amount, toAccount);

  return res.status(201).json({
    message: "Transaction completed successfully",
    transaction,
  });
}

async function getAccountBalance(req, res) {
  const { accountId } = req.params;

  const account = await accountModel.findOne({ _id: accountId, user: req.user._id });
  if (!account) {
    return res.status(404).json({ message: "Account not found" });
  }

  const balance = await computeAccountBalance(accountId);
  return res.status(200).json({ accountId, balance });
}

module.exports = { createTransaction, getAccountBalance };
