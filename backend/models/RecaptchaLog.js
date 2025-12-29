module.exports = (sequelize, DataTypes) => {
  return sequelize.define("recaptcha_logs", {
    email: DataTypes.STRING,
    role: DataTypes.STRING,
    action: DataTypes.STRING,
    score: DataTypes.FLOAT,
    ip_address: DataTypes.STRING,
    user_agent: DataTypes.TEXT
  });
};