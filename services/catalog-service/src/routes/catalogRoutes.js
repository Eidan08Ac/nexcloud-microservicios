import { Router } from "express";
import Service from "../models/Service.js";

const router = Router();

// GET /services - Listar servicios
router.get("/", async (req, res) => {
  try {
    const services = await Service.find();
    if (services.length === 0) {
      // Datos iniciales si la colección aún está vacía
      return res.json([
        {
          id: "cloud",
          tag: "Infraestructura",
          title: "Cloud Computing",
          description: "Servidores virtuales, Kubernetes administrado y redes privadas con escalado automático.",
          img: "/img/card_cloud.jpg"
        },
        {
          id: "sec",
          tag: "Seguridad",
          title: "Ciberseguridad",
          description: "Firewall adaptativo, detección de intrusos, cifrado de extremo a extremo y auditorías.",
          img: "/img/card_security.jpg"
        },
        {
          id: "data",
          tag: "Analítica",
          title: "Data Analytics",
          description: "Dashboards en tiempo real, pipelines de datos y modelos de machine learning.",
          img: "/img/card_analytics.jpg"
        }
      ]);
    }
    res.json(services);
  } catch (error) {
    console.error("Error al obtener servicios:", error);
    res.status(500).json({ error: "Error al consultar servicios" });
  }
});

// POST /services - Agregar nuevo servicio al catálogo
router.post("/", async (req, res) => {
  try {
    const { tag, title, description, img } = req.body;
    const newService = await Service.create({ tag, title, description, img });
    res.status(201).json(newService);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
