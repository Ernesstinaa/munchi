const Category = require("../models/Category");
const Food = require("../models/Food");

// Obtener todas las categorías de un usuario
const getCategories = async (usuarioId) => {
    return await Category.find({ usuario: usuarioId })
        .sort({ nombre: 1 });
};

// Crear una categoría
const createCategory = async (datos, usuarioId) => {
    const nombre = datos.nombre?.trim();

    if (!nombre) {
        throw new Error("El nombre de la categoría es obligatorio");
    }

    const categoriaExistente = await Category.findOne({
        nombre: { $regex: `^${nombre.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" },
        usuario: usuarioId
    });

    if (categoriaExistente) {
        throw new Error("Ya existe una categoría con ese nombre");
    }

    const nuevaCategoria = await Category.create({
        ...datos,
        nombre,
        usuario: usuarioId
    });

    return nuevaCategoria;
};
// Actualizar una categoría
// Actualizar una categoría
const updateCategory = async (categoriaId, datos, usuarioId) => {
if (datos.nombre !== undefined) {
    if (typeof datos.nombre !== "string") {
        throw new Error("El nombre de la categoría debe ser un texto");
    }

    const nombre = datos.nombre.trim();
        if (!nombre) {
            throw new Error("El nombre de la categoría no puede estar vacío");
        }

        const categoriaExistente = await Category.findOne({
            nombre: {
                $regex: `^${nombre.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
                $options: "i"
            },
            usuario: usuarioId,
            _id: { $ne: categoriaId }
        });

        if (categoriaExistente) {
            throw new Error("Ya existe una categoría con ese nombre");
        }

        datos = { ...datos, nombre };
    }

const categoria = await Category.findOneAndUpdate(
    { _id: categoriaId, usuario: usuarioId },
    { nombre: datos.nombre },
    { new: true, runValidators: true }
);

    if (!categoria) {
        throw new Error("Categoría no encontrada");
    }

    return categoria;
};
// Eliminar una categoría
const deleteCategory = async (categoriaId, usuarioId) => {
    const categoria = await Category.findOne({
        _id: categoriaId,
        usuario: usuarioId
    });

    if (!categoria) {
        throw new Error("Categoría no encontrada");
    }

    const alimentosAsociados = await Food.findOne({
        categoria: categoriaId,
        usuario: usuarioId
    });

    if (alimentosAsociados) {
        throw new Error(
            "No se puede eliminar la categoría porque tiene alimentos asociados"
        );
    }

    await Category.findOneAndDelete({
        _id: categoriaId,
        usuario: usuarioId
    });

    return categoria;
};
module.exports = {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
};