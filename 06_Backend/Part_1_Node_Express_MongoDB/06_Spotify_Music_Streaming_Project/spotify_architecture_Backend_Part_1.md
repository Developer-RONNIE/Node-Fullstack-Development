# 06 — Spotify-Style Music Streaming Backend

## 1. Architecture & Role-Based Access Control (RBAC)

This project combines authentication, password hashing (`bcrypt`), role-based middleware, cloud audio uploads (`multer` + `ImageKit`), MongoDB relationships (`ObjectId` + `populate()`), and pagination (`skip` & `limit`).

```mermaid
flowchart TD
    R["Incoming Request"] --> M1["authUser / authArtist Middleware"]
    M1 -->|"No/Invalid Cookie Token"| E401["401 Unauthorized"]
    M1 -->|"Valid Token"| RCheck{"Role Check"}
    RCheck -->|"User trying Artist Upload"| E403["403 Forbidden"]
    RCheck -->|"Artist Authorized"| UP["Multer + ImageKit Audio Upload"]
    UP --> DB1["Save Music / Album in MongoDB"]
    RCheck -->|"User Fetching Feed"| PG["Music.find().skip().limit().populate('artist')"]
```

---

## 2. Key Patterns Covered

1. **Password Hashing:** `bcrypt.hash(password, 10)` on registration and `bcrypt.compare(password, user.password)` on login.
2. **Role-Based Middleware:** `authArtist` verifies the JWT from `req.cookies.token` and enforces `decoded.role === "artist"`.
3. **Pagination:** `GET /api/music?page=1&limit=10` uses `.skip((page - 1) * limit).limit(limit)` to return bounded slices of tracks.
4. **Mongoose `populate()`:** Replaces `artist` `ObjectId` with `{ username, email }` without exposing `password`.
