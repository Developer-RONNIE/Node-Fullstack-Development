const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

/**
 * Uploads a Buffer to ImageKit and returns the upload metadata (including CDN url).
 */
async function uploadFile(buffer) {
  const result = await imagekit.files.upload({
    file: buffer.toString("base64"),
    fileName: `post_${Date.now()}.jpg`,
  });

  return result;
}

module.exports = uploadFile;
