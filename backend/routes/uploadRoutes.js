const router = require("express").Router();
const upload = require("../middleware/uploadMiddleware");
const { uploadFiles } = require("../controllers/uploadController");

router.post(
  "/",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "jd", maxCount: 1 }
  ]),
  uploadFiles
);

module.exports = router;
