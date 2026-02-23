// ~/web-admin/app/server.js
const http = require("http");
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

const server = http.createServer(async (req, res) => {
  if (req.url === "/api/users") {
    try {
      const result = await pool.query("SELECT * FROM users ORDER BY id");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(result.rows));
    } catch (err) {
      console.error(err);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Internal Server Error" }));
    }
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Nginx running");
  }
});

server.listen(3000, () => console.log("API running on 3000"));
