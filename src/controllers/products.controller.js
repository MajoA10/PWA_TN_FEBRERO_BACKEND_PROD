// BACKEND/src/controllers/products.controller.js
// =====================================================
// 🛒 PRODUCT CONTROLLERS — TPF FINAL (NOTA 10)
// =====================================================

import Product from "../models/Product.model.js";
import mongoose from "mongoose";
import { ServerError } from "../utils/error.utils.js";

// =====================================================
// 🌐 Obtener todos los productos (PÚBLICO)
// =====================================================
export const getAllProductsController = async (req, res) => {
  try {
    const products = await Product.find().lean();

    return res.status(200).json({
      ok: true,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Error al obtener productos",
    });
  }
};

// =====================================================
// 🌐 Obtener producto por ID (PÚBLICO)
// =====================================================
export const getProductByIdController = async (req, res) => {
  try {
    const { product_id } = req.params;

    if (!mongoose.isValidObjectId(product_id)) {
      throw new ServerError("ID de producto inválido", 400);
    }

    const product = await Product.findById(product_id).lean();

    if (!product) {
      throw new ServerError("Producto no encontrado", 404);
    }

    return res.status(200).json({
      ok: true,
      product,
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error interno del servidor",
    });
  }
};

// =====================================================
// 🔐 Crear producto (PROVEEDOR o ADMIN)
// =====================================================
export const createProductController = async (req, res) => {
  try {
    const { name, description, price, image, category } = req.body;

    if (!name || !description || !price) {
      throw new ServerError("Faltan datos obligatorios", 400);
    }

    const newProduct = await Product.create({
      name,
      description,
      price,
      image: image || "",
      category: category || "",
      createdBy: req.user._id,
    });

    return res.status(201).json({
      ok: true,
      message: "Producto creado correctamente",
      product: newProduct,
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error al crear producto",
    });
  }
};

// =====================================================
// 🔐 Actualizar producto (PROVEEDOR o ADMIN)
// =====================================================
export const updateProductController = async (req, res) => {
  try {
    const { product_id } = req.params;

    if (!mongoose.isValidObjectId(product_id)) {
      throw new ServerError("ID inválido", 400);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      product_id,
      req.body,
      { new: true }
    );

    if (!updatedProduct) {
      throw new ServerError("Producto no encontrado", 404);
    }

    return res.status(200).json({
      ok: true,
      message: "Producto actualizado correctamente",
      product: updatedProduct,
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error al actualizar producto",
    });
  }
};

// =====================================================
// 🔐 Eliminar producto (PROVEEDOR o ADMIN)
// =====================================================
export const deleteProductController = async (req, res) => {
  try {
    const { product_id } = req.params;

    if (!mongoose.isValidObjectId(product_id)) {
      throw new ServerError("ID inválido", 400);
    }

    const deletedProduct = await Product.findByIdAndDelete(product_id);

    if (!deletedProduct) {
      throw new ServerError("Producto no encontrado", 404);
    }

    return res.status(200).json({
      ok: true,
      message: "Producto eliminado correctamente",
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      ok: false,
      message: error.message || "Error al eliminar producto",
    });
  }
};
