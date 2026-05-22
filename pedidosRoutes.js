const express = require("express");

const router = express.Router();

const {
  getPedidos,
  postPedido,
  putPedido,
  deletePedido
} = require("../controllers/pedidosController");

router.get("/", getPedidos);

router.post("/", postPedido);

router.put("/:id", putPedido);

router.delete("/:id", deletePedido);

module.exports = router;