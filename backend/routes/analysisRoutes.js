const express = require("express");
const multer = require("multer");
const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post(
  "/analyze",
  upload.single("resume"),
  async (req, res) => {
    try {
      const resumeFile = req.file;
      const jobDescription = req.body.jobDescription;

      if (!resumeFile || !jobDescription) {
        return res.status(400).json({ message: "Missing inputs" });
      }

      // TEMP: dummy skills (later RAG agent here)
      const matchedSkills = ["JavaScript", "React"];
      const missingSkills = ["Node.js", "MongoDB"];

      res.json({
        matchedSkills,
        missingSkills,
        message: "Skill analysis success",
      });
    } catch (err) {
      res.status(500).json({ message: "Analysis failed" });
    }
  }
);

module.exports = router;
