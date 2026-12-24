const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function registerUser(req, res) {
  const { username, email, password } = req.body;

  const isUserAlreadyExists = await userModel.findOne({ email });
  if (isUserAlreadyExists) {
    return res.status(409).json({ message: "User already exists" });
  }

  const user = await userModel.create({ username, email, password });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("token", token, { httpOnly: true });

  return res.status(201).json({
    message: "User registered successfully",
    user: { id: user._id, username: user.username, email: user.email },
  });
}

module.exports = { registerUser };
