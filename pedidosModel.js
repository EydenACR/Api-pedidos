const db = require("../database/db");

const obtenerPedidos = (callback) => {

  const sql = `
    SELECT
      pedidos.id_pedido,
      clientes.nombre AS cliente,
      clientes.email,
      pedidos.fecha_pedido,
      pedidos.total,
      pedidos.estado
    FROM pedidos
    INNER JOIN clientes
    ON pedidos.cliente_id = clientes.id_cliente
  `;

  db.all(sql, callback);

};

const crearPedido = (
  cliente_id,
  total,
  estado,
  callback
) => {

  const sql = `
    INSERT INTO pedidos (
      cliente_id,
      total,
      estado
    )
    VALUES (?, ?, ?)
  `;

  db.run(
    sql,
    [cliente_id, total, estado],
    callback
  );

};

const actualizarPedido = (
  id,
  total,
  estado,
  callback
) => {

  const sql = `
    UPDATE pedidos
    SET total = ?, estado = ?
    WHERE id_pedido = ?
  `;

  db.run(
    sql,
    [total, estado, id],
    callback
  );

};

const eliminarPedido = (id, callback) => {

  db.run(
    "DELETE FROM pedidos WHERE id_pedido = ?",
    [id],
    callback
  );

};

module.exports = {
  obtenerPedidos,
  crearPedido,
  actualizarPedido,
  eliminarPedido
};