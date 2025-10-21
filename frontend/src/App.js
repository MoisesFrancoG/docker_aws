import React, { useState, useEffect } from 'react';
import './App.css';

// ¡¡IMPORTANTE!!
// La API se llamará desde el NAVEGADOR del usuario, no desde el contenedor.
// Por lo tanto, debe usar la IP PÚBLICA de tu EC2.
// Reemplaza <TU_IP_PUBLICA_EC2> con la IP de tu instancia.
const API_URL = 'http://localhost:5000';

function App() {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState('');

  // Muestra tu nombre (requisito)
  const miNombre = 'Moises';

  // Obtener tu nombre completo desde el endpoint de tu apellido
  useEffect(() => {
    fetch(`${API_URL}/Franco`)
      .then(res => res.json())
      .then(data => setNombreCompleto(data.nombre_completo))
      .catch(err => console.error("Error fetching nombre:", err));
    
    cargarUsuarios();
  }, []);

  const cargarUsuarios = () => {
    fetch(`${API_URL}/usuarios`)
      .then(res => res.json())
      .then(data => setUsuarios(data))
      .catch(err => console.error("Error fetching usuarios:", err));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`${API_URL}/usuarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: nuevoUsuario }),
    })
    .then(res => res.json())
    .then(() => {
      setNuevoUsuario('');
      cargarUsuarios(); // Recargar lista
    })
    .catch(err => console.error("Error creating usuario:", err));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Actividad Docker de: {miNombre}</h1>
        <p>Respuesta de la API (): <b>{nombreCompleto}</b></p>
        
        <hr />

        <h2>Usuarios en la DB:</h2>
        <ul>
          {usuarios.length > 0 ? (
            usuarios.map(user => <li key={user.id}>{user.id}: {user.nombre}</li>)
          ) : (
            <li>No hay usuarios.</li>
          )}
        </ul>

        <form onSubmit={handleSubmit}>
          <input 
            type="text"
            value={nuevoUsuario}
            onChange={(e) => setNuevoUsuario(e.target.value)}
            placeholder="Nombre del nuevo usuario"
          />
          <button type="submit">Agregar Usuario</button>
        </form>
      </header>
    </div>
  );
}

export default App;