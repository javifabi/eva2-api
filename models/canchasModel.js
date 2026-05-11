const db = require("../config/db");

const Cancha = {
    crear: (datos, callback) => {
        const sql = `
            INSERT INTO canchas_deportivas
            (nombre, tipo_superficie, capacidad_personas, precio_hora, cubierta, horario_apertura, horario_cierre)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(sql, [
            datos.nombre,
            datos.tipo_superficie,
            datos.capacidad_personas,
            datos.precio_hora,
            datos.cubierta,
            datos.horario_apertura,
            datos.horario_cierre
        ], callback);
    },

    listar: (callback) => {
        db.query("SELECT * FROM canchas_deportivas", callback);
    },

    obtenerPorId: (id, callback) => {
        db.query("SELECT * FROM canchas_deportivas WHERE id = ?", [id], callback);
    },

    actualizar: (id, datos, callback) => {
        const sql = `
            UPDATE canchas_deportivas
            SET nombre = ?, tipo_superficie = ?, capacidad_personas = ?, precio_hora = ?,
                cubierta = ?, horario_apertura = ?, horario_cierre = ?
            WHERE id = ?
        `;

        db.query(sql, [
            datos.nombre,
            datos.tipo_superficie,
            datos.capacidad_personas,
            datos.precio_hora,
            datos.cubierta,
            datos.horario_apertura,
            datos.horario_cierre,
            id
        ], callback);
    },

    eliminar: (id, callback) => {
        db.query("DELETE FROM canchas_deportivas WHERE id = ?", [id], callback);
    }
};

module.exports = Cancha;