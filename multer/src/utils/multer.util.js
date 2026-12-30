const path = require("path");
const fs = require("fs");
const multer = require("multer");

const MIME_TYPE = {
  "image/png": "png",
  "image/jpeg": "jpeg",
  "image/jpg": "jpg",
  "image/gif": "gif",
  "image/webp": "webp",
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const isValid = MIME_TYPE[file.mimetype];
    let uploadError = new Error("Invalid Image type");

    if (isValid) {
      uploadError = null;
    }
    cb(uploadError, "uploads");
  },
  filename: (req, file, cb) => {
    const fileName = file.originalname.split(" ").join("-");

    const extension = MIME_TYPE[file.mimetype];
    cb(null, `${fileName}-${Date.now()}.${extension}`);
  },
});

const upload = multer({ storage: storage });

module.exports = upload;
