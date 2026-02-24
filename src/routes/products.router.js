// BACKEND/src/routes/products.router.js
// =====================================================
// 🛒 PRODUCTS ROUTER — TPF FINAL (NOTA 10)
// -----------------------------------------------------
// Reglas:
// - Ver productos: público
// - Crear / editar / eliminar: proveedor o administrador
// - Permisos finos se validan en middlewares / controller
// =====================================================

import { Router } from "express";
import {
  getAllProductsController,
  getProductByIdController,
  createProductController,
  updateProductController,
  deleteProductController,
} from "../controllers/products.controller.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import providerOrAdminMiddleware from "../middlewares/providerOrAdminMiddleware.js";

const productsRouter = Router();

// =====================================================
// 🌐 RUTAS PÚBLICAS
// =====================================================

// Obtener todos los productos
productsRouter.get("/", getAllProductsController);

// Obtener producto por ID
productsRouter.get("/:product_id", getProductByIdController);

// =====================================================
// 🔐 RUTAS PROTEGIDAS
// =====================================================

// Crear producto (proveedor o administrador)
productsRouter.post(
  "/",
  authMiddleware,
  providerOrAdminMiddleware,
  createProductController
);

// Actualizar producto
productsRouter.put(
  "/:product_id",
  authMiddleware,
  providerOrAdminMiddleware,
  updateProductController
);

// Eliminar producto
productsRouter.delete(
  "/:product_id",
  authMiddleware,
  providerOrAdminMiddleware,
  deleteProductController
);

// =====================================================
// 📦 EXPORT
// =====================================================
export default productsRouter;
