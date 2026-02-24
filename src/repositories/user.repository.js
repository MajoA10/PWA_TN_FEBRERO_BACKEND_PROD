// BACKEND/src/repositories/user.repository.js
// =====================================================
// 🗂️ USER REPOSITORY — TPF FINAL (NOTA 10)
// -----------------------------------------------------
// Maneja todas las operaciones de base de datos
// relacionadas con usuarios.
// =====================================================

import User from "../models/User.model.js";
import { ServerError } from "../utils/error.utils.js";

class UserRepository {

  // ===================================================
  // 🔎 Obtener todos los usuarios
  // ===================================================
  async findAll() {
    return await User.find();
  }

  // ===================================================
  // 🔎 Buscar usuario por email
  // ===================================================
  async findUserByEmail(email) {
    if (!email) {
      throw new ServerError("Email requerido", 400);
    }

    const user = await User.findOne({ email });

    if (!user) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    return user;
  }

  // ===================================================
  // 🧾 Crear nuevo usuario
  // ===================================================
  async create(userData) {
    const userExists = await User.findOne({ email: userData.email });

    if (userExists) {
      throw new ServerError("El email ya está registrado", 400);
    }

    return await User.create(userData);
  }

  // ===================================================
  // ❌ Eliminar usuario por email
  // ===================================================
  async deleteByEmail(email) {
    const user = await User.findOneAndDelete({ email });

    if (!user) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    return user;
  }

  // ===================================================
  // ✏️ Actualizar username por email
  // ===================================================
  async updateUsernameByEmail(email, username) {
    const user = await User.findOneAndUpdate(
      { email },
      { username },
      { new: true }
    );

    if (!user) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    return user;
  }

  // ===================================================
  // 🧭 Actualizar rol por email
  // ===================================================
  async updateRoleByEmail(email, role) {
    const user = await User.findOneAndUpdate(
      { email },
      { role },
      { new: true }
    );

    if (!user) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    return user;
  }

  // ===================================================
  // 🔄 Activar / desactivar usuario
  // ===================================================
  async updateActiveByEmail(email, active) {
    const user = await User.findOneAndUpdate(
      { email },
      { active },
      { new: true }
    );

    if (!user) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    return user;
  }

  // ===================================================
  // 👑 Aprobar administrador
  // ===================================================
  async approveAdminByEmail(email) {
    const user = await User.findOne({ email });

    if (!user) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    if (user.role !== "administrador") {
      throw new ServerError("El usuario no es administrador", 400);
    }

    user.isApproved = true;
    await user.save();

    return user;
  }

  // ===================================================
  // 🛠️ Actualizar campos genéricos por email
  // ===================================================
  async updateByEmail(email, updateData) {
    const user = await User.findOneAndUpdate(
      { email },
      updateData,
      { new: true }
    );

    if (!user) {
      throw new ServerError("Usuario no encontrado", 404);
    }

    return user;
  }
}

// =====================================================
// 📦 Exportar instancia del repositorio
// =====================================================
const userRepository = new UserRepository();
export default userRepository;
