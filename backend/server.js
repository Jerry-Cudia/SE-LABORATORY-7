const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// DB connection here...
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

db.getConnection((err, connection) => {
  if (err) console.error("DB connection failed:", err);
  else {
    console.log("Connected to MySQL database!");
    connection.release();
  }
});

// -----------------
// Health endpoint
// -----------------
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "API running"
  });
});

// Your other endpoints like /mood and /records go here

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});