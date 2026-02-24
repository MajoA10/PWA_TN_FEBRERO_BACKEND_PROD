// BACKEND/src/repositories/order.repository.js
// =====================================================
// 📦 ORDER REPOSITORY
// -----------------------------------------------------
// Maneja todas las operaciones de base de datos
// relacionadas con las órdenes de compra.
// =====================================================

import Order from "../models/Order.model.js";
import { ServerError } from "../utils/error.utils.js";

class OrderRepository {
  // ===================================================
  // 🧾 Crear una nueva orden
  // ===================================================
  async createOrder(orderData) {
    if (!orderData) {
      throw new ServerError("Order data is required", 400);
    }

    const newOrder = await Order.create(orderData);
    return newOrder;
  }

  // ===================================================
  // 📜 Obtener todas las órdenes de un usuario
  // (ordenadas de la más reciente a la más antigua)
  // ===================================================
  async getOrdersByUser(user_id) {
    return await Order.find({ user: user_id })
      .populate("items.product", "name price image")
      .sort({ createdAt: -1 });
  }

  // ===================================================
  // 🔎 Obtener una orden por ID
  // ===================================================
  async getOrderById(order_id) {
    const order = await Order.findById(order_id)
      .populate("user", "email username")
      .populate("items.product", "name price image");

    if (!order) {
      throw new ServerError("Order not found", 404);
    }

    return order;
  }
}

const orderRepository = new OrderRepository();
export default orderRepository;
