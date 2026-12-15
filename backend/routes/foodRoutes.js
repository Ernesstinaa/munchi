const express = require("express");

const router = express.Router();

const foodController = require("../controllers/foodController");
const authMiddleware = require("../middlewares/authMiddleware");

// Todas estas rutas requieren autenticación
router.use(authMiddleware);

// Obtener todos los alimentos
router.get("/", foodController.getFoods);

// Obtener un alimento por ID
router.get("/:id", foodController.getFoodById);

// Crear un alimento
router.post("/", foodController.createFood);

// Actualizar un alimento
router.put("/:id", foodController.updateFood);

// Eliminar un alimento
router.delete("/:id", foodController.deleteFood);

module.exports = router;