# 05 — Authentication, JWT, and Cookies

## 1. Authentication vs Authorization

| Concept | Question Answered | Example |
| :--- | :--- | :--- |
| **Authentication** | *Who are you?* | Logging in with email/password and receiving a signed JWT cookie. |
| **Authorization** | *What are you allowed to do?* | Checking whether the logged-in user is allowed to create a post or access an admin/artist route. |

---

## 2. Stateless JWT + Cookie Flow

```mermaid
sequenceDiagram
    participant C as Client (Browser/Postman)
    participant S as Express Server
    participant DB as MongoDB

    C->>S: POST /api/auth/register { username, email, password }
    S->>DB: User.create(...)
    S->>S: jwt.sign({ id: user._id }, JWT_SECRET)
    S-->>C: 201 Created + Set-Cookie: token=<jwt>

    C->>S: POST /api/posts/create (Cookie: token=<jwt>)
    S->>S: jwt.verify(req.cookies.token, JWT_SECRET)
    S->>DB: Find user & create post
    S-->>C: 201 Created
```

- **`cookie-parser`** parses the `Cookie` header into `req.cookies`.
- **Never store secrets in JWT payloads** — payloads are Base64URL-encoded, not encrypted.
