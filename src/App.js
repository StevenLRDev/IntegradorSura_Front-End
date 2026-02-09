// ====================================
// APP.JS - APLICACIÓN PRINCIPAL
// ====================================
// Este es el componente raíz que integra todos los demás componentes

import React, { useState } from 'react';
import FormularioNotificacion from './components/FormularioNotificacion';
import ListaNotificaciones from './components/ListaNotificaciones';
import './App.css';

function App() {
  // Estado para controlar qué vista mostrar
  const [vistaActual, setVistaActual] = useState('lista'); // 'formulario' o 'lista'

  return (
    <div className="App">
      {/* Header / Navbar */}
      <header className="app-header">
        <img src="../src/assets/Sura.png" alt="Logo Sura" className="logo" />
        <h1>🔔 SuraNotify</h1>
        <p className="subtitulo">Proyecto Integrador - Sura G8</p>
      </header>

      {/* Navegación entre vistas */}
      <nav className="navegacion">
        <button 
          className={vistaActual === 'lista' ? 'btn-nav activo' : 'btn-nav'}
          onClick={() => setVistaActual('lista')}
        >
          📋 Ver Notificaciones
        </button>
        <button 
          className={vistaActual === 'formulario' ? 'btn-nav activo' : 'btn-nav'}
          onClick={() => setVistaActual('formulario')}
        >
          ✏️ Nueva Notificación
        </button>
      </nav>

      {/* Contenido principal - Muestra un componente u otro según la vista */}
      <main className="contenido-principal">
        {vistaActual === 'formulario' && <FormularioNotificacion />}
        {vistaActual === 'lista' && <ListaNotificaciones />}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Desarrollado con ❤️ por el equipo Sura G8 | 2026</p>
      </footer>
    </div>
  );
}

export default App;