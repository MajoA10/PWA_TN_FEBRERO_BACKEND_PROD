// BACKEND/src/routes/order.router.js
// =====================================================
// 🧾 ORDER ROUTER
// -----------------------------------------------------
// Rutas para gestión de pedidos (órdenes de compra)
// Todas las rutas requieren autenticación JWT
// =====================================================

import { Router } from "express";
import {
  createOrderController,
  getMyOrdersController,
} from "../controllers/order.controller.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const orderRouter = Router();

// =====================================================
// 🟢 Crear una nueva orden de compra
// POST /api/orders
// =====================================================
orderRouter.post(
  "/",
  authMiddleware,
  createOrderController
);

// =====================================================
// 📜 Obtener historial de pedidos del usuario logueado
// GET /api/orders/my
// =====================================================
orderRouter.get(
  "/my",
  authMiddleware,
  getMyOrdersController
);

// =====================================================
// 📦 Exportar router
// =====================================================
export default orderRouter;
