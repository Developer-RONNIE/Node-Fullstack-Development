# 01 — Introduction to Production Authentication Systems

## 1. Beyond Basic Login

Basic JWT tutorials only teach `register`, `login`, and setting a single cookie. Real production systems must answer harder security questions:
- How does the server **identify the user** on every request without re-entering a password?
- Where should tokens live on the client (**XSS** vs **CSRF** trade-offs)?
- How do we support **Access Tokens + Refresh Tokens + Token Rotation**?
- How do we implement **multi-device Session Management** (`logout` vs `logout-all`)?
- How do we verify user ownership via **OTP-based email verification**?
