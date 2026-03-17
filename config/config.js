// const {Sequelize} = require('sequelize');

// const sequelize = new Sequelize('movie-db','root','null',{host:'localhost','dialect':'mysql',logging: false});
// sequelize.sync({ alter: true });
// module.exports = sequelize



require("dotenv").config();

const config = {
  local: {
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || null,
    database: process.env.DB_DATABASE || "vipme_db",
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: process.env.DB_CONNECTION || "mysql",
    ssl: process.env.DB_SSL || false,
    port: process.env.DB_PORT || 3306,
    timezone: "+00:00",
    dialectOptions: {
      timezone: "+00:00"
    }
  },
  development: {
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || null,
    database: process.env.DB_DATABASE || "vipme_db",
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: process.env.DB_CONNECTION || "mysql",
    port: process.env.DB_PORT || 3306,
    timezone: "+00:00",
    dialectOptions: {
      timezone: "+00:00"
    }
  },
  staging: {
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || null,
    database: process.env.DB_DATABASE || "vipme_db_staging",
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: process.env.DB_CONNECTION || "mysql",
    timezone: "+00:00",
    dialectOptions: {
      timezone: "+00:00"
    }
  },
  production: {
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || null,
    database: process.env.DB_DATABASE || "vipme_db_prod",
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: process.env.DB_CONNECTION || "mysql",
    ssl: process.env.DB_SSL || false,
    port: process.env.DB_PORT || 3306,
    timezone: "+00:00",
    dialectOptions: {
      timezone: "+00:00"
    }
  },
};

module.exports = config;
