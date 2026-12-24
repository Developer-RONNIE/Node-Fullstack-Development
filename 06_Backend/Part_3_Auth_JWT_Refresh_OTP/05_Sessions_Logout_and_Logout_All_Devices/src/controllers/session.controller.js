import crypto from "crypto";
import jwt from "jsonwebtoken";
import sessionModel from "../models/session.model.js";

export async function logout(req, res) {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(400).json({ message: "Refresh token not found" });
  }

  const refreshTokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  const session = await sessionModel.findOne({
    refreshTokenHash,
    revoked: false,
  });

  if (!session) {
    return res.status(400).json({ message: "Invalid session" });
  }

  session.revoked = true;
  await session.save();

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  return res.status(200).json({ message: "Logged out successfully" });
}

export async function logoutAll(req, res) {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(400).json({ message: "Refresh token not found" });
  }

  const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

  await sessionModel.updateMany(
    { user: decoded.id, revoked: false },
    { $set: { revoked: true } }
  );

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  return res.status(200).json({
    message: "Logged out from all devices successfully",
  });
}
