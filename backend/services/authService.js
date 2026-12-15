
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Registrar usuario
const registerUser = async (nombre, email, password) => {
    if (
        typeof nombre !== "string" ||
        !nombre.trim() ||
        typeof email !== "string" ||
        !email.trim() ||
        typeof password !== "string" ||
        password.length < 6
    ) {
        throw new Error("Completá todos los campos. La contraseña debe tener al menos 6 caracteres.");
    }

    nombre = nombre.trim();
    email = email.trim().toLowerCase();

    const usuarioExistente = await User.findOne({ email });

    if (usuarioExistente) {
        throw new Error("El correo electrónico ya está registrado");
    }

    const passwordEncriptada = await bcrypt.hash(password, 10);

    const nuevoUsuario = await User.create({
        nombre,
        email,
        password: passwordEncriptada,
        emailVerificado: true,
        tokenVerificacion: null
    });

    return {
        id: nuevoUsuario._id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email
    };
};

// Iniciar sesión
const loginUser = async (email, password) => {
    if (
        typeof email !== "string" ||
        !email.trim() ||
        typeof password !== "string" ||
        !password
    ) {
        throw new Error("Completá el correo y la contraseña");
    }

    email = email.trim().toLowerCase();

    const usuario = await User.findOne({ email });

    if (!usuario) {
        throw new Error("Correo o contraseña incorrectos");
    }

    const passwordValida = await bcrypt.compare(
        password,
        usuario.password
    );

    if (!passwordValida) {
        throw new Error("Correo o contraseña incorrectos");
    }

    const token = jwt.sign(
        { id: usuario._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

   return {
    token,
    usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol || "usuario"
    }
};
};

module.exports = {
    registerUser,
    loginUser
};
