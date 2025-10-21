const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Configuración de la DB (usa variables de entorno)
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST, // Este será el nombre del servicio de Docker
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: 5432,
});

app.get('/Franco', (req, res) => {
  res.json({ nombre_completo: 'Moises Franco Gutierrez' });
});

// Endpoint CRUD (Ejemplo: Crear y obtener usuarios)
app.post('/usuarios', async (req, res) => {
  const { nombre } = req.body;
  try {
    const result = await pool.query('INSERT INTO usuarios (nombre) VALUES ($1) RETURNING *', [nombre]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/usuarios', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Iniciar tabla (solo para demo, idealmente se usa una migración)
const initDb = async () => {
  try {
    await pool.query('CREATE TABLE IF NOT EXISTS usuarios (id SERIAL PRIMARY KEY, nombre VARCHAR(100))');
    console.log("Tabla 'usuarios' verificada/creada.");
  } catch (err) {
    console.error("Error al inicializar la DB:", err.message);
  }
};

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`API corriendo en el puerto ${port}`);
  initDb();
});