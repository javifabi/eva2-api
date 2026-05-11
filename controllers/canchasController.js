const Cancha = require("../models/canchasModel");

exports.crearCancha = (req, res) => {
    const datos = req.body;

    if (!datos.nombre || !datos.tipo_superficie || !datos.capacidad_personas || !datos.precio_hora || datos.cubierta === undefined || !datos.horario_apertura || !datos.horario_cierre) {
        return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
    }

    Cancha.crear(datos, (error, resultado) => {
        if (error) return res.status(500).json({ mensaje: "Error al crear cancha", error });

        res.status(201).json({
            mensaje: "Cancha creada correctamente",
            id: resultado.insertId
        });
    });
};

exports.listarCanchas = (req, res) => {
    Cancha.listar((error, resultados) => {
        if (error) return res.status(500).json({ mensaje: "Error al listar canchas", error });

        res.json(resultados);
    });
};

exports.obtenerCancha = (req, res) => {
    Cancha.obtenerPorId(req.params.id, (error, resultados) => {
        if (error) return res.status(500).json({ mensaje: "Error al obtener cancha", error });

        if (resultados.length === 0) {
            return res.status(404).json({ mensaje: "Cancha no encontrada" });
        }

        res.json(resultados[0]);
    });
};

exports.actualizarCancha = (req, res) => {
    const datos = req.body;

    if (!datos.nombre || !datos.tipo_superficie || !datos.capacidad_personas || !datos.precio_hora || datos.cubierta === undefined || !datos.horario_apertura || !datos.horario_cierre) {
        return res.status(400).json({ mensaje: "Faltan datos obligatorios" });
    }

    Cancha.actualizar(req.params.id, datos, (error, resultado) => {
        if (error) return res.status(500).json({ mensaje: "Error al actualizar cancha", error });

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: "Cancha no encontrada" });
        }

        res.json({ mensaje: "Cancha actualizada correctamente" });
    });
};

exports.eliminarCancha = (req, res) => {
    Cancha.eliminar(req.params.id, (error, resultado) => {
        if (error) return res.status(500).json({ mensaje: "Error al eliminar cancha", error });

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: "Cancha no encontrada" });
        }

        res.json({ mensaje: "Cancha eliminada correctamente" });
    });
};