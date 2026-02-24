// BACKEND/src/repositories/products.repository.js
// =====================================================
// 🗂️ PRODUCT REPOSITORY — TPF FINAL (NOTA 10)
// -----------------------------------------------------
// Maneja todas las operaciones de base de datos
// relacionadas con los productos.
// =====================================================

import Product from "../models/Product.model.js";
import { ServerError } from "../utils/error.utils.js";

class ProductRepository {

  // ===================================================
  // 📦 Obtener todos los productos visibles
  // (solo productos activos)
  // ===================================================
  async getProducts() {
    const products = await Product.find({ isActive: true })
      .populate("createdBy", "username email role")
      .lean();

    return products;
  }

  // ===================================================
  // 🔎 Obtener un producto por ID
  // ===================================================
  async getProductById(product_id) {
    const product = await Product.findById(product_id)
      .populate("createdBy", "username email role")
      .lean();

    if (!product) {
      throw new ServerError("Producto no encontrado", 404);
    }

    if (!product.isActive) {
      throw new ServerError("Producto no disponible", 403);
    }

    return product;
  }

  // ===================================================
  // 🧱 Crear un nuevo producto
  // ===================================================
  async createProduct(product_data) {
    const newProduct = await Product.create(product_data);
    return newProduct;
  }

  // ===================================================
  // ✏️ Actualizar producto por ID
  // (el control de permisos se hace en el controller)
  // ===================================================
  async updateProductById(product_id, update_data) {
    const updatedProduct = await Product.findByIdAndUpdate(
      product_id,
      update_data,
      { new: true }
    );

    if (!updatedProduct) {
      throw new ServerError("Producto no encontrado", 404);
    }

    return updatedProduct;
  }

  // ===================================================
  // 🚫 Desactivar producto (soft delete)
  // No se borra de la DB, solo se oculta
  // ===================================================
  async disableProductById(product_id) {
    const product = await Product.findById(product_id);

    if (!product) {
      throw new ServerError("Producto no encontrado", 404);
    }

    product.isActive = false;
    await product.save();

    return product;
  }

  // ===================================================
  // ❌ Eliminar producto definitivamente (opcional)
  // Solo si el profesor lo exige explícitamente
  // ===================================================
  async deleteProductById(product_id) {
    const deletedProduct = await Product.findByIdAndDelete(product_id);

    if (!deletedProduct) {
      throw new ServerError("Producto no encontrado", 404);
    }

    return deletedProduct;
  }
}

// =====================================================
// 📦 Exportar instancia única
// =====================================================
const productRepository = new ProductRepository();
export default productRepository;
