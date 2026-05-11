const db = require("../config/db");

const Menu = {
    crear: (datos, callback) => {
        const sql = `
            INSERT INTO menu_restaurante
            (nombre_plato, descripcion, precio, categoria, calorias, disponible)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(sql, [
            datos.nombre_plato,
            datos.descripcion,
            datos.precio,
            datos.categoria,
            datos.calorias,
            datos.disponible
        ], callback);
    },

    listar: (callback) => {
        db.query("SELECT * FROM menu_restaurante", callback);
    },

    obtenerPorId: (id, callback) => {
        db.query("SELECT * FROM menu_restaurante WHERE id = ?", [id], callback);
    },

    actualizar: (id, datos, callback) => {
        const sql = `
            UPDATE menu_restaurante
            SET nombre_plato = ?, descripcion = ?, precio = ?, categoria = ?,
                calorias = ?, disponible = ?
            WHERE id = ?
        `;

        db.query(sql, [
            datos.nombre_plato,
            datos.descripcion,
            datos.precio,
            datos.categoria,
            datos.calorias,
            datos.disponible,
            id
        ], callback);
    },

    eliminar: (id, callback) => {
        db.query("DELETE FROM menu_restaurante WHERE id = ?", [id], callback);
    }
};

module.exports = Menu;