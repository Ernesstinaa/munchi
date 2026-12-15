const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        // Obtener el token enviado en la solicitud
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                mensaje: "No estás autorizado. Debés iniciar sesión."
            });
        }

        // Separar el token de la palabra Bearer
        const token = authHeader.split(" ")[1];

        // Verificar que el token sea válido
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Guardar el ID del usuario autenticado
        req.usuario = {
            id: decoded.id
        };

        // Continuar con la siguiente función
        next();

    } catch (error) {
        return res.status(401).json({
            mensaje: "Token inválido o vencido"
        });
    }
};

module.exports = authMiddleware;