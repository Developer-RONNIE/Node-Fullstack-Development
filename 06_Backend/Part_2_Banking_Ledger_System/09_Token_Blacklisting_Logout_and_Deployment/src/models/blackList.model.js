const mongoose = require("mongoose");

const tokenBlacklistSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required to blacklist"],
      unique: true,
    },
  },
  { timestamps: true }
);

// Automatically purge blacklisted tokens after 3 days (matching 3d JWT expiry)
tokenBlacklistSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 60 * 60 * 24 * 3 }
);

module.exports = mongoose.model("tokenBlackList", tokenBlacklistSchema);
