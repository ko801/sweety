
const { Pool, types } = require("pg");
require("dotenv").config();

// Keep PostgreSQL DATE values as strings
types.setTypeParser(1082, (value) => value);

const db = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

module.exports = db;
