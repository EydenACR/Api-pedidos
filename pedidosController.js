const pedidosModel = require("../models/pedidosModel");

const getPedidos = (req, res) => {

  pedidosModel.obtenerPedidos((err, rows) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json(rows);

  });

};

const postPedido = (req, res) => {

  const {
    cliente_id,
    total,
    estado
  } = req.body;

  if (!cliente_id || !total || !estado) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    });
  }

  if (total <= 0) {
    return res.status(400).json({
      mensaje: "El total debe ser mayor a 0"
    });
  }

  pedidosModel.crearPedido(
    cliente_id,
    total,
    estado,
    function(err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        mensaje: "Pedido creado correctamente",
        id: this.lastID
      });

    }
  );

};

const putPedido = (req, res) => {

  const { id } = req.params;

  const {
    total,
    estado
  } = req.body;

  pedidosModel.actualizarPedido(
    id,
    total,
    estado,
    function(err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        mensaje: "Pedido actualizado"
      });

    }
  );

};

const deletePedido = (req, res) => {

  const { id } = req.params;

  pedidosModel.eliminarPedido(
    id,
    function(err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        mensaje: "Pedido eliminado"
      });

    }
  );

};

module.exports = {
  getPedidos,
  postPedido,
  putPedido,
  deletePedido
};