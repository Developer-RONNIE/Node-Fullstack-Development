# 09 — Token Blacklisting, Logout & Deployment

## 1. Why Clearing Cookies Alone Is Not Enough

Clearing the cookie removes the JWT from the user's browser, but if someone captured the raw token string, it would remain valid until its `exp` timestamp.

**Solution:** On `POST /api/auth/logout`, store the token in a `tokenBlacklist` collection with a **MongoDB TTL Index** (`expireAfterSeconds` matching the JWT lifetime) so MongoDB automatically deletes expired entries.

---

## 2. Deployment Checklist (Render / PaaS)

1. Add `.env` and `node_modules/` to `.gitignore`.
2. Ensure `package.json` has `"start": "node server.js"`.
3. Configure environment variables (`MONGO_URI`, `JWT_SECRET`, `EMAIL_USER`, `CLIENT_ID`, `CLIENT_SECRET`, `REFRESH_TOKEN`) in the hosting provider's dashboard.
4. Whitelist network access (`0.0.0.0/0` or cloud egress IPs) in MongoDB Atlas.
