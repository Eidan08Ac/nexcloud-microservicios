import express from "express";
import cors from "cors";
import proxy from "express-http-proxy";
import morgan from "morgan";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(morgan("dev"));

// Microservicios endpoints
const CONTACT_SERVICE_URL = process.env.CONTACT_SERVICE_URL || "http://127.0.0.1:8081";
const CATALOG_SERVICE_URL = process.env.CATALOG_SERVICE_URL || "http://127.0.0.1:8082";

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    gateway: "NexCloud API Gateway",
    timestamp: new Date().toISOString()
  });
});

// Enrutamiento a microservicio de contactos
app.use("/api/contacts", proxy(CONTACT_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/contacts${req.url}`
}));

// Enrutamiento a microservicio de catálogo / servicios
app.use("/api/services", proxy(CATALOG_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/services${req.url}`
}));

// Enrutamiento a microservicio de métricas
app.use("/api/metrics", proxy(CATALOG_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/metrics${req.url}`
}));

app.listen(PORT, () => {
  console.log(`🚀 [API Gateway] Ejecutándose en http://127.0.0.1:${PORT}`);
  console.log(` 👉 Contact Service: ${CONTACT_SERVICE_URL}`);
  console.log(` 👉 Catalog Service: ${CATALOG_SERVICE_URL}`);
});
