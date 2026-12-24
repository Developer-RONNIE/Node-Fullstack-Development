# 03 — Database Setup (MongoDB Atlas, Compass & `dotenv`)

## 1. MongoDB Atlas & Compass

1. Create a cluster in **MongoDB Atlas** and copy the connection URI (`mongodb+srv://<user>:<password>@...`).
2. Append your database name (e.g., `/banking_ledger`) at the end of the URI.
3. Connect with **MongoDB Compass** to visually inspect `users`, `accounts`, `transactions`, `ledgers`, and `tokenblacklists`.

---

## 2. Environment Variables (`dotenv`)

Load `.env` at the top of `server.js` using `require("dotenv").config()`. If `mongoose.connect(process.env.MONGO_URI)` fails, log the error and call `process.exit(1)` so the server never runs without a database.
