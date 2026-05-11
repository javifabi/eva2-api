const express = require("express");
const router = express.Router();

const canchasController = require("../controllers/canchasController");

router.post("/", canchasController.crearCancha);
router.get("/", canchasController.listarCanchas);
router.get("/:id", canchasController.obtenerCancha);
router.put("/:id", canchasController.actualizarCancha);
router.delete("/:id", canchasController.eliminarCancha);

module.exports = router;