// server.js
import dotenv from "dotenv";
import http from "http";

import app from "./app.js";
import connectDB from "./config/db.js";

dotenv.config();

// 1. Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 5000;

// 2. Create server
const server = http.createServer(app);

// 3. Start listening
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// 4. Graceful shutdown (important for production)
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  console.log("Shutting down server...");
  server.close(() => process.exit(1));
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received. Closing server...");
  server.close(() => process.exit(0));
});
