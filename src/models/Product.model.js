// BACKEND/src/models/Product.model.js
// =======================================================
// 🛒 PRODUCT MODEL — TPF FINAL (NOTA 10)
// -------------------------------------------------------
// - Productos únicos (sin variantes)
// - Visible automáticamente en la web al crearse
// - Permite 1 o varias imágenes
// - Asociado al usuario creador (proveedor o administrador)
// =======================================================

import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    // ---------------------------------------------------
    // 🏷️ Nombre del producto
    // ---------------------------------------------------
    name: {
      type: String,
      required: [true, "El nombre del producto es obligatorio"],
      trim: true,
      minlength: 3,
    },

    // ---------------------------------------------------
    // 📝 Descripción del producto
    // ---------------------------------------------------
    description: {
      type: String,
      required: [true, "La descripción es obligatoria"],
      trim: true,
    },

    // ---------------------------------------------------
    // 💲 Precio del producto
    // ---------------------------------------------------
    price: {
      type: Number,
      required: [true, "El precio es obligatorio"],
      min: [0, "El precio no puede ser negativo"],
    },

    // ---------------------------------------------------
    // 🖼️ Imágenes del producto
    // - Puede ser una o varias imágenes
    // - URLs locales o Cloudinary
    // ---------------------------------------------------
    images: {
      type: [String],
      default: [],
    },

    // ---------------------------------------------------
    // 🗂️ Categoría (ej: cuadros, muebles, iluminación)
    // ---------------------------------------------------
    category: {
      type: String,
      trim: true,
      default: "",
    },

    // ---------------------------------------------------
    // 👤 Usuario creador del producto
    // - Proveedor o administrador
    // - Se usa para permisos de edición/borrado
    // ---------------------------------------------------
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ---------------------------------------------------
    // 👁️ Visibilidad del producto
    // - Permite ocultarlo sin borrarlo
    // ---------------------------------------------------
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    // createdAt y updatedAt automáticos
    timestamps: true,
  }
);

// =======================================================
// 📦 Exportar modelo
// =======================================================
const Product = mongoose.model("Product", productSchema);
export default Product;
