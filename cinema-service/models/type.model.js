const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const Type = sequelize.define(
  "Type",
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "types",
    timestamps: false,
  }
);

module.exports = Type;
