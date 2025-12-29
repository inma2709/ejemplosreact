/* 
📖 PÁGINA: ComponentesBasicos.jsx
👉 EJERCICIO 1: Aquí se montan los componentes básicos
👉 Los componentes están hardcodeados (sin props)
*/

import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Tarjeta from '../components/Tarjeta'
import Boton from '../components/Boton'

function ComponentesBasicos() {
  return (
    <div>
      {/* 🧭 Barra de navegación completa */}
      <nav style={{
        padding: '15px 25px', 
        background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)', 
        color: 'white',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap'}}>
          <Link to="/" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '500', padding: '5px 10px', borderRadius: '5px', background: 'rgba(255,255,255,0.1)'}}>
            🏠 Home
          </Link>
          <span style={{color: 'white', fontSize: '14px', fontWeight: 'bold', padding: '5px 10px', borderRadius: '5px', background: 'rgba(255,255,255,0.3)'}}>
            1️⃣ Componentes ← ACTUAL
          </span>
          <Link to="/componentes-con-props" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            2️⃣ Props
          </Link>
          <Link to="/practica-solo" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            3️⃣ Práctica
          </Link>
          <Link to="/ejercicio-layout" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            4️⃣ Layouts
          </Link>
          <Link to="/intro-estado" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            5️⃣ Estado
          </Link>
        </div>
      </nav>
      
      {/* 📝 Explicación del ejercicio */}
      <div style={{padding: '20px', background: '#e8f5e8', margin: '20px', borderRadius: '10px'}}>
        <h2>🎯 Ejercicio 1: Mis Primeros 3 Componentes</h2>
        <p><strong>Lo que verás:</strong></p>
        <ul>
          <li>✅ Un componente <code>Header</code> con texto fijo</li>
          <li>✅ Un componente <code>Tarjeta</code> con información estática</li>
          <li>✅ Un componente <code>Boton</code> con una función simple</li>
        </ul>
        <p>💡 <strong>Nota:</strong> Estos componentes NO reciben props, son estáticos.</p>
      </div>
      
      {/* 🏗️ Aquí se montan los componentes básicos */}
      <div style={{padding: '20px'}}>
        <Header />    {/* Componente Header sin props */}
        <Tarjeta />   {/* Componente Tarjeta sin props */}
        <Boton />     {/* Componente Boton sin props */}
      </div>
      
      {/* 🚀 Siguiente paso */}
      <div style={{padding: '20px', background: '#fff3cd', margin: '20px', borderRadius: '10px', textAlign: 'center'}}>
        <h3>🎉 ¡Felicidades! Ya tienes tus primeros componentes</h3>
        <p>Ahora aprende a hacerlos reutilizables con <strong>Props</strong></p>
        <Link to="/componentes-con-props" className="boton-navegacion boton-navegacion--azul">
          Siguiente: Ejercicio 2 →
        </Link>
      </div>
    </div>
  )
}

export default ComponentesBasicos