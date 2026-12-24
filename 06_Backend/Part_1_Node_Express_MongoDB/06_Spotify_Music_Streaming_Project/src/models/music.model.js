const mongoose = require("mongoose");

const musicSchema = new mongoose.Schema(
  {
    uri: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("music", musicSchema);
