const express = require("express");
const router = express.Router();

router.post("/generate", (req, res) => {
  const { missingSkills, duration } = req.body;

  let roadmap = {};

  if (duration === "1") {
    roadmap = {
      week1: missingSkills.slice(0, 1),
      week2: missingSkills.slice(1)
    };
  } else if (duration === "2") {
    roadmap = {
      week1: [missingSkills[0]],
      week2: [missingSkills[1]],
      week3: ["Mini Project"],
      week4: ["Revision + Interview Prep"]
    };
  } else {
    roadmap = {
      month1: [missingSkills[0]],
      month2: [missingSkills[1]],
      month3: ["Project + Mock Interview"]
    };
  }

  res.json({ roadmap });
});

module.exports = router;
