const multer = require("multer");

// Keep the file in memory so the service can store its bytes in MongoDB.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") return cb(null, true);
    const err = new Error("Only PDF files are allowed");
    err.status = 400;
    cb(err);
  },
});

module.exports = upload;
