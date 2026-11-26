import { Router } from "express";
import Contact from "../models/Contact.js";

const router = Router();

// POST /contacts - Guardar nuevo contacto
router.post("/", async (req, res) => {
  try {
    const { name, email, service, message } = req.body;
    const newContact = await Contact.create({ name, email, service, message });
    res.status(201).json({
      success: true,
      message: "Contacto registrado exitosamente",
      data: newContact
    });
  } catch (error) {
    console.error("Error al guardar contacto:", error);
    res.status(400).json({
      success: false,
      error: error.message || "Error al procesar la solicitud"
    });
  }
});

// GET /contacts - Obtener lista de contactos
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error("Error al obtener contactos:", error);
    res.status(500).json({ error: "Error interno del microservicio" });
  }
});

export default router;
