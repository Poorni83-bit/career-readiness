exports.analyzeSkills = async (req, res) => {
  const { resumeText, jdText } = req.body;

  // AI AGENT WILL COME HERE
  res.json({
    matched: ["JavaScript", "React"],
    missing: ["Node.js", "MongoDB"]
  });
};
