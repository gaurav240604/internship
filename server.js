
require("dotenv").config();

const app = require("./src/app");
const db = require("./src/config/database");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log("----------------------------------");
  console.log("Task Manager API is running!");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/health`);
  console.log("----------------------------------");
});

// Graceful shutdown
function shutdown() {
  console.log("\nShutting down server...");

  server.close(() => {
    db.close();
    console.log("Server and database closed.");
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
