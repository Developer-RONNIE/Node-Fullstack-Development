# 00 — Backend Part 3 Cheatsheet (Authentication, Access/Refresh Tokens, Sessions & OTP)

---

## 1. Key Terminologies

| Term | Meaning |
| :--- | :--- |
| **Authentication** | Process of verifying a user's identity so the server knows which user sent a given HTTP request. |
| **Stateless Auth (JWT)** | Authentication where user identity claims (`id`, `sessionId`) are signed into a token so the server does not need to store every active session in RAM. |
| **Access Token** | Short-lived JWT (e.g., `15m`) sent in the `Authorization: Bearer <token>` header to authenticate API calls, stored in **in-memory JS state** on the client. |
| **Refresh Token** | Long-lived JWT (e.g., `7d`) stored in an **`httpOnly`, `secure`, `sameSite: "strict"` cookie**, used solely to mint new Access/Refresh token pairs. |
| **Token Rotation** | Issuing a brand-new Refresh Token alongside a new Access Token on `/refresh-token` and invalidating/overwriting the previous Refresh Token hash. |
| **XSS (Cross-Site Scripting)** | Attack where malicious JavaScript runs in the browser and steals tokens from `localStorage` or `sessionStorage`. |
| **CSRF (Cross-Site Request Forgery)** | Attack where a malicious third-party site triggers a browser request that automatically attaches cookies unless mitigated by `sameSite` or CSRF tokens. |
| **`httpOnly` Cookie** | Cookie flag that blocks client-side JavaScript (`document.cookie`) from reading the cookie, protecting Refresh Tokens from XSS. |
| **`sameSite: "strict"`** | Cookie attribute instructing the browser not to send the cookie on cross-site requests, defending against CSRF. |
| **Session Document (`sessionModel`)** | Database record tracking a login session (`user`, `refreshTokenHash`, `ip`, `userAgent`, `revoked`) to enable single-device logout and "Logout From All Devices". |
| **SHA-256 Token Hashing (`crypto`)** | Hashing the Refresh Token (or OTP) before storing it in MongoDB so even a database leak cannot be used to hijack active sessions. |
| **`revoked` Flag** | Boolean on a Session document set to `true` during logout or `logout-all`, immediately rejecting future refresh requests for that session. |
| **OTP (One-Time Password)** | Temporary numeric code (e.g., 6 digits) sent via email/SMS to verify ownership of an email address (`verified: true`) before granting login access. |
| **`morgan("dev")`** | HTTP request logger middleware for Express that prints method, URL, status code, and response time in the console. |

---

## 2. Important Code Snippets

### SHA-256 Hashing with Node's Built-in `crypto`

```js
import crypto from "crypto";

const hash = crypto.createHash("sha256").update(rawValue).digest("hex");
```

### Storing Refresh Token in an `httpOnly` Cookie

```js
res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
});
```

### Access Token + Session Rotation (`/api/auth/refresh-token`)

```js
const refreshToken = req.cookies.refreshToken;
if (!refreshToken) return res.status(401).json({ message: "Refresh token not found" });

const decoded = jwt.verify(refreshToken, config.JWT_SECRET);
const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

const session = await sessionModel.findOne({ refreshTokenHash, revoked: false });
if (!session) return res.status(401).json({ message: "Invalid or revoked session" });

const newAccessToken = jwt.sign({ id: decoded.id }, config.JWT_SECRET, { expiresIn: "15m" });
const newRefreshToken = jwt.sign({ id: decoded.id }, config.JWT_SECRET, { expiresIn: "7d" });

session.refreshTokenHash = crypto.createHash("sha256").update(newRefreshToken).digest("hex");
await session.save();
```

### Logout & Logout From All Devices

```js
// Single device logout
session.revoked = true;
await session.save();
res.clearCookie("refreshToken");

// Logout from all devices
await sessionModel.updateMany({ user: req.user.id, revoked: false }, { $set: { revoked: true } });
```

### 6-Digit OTP Generation & Verification

```js
export function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
```

---

## 3. Interview Questions & Answers

**Q1. Why do modern apps use both an Access Token and a Refresh Token instead of one long-lived JWT?** `[Medium | Common]`
- A long-lived JWT cannot be revoked easily if stolen. Using a **short-lived Access Token (`15m`)** limits the damage window if it leaks, while a **long-lived Refresh Token (`7d`)** stored securely in an `httpOnly` cookie keeps the user logged in seamlessly and can be revoked server-side via the `sessions` collection.

**Q2. Why is `localStorage` unsafe for storing authentication tokens?** `[Medium | Common]`
- Any JavaScript running on the page (including injected third-party scripts or XSS payloads) can call `localStorage.getItem("token")` and exfiltrate the token to an attacker's server.

**Q3. If `httpOnly` cookies protect against XSS, what vulnerability do cookies introduce and how do you mitigate it?** `[Medium | Common]`
- Cookies are sent automatically by browsers on requests to the domain, exposing endpoints to **CSRF**. Setting `sameSite: "strict"` (or `"lax"`) ensures the browser refuses to attach the cookie on cross-site requests.

**Q4. Where should the Access Token be stored on the frontend?** `[Medium | Common]`
- In **in-memory JavaScript state** (e.g., React state, Redux store, or a closure variable). It disappears on page refresh, at which point the app silently calls `/api/auth/refresh-token` using the `httpOnly` Refresh Token cookie to obtain a fresh Access Token.

**Q5. What is Refresh Token Rotation, and what attack does it detect?** `[Difficult | Common]`
- Every time `/refresh-token` is called, the server issues a new Refresh Token and updates `refreshTokenHash` in the database, invalidating the old one. If an attacker replays a previously stolen Refresh Token, its hash no longer matches any active session and is rejected.

**Q6. Why hash Refresh Tokens and OTPs with SHA-256 before storing them in MongoDB?** `[Medium | Common]`
- If an attacker gains read access to the database, raw Refresh Tokens or OTPs would let them impersonate users immediately. Storing SHA-256 hashes means the database never holds usable credentials.

**Q7. Why use `crypto` (SHA-256) for Refresh Tokens/OTPs while using `bcrypt` for passwords?** `[Difficult | Rare]`
- Passwords are low-entropy human strings that need a slow, salted hash (`bcrypt`) to resist brute-force guessing. JWT Refresh Tokens already have high cryptographic entropy, so fast deterministic SHA-256 hashing allows direct indexed DB lookups (`findOne({ refreshTokenHash })`).

**Q8. How does "Logout From All Devices" work with a `sessions` collection?** `[Medium | Common]`
- Each login inserts a Session document (`user`, `refreshTokenHash`, `ip`, `userAgent`, `revoked: false`). Running `sessionModel.updateMany({ user: userId, revoked: false }, { $set: { revoked: true } })` invalidates every active refresh session across all devices at once.

**Q9. What is the difference between revoking a session in MongoDB vs blacklisting an Access Token in Redis?** `[Difficult | Rare]`
- Revoking a session immediately blocks `/refresh-token`, meaning the user's Access Token expires within at most `15m`. If immediate revocation of even the remaining 15-minute Access Token is required (e.g., high-security banking), you check a fast in-memory Redis blacklist on every request.

**Q10. Why store `ip` and `userAgent` on each Session document?** `[Easy | Common]`
- It lets users view their active devices ("Chrome on Windows — Mumbai") in a security dashboard and selectively revoke unrecognized sessions.

**Q11. Why must `/api/auth/verify-email` validate the OTP *before* allowing login?** `[Easy | Common]`
- Without email verification (`verified: true`), bots or attackers can register accounts using someone else's email address. Blocking login until OTP verification proves the user controls that inbox.

**Q12. Why delete all OTP documents for a user (`otpModel.deleteMany({ user })`) after successful email verification?** `[Easy | Common]`
- Deleting used OTPs guarantees one-time use (preventing replay attacks) and keeps the `otps` collection clean.

**Q13. What happens when an Access Token expires on the client?** `[Easy | Common]`
- The API returns `401 Unauthorized`. An Axios/fetch interceptor catches the `401`, calls `POST /api/auth/refresh-token` (which sends the `httpOnly` cookie), receives a new Access Token, and retries the original failed request transparently.

**Q14. Why does `config.js` validate `MONGO_URI` and `JWT_SECRET` at startup?** `[Easy | Common]`
- Failing fast when required environment variables are missing prevents cryptic runtime errors later when signing JWTs or connecting to MongoDB.

**Q15. What does `Authorization: Bearer <token>` mean?** `[Easy | Common]`
- It is the standard HTTP `Authorization` header scheme for token-based auth. On the server, `req.headers.authorization?.split(" ")[1]` extracts `<token>`.

**Q16. Why use `"type": "module"` in `package.json`?** `[Easy | Common]`
- It enables native ES Modules (`import`/`export`) in Node.js instead of CommonJS (`require`/`module.exports`), aligning backend syntax with modern frontend JavaScript.

**Q17. What is the purpose of `morgan("dev")` in Express?** `[Easy | Common]`
- `morgan` logs every incoming HTTP request's method, path, status code, and latency to stdout, making API debugging and testing much faster.

**Q18. Why should `res.clearCookie("refreshToken")` match the options (`httpOnly`, `secure`, `sameSite`) used when setting it?** `[Medium | Rare]`
- Some browsers require matching cookie attributes (`path`, `domain`, `secure`, `sameSite`) to properly delete an existing cookie.

**Q19. How do you prevent duplicate user accounts during registration?** `[Easy | Common]`
- Enforce `unique: true` on `username` and `email` in `userSchema` AND query `userModel.findOne({ $or: [{ email }, { username }] })` in the controller, returning `409 Conflict` if a match exists.

**Q20. Why should `/api/auth/get-me` never return `user.password`?** `[Easy | Common]`
- Even though the password is hashed, exposing password hashes in API responses violates least-privilege security. Always exclude `password` via `.select("-password")` or `select: false`.

**Q21. What happens if `jwt.verify()` receives a tampered or expired token?** `[Easy | Common]`
- `jwt.verify()` throws a `JsonWebTokenError` or `TokenExpiredError`. Wrapping it in `try/catch` lets the server return a clean `401 Unauthorized` response instead of crashing.

**Q22. Why include `sessionId` inside the Access Token payload?** `[Medium | Rare]`
- Embedding `sessionId` lets protected endpoints check whether that specific session is still active (if needed) and makes it easy for `/logout` or `/get-me` to identify which device session made the request.

**Q23. How can you limit OTP brute-force guessing?** `[Medium | Common]`
- Rate-limit `/verify-email` by IP/email, expire OTPs quickly (e.g., 5–10 minutes via a TTL index), and track/limit failed attempts before invalidating the OTP.

**Q24. Why is `6`-digit OTP generation (`100000` to `999999`) used instead of `Math.random().toString()`?** `[Easy | Rare]`
- `Math.floor(100000 + Math.random() * 900000)` guarantees a fixed-length 6-digit string with no leading-zero truncation issues.

**Q25. What is the difference between `401 Unauthorized` and `409 Conflict` in an Auth API?** `[Easy | Common]`
- `401` is returned when credentials/tokens are missing, invalid, or expired. `409` is returned during registration when a unique resource (`email` or `username`) already exists.

**Q26. Why is `secure: true` important on Refresh Token cookies in production?** `[Medium | Common]`
- `secure: true` instructs the browser to transmit the cookie **only over HTTPS**, preventing plaintext network sniffing on public Wi-Fi.
