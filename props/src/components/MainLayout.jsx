/*
🏗️ LAYOUT COMPONENT: MainLayout.jsx
👉 Este es un layout reutilizable que envuelve otras páginas
👉 Usa Outlet para renderizar el contenido de cada página
*/

import { Outlet, Link, useLocation } from 'react-router-dom'
import './MainLayout.css'

function MainLayout() {
  const location = useLocation()

  return (
    <div className="layout">
      {/* 🎯 HEADER - Siempre visible en todas las páginas */}
      <header className="layout__header">
        <div className="layout__header-content">
          <h1 className="layout__logo">📚 React Academy</h1>
          <nav className="layout__nav">
            <Link 
              to="/layout/dashboard" 
              className={`layout__nav-link ${location.pathname === '/layout/dashboard' ? 'active' : ''}`}
            >
              🏠 Dashboard
            </Link>
            <Link 
              to="/layout/perfil" 
              className={`layout__nav-link ${location.pathname === '/layout/perfil' ? 'active' : ''}`}
            >
              👤 Perfil
            </Link>
            <Link 
              to="/layout/configuracion" 
              className={`layout__nav-link ${location.pathname === '/layout/configuracion' ? 'active' : ''}`}
            >
              ⚙️ Config
            </Link>
          </nav>
        </div>
      </header>

      {/* 📄 MAIN CONTENT - Aquí se renderiza el contenido de cada página */}
      <main className="layout__main">
        {/* 🔥 OUTLET - Aquí React Router renderiza el componente de la ruta actual */}
        <Outlet />
      </main>

      {/* 🦶 FOOTER - Siempre visible en todas las páginas */}
      <footer className="layout__footer">
        <p>© 2025 React Academy - Aprendiendo layouts con Outlet 🚀</p>
      </footer>
    </div>
  )
}

export default MainLayout