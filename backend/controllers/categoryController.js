const categoryService = require("../services/categoryService");

// Obtenerlas categorías
const getCategories = async (req, res) => {
    try {
        const categorias = await categoryService.getCategories(
            req.usuario.id
        );

        res.status(200).json(categorias);

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

// Crear una categoría
const createCategory = async (req, res) => {
    try {
        const { nombre } = req.body;

        // Validar nombre
        if (typeof nombre !== "string" || !nombre.trim()) {
            return res.status(400).json({
                mensaje: "El nombre de la categoría es obligatorio"
            });
        }

        const categoria = await categoryService.createCategory(
            req.body,
            req.usuario.id
        );

        res.status(201).json({
            mensaje: "Categoría creada correctamente",
            categoria
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};

// Actualizar una categoría
const updateCategory = async (req, res) => {
    // Revisar existe ID
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                mensaje: "El ID de la categoría no es válido"
            });
        }

        if (
    req.body.nombre !== undefined &&
    (typeof req.body.nombre !== "string" || !req.body.nombre.trim())
) {
    return res.status(400).json({
        mensaje: "El nombre de la categoría debe ser un texto válido"
    });
}

        const categoria = await categoryService.updateCategory(
            req.params.id,
            req.body,
            req.usuario.id
        );

        res.status(200).json({
            mensaje: "Categoría actualizada correctamente",
            categoria
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};
// Eliminar una categoría
const deleteCategory = async (req, res) => {
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                mensaje: "El ID de la categoría no es válido"
            });
        }

        await categoryService.deleteCategory(
            req.params.id,
            req.usuario.id
        );

        res.status(200).json({
            mensaje: "Categoría eliminada correctamente"
        });

} catch (error) {
    const estado = error.message === "Categoría no encontrada" ? 404 : 400;

    res.status(estado).json({
        mensaje: error.message
    });
}
};
module.exports = {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
};