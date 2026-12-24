# 06 — OTP-Based Email Verification & Authentication

## 1. Why Verify Emails With OTP?

Without verification, anyone can register using someone else's email address. Setting `verified: false` by default and requiring a **6-digit One-Time Password (OTP)** sent to the user's inbox proves email ownership before allowing login.

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Auth Server
    participant DB as MongoDB (users & otps)
    participant E as Email Service (Nodemailer)

    C->>S: POST /api/auth/register { username, email, password }
    S->>DB: Create user (verified: false) + Create hashed 6-digit OTP
    S->>E: Send 6-digit OTP email
    S-->>C: 201 Created

    C->>S: POST /api/auth/verify-email { email, otp }
    S->>DB: Match email + sha256(otp) in otps collection
    S->>DB: Update user.verified = true & deleteMany OTPs for user
    S-->>C: 200 Email Verified (User can now log in)
```
