// BACKEND/src/models/Coupon.model.js
// Modelo para crear y gestionar cupones de descuento

import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    discountPercent: {
      type: Number,
      required: true,
      min: 1,
      max: 90, // límite para evitar abusos
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    maxUses: {
      type: Number,
      default: 1,
    },

    usedCount: {
      type: Number,
      default: 0,
    },

    expiresAt: {
      type: Date,
    },

    createdBy: {
      // Administrador que creó el cupón
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

const Coupon = mongoose.model("Coupon", couponSchema);
export default Coupon;
