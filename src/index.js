const express = require("express");
const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const app = express();
const port = 3000;

async function main() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST || "db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "example",
    database: process.env.DB_NAME || "testdb",
    port: process.env.DB_PORT || 3306,
  });

  console.log("✅ Connected to MySQL");

  // ❌ Vulnerable endpoints for SQL injection demonstration
  
  // Basic SQL injection vulnerability
  app.get("/users", async (req, res) => {
    const search = req.query.search || "";
    const query = `SELECT * FROM users WHERE username = '${search}'`;
    console.log("Running query:", query);

    try {
      const [rows] = await db.query(query);
      res.json(rows);
    } catch (err) {
      console.error(err);
      res.status(500).send("Database error");
    }
  });

  
  app.get("/users-safe", async (req, res) => {
    const username = req.query.username;
    const query = `SELECT * FROM users WHERE username = ?`;
    console.log("Running safe user query:", query, username);

    try {
      const [rows] = await db.execute(query, [username]);
      res.json(rows);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });

  // Health check endpoint
  app.get("/health", async (req, res) => {
    try {
      // Test database connection
      await db.ping();
      res.status(200).json({ status: "healthy" });
    } catch (err) {
      console.error("Health check failed:", err);
      res.status(503).json({ status: "unhealthy" });
    }
  });

  app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });
}

main().catch(console.error);
