# 01 — Introduction to Production Banking Ledger System

## 1. What We Are Building

This module builds a **production-grade Banking & Ledger Backend** using Node.js, Express, MongoDB, Mongoose, JWT, Bcrypt, and Nodemailer.

Unlike basic CRUD apps, financial systems require **strict correctness guarantees**:
- **Double-entry immutable ledger** (never trust a single mutable `balance` number).
- **Idempotent transactions** (prevent double-charging on retries).
- **ACID MongoDB sessions** (commit `Transaction` + `DEBIT` + `CREDIT` atomically or roll back everything).
- **Token blacklisting** with TTL auto-cleanup on logout.
- **Transactional email alerts** via Nodemailer + OAuth2.
