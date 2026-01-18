const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "assign6",   
  "root",          
  "root",          
  {
    host: "localhost",
    dialect: "mysql",
    port: 3306
  }
);

module.exports = sequelize;