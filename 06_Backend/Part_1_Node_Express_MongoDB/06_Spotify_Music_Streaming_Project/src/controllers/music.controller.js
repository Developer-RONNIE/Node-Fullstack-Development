const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadAudio } = require("../services/storage.service");

async function createMusic(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: "Audio file is required" });
  }

  const uploaded = await uploadAudio(req.file.buffer);

  const music = await musicModel.create({
    uri: uploaded.url,
    title: req.body.title,
    artist: req.user.id,
  });

  return res.status(201).json({
    message: "Music uploaded successfully",
    music,
  });
}

async function createAlbum(req, res) {
  const { title, musics = [] } = req.body;

  const album = await albumModel.create({
    title,
    musics,
    artist: req.user.id,
  });

  return res.status(201).json({
    message: "Album created successfully",
    album,
  });
}

async function getAllMusics(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
  const skip = (page - 1) * limit;

  const musics = await musicModel
    .find()
    .skip(skip)
    .limit(limit)
    .populate("artist", "username email");

  return res.status(200).json({
    message: "Musics fetched successfully",
    page,
    limit,
    musics,
  });
}

async function getAllAlbums(req, res) {
  const albums = await albumModel
    .find()
    .select("title artist")
    .populate("artist", "username email");

  return res.status(200).json({
    message: "Albums fetched successfully",
    albums,
  });
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums };
