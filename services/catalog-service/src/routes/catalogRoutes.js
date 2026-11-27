import { Router } from "express";
import Service from "../models/Service.js";

const router = Router();

// GET /services - Obtener conceptos dinámicos guardados en MongoDB
router.get("/", async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json(services);
  } catch (error) {
    console.error("Error al obtener servicios de MongoDB:", error);
    res.status(500).json({ error: "Error al consultar servicios" });
  }
});

// POST /services - Agregar nuevo concepto a MongoDB
router.post("/", async (req, res) => {
  try {
    const { tag, title, description, img = "" } = req.body;
    const newService = await Service.create({
      tag,
      title,
      description,
      img: typeof img === "string" ? img.trim() : ""
    });
    res.status(201).json(newService);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /services/:id - Eliminar concepto por ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Concepto no encontrado en MongoDB" });
    }
    res.json({ success: true, message: "Concepto eliminado de MongoDB", data: deleted });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /services/delete/:id - Endpoint alternativo de eliminación para máxima compatibilidad
router.post("/delete/:id", async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Concepto no encontrado en MongoDB" });
    }
    res.json({ success: true, message: "Concepto eliminado de MongoDB", data: deleted });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
