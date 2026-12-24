const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const {
  createTransaction,
  getAccountBalance,
} = require("../controllers/transaction.controller");

const router = express.Router();

router.post("/", authMiddleware, createTransaction);
router.get("/balance/:accountId", authMiddleware, getAccountBalance);

module.exports = router;
