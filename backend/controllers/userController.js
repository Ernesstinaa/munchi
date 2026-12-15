
const userService = require("../services/userService");

const responderError = (res, error) => {
    const estado = error.message === "Usuario no encontrado"
        ? 404
        : 400;

    res.status(estado).json({
        mensaje: error.message
    });
};

// Listar usuarios
const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await userService.obtenerUsuarios();
        res.status(200).json(usuarios);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener los usuarios"
        });
    }
};

// Obtener usuario
const obtenerUsuario = async (req, res) => {
    try {
        const usuario = await userService.obtenerUsuario(
            req.params.id
        );

        res.status(200).json(usuario);

    } catch (error) {
        responderError(res, error);
    }
};

// Actualizar usuario
const actualizarUsuario = async (req, res) => {
    try {
        const usuario = await userService.actualizarUsuario(
            req.params.id,
            req.body
        );

        res.status(200).json(usuario);

    } catch (error) {
        responderError(res, error);
    }
};

// Eliminar usuario
const eliminarUsuario = async (req, res) => {
    try {
        const resultado = await userService.eliminarUsuario(
            req.params.id
        );

        res.status(200).json(resultado);

    } catch (error) {
        responderError(res, error);
    }
};

module.exports = {
    obtenerUsuarios,
    obtenerUsuario,
    actualizarUsuario,
    eliminarUsuario
};
