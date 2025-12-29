const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("users", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    username: {
      type: DataTypes.STRING,
      unique: true
    },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false
    },

    role: {
      type: DataTypes.ENUM(
        "jamaah",
        "main_admin",
        "high_admin"
      ),
      defaultValue: "jamaah"
    },

    avatar: {
      type: DataTypes.STRING,
      allowNull: true
    },

    bio: {
      type: DataTypes.TEXT
    },

    is_banned: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    reset_token: {
      type: DataTypes.STRING
    },

    reset_expired: {
      type: DataTypes.DATE
    },

    verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }

  }, {
    timestamps: true
  });
};