const db = require("../database/db");

const obtenerClientes = (callback) => {

  db.all(
    "SELECT * FROM clientes",
    callback
  );

};

const crearCliente = (nombre, email, callback) => {

  const sql = `
    INSERT INTO clientes (nombre, email)
    VALUES (?, ?)
  `;

  db.run(sql, [nombre, email], callback);

};

const actualizarCliente = (
  id,
  nombre,
  email,
  callback
) => {

  const sql = `
    UPDATE clientes
    SET nombre = ?, email = ?
    WHERE id_cliente = ?
  `;

  db.run(sql, [nombre, email, id], callback);

};

const eliminarCliente = (id, callback) => {

  db.run(
    "DELETE FROM clientes WHERE id_cliente = ?",
    [id],
    callback
  );

};

module.exports = {
  obtenerClientes,
  crearCliente,
  actualizarCliente,
  eliminarCliente
};