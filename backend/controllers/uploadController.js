exports.uploadFiles = (req, res) => {
  res.json({
    resume: req.files.resume[0].filename,
    jd: req.files.jd[0].filename
  });
};
