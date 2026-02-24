// BACKEND/src/models/Order.model.js
// =====================================================
// 🧾 MODELO DE ORDEN / COMPRA
// -----------------------------------------------------
// Representa una compra realizada por un cliente.
// Incluye:
// - usuario que compra
// - productos (sin variantes)
// - descuentos (primera compra o cupón)
// - estado de la compra
// - método de pago
// =====================================================

import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    // --------------------------------------------------
    // 👤 USUARIO QUE REALIZA LA COMPRA
    // --------------------------------------------------
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // --------------------------------------------------
    // 🛒 PRODUCTOS COMPRADOS
    // (snapshot del producto al momento de la compra)
    // --------------------------------------------------
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        name: {
          type: String,
          required: true,
        },

        price: {
          type: Number,
          required: true,
          min: 0,
        },

        image: {
          type: String,
          default: "",
        },
      },
    ],

    // --------------------------------------------------
    // 💰 TOTALES
    // --------------------------------------------------
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },

    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    total: {
      type: Number,
      required: true,
      min: 0,
    },

    // --------------------------------------------------
    // 🎁 DESCUENTOS
    // --------------------------------------------------
    firstPurchaseDiscountApplied: {
      type: Boolean,
      default: false,
    },

    couponCode: {
      type: String,
      default: null,
    },

    // --------------------------------------------------
    // 💳 MÉTODO DE PAGO
    // --------------------------------------------------
    paymentMethod: {
      type: String,
      enum: ["mercadopago", "transferencia", "acordar"],
      default: "acordar",
    },

    // --------------------------------------------------
    // 📦 ESTADO DE LA ORDEN
    // --------------------------------------------------
    status: {
      type: String,
      enum: ["pending", "paid", "cancelled"],
      default: "pending",
    },
  },
  {
    timestamps: true, // createdAt y updatedAt automáticos
  }
);

// =====================================================
// 📦 EXPORT DEL MODELO
// =====================================================
const Order = mongoose.model("Order", orderSchema);
export default Order;
