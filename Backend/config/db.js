// const mysql = require("mysql2/promise");
// const dotenv = require("dotenv");

// dotenv.config();

// const db = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
// });

// module.exports = db;

const mysql = require("mysql2");
const dotenv = require("dotenv");

dotenv.config();

// 🔑 Create a normal pool, then wrap with .promise()
const pool = mysql
  .createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  })
  .promise(); // 👈 this makes pool.query() return a promise

module.exports = pool;
