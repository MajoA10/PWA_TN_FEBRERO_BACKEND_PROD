// BACKEND/src/controllers/users.controller.js
// =====================================================
// 👤 CONTROLADORES DE USUARIOS — TPF FINAL (NOTA 10)
// =====================================================

import bcrypt from "bcrypt";
import UserRepository from "../repositories/user.repository.js";
import { ServerError } from "../utils/error.utils.js";

// Roles válidos en el sistema
const validRoles = ["administrador", "empleada", "distribuidora", "cliente"];

// =====================================================
// 🧩 Sanitizar usuario antes de enviarlo al frontend
// (Nunca devolver password ni datos sensibles)
// =====================================================
const safeUserResponse = (user) => ({
  _id: user._id,
  username: user.username,
  email: user.email,
  role: user.role,
  verified: user.verified,
  active: user.active,
  isApproved: user.isApproved ?? false,
  firstTimeDiscount: user.firstTimeDiscount ?? false,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

// =====================================================
// 📋 LISTAR TODOS LOS USUARIOS (solo administradores)
// =====================================================
export const getAllUsersController = async (req, res) => {
  try {
    const users = await UserRepository.findAll();

    return res.status(200).json({
      ok: true,
      message: "Usuarios encontrados",
      data: users.map(safeUserResponse),
    });
  } catch (error) {
    return handleControllerError(res, error, "getAllUsersController");
  }
};

// =====================================================
// 🧾 CREAR USUARIO (uso administrativo)
// =====================================================
export const createUserController = async (req, res) => {
  try {
    let { username, email, password, role = "cliente" } = req.body;

    if (!username) throw new ServerError("El nombre de usuario es obligatorio", 400);
    if (!email) throw new ServerError("El email es obligatorio", 400);
    if (!password) throw new ServerError("La contraseña es obligatoria", 400);

    if (!validRoles.includes(role)) {
      throw new ServerError(
        `Rol inválido. Roles permitidos: ${validRoles.join(", ")}`,
        400
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = await UserRepository.create({
      username,
      email,
      password: passwordHash,
      verified: true,
      verification_token: "TPF",
      role,
      active: true,
    });

    return res.status(201).json({
      ok: true,
      message: "Usuario creado correctamente",
      data: safeUserResponse(newUser),
    });
  } catch (error) {
    return handleControllerError(res, error, "createUserController");
  }
};

// =====================================================
// ❌ ELIMINAR USUARIO POR EMAIL
// =====================================================
export const deleteUserByEmailController = async (req, res) => {
  try {
    const { email } = req.params;

    if (!email) throw new ServerError("El email es obligatorio", 400);

    await UserRepository.deleteByEmail(email);

    return res.status(200).json({
      ok: true,
      message: "Usuario eliminado correctamente",
    });
  } catch (error) {
    return handleControllerError(res, error, "deleteUserByEmailController");
  }
};

// =====================================================
// ✏️ ACTUALIZAR USERNAME POR EMAIL
// =====================================================
export const updateUsernameByEmailController = async (req, res) => {
  try {
    const { email } = req.params;
    const { username } = req.body;

    if (!email) throw new ServerError("El email es obligatorio", 400);
    if (!username)
      throw new ServerError("El nuevo nombre de usuario es obligatorio", 400);

    const updatedUser = await UserRepository.updateUsernameByEmail(
      email,
      username
    );

    return res.status(200).json({
      ok: true,
      message: "Nombre de usuario actualizado correctamente",
      data: safeUserResponse(updatedUser),
    });
  } catch (error) {
    return handleControllerError(res, error, "updateUsernameByEmailController");
  }
};

// =====================================================
// 🧭 ACTUALIZAR ROL POR EMAIL (solo administradores)
// =====================================================
export const updateRoleByEmailController = async (req, res) => {
  try {
    const { email } = req.params;
    const { role } = req.body;

    if (!email) throw new ServerError("El email es obligatorio", 400);
    if (!role) throw new ServerError("El rol es obligatorio", 400);

    if (!validRoles.includes(role)) {
      throw new ServerError(
        `Rol inválido. Roles permitidos: ${validRoles.join(", ")}`,
        400
      );
    }

    const updatedUser = await UserRepository.updateRoleByEmail(email, role);

    return res.status(200).json({
      ok: true,
      message: "Rol actualizado correctamente",
      data: safeUserResponse(updatedUser),
    });
  } catch (error) {
    return handleControllerError(res, error, "updateRoleByEmailController");
  }
};

// =====================================================
// 🔄 ACTIVAR / DESACTIVAR USUARIO
// =====================================================
export const updateActiveByEmailController = async (req, res) => {
  try {
    const { email } = req.params;
    const { active } = req.body;

    if (!email) throw new ServerError("El email es obligatorio", 400);
    if (typeof active !== "boolean") {
      throw new ServerError("El campo 'active' debe ser booleano", 400);
    }

    const updatedUser = await UserRepository.updateActiveByEmail(email, active);

    return res.status(200).json({
      ok: true,
      message: `Usuario ${active ? "activado" : "desactivado"} correctamente`,
      data: safeUserResponse(updatedUser),
    });
  } catch (error) {
    return handleControllerError(res, error, "updateActiveByEmailController");
  }
};

// =====================================================
// 👑 APROBAR ADMINISTRADOR
// =====================================================
export const approveAdminController = async (req, res) => {
  try {
    const { email } = req.params;

    if (!email) throw new ServerError("El email es obligatorio", 400);

    const user = await UserRepository.approveAdminByEmail(email);

    return res.status(200).json({
      ok: true,
      message: "Administrador aprobado correctamente",
      data: safeUserResponse(user),
    });
  } catch (error) {
    return handleControllerError(res, error, "approveAdminController");
  }
};

// =====================================================
// 🎁 DESACTIVAR BENEFICIO DE PRIMERA COMPRA
// =====================================================
export const disableFirstTimeDiscountController = async (req, res) => {
  try {
    const { email } = req.user;

    const user = await UserRepository.updateByEmail(email, {
      firstTimeDiscount: false,
    });

    return res.status(200).json({
      ok: true,
      message: "Beneficio de primera compra desactivado",
      data: safeUserResponse(user),
    });
  } catch (error) {
    return handleControllerError(res, error, "disableFirstTimeDiscountController");
  }
};

// =====================================================
// 🎁 CONSULTAR BENEFICIO DE PRIMERA COMPRA
// =====================================================
export const getBeneficioController = async (req, res) => {
  try {
    const { email } = req.user;

    const user = await UserRepository.findUserByEmail(email);

    return res.status(200).json({
      ok: true,
      tieneBeneficio: user.firstTimeDiscount === true,
    });
  } catch (error) {
    return handleControllerError(res, error, "getBeneficioController");
  }
};

// =====================================================
// 🛠️ MANEJO CENTRALIZADO DE ERRORES
// =====================================================
const handleControllerError = (res, error, controllerName) => {
  console.error(`❌ Error en ${controllerName}:`, error);

  return res.status(error.status || 500).json({
    ok: false,
    message: error.message || "Error interno del servidor",
  });
};
