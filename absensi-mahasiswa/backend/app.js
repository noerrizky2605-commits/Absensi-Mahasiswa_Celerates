const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const { testConnection } = require("./config/database");
const absensiRoutes = require("./routes/absensiRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging request
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString("id-ID");
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/api/absensi", absensiRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🎓 API Absensi Mahasiswa",
    server: "Laragon 6 + phpMyAdmin",
    endpoints: {
      getAll: "GET /api/absensi",
      getById: "GET /api/absensi/:id",
      create: "POST /api/absensi",
      update: "PUT /api/absensi/:id",
      delete: "DELETE /api/absensi/:id",
    },
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint tidak ditemukan",
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    success: false,
    message: "Terjadi kesalahan server",
    error: err.message,
  });
});

// Start Server
const startServer = async () => {
  await testConnection();

  app.listen(PORT, () => {
    console.log("\n" + "═".repeat(50));
    console.log("🦁 LARAGON 6 - BACKEND ABSENSI MAHASISWA");
    console.log("═".repeat(50));
    console.log(`🚀 Server    : http://localhost:${PORT}`);
    console.log(`📚 API       : http://localhost:${PORT}/api/absensi`);
    console.log(`🗄️  Database  : absensi_db (phpMyAdmin)`);
    console.log("═".repeat(50) + "\n");
  });
};

startServer();
