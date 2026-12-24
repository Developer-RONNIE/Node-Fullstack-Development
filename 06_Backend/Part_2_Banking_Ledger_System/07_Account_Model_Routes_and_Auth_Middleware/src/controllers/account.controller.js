const accountModel = require("../models/account.model");

async function createAccountController(req, res) {
  const account = await accountModel.create({ user: req.user._id });
  return res.status(201).json({ account });
}

async function getUserAccountsController(req, res) {
  const accounts = await accountModel.find({ user: req.user._id });
  return res.status(200).json({ accounts });
}

module.exports = { createAccountController, getUserAccountsController };
