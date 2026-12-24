# 01 — Introduction to Backend Development

## 1. What Is a Server?

A **server** is simply a computer (with its own operating system, CPU, and RAM) programmed to **listen for incoming requests** from clients (browsers, mobile apps, or other servers) and return **structured responses**.

- **Amazon search bar:** You type a query -> browser sends a request -> Amazon's server queries its product database -> returns matching products in the response.
- **Instagram post upload:** You pick an image and caption -> app sends a request -> Instagram's server stores the image, saves the post in the database, and returns the updated feed.

```mermaid
flowchart LR
    C["Client (Browser / Mobile / Postman)"] -->|"HTTP Request (Method, URL, Headers, Body)"| S["Backend Server (Node.js + Express)"]
    S -->|"Query / Write"| D[("Database (MongoDB)")]
    S -->|"Upload Media"| M["Cloud Storage (ImageKit)"]
    D -->|"Documents"| S
    M -->|"Public URL"| S
    S -->|"HTTP Response (Status Code + JSON)"| C
```

---

## 2. Why Structured Backend Learning Matters

Backend concepts feel disconnected if learned in isolation. Every real-world backend request flows through a clear pipeline:

1. **Routing & HTTP:** Receive a request at an endpoint (`GET /api/posts`, `POST /api/auth/register`).
2. **Middleware:** Parse JSON/cookies, validate input, verify JWT authentication, or handle file uploads (`multer`).
3. **Controllers & Services:** Execute business logic, upload files to cloud storage, hash passwords, or sign tokens.
4. **Database (MongoDB + Mongoose):** Persist and query structured data using schemas and models.
5. **Response & Testing:** Return consistent HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`) and verify behavior with automated tests (`Jest` + `Supertest`).
