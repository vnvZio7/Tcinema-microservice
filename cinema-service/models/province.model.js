const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const Province = sequelize.define(
  "Province",
  {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "provinces",
    timestamps: false,
  }
);

module.exports = Province;
