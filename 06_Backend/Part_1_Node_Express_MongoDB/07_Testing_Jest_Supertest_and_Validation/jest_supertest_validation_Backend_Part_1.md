# 07 — Automated Testing (`Jest` + `Supertest`) & Input Validation (`express-validator`)

## 1. Automated API Testing with Jest & Supertest

Manual testing in Postman does not scale when an application grows. **Jest** provides the test runner and assertions (`describe`, `it`, `expect`), while **Supertest** fires HTTP requests directly against an Express `app` instance without needing `app.listen()`.

```bash
npm install --save-dev jest supertest
npx jest
```

---

## 2. Declarative Request Validation (`express-validator`)

Never trust `req.body` blindly. `express-validator` validates fields as middleware before the controller runs:

1. Define rules with `body("email").isEmail()`, `body("password").isLength({ min: 6 })`.
2. Run a `validateRequest` middleware checking `validationResult(req)`.
3. Return `400 Bad Request` with structured field errors if `!errors.isEmpty()`.
