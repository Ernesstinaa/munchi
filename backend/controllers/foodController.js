
const foodService = require("../services/foodService");

// Obtener todos los alimentos
const getFoods = async (req, res) => {
    try {
        const estadosPermitidos = [
            "vencido",
            "por vencer",
            "en buen plazo"
        ];

        const conservacion = req.query.conservacion;
        const estado = req.query.estado;
        const categoria = req.query.categoria;

        if (
            conservacion &&
            !["heladera", "alacena"].includes(conservacion)
        ) {
            return res.status(400).json({
                mensaje: "El tipo de conservación debe ser heladera o alacena"
            });
        }

        if (estado && !estadosPermitidos.includes(estado)) {
            return res.status(400).json({
                mensaje: "Estado inválido"
            });
        }

        if (categoria && !/^[0-9a-fA-F]{24}$/.test(categoria)) {
            return res.status(400).json({
                mensaje: "El ID de categoría no es válido"
            });
        }

        const alimentos = await foodService.getFoods(
            req.usuario.id,
            estado,
            categoria,
            req.query.nombre,
            conservacion
        );

        res.status(200).json(alimentos);

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};

// Obtener un alimento por ID
const getFoodById = async (req, res) => {
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                mensaje: "El ID del alimento no es válido"
            });
        }

        const alimento = await foodService.getFoodById(
            req.params.id,
            req.usuario.id
        );

        res.status(200).json(alimento);

    } catch (error) {
        res.status(404).json({
            mensaje: error.message
        });
    }
};

// Crear un alimento
const createFood = async (req, res) => {
    try {
        const {
            nombre,
            categoria,
            fechaVencimiento,
            cantidad,
            tipoConservacion
        } = req.body;

        // Validar nombre
        if (
            typeof nombre !== "string" ||
            !nombre.trim()
        ) {
            return res.status(400).json({
                mensaje: "El nombre del alimento es obligatorio"
            });
        }

        // Validar categoría
        if (
            !categoria ||
            !/^[0-9a-fA-F]{24}$/.test(categoria)
        ) {
            return res.status(400).json({
                mensaje: "La categoría debe tener un ID válido"
            });
        }

        // Validar fecha
if (fechaVencimiento) {
    if (isNaN(new Date(fechaVencimiento).getTime())) {
        return res.status(400).json({
            mensaje: "La fecha de vencimiento no es válida"
        });
    }
}

        // Validar cantidad
        if (
            cantidad === undefined ||
            !Number.isInteger(cantidad) ||
            cantidad < 1
        ) {
            return res.status(400).json({
                mensaje: "La cantidad debe ser un número entero mayor o igual a 1"
            });
        }

        // Validar conservación
        if (
            tipoConservacion !== undefined &&
            !["heladera", "alacena"].includes(tipoConservacion)
        ) {
            return res.status(400).json({
                mensaje: "El tipo de conservación debe ser heladera o alacena"
            });
        }

        const alimento = await foodService.createFood(
            req.body,
            req.usuario.id
        );

        res.status(201).json({
            mensaje: "Alimento creado correctamente",
            alimento
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};

// Actualizar un alimento
const updateFood = async (req, res) => {
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                mensaje: "El ID del alimento no es válido"
            });
        }

        const {
            nombre,
            categoria,
            fechaVencimiento,
            cantidad,
            tipoConservacion
        } = req.body || {};

        // Validar nombre
        if (
            nombre !== undefined &&
            (typeof nombre !== "string" || !nombre.trim())
        ) {
            return res.status(400).json({
                mensaje: "El nombre del alimento no puede estar vacío"
            });
        }

        // Validar categoría
        if (
            categoria !== undefined &&
            (!categoria || !/^[0-9a-fA-F]{24}$/.test(categoria))
        ) {
            return res.status(400).json({
                mensaje: "El ID de categoría no es válido"
            });
        }

        // Validar fecha
        if (
            fechaVencimiento !== undefined &&
            isNaN(new Date(fechaVencimiento).getTime())
        ) {
            return res.status(400).json({
                mensaje: "La fecha de vencimiento no es válida"
            });
        }

        // Validar cantidad
        if (
            cantidad !== undefined &&
            (!Number.isInteger(cantidad) || cantidad < 1)
        ) {
            return res.status(400).json({
                mensaje: "La cantidad debe ser un número entero mayor o igual a 1"
            });
        }

        // Validar conservación
        if (
            tipoConservacion !== undefined &&
            !["heladera", "alacena"].includes(tipoConservacion)
        ) {
            return res.status(400).json({
                mensaje: "El tipo de conservación debe ser heladera o alacena"
            });
        }

        const alimento = await foodService.updateFood(
            req.params.id,
            req.body || {},
            req.usuario.id
        );

        res.status(200).json({
            mensaje: "Alimento actualizado correctamente",
            alimento
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};

// Eliminar un alimento
const deleteFood = async (req, res) => {
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                mensaje: "El ID del alimento no es válido"
            });
        }

        await foodService.deleteFood(
            req.params.id,
            req.usuario.id
        );

        res.status(200).json({
            mensaje: "Alimento eliminado correctamente"
        });

    } catch (error) {
        res.status(404).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    getFoods,
    getFoodById,
    createFood,
    updateFood,
    deleteFood
};
