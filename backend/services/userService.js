
const User = require("../models/User");
const Food = require("../models/Food");
const Category = require("../models/Category");
const mongoose = require("mongoose");

const validarId = (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw new Error("ID inválido");
    }
};

// Obtener todos los usuarios
const obtenerUsuarios = async () => {
    return await User.find()
        .select("-password -tokenVerificacion");
};

// Obtener un usuario por ID
const obtenerUsuario = async (id) => {
    validarId(id);

    const usuario = await User.findById(id)
        .select("-password -tokenVerificacion");

    if (!usuario) {
        throw new Error("Usuario no encontrado");
    }

    return usuario;
};

// Actualizar usuario
const actualizarUsuario = async (id, datos) => {
    validarId(id);

    const { nombre, email } = datos;

    if (typeof nombre !== "string" || !nombre.trim()) {
        throw new Error("El nombre es obligatorio");
    }

    if (
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
        throw new Error("El correo electrónico no es válido");
    }

    const emailNormalizado = email.trim().toLowerCase();

    const existente = await User.findOne({
        email: emailNormalizado,
        _id: { $ne: id }
    });

    if (existente) {
        throw new Error("El correo ya está registrado");
    }

    const usuario = await User.findByIdAndUpdate(
        id,
        {
            nombre: nombre.trim(),
            email: emailNormalizado
        },
        {
            new: true,
            runValidators: true
        }
    ).select("-password -tokenVerificacion");

    if (!usuario) {
        throw new Error("Usuario no encontrado");
    }

    return usuario;
};

// Eliminar usuario
const eliminarUsuario = async (id) => {
    validarId(id);

    const usuario = await User.findById(id);

    if (!usuario) {
        throw new Error("Usuario no encontrado");
    }

    if (usuario.rol === "admin") {
        throw new Error("No se puede eliminar un administrador");
    }

    const tieneAlimentos = await Food.exists({ usuario: id });
    const tieneCategorias = await Category.exists({ usuario: id });

    if (tieneAlimentos || tieneCategorias) {
        throw new Error(
            "El usuario tiene alimentos o categorías asociados"
        );
    }

    await User.findByIdAndDelete(id);

    return {
        mensaje: "Usuario eliminado correctamente"
    };
};

module.exports = {
    obtenerUsuarios,
    obtenerUsuario,
    actualizarUsuario,
    eliminarUsuario
};
