
const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const databasePath = path.resolve(
  process.env.DATABASE_PATH || "./data/tasks.db"
);

// Create database directory if it does not exist
fs.mkdirSync(path.dirname(databasePath), {
  recursive: true
});

// Connect to SQLite database
const db = new Database(databasePath);

// Enable foreign key support
db.pragma("foreign_keys = ON");

// Create tasks table
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;
