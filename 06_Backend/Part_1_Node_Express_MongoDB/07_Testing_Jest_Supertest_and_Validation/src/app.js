const express = require("express");
const { registerUserValidationRules } = require("./middlewares/validator.middleware");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello World" });
});

app.post("/register", registerUserValidationRules, (req, res) => {
  const { username, email } = req.body;
  res.status(201).json({
    message: "User registered successfully",
    user: { username, email },
  });
});

module.exports = app;
