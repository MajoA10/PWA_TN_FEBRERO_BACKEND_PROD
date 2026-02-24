// BACKEND/src/repositories/coupon.repository.js
// =====================================================
// 🎟️ COUPON REPOSITORY
// -----------------------------------------------------
// Acceso a base de datos para cupones de descuento
// =====================================================

import Coupon from "../models/Coupon.model.js";
import { ServerError } from "../utils/error.utils.js";

class CouponRepository {

  // Crear un nuevo cupón
  async createCoupon(couponData) {
    const existing = await Coupon.findOne({ code: couponData.code });

    if (existing) {
      throw new ServerError("El código de cupón ya existe", 400);
    }

    return await Coupon.create(couponData);
  }

  // Buscar cupón por código
  async findByCode(code) {
    return await Coupon.findOne({ code: code.toUpperCase() });
  }

  // Listar todos los cupones (admin)
  async getAllCoupons() {
    return await Coupon.find().sort({ createdAt: -1 });
  }

  // Marcar uso del cupón
  async incrementUsage(coupon) {
    if (coupon.usedCount >= coupon.maxUses) {
      throw new ServerError("El cupón ya alcanzó el máximo de usos", 400);
    }

    coupon.usedCount += 1;
    await coupon.save();
  }
}

export default new CouponRepository();
