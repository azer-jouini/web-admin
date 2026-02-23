// ~/web-admin/admin/server.js
const express = require("express");
const { Pool } = require("pg");

const app = express();
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.get("/api/stats", async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(*) AS user_count FROM users");
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(3001, () => console.log("Admin API running on 3001"));
