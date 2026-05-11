const Menu = require("../models/menuModel");

exports.crearMenu = (req, res) => {
    const datos = req.body;

    if (
        !datos.nombre_plato ||
        !datos.descripcion ||
        datos.precio === undefined ||
        !datos.categoria ||
        datos.calorias === undefined ||
        datos.disponible === undefined
    ) {
        return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
    }

    if (datos.calorias < 0) {
        return res.status(400).json({ mensaje: "Las calorías no pueden ser negativas" });
    }

    Menu.crear(datos, (error, resultado) => {
        if (error) return res.status(500).json({ mensaje: "Error al crear plato", error });

        res.status(201).json({
            mensaje: "Plato creado correctamente",
            id: resultado.insertId
        });
    });
};

exports.listarMenu = (req, res) => {
    Menu.listar((error, resultados) => {
        if (error) return res.status(500).json({ mensaje: "Error al listar menú", error });

        res.json(resultados);
    });
};

exports.obtenerMenu = (req, res) => {
    Menu.obtenerPorId(req.params.id, (error, resultados) => {
        if (error) return res.status(500).json({ mensaje: "Error al obtener plato", error });

        if (resultados.length === 0) {
            return res.status(404).json({ mensaje: "Plato no encontrado" });
        }

        res.json(resultados[0]);
    });
};

exports.actualizarMenu = (req, res) => {
    const datos = req.body;

    if (
        !datos.nombre_plato ||
        !datos.descripcion ||
        datos.precio === undefined ||
        !datos.categoria ||
        datos.calorias === undefined ||
        datos.disponible === undefined
    ) {
        return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
    }

    if (datos.calorias < 0) {
        return res.status(400).json({ mensaje: "Las calorías no pueden ser negativas" });
    }

    Menu.actualizar(req.params.id, datos, (error, resultado) => {
        if (error) return res.status(500).json({ mensaje: "Error al actualizar plato", error });

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: "Plato no encontrado" });
        }

        res.json({ mensaje: "Plato actualizado correctamente" });
    });
};

exports.eliminarMenu = (req, res) => {
    Menu.eliminar(req.params.id, (error, resultado) => {
        if (error) return res.status(500).json({ mensaje: "Error al eliminar plato", error });

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: "Plato no encontrado" });
        }

        res.json({ mensaje: "Plato eliminado correctamente" });
    });
};