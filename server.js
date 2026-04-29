const express = require("express");
const { Pool } = require("pg");

const app = express();
const port = process.env.PORT || 8080;
const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@postgres:5432/app_db";

const pool = new Pool({
  connectionString: databaseUrl,
});

app.get("/", (req, res) => {
  res.json({
    ok: true,
    service: "railway-backend",
    message: "Backend is running",
  });
});

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, db: "connected" });
  } catch (error) {
    res.status(500).json({
      ok: false,
      db: "disconnected",
      error: error.message,
    });
  }
});

app.get("/db-time", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS now");
    res.json({
      ok: true,
      now: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: error.message,
    });
  }
});

async function logStartupDbStatus() {
  try {
    await pool.query("SELECT 1");
    console.log("Database connection on startup: SUCCESS");
  } catch (error) {
    console.error(`Database connection on startup: FAILED (${error.message})`);
  }
}

app.listen(port, async () => {
  console.log(`Backend started on port ${port}`);
  await logStartupDbStatus();
});
