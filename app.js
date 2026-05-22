const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

require("./database/db");

const clientesRoutes = require("./routes/clientesRoutes");
const pedidosRoutes = require("./routes/pedidosRoutes");

app.use("/clientes", clientesRoutes);
app.use("/pedidos", pedidosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});