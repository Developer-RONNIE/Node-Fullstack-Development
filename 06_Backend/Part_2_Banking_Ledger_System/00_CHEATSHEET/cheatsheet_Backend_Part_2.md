# 00 — Backend Part 2 Cheatsheet (Production Banking Ledger System)

---

## 1. Key Terminologies

| Term | Meaning |
| :--- | :--- |
| **Double-Entry Ledger** | Accounting pattern where every transfer records two immutable entries: a `DEBIT` on the sender account and a `CREDIT` on the receiver account. |
| **Immutable Ledger** | A collection where records are append-only (`POST` only) — updates and deletes are blocked at the schema/hook level for auditability. |
| **Source of Truth** | Deriving current account balance by summing `CREDIT` minus `DEBIT` ledger entries via a MongoDB Aggregation Pipeline rather than storing a mutable `balance` field. |
| **Idempotency Key** | A unique client-generated identifier sent with a transaction request so retries (from network drops or double-clicks) do not execute duplicate transfers. |
| **ACID Transaction (`mongoose.startSession`)** | Database session guaranteeing Atomicity, Consistency, Isolation, and Durability — either all writes (transaction + debit + credit) commit together or all abort/rollback. |
| **Mongoose Pre-Save Hook** | Middleware function (`schema.pre("save", ...)`) executed before saving a document, commonly used to hash passwords automatically when `isModified("password")`. |
| **Query Blocking Hooks** | Schema `pre` hooks attached to `findOneAndUpdate`, `deleteOne`, `updateMany`, etc. that throw errors to prevent modifying immutable ledger documents. |
| **`select: false`** | Mongoose schema option excluding sensitive fields (like `password` or `systemUser`) from default query results unless explicitly requested via `.select("+password")`. |
| **Compound Index** | Multi-field MongoDB index (e.g., `{ user: 1, status: 1 }`) optimizing queries that filter on multiple fields simultaneously. |
| **TTL Index (`expires`)** | MongoDB index that automatically deletes documents (such as blacklisted JWT tokens) after a configured number of seconds. |
| **Token Blacklisting** | Storing logged-out JWTs in a `tokenBlacklist` collection/store and rejecting them in auth middleware even if their cryptographic signature has not yet expired. |
| **Nodemailer + OAuth2** | Sending transactional emails (registration welcome, transfer confirmation/failure) securely using Google OAuth2 (`clientId`, `clientSecret`, `refreshToken`) instead of plain Gmail passwords. |
| **`422 Unprocessable Entity`** | HTTP status code indicating the request syntax is valid JSON, but semantic/business validation failed (e.g., duplicate email). |
| **System User (`systemUser`)** | Privileged internal account flagged in the database used to mint/seed initial funds into user accounts during testing or funding operations. |

---

## 2. Important Code Snippets

### Password Hashing Pre-Hook & Comparison Method (`user.model.js`)

```js
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};
```

### Immutable Ledger Guard (`ledger.model.js`)

```js
function preventLedgerModification() {
  throw new Error("Ledger entries are immutable and cannot be modified or deleted");
}

ledgerSchema.pre("findOneAndUpdate", preventLedgerModification);
ledgerSchema.pre("updateOne", preventLedgerModification);
ledgerSchema.pre("deleteOne", preventLedgerModification);
ledgerSchema.pre("findOneAndDelete", preventLedgerModification);
```

### Deriving Account Balance via Aggregation Pipeline (`account.model.js`)

```js
accountSchema.methods.getBalance = async function () {
  const balanceData = await ledgerModel.aggregate([
    { $match: { account: this._id } },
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
};
```

### Atomic Transfer with `mongoose.startSession()`

```js
const session = await mongoose.startSession();
session.startTransaction();

try {
  const [transaction] = await transactionModel.create(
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
  throw err;
} finally {
  session.endSession();
}
```

### Token Blacklist with TTL Index (`blackList.model.js`)

```js
const tokenBlacklistSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

tokenBlacklistSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 60 * 60 * 24 * 3 } // Auto-delete after 3 days
);
```

---

## 3. Interview Questions & Answers

**Q1. Why do real banking systems avoid storing a mutable `balance` number on the Account document?** `[Medium | Common]`
- A mutable `balance` field can drift out of sync due to race conditions, partial failures, or bugs, and leaves no audit trail. Deriving the balance from an **immutable double-entry ledger** (`SUM(CREDIT) - SUM(DEBIT)`) guarantees every rupee/dollar is traceable to a specific transaction.

**Q2. What is an `idempotencyKey`, and why is it critical in payment APIs?** `[Medium | Common]`
- An idempotency key is a unique identifier generated by the client per payment intent. If a network timeout causes the client to retry the exact same `POST /api/transactions` request, the server detects the existing `idempotencyKey` and returns the prior transaction status instead of debiting the sender twice.

**Q3. Explain the 4 possible states of an idempotent transaction check.** `[Medium | Common]`
- `COMPLETED` -> return `200` with existing transaction (do not re-process).
- `PENDING` -> return `200`/`409` indicating the transaction is still in progress.
- `FAILED` -> return `500` allowing retry with a new key or recovery.
- `REVERSED` -> return `500` indicating the transaction was rolled back.

**Q4. Why do we use `mongoose.startSession()` and `session.startTransaction()` for money transfers?** `[Medium | Common]`
- A transfer requires multiple writes (creating a `Transaction`, inserting a `DEBIT` ledger entry, inserting a `CREDIT` ledger entry, and marking the transaction `COMPLETED`). Wrapping them in a MongoDB ACID transaction ensures that if any step fails (e.g., power loss or validation error), `abortTransaction()` rolls back all previous writes cleanly.

**Q5. Why must `{ ordered: true }` be passed when calling `Model.create([...], { session })` with multiple documents?** `[Difficult | Rare]`
- In Mongoose/MongoDB multi-document transactions, `Model.create([doc1, doc2], { session })` requires `{ ordered: true }` so operations execute sequentially inside the session without throwing a parallel-write transaction error.

**Q6. How do you make a Mongoose collection immutable at the application level?** `[Medium | Common]`
- Add Mongoose `pre` middleware hooks for `updateOne`, `findOneAndUpdate`, `updateMany`, `deleteOne`, `deleteMany`, and `findOneAndDelete` that immediately throw an error, and never expose update/delete routes for ledger records.

**Q7. Why is `password` marked `select: false` in `user.model.js`, and how do you read it during login?** `[Easy | Common]`
- `select: false` prevents password hashes from accidentally being returned in `find()` or `findById()` queries across controllers. During login, you explicitly opt in using `userModel.findOne({ email }).select("+password")`.

**Q8. Why check `if (!this.isModified("password"))` inside a Mongoose `pre("save")` hook?** `[Easy | Common]`
- If a user updates their `name` or `email` and calls `.save()`, without `isModified("password")` the pre-hook would re-hash the already-hashed password, locking the user out of their account.

**Q9. What is the difference between HTTP `400`, `401`, `403`, and `422`?** `[Easy | Common]`
- `400` = malformed request/missing required fields; `401` = unauthenticated (missing/invalid/blacklisted token); `403` = authenticated but lacking privileges (e.g., non-system user hitting initial funding); `422` = syntactically valid JSON that fails semantic/business rules (e.g., email already exists).

**Q10. Why should `process.exit(1)` be called if initial database connection fails at startup?** `[Easy | Common]`
- Running an Express server without a database connection causes every API request to fail or hang. Exiting with non-zero code `1` signals process managers (Docker, PM2, Render) that startup failed so they can alert or restart the container.

**Q11. How does a MongoDB Compound Index like `{ user: 1, status: 1 }` help performance?** `[Medium | Common]`
- It indexes documents by `user` first and `status` second, allowing MongoDB to locate a user's `ACTIVE` accounts in logarithmic time without scanning the entire `accounts` collection.

**Q12. Why does the Aggregation Pipeline in `getBalance()` use `$cond` inside `$group`?** `[Medium | Common]`
- `$cond` conditionally adds `$amount` to `totalDebit` when `type === "DEBIT"` (otherwise `0`) and to `totalCredit` when `type === "CREDIT"` (otherwise `0`), computing both totals in a single collection pass before `$project` subtracts them.

**Q13. What happens when `getBalance()` returns an empty array `[]` from `aggregate()`?** `[Easy | Rare]`
- A newly created account has zero ledger entries, so `$match` matches nothing and `aggregate()` returns `[]`. Returning `0` when `balanceData.length === 0` prevents `undefined` / `TypeError` bugs.

**Q14. Why can't a stateless JWT be "deleted" on the server during logout without extra infrastructure?** `[Medium | Common]`
- A JWT is self-contained and remains cryptographically valid until its `exp` timestamp. Clearing the browser cookie removes it from that client, but if someone copied the token string earlier, it would still work unless the server maintains a **token blacklist** (or uses short-lived access tokens + revocable refresh tokens).

**Q15. How does a MongoDB TTL index clean up the `tokenBlacklist` collection automatically?** `[Medium | Common]`
- Setting `{ expireAfterSeconds: 259200 }` on `createdAt` tells MongoDB's background TTL thread to automatically purge blacklisted token documents once they are older than 3 days (matching or exceeding the JWT lifetime).

**Q16. Why is `immutable: true` set on `ledgerSchema` fields (`account`, `amount`, `transaction`, `type`)?** `[Easy | Rare]`
- Mongoose ignores updates to fields marked `immutable: true` during `.save()`, adding a second layer of protection alongside the `pre` hooks.

**Q17. What is the difference between `authMiddleware` and `authSystemUserMiddleware`?** `[Easy | Common]`
- `authMiddleware` verifies the JWT, checks the blacklist, and attaches `req.user` for any valid user. `authSystemUserMiddleware` additionally fetches `user.systemUser` (with `.select("+systemUser")`) and returns `403 Forbidden` unless `user.systemUser === true`.

**Q18. Why use OAuth2 (`clientId`, `clientSecret`, `refreshToken`) with Nodemailer instead of an account password?** `[Medium | Rare]`
- Google disables plain password SMTP access for standard accounts. OAuth2 scopes access strictly to mail sending, tokens can be revoked independently in Google Cloud Console, and you never expose your primary Google account password in `.env`.

**Q19. Why should emails be sent *after* `session.commitTransaction()` rather than inside the database transaction?** `[Medium | Common]`
- External HTTP/SMTP calls (like Nodemailer) are slow and cannot be rolled back by MongoDB if the transaction later aborts. Committing the DB transaction first guarantees you never send a "Transfer Completed" email for a transfer that actually rolled back.

**Q20. How do you prevent a user from sending money to their own account or transferring negative amounts?** `[Easy | Common]`
- Validate in the controller before opening the DB session: ensure `amount > 0`, `fromAccount !== toAccount`, both accounts exist and have `status === "ACTIVE"`, and `fromUserAccount.user.toString() === req.user._id.toString()`.

**Q21. Why does `accountSchema` store `user` as `mongoose.Schema.Types.ObjectId` with `ref: "user"`?** `[Easy | Common]`
- It establishes a relational link to the `user` collection while keeping documents normalized, enabling `.populate("user")` when user details are needed.

**Q22. Why must `cookieParser()` middleware be registered before route handlers?** `[Easy | Common]`
- Express executes middleware in registration order. If `app.use(cookieParser())` is registered after routes, `req.cookies` will be `undefined` inside controllers and auth middleware.

**Q23. How do you extract a JWT when a client sends it either in a cookie OR an `Authorization: Bearer <token>` header?** `[Easy | Common]`
- Check `const token = req.cookies.token || req.headers.authorization?.split(" ")[1];` so both browser clients (cookies) and mobile/API clients (`Bearer` headers) work seamlessly.

**Q24. What security risk exists if `.env` is accidentally committed to GitHub?** `[Easy | Common]`
- Anyone with read access to the repository (especially public repos) immediately gains your MongoDB Atlas credentials, `JWT_SECRET` (allowing token forgery), and email OAuth secrets. Always add `.env` and `node_modules/` to `.gitignore`.

**Q25. Why does `regex` validation on `email` in the Mongoose schema complement frontend validation?** `[Easy | Common]`
- Frontend validation improves UX, but attackers can bypass the browser and send raw requests via Postman or `curl`. Schema-level validation enforces data integrity at the database boundary.

**Q26. How does Render (or similar PaaS providers) know how to start your Express backend?** `[Easy | Common]`
- Platforms run the build command (`npm install`) and then the start command (`npm start`, which executes `node server.js` rather than `nodemon`), injecting environment variables from the platform's dashboard instead of a `.env` file.
