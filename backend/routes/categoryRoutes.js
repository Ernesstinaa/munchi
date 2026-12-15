const express = require("express");

const router = express.Router();

const categoryController = require("../controllers/categoryController");
const authMiddleware = require("../middlewares/authMiddleware");

// Todas estas rutas requieren autenticación
router.use(authMiddleware);

// Obtener todas las categorías
router.get("/", categoryController.getCategories);

// Crear una categoría
router.post("/", categoryController.createCategory);

// Actualizar una categoría
router.put("/:id", categoryController.updateCategory);

// Eliminar una categoría
router.delete("/:id", categoryController.deleteCategory);

module.exports = router;