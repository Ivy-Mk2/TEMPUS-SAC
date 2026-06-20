import React, { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:8081/api/empleados';

function App() {
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarEmpleados = () => {
    setCargando(true);
    setError(null);
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Error al conectar con el servidor');
        return res.json();
      })
      .then((data) => {
        setEmpleados(data);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  };

  useEffect(() => {
    cargarEmpleados();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>TEMPUS SAC</h1>
        <p className="subtitle">Sistema de Gestión de Empleados</p>
      </header>

      <main>
        <div className="toolbar">
          <h2>Lista de Empleados</h2>
          <button onClick={cargarEmpleados} className="btn-refresh">
            Actualizar
          </button>
        </div>

        {cargando && <p className="estado">Cargando empleados...</p>}
        {error && <p className="estado error">Error: {error}</p>}

        {!cargando && !error && empleados.length === 0 && (
          <p className="estado">No hay empleados registrados aún.</p>
        )}

        {!cargando && !error && empleados.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th>Correo</th>
                <th>Área</th>
              </tr>
            </thead>
            <tbody>
              {empleados.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.nombres}</td>
                  <td>{emp.apellidos}</td>
                  <td>{emp.correo}</td>
                  <td>{emp.area}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}

export default App;
