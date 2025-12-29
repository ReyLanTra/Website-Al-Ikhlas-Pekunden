const sequelize = require("../config/database");

const User = require("./User")(sequelize);

sequelize.sync();

module.exports = {
  sequelize,
  User
};