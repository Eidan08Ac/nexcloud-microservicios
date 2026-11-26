import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import mongoose from "mongoose";
import catalogRoutes from "./src/routes/catalogRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8082;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/services", catalogRoutes);

// Endpoint de métricas en tiempo real
app.get("/metrics", (req, res) => {
  res.json({
    countries: 120,
    clients: 50000,
    sla: 99.99,
    incidents: 500,
    lastUpdate: new Date().toISOString()
  });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ [Catalog Service] Conectado exitosamente a MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 [Catalog Service] Corriendo en http://127.0.0.1:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ [Catalog Service] Error conectando a MongoDB:", err.message);
  });
