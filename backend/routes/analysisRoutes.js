const express = require("express");
const multer = require("multer");
const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/analyze", upload.single("resume"), (req, res) => {
  const jobDescription = req.body.jobDescription.toLowerCase();

  const skills = [
    "react",
    "javascript",
    "html",
    "css",
    "node",
    "mongodb",
    "sql",
    "next",
    "angular",
    "rest api"
  ];

  // MOCK resume skills (later AI / PDF extract)
  const resumeSkills = ["react", "javascript", "html", "css"];

  const matchedSkills = skills.filter(
    (skill) =>
      resumeSkills.includes(skill) && jobDescription.includes(skill)
  );

  const missingSkills = skills.filter(
    (skill) =>
      jobDescription.includes(skill) && !resumeSkills.includes(skill)
  );

  res.json({
    matchedSkills,
    missingSkills
  });
});

module.exports = router;

