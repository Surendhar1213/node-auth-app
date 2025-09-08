const express = require("express");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();

const pool = require('./config/db');

pool.query("SELECT datname FROM pg_database;", (err, res) => {
  if (err) {
    console.error("❌ Connection error:", err.message);
  } else {
    console.log("✅ Available databases:", res.rows);
  }
  // Do NOT end pool here if app will continue using DB
});




const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
