// BACKEND/src/routes/coupon.router.js
// =====================================================
// 🎟️ COUPON ROUTER
// -----------------------------------------------------
// Gestión de cupones de descuento
// =====================================================

import { Router } from "express";
import {
  createCouponController,
  validateCouponController,
  getAllCouponsController,
} from "../controllers/coupon.controller.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { adminOnlyMiddleware } from "../middlewares/adminOnlyMiddleware.js";

const couponRouter = Router();

// =====================================================
// 🟢 Crear cupón (solo administradores)
// POST /api/coupons
// =====================================================
couponRouter.post(
  "/",
  authMiddleware,
  adminOnlyMiddleware,
  createCouponController
);

// =====================================================
// 🔎 Validar cupón (checkout)
// POST /api/coupons/validate
// =====================================================
couponRouter.post(
  "/validate",
  authMiddleware,
  validateCouponController
);

// =====================================================
// 📜 Listar todos los cupones (admin)
// GET /api/coupons
// =====================================================
couponRouter.get(
  "/",
  authMiddleware,
  adminOnlyMiddleware,
  getAllCouponsController
);

export default couponRouter;
