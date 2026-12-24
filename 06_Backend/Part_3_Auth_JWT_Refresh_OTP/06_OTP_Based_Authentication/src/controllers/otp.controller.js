import crypto from "crypto";
import otpModel from "../models/otp.model.js";
import userModel from "../../03_Registering_User_and_Identifying_Requests/src/models/user.model.js";

export async function verifyEmail(req, res) {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }

  const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

  const otpDoc = await otpModel.findOne({ email, otpHash });
  if (!otpDoc) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  const user = await userModel.findByIdAndUpdate(
    otpDoc.user,
    { verified: true },
    { new: true }
  );

  // Invalidate all OTPs for this user after successful verification
  await otpModel.deleteMany({ user: otpDoc.user });

  return res.status(200).json({
    message: "Email verified successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      verified: user.verified,
    },
  });
}
