const clientesModel = require("../models/clientesModel");

const getClientes = (req, res) => {

  clientesModel.obtenerClientes((err, rows) => {

    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json(rows);

  });

};

const postCliente = (req, res) => {

  const { nombre, email } = req.body;

  if (!nombre || !email) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    });
  }

  clientesModel.crearCliente(
    nombre,
    email,
    function(err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        mensaje: "Cliente creado correctamente",
        id: this.lastID
      });

    }
  );

};

const putCliente = (req, res) => {

  const { id } = req.params;
  const { nombre, email } = req.body;

  clientesModel.actualizarCliente(
    id,
    nombre,
    email,
    function(err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        mensaje: "Cliente actualizado"
      });

    }
  );

};

const deleteCliente = (req, res) => {

  const { id } = req.params;

  clientesModel.eliminarCliente(
    id,
    function(err) {

      if (err) {
        return res.status(500).json({
          error: err.message
        });
      }

      res.json({
        mensaje: "Cliente eliminado"
      });

    }
  );

};

module.exports = {
  getClientes,
  postCliente,
  putCliente,
  deleteCliente
};