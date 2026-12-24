# 04 — Access Tokens, Refresh Tokens & Token Rotation

## 1. Where Should Tokens Be Stored? (XSS vs CSRF)

| Storage Location | Vulnerable To | Safe Against |
| :--- | :--- | :--- |
| `localStorage` / `sessionStorage` | **XSS** (malicious JS reads it directly) | CSRF |
| Standard Cookie | **CSRF** (browser attaches automatically) | XSS (if `httpOnly`) |
| **Memory (Access) + `httpOnly` `sameSite: "strict"` Cookie (Refresh)** | Neither (best-practice split) | Both XSS and CSRF |

---

## 2. Token Rotation Lifecycle

```mermaid
sequenceDiagram
    participant C as Client (Memory + Cookie)
    participant S as Express Auth API
    participant DB as Sessions Collection

    C->>S: API Call (Authorization: Bearer accessToken)
    S-->>C: 401 Unauthorized (accessToken expired after 15m)
    C->>S: POST /api/auth/refresh-token (httpOnly refreshToken cookie)
    S->>DB: Find active session matching sha256(refreshToken)
    S->>S: Mint newAccessToken (15m) + newRefreshToken (7d)
    S->>DB: Overwrite session.refreshTokenHash (Rotation)
    S-->>C: 200 OK { accessToken } + Set-Cookie: refreshToken
```
