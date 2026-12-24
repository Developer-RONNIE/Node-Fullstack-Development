const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadAudio(buffer) {
  return imagekit.files.upload({
    file: buffer.toString("base64"),
    fileName: `music_${Date.now()}.mp3`,
    folder: "spotify-clone/music",
  });
}

module.exports = { uploadAudio };
