import crypto from "crypto";
import jwt from "jsonwebtoken";
import sessionModel from "../../05_Sessions_Logout_and_Logout_All_Devices/src/models/session.model.js";
import config from "../../03_Registering_User_and_Identifying_Requests/src/config/config.js";

export async function refreshToken(req, res) {
  const token = req.cookies.refreshToken;
  if (!token) {
    return res.status(401).json({ message: "Refresh token not found" });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, config.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired refresh token" });
  }

  const refreshTokenHash = crypto.createHash("sha256").update(token).digest("hex");

  const session = await sessionModel.findOne({
    refreshTokenHash,
    revoked: false,
  });

  if (!session) {
    return res.status(401).json({ message: "Invalid or revoked refresh token" });
  }

  const newAccessToken = jwt.sign(
    { id: decoded.id, sessionId: session._id },
    config.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const newRefreshToken = jwt.sign({ id: decoded.id }, config.JWT_SECRET, {
    expiresIn: "7d",
  });

  session.refreshTokenHash = crypto
    .createHash("sha256")
    .update(newRefreshToken)
    .digest("hex");
  await session.save();

  res.cookie("refreshToken", newRefreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(200).json({
    message: "Access token refreshed successfully",
    accessToken: newAccessToken,
  });
}
