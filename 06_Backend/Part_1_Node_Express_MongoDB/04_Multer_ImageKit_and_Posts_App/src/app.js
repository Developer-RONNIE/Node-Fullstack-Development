const express = require("express");
const cors = require("cors");
const multer = require("multer");
const postModel = require("./models/post.model");
const uploadFile = require("./services/storage.service");

const app = express();
app.use(cors());
app.use(express.json());

// Store uploaded file in RAM as req.file.buffer for direct cloud streaming
const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Image file is required" });
  }

  const uploadResult = await uploadFile(req.file.buffer);

  const post = await postModel.create({
    image: uploadResult.url,
    caption: req.body.caption,
  });

  return res.status(201).json({
    message: "Post created successfully",
    post,
  });
});

app.get("/posts", async (req, res) => {
  const posts = await postModel.find().sort({ createdAt: -1 });

  return res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
});

module.exports = app;
