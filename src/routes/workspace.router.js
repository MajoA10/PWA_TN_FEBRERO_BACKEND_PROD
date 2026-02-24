// BACKEND/src/routes/workspace.router.js
// =====================================================
// Rutas para gestión de Workspaces
// Requieren JWT y permisos de administrador
// =====================================================

import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";

import {
    createWorkspaceController,
    inviteUserToWorkspaceController,
} from "../controllers/workspace.controller.js";

const workspace_router = Router();

// =====================================================
// 🧱 Middleware: solo administradors pueden acceder
// -----------------------------------------------------
// Este middleware se ejecuta luego de authMiddleware,
// por lo que req.user ya contiene la info del usuario.
// =====================================================
const adminOnly = (req, res, next) => {
    try {
        if (req.user?.role !== "administrador") {
            console.warn(
                `🚫 Acceso denegado. Usuario sin permisos: ${req.user?.email}`
            );

            return res.status(403).json({
                ok: false,
                status: 403,
                message: "Acceso restringido. Solo las administradors pueden realizar esta acción.",
            });
        }

        next();

    } catch (error) {
        console.error("Error en middleware adminOnly:", error);
        return res.status(500).json({
            ok: false,
            status: 500,
            message: "Internal server error",
        });
    }
};

// =====================================================
// 🧩 Crear un nuevo workspace
// POST /api/workspaces
// Solo administradors
// =====================================================
workspace_router.post(
    "/",
    authMiddleware,   // Verifica JWT
    adminOnly,         // Verifica rol administrador
    createWorkspaceController
);

// =====================================================
// ✉️ Invitar usuario a un workspace
// POST /api/workspaces/:workspace_id/invite/:invited_id
// Solo administradors
// =====================================================
workspace_router.post(
    "/:workspace_id/invite/:invited_id",
    authMiddleware,
    adminOnly,
    inviteUserToWorkspaceController
);

// =====================================================
// 📦 Exportar router
// =====================================================
export default workspace_router;
