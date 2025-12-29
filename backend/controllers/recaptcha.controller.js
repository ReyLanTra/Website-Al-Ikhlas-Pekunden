const { RecaptchaLog } = require("../models");

exports.getAnalytics = async (req, res) => {
  const logs = await RecaptchaLog.findAll({
    order: [["created_at", "DESC"]],
    limit: 500
  });

  res.json(logs);
};