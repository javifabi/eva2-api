const express = require("express");
const router = express.Router();

const menuController = require("../controllers/menuController");

router.post("/", menuController.crearMenu);
router.get("/", menuController.listarMenu);
router.get("/:id", menuController.obtenerMenu);
router.put("/:id", menuController.actualizarMenu);
router.delete("/:id", menuController.eliminarMenu);

module.exports = router;