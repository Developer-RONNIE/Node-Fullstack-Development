# 02 — What Is Authentication & How It Works

## 1. The Core Problem

HTTP is **stateless**: every request arrives at the server independently. **Authentication** solves how the server identifies *which user* sent a request without asking for a password every time.

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Auth Server
    participant DB as MongoDB

    C->>S: POST /api/auth/register or /login
    S->>DB: Verify credentials / Save user
    S->>S: Sign JWT with JWT_SECRET
    S-->>C: Return token (Header / Cookie)

    C->>S: GET /api/auth/get-me (Authorization: Bearer <token>)
    S->>S: jwt.verify(token, JWT_SECRET) -> { id }
    S->>DB: Find user by id
    S-->>C: 200 OK { user }
```

---

## 2. Why Long-Lived Single Tokens Are Risky

If a single JWT lasts 30 days and gets stolen, an attacker has full access for 30 days because stateless JWTs cannot simply be "deleted" on the client. That motivates **short-lived Access Tokens + revocable Refresh Token Sessions**.
