# 04 — Cloud Storage Uploads (`Multer` + `ImageKit`) & Posts Feed

## 1. Why Upload Media to Cloud Storage Instead of MongoDB?

- MongoDB documents have a **16 MB BSON limit**.
- Storing raw binary files inside MongoDB slows down queries, inflates database backups, and increases network egress.
- **Standard Architecture:**
  1. Client sends `multipart/form-data` (image + caption).
  2. **`multer`** with `memoryStorage()` parses the file into RAM (`req.file.buffer`).
  3. Server uploads the buffer (Base64) to **ImageKit** (Cloud Media CDN).
  4. ImageKit returns a fast, CDN-backed `url`.
  5. Server stores only `{ image: result.url, caption }` in MongoDB.

```mermaid
flowchart LR
    U["Client (FormData)"] -->|"POST /create-post"| M["Multer (memoryStorage -> req.file.buffer)"]
    M -->|"Base64 Buffer"| IK["ImageKit Cloud Storage"]
    IK -->|"CDN URL"| API["Express Controller"]
    API -->|"Save { image: url, caption }"| DB[("MongoDB")]
```

---

## 2. CORS for Frontend Integration

When a React frontend (`http://localhost:5173`) calls an Express backend (`http://localhost:3000`), browsers block the request unless the backend sends CORS headers via `app.use(cors())`.
