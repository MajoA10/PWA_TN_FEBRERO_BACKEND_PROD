// BACKEND/src/controllers/order.controller.js
// =====================================================
// 🧾 ORDER CONTROLLER
// -----------------------------------------------------
// Maneja:
// - Creación de órdenes de compra
// - Consulta del historial del usuario
// =====================================================

import orderRepository from "../repositories/order.repository.js";
import userRepository from "../repositories/user.repository.js";
import { ServerError } from "../utils/error.utils.js";

// =====================================================
// 🟢 Crear una orden (confirmación de compra)
// =====================================================
export const createOrderController = async (req, res) => {
  try {
    const userId = req.user._id;
    const { items, total, discountCode } = req.body;

    // Validaciones básicas
    if (!items || !Array.isArray(items) || items.length === 0) {
      throw new ServerError("El carrito está vacío", 400);
    }

    if (!total || total <= 0) {
      throw new ServerError("El total de la orden es inválido", 400);
    }

    // Buscar usuario en DB
    const user = await userRepository.findUserById(userId);

    if (!user) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    // Verificar beneficio de primera compra
    const hasFirstPurchaseDiscount = user.firstTimeDiscount === true;

    // Crear orden
    const newOrder = await orderRepository.createOrder({
      user: user._id,
      items,
      total,
      appliedDiscount: hasFirstPurchaseDiscount,
      discountCodeUsed: discountCode || null,
      status: "paid",
    });

    // Desactivar descuento de primera compra
    if (hasFirstPurchaseDiscount) {
      user.firstTimeDiscount = false;
      await user.save();
    }

    return res.status(201).json({
      ok: true,
      status: 201,
      message: "Pedido creado correctamente",
      data: {
        order: newOrder,
      },
    });

  } catch (error) {
    console.error("Error en createOrderController:", error);

    return res.status(error.status || 500).json({
      ok: false,
      status: error.status || 500,
      message: error.message || "Error interno del servidor",
    });
  }
};

// =====================================================
// 📜 Obtener historial de pedidos del usuario logueado
// =====================================================
export const getMyOrdersController = async (req, res) => {
  try {
    const userId = req.user._id;

    const orders = await orderRepository.getOrdersByUser(userId);

    return res.status(200).json({
      ok: true,
      status: 200,
      data: {
        orders,
      },
    });

  } catch (error) {
    console.error("Error en getMyOrdersController:", error);

    return res.status(500).json({
      ok: false,
      status: 500,
      message: "Error interno al obtener los pedidos",
    });
  }
};
