
const authService = require("../services/authService");

// Registrar usuario
const register = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        const usuario = await authService.registerUser(
            nombre,
            email,
            password
        );

        res.status(201).json({
            mensaje: "Usuario registrado correctamente.",
            usuario
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};

// Verificar correo
const verificarEmail = async (req, res) => {
    try {
        const { token } = req.params;

        const resultado = await authService.verificarEmail(token);

        res.status(200).json(resultado);

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};

// Iniciar sesión
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const resultado = await authService.loginUser(
            email,
            password
        );

        res.status(200).json({
            mensaje: "Inicio de sesión exitoso",
            ...resultado
        });

    } catch (error) {
        res.status(401).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    register,
    verificarEmail,
    login
};
