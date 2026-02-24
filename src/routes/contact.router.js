// =====================================================
// 📩 CONTACT ROUTER — TPF FINAL
// -----------------------------------------------------
// - Ruta pública
// - La lógica vive en el controller
// =====================================================

import { Router } from "express";
import { contactController } from "../controllers/contact.controller.js";

const contactRouter = Router();

// =====================================================
// POST /api/contact
// Enviar mensaje desde formulario de contacto
// =====================================================
contactRouter.post("/", contactController);

// =====================================================
// 📦 EXPORT
// =====================================================
export default contactRouter;
