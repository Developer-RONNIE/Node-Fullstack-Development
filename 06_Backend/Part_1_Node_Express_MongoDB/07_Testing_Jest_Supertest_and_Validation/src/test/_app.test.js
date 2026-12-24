const request = require("supertest");
const app = require("../app");

describe("GET /", () => {
  it("should return 200 OK with Hello World", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Hello World");
  });
});

describe("POST /register", () => {
  it("should return 400 when email is invalid", async () => {
    const res = await request(app).post("/register").send({
      username: "testuser",
      email: "invalid-email",
      password: "password123",
    });
    expect(res.statusCode).toBe(400);
    expect(Array.isArray(res.body.errors)).toBe(true);
  });

  it("should return 201 when payload is valid", async () => {
    const res = await request(app).post("/register").send({
      username: "testuser",
      email: "test@example.com",
      password: "password123",
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.user.email).toBe("test@example.com");
  });
});
