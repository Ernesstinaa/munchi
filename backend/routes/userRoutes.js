
const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

router.use(authMiddleware);
router.use(adminMiddleware);

router.get("/", userController.obtenerUsuarios);

router.get("/:id", userController.obtenerUsuario);

router.put("/:id", userController.actualizarUsuario);

router.delete("/:id", userController.eliminarUsuario);

module.exports = router;
