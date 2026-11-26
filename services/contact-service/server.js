import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import mongoose from "mongoose";
import contactRoutes from "./src/routes/contactRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Rutas de contactos
app.use("/contacts", contactRoutes);

// Conexión a MongoDB Atlas
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ [Contact Service] Conectado exitosamente a MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 [Contact Service] Corriendo en http://127.0.0.1:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ [Contact Service] Error conectando a MongoDB:", err.message);
  });
