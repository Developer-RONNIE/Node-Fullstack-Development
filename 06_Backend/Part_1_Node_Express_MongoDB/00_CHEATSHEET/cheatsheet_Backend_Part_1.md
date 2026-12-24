# 00 — Backend Part 1 Cheatsheet (Node.js, Express, MongoDB, JWT, Cloud Uploads & Testing)

---

## 1. Key Terminologies

| Term | Meaning |
| :--- | :--- |
| **Server** | A remote machine (OS, CPU, RAM) programmed to listen for incoming client requests and send back structured responses. |
| **Node.js** | A JavaScript runtime built on Chrome's V8 engine that allows JavaScript to execute outside the browser on a server. |
| **npm** | Node Package Manager — installs third-party packages and manages project dependencies via `package.json`. |
| **`package.json`** | Manifest file storing project metadata, scripts (`start`, `dev`), and dependency version ranges. |
| **`package-lock.json`** | Auto-generated lockfile recording the exact resolved version and integrity hash of every installed dependency and sub-dependency. |
| **Express.js** | Minimal, unopinionated Node.js web framework for routing, middleware, and building REST APIs. |
| **REST API** | Architectural style using standard HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) and stateless requests to manipulate resources. |
| **`express.json()`** | Built-in middleware that parses incoming JSON request payloads and populates `req.body`. |
| **`req.params`** | Object containing route parameters defined in the URL path (e.g., `/notes/:id` -> `req.params.id`). |
| **`req.query`** | Object containing URL query string key-value pairs after `?` (e.g., `/music?page=2&limit=10`). |
| **HTTP Status Codes** | Standardized 3-digit codes: `2xx` Success (`200 OK`, `201 Created`), `4xx` Client Error (`400`, `401`, `403`, `404`, `409`), `5xx` Server Error (`500`). |
| **MongoDB** | Document-oriented NoSQL database that stores data as flexible BSON (JSON-like) documents inside collections. |
| **Mongoose** | ODM (Object Data Modeling) library for MongoDB and Node.js providing schemas, validation, hooks, and query helpers. |
| **Schema vs Model** | A **Schema** defines the structure and rules of a document; a **Model** is the compiled class used to query/write to a collection. |
| **Multer** | Express middleware for handling `multipart/form-data`, primarily used for file uploads (`memoryStorage` or `diskStorage`). |
| **ImageKit** | Cloud media storage and CDN service used to store uploaded files and return optimized public URLs instead of storing binary blobs in MongoDB. |
| **CORS** | Cross-Origin Resource Sharing — browser security mechanism controlled by server headers allowing a frontend origin to call a backend origin. |
| **JWT (JSON Web Token)** | Compact, URL-safe, digitally signed token (`header.payload.signature`) used for stateless authentication. |
| **`cookie-parser`** | Express middleware that parses the `Cookie` header into `req.cookies`. |
| **Authentication vs Authorization** | **Authentication** verifies *who* the user is (login); **Authorization** verifies *what* the authenticated user is permitted to do (e.g., `artist` vs `user`). |
| **Role-Based Access Control (RBAC)** | Restricting endpoints or actions based on a user's assigned role (`user`, `artist`, `admin`). |
| **Pagination (`skip` & `limit`)** | Returning subsets of large collections using `.skip((page - 1) * limit).limit(limit)` to keep responses fast. |
| **Jest** | JavaScript testing framework providing test runners (`describe`, `it`/`test`) and assertions (`expect`). |
| **Supertest** | HTTP assertion library that tests Express `app` instances directly without binding to a live network port. |
| **`express-validator`** | Middleware library built on `validator.js` for declarative request body/param validation (`body()`, `validationResult()`). |

---

## 2. Important Code Snippets

### Minimal Express Server (`src/app.js` + `server.js`)

```js
// src/app.js
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is healthy" });
});

module.exports = app;
```

```js
// server.js
require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
```

### Mongoose Connection & Schema

```js
const mongoose = require("mongoose");

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");
}

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
});

const Note = mongoose.model("note", noteSchema);
```

### Multer Memory Upload + ImageKit

```js
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

// Route: upload.single("image") puts file buffer in req.file.buffer
app.post("/create-post", upload.single("image"), async (req, res) => {
  const base64File = req.file.buffer.toString("base64");
  const result = await uploadFile(base64File);
  res.status(201).json({ url: result.url });
});
```

### JWT Sign & Cookie Verification Middleware

```js
const jwt = require("jsonwebtoken");

// Sign token and store in cookie
const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
res.cookie("token", token);

// Auth middleware
function authMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}
```

### Jest + Supertest Route Test

```js
const request = require("supertest");
const app = require("../app");

describe("GET /", () => {
  it("should return 200 OK", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Hello World");
  });
});
```

---

## 3. Interview Questions & Answers

**Q1. What is the difference between `package.json` and `package-lock.json`?** `[Easy | Common]`
- `package.json` lists your project's direct dependencies with flexible semantic version ranges (e.g., `^4.18.2`), scripts, and metadata. `package-lock.json` locks the exact version tree (including transitive dependencies) installed on the machine so every developer and CI server gets identical builds.

**Q2. Why do we separate `src/app.js` and `server.js` in Express applications?** `[Easy | Common]`
- Separating Express configuration (`app.js`) from port binding (`server.js`) keeps the codebase modular and allows testing tools like **Supertest** to import `app` directly without starting a live HTTP server on a port.

**Q3. What does `app.use(express.json())` do?** `[Easy | Common]`
- It registers built-in middleware that parses incoming requests with `Content-Type: application/json` headers and attaches the parsed object to `req.body`. Without it, `req.body` is `undefined`.

**Q4. What is the difference between `PUT` and `PATCH`?** `[Easy | Common]`
- `PUT` replaces an entire resource with the payload sent in the request, whereas `PATCH` applies a partial update to specific fields of an existing resource.

**Q5. When should you use `req.params` vs `req.query` vs `req.body`?** `[Easy | Common]`
- `req.params` identifies a specific resource in the URL path (`/notes/:id`), `req.query` handles optional filtering, sorting, or pagination (`/music?page=2&limit=10`), and `req.body` carries structured payload data in `POST`/`PUT`/`PATCH` requests.

**Q6. What is the difference between status codes `401` and `403`?** `[Easy | Common]`
- `401 Unauthorized` means the client is not authenticated (missing, expired, or invalid credentials/token). `403 Forbidden` means the client is authenticated, but their role or permissions do not allow the requested action (e.g., a `user` trying to access an `artist`-only upload route).

**Q7. What is middleware in Express, and why is `next()` required?** `[Easy | Common]`
- Middleware is a function `(req, res, next)` that executes during the request-response cycle. It can inspect/modify `req`/`res`, end the cycle, or call `next()` to pass control to the next middleware or route handler. Forgetting `next()` (without sending a response) leaves the request hanging.

**Q8. What is the difference between a MongoDB Collection/Document and an SQL Table/Row?** `[Easy | Common]`
- A MongoDB **collection** is analogous to an SQL **table**, and a **document** (BSON object) is analogous to a **row**. Unlike strict SQL tables, MongoDB documents in the same collection can have flexible structures unless enforced at the application layer via Mongoose schemas.

**Q9. What is the difference between a Mongoose Schema and a Mongoose Model?** `[Easy | Common]`
- A **Schema** defines the blueprint of documents (fields, types, defaults, validation rules). A **Model** is compiled from a schema (`mongoose.model("user", userSchema)`) and provides the interface to create, query, update, and delete documents in MongoDB.

**Q10. Why should `MONGO_URI` and `JWT_SECRET` be stored in `.env` instead of hardcoded?** `[Easy | Common]`
- Hardcoding secrets exposes database credentials and signing keys in version control (GitHub). Storing them in `.env` (and listing `.env` in `.gitignore`) keeps secrets out of source code and lets different environments (local, staging, production) use different values.

**Q11. Why do we return `201` on resource creation instead of `200`?** `[Easy | Rare]`
- `200 OK` indicates general success (such as fetching or updating data), whereas `201 Created` specifically signals that a new resource was created on the server (e.g., registering a user or creating a note).

**Q12. What is the difference between `find()` and `findOne()` in Mongoose?** `[Medium | Common]`
- `find()` always returns an array of matching documents (empty array `[]` if none match). `findOne()` returns the first matching document object or `null` if no match is found.

**Q13. Why should binary files (images/audio) not be stored directly in MongoDB documents?** `[Medium | Common]`
- MongoDB documents have a 16 MB BSON size limit, and storing large binary blobs bloats database size, slows down queries/backups, and increases memory/egress costs. Best practice is uploading media to cloud object storage (like ImageKit or S3) and storing only the resulting URL in MongoDB.

**Q14. How does `multer.memoryStorage()` work compared to `diskStorage()`?** `[Medium | Common]`
- `memoryStorage()` keeps uploaded files in RAM as a `Buffer` (`req.file.buffer`), making it ideal for immediately streaming/uploading to cloud services like ImageKit without leaving temporary files on the server disk. `diskStorage()` writes files to the server's local filesystem.

**Q15. What is CORS, and how do you enable it in Express?** `[Medium | Common]`
- CORS (Cross-Origin Resource Sharing) is a browser security policy that blocks frontend JavaScript on one origin (e.g., `http://localhost:5173`) from reading responses from another origin (`http://localhost:3000`) unless the server sends `Access-Control-Allow-Origin` headers. In Express, you enable it with the `cors` middleware (`app.use(cors())`).

**Q16. Why should passwords be hashed with `bcrypt` before saving to the database?** `[Medium | Common]`
- Plaintext passwords expose every user if the database is leaked. `bcrypt` uses a slow, salted one-way hashing algorithm resistant to rainbow-table and brute-force attacks. During login, `bcrypt.compare()` hashes the incoming password with the stored salt to verify it.

**Q17. What are the three parts of a JWT?** `[Medium | Common]`
- A JWT consists of `Header.Payload.Signature` separated by dots: the **Header** (algorithm & token type), **Payload** (claims like `id` and `role`, base64url-encoded — *not* encrypted), and **Signature** (HMAC/RSA hash of header + payload using the server's secret key to detect tampering).

**Q18. Why is a JWT payload considered readable by anyone, and what should you never put inside it?** `[Medium | Common]`
- The payload is only Base64URL-encoded, not encrypted, so anyone with the token can decode it. Never store sensitive data like passwords, private keys, or PII secrets inside a JWT payload.

**Q19. Why store JWTs in HTTP cookies instead of only returning them in JSON?** `[Medium | Common]`
- Cookies are automatically sent by the browser on subsequent requests to the same origin, and when configured with `httpOnly: true`, client-side JavaScript (`document.cookie`) cannot read them, protecting tokens from XSS theft.

**Q20. How does `select("-password")` or `select: false` protect user data?** `[Medium | Common]`
- Excluding the password field at query time (`User.findOne(...).select("-password")`) or schema level (`select: false`) prevents accidentally leaking password hashes in API responses.

**Q21. How do you implement Role-Based Access Control (RBAC) in Express middleware?** `[Medium | Common]`
- Include `role` in the JWT payload when signing the token, verify the token in auth middleware (`req.user = decoded`), and check `req.user.role` (e.g., `if (req.user.role !== "artist") return res.status(403)...`) before allowing access to protected routes.

**Q22. How does Mongoose `populate()` work, and why do we use `mongoose.Schema.Types.ObjectId` with `ref`?** `[Medium | Common]`
- Storing an `ObjectId` with `ref: "user"` creates a reference between collections. Calling `.populate("artist", "username email")` automatically fetches and replaces the referenced ID with the actual user document's selected fields.

**Q23. How do `skip()` and `limit()` implement pagination, and what is a limitation at very large offsets?** `[Medium | Rare]`
- `.skip((page - 1) * limit).limit(limit)` skips earlier records and returns only one page of results. At very high page numbers, `skip()` becomes slower because MongoDB still scans and discards the skipped documents; cursor-based pagination (using `_id` or timestamp) scales better for deep pagination.

**Q24. Why does Supertest not require calling `app.listen()` in tests?** `[Medium | Rare]`
- Supertest binds the Express `app` function to an ephemeral internal HTTP listener per request (or test) and tears it down automatically, preventing port conflicts (`EADDRINUSE`) when running test suites in parallel or CI.

**Q25. How does `express-validator` separate validation rules from error handling?** `[Medium | Rare]`
- Validation chains (`body("email").isEmail()`, etc.) run as middleware and attach any failures to the request object. A subsequent middleware calls `validationResult(req)` to check `errors.isEmpty()` and return `400 Bad Request` with structured error details before the controller executes.

**Q26. What happens if `mongoose.connect()` fails at startup and you do not handle the error?** `[Difficult | Rare]`
- The Node process may throw an unhandled promise rejection or keep the HTTP server running without a database connection, causing every subsequent DB-backed API request to hang or fail unpredictably. Production apps log the error and exit (`process.exit(1)`) or retry with backoff.
