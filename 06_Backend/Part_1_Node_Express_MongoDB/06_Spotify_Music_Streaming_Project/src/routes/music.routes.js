const express = require("express");
const multer = require("multer");
const { authUser, authArtist } = require("../middlewares/auth.middleware");
const {
  createMusic,
  createAlbum,
  getAllMusics,
  getAllAlbums,
} = require("../controllers/music.controller");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", authArtist, upload.single("music"), createMusic);
router.post("/album", authArtist, createAlbum);
router.get("/", authUser, getAllMusics);
router.get("/albums", authUser, getAllAlbums);

module.exports = router;
