# 02 — Node.js, Express, and REST APIs

## 1. Node.js, `npm`, `package.json`, and `package-lock.json`

- **Node.js** runs JavaScript outside the browser using Chrome's V8 engine.
- **`npm init -y`** initializes a Node project and creates `package.json`.
- **`package.json`** tracks project metadata, scripts (`start`, `dev`), and direct dependencies (`"express": "^4.21.0"`).
- **`package-lock.json`** locks the exact resolved versions of all dependencies and sub-dependencies so installations are reproducible across machines.
- **`node_modules/`** stores the downloaded packages (always ignored in `.gitignore`, recreated via `npm install`).

---

## 2. Express Server & REST APIs

An Express server listens on a port (e.g., `3000`) and handles HTTP methods:

| HTTP Method | Purpose | Example Route | Typical Status |
| :--- | :--- | :--- | :--- |
| `POST` | Create a new resource | `POST /notes` | `201 Created` |
| `GET` | Read resources | `GET /notes` | `200 OK` |
| `PATCH` | Partially update a resource | `PATCH /notes/:index` | `200 OK` |
| `PUT` | Replace an entire resource | `PUT /notes/:index` | `200 OK` |
| `DELETE` | Remove a resource | `DELETE /notes/:index` | `200 OK` / `204` |

### Key Express Concepts
- `app.use(express.json())` is required to parse JSON request bodies into `req.body`.
- **Dynamic route parameters** (`:index`) are read via `req.params.index`.
- Always separate `src/app.js` (Express configuration & routes) from `server.js` (port binding) so the app stays modular and testable.
