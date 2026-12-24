# 08 — Banking Ledger & Atomic Transaction System

## 1. How Double-Entry Banking Ledgers Work

A bank never stores a single mutable `balance` number and runs `balance -= amount`. Instead:
- Every movement of money creates **two immutable `Ledger` rows** tied to one `Transaction`:
  - `DEBIT` on `fromAccount`
  - `CREDIT` on `toAccount`
- Account balance is **derived dynamically** using a MongoDB Aggregation Pipeline: `SUM(CREDIT) - SUM(DEBIT)`.
- **`idempotencyKey`** prevents duplicate charges when a client retries a timed-out request.
- **`mongoose.startSession()` + `session.startTransaction()`** guarantees **all-or-nothing** ACID execution.

```mermaid
flowchart TD
    R["POST /api/transactions"] --> V1{"1. Validate fields & ownership"}
    V1 -->|"Invalid"| E400["400 / 403 Error"]
    V1 -->|"Valid"| V2{"2. Check idempotencyKey"}
    V2 -->|"COMPLETED / PENDING"| R200["Return Existing Status (No Duplicate)"]
    V2 -->|"New Key"| V3{"3. Check Active Status & getBalance() >= amount"}
    V3 -->|"Insufficient / Inactive"| E400B["400 Error"]
    V3 -->|"OK"| TX["4. session.startTransaction()"]
    TX --> T1["Create Transaction (PENDING)"]
    T1 --> L1["Create DEBIT Ledger (fromAccount)"]
    L1 --> L2["Create CREDIT Ledger (toAccount)"]
    L2 --> T2["Update Transaction -> COMPLETED"]
    T2 --> CM["session.commitTransaction()"]
    CM --> EM["Send Confirmation Email"]
```
