/* 
🏠 PÁGINA: Home.jsx
👉 Página de inicio con navegación a los ejercicios
👉 Aquí NO hay componentes, solo enlaces de navegación
*/

import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <div className="home__contenido">
        <h1 className="home__titulo">📚 Mi Primer Curso de React</h1>
        <p className="home__descripcion">
          ¡Bienvenido! Aquí aprenderás a crear componentes y usar props paso a paso.
        </p>
        
        <div className="home__ejercicios">
          <h2>🎯 Ejercicios Disponibles:</h2>
          
          {/* 📖 Ejercicio 1: Componentes básicos */}
          <div className="ejercicio-card">
            <h3>1️⃣ Mis Primeros Componentes</h3>
            <p>Aprende a crear y usar componentes básicos en React</p>
            <Link to="/componentes-basicos" className="boton-navegacion boton-navegacion--verde">
              Empezar con Componentes 🎯
            </Link>
          </div>
          
          {/* 🚀 Ejercicio 2: Props */}
          <div className="ejercicio-card">
            <h3>2️⃣ Componentes con Props</h3>
            <p>Descubre cómo hacer componentes reutilizables con props</p>
            <Link to="/componentes-con-props" className="boton-navegacion boton-navegacion--azul">
              Ir al Ejercicio 2 →
            </Link>
          </div>
          
          {/* 🎯 Ejercicio 3: Práctica personal */}
          <div className="ejercicio-card">
            <h3>3️⃣ ¡Tu Turno de Practicar!</h3>
            <p>Reto personal: crea tu propia página de perfil usando componentes</p>
            <Link to="/practica-solo" className="boton-navegacion boton-navegacion--naranja">
              Ir al Reto Personal 🏆
            </Link>
          </div>
          
          {/* 🏗️ Ejercicio 4: Layouts */}
          <div className="ejercicio-card">
            <h3>4️⃣ Layouts con Outlet</h3>
            <p>Aprende a crear layouts reutilizables para aplicaciones reales</p>
            <Link to="/ejercicio-layout" className="boton-navegacion boton-navegacion--morado">
              Ir al Ejercicio de Layout 🏗️
            </Link>
          </div>

          {/* 🧠 Ejercicio 5: Estado Avanzado */}
          <div className="ejercicio-card">
            <h3>5️⃣ Estado Avanzado + Práctica</h3>
            <p>Domina el estado de React con ejercicios prácticos e interactivos</p>
            <Link to="/intro-estado" className="boton-navegacion boton-navegacion--celeste">
              Estado + Ejercicios 🚀
            </Link>
          </div>
        </div>
        
        <div className="home__info">
          <p>💡 <strong>Consejo:</strong> Haz los ejercicios en orden para mejor comprensión</p>
        </div>
      </div>
    </div>
  )
}

export default Home