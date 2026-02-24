// BACKEND/src/controllers/coupon.controller.js
// =====================================================
// 🎟️ COUPON CONTROLLER
// -----------------------------------------------------
// Crear, validar y listar cupones
// =====================================================

import CouponRepository from "../repositories/coupon.repository.js";
import { ServerError } from "../utils/error.utils.js";

// =====================================================
// 🟢 Crear cupón (solo administrador)
// =====================================================
export const createCouponController = async (req, res) => {
  try {
    const { code, discountPercent, maxUses, expiresAt } = req.body;

    if (!code || !discountPercent) {
      throw new ServerError("Código y porcentaje son obligatorios", 400);
    }

    const newCoupon = await CouponRepository.createCoupon({
      code,
      discountPercent,
      maxUses,
      expiresAt,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      ok: true,
      message: "Cupón creado correctamente",
      coupon: newCoupon,
    });

  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error interno del servidor",
    });
  }
};

// =====================================================
// 🔎 Validar cupón (checkout)
// =====================================================
export const validateCouponController = async (req, res) => {
  try {
    const { code } = req.body;

    const coupon = await CouponRepository.findByCode(code);

    if (!coupon || !coupon.isActive) {
      throw new ServerError("Cupón inválido o inactivo", 400);
    }

    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      throw new ServerError("El cupón está vencido", 400);
    }

    if (coupon.usedCount >= coupon.maxUses) {
      throw new ServerError("El cupón ya fue utilizado", 400);
    }

    return res.json({
      ok: true,
      discountPercent: coupon.discountPercent,
      message: "Cupón válido",
    });

  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error al validar cupón",
    });
  }
};

// =====================================================
// 📜 Listar cupones (admin)
// =====================================================
export const getAllCouponsController = async (req, res) => {
  try {
    const coupons = await CouponRepository.getAllCoupons();

    return res.json({
      ok: true,
      coupons,
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Error al obtener cupones",
    });
  }
};
