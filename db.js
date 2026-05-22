const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./pedidos.db", (err) => {

  if (err) {
    console.log("Error conectando la base de datos");
  } else {
    console.log("Base de datos SQLite conectada");
  }

});

db.serialize(() => {

  db.run(`
    CREATE TABLE IF NOT EXISTS clientes (
      id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS pedidos (
      id_pedido INTEGER PRIMARY KEY AUTOINCREMENT,
      cliente_id INTEGER NOT NULL,
      fecha_pedido DATETIME DEFAULT CURRENT_TIMESTAMP,
      total DECIMAL NOT NULL CHECK(total > 0),
      estado TEXT NOT NULL,
      FOREIGN KEY(cliente_id)
      REFERENCES clientes(id_cliente)
    )
  `);

});

module.exports = db;