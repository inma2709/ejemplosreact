/* 
🚀 PÁGINA: ComponentesConProps.jsx
👉 EJERCICIO 2: Aquí se montan los componentes CON PROPS
👉 Los mismos componentes pero reciben datos diferentes
*/

import { Link } from 'react-router-dom'
import HeaderConProps from '../components/HeaderConProps'
import TarjetaConProps from '../components/TarjetaConProps'
import BotonConProps from '../components/BotonConProps'

function ComponentesConProps() {
  // 🔧 Funciones que pasaremos como props a los botones
  const mostrarMensaje = (texto) => {
    alert(`¡Mensaje recibido: ${texto}!`)
  }

  return (
    <div>
      {/* 🧭 Barra de navegación completa */}
      <nav style={{
        padding: '15px 25px', 
        background: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)', 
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
          <Link to="/componentes-basicos" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            1️⃣ Componentes
          </Link>
          <span style={{color: 'white', fontSize: '14px', fontWeight: 'bold', padding: '5px 10px', borderRadius: '5px', background: 'rgba(255,255,255,0.3)'}}>
            2️⃣ Props ← ACTUAL
          </span>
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
      <nav style={{padding: '20px', background: '#f0f0f0', marginBottom: '20px'}}>
        <Link to="/" style={{marginRight: '20px'}}>← Volver al Home</Link>
        <Link to="/componentes-basicos" style={{marginRight: '20px'}}>← Ejercicio 1</Link>
        <span><strong>Ejercicio 2:</strong> Componentes con Props</span>
      </nav>
      
      {/* 📝 Explicación del ejercicio */}
      <div style={{padding: '20px', background: '#e3f2fd', margin: '20px', borderRadius: '10px'}}>
        <h2>🎯 Ejercicio 2: Componentes Reutilizables con Props</h2>
        <p><strong>La magia de los Props:</strong></p>
        <ul>
          <li>🎨 El MISMO componente puede mostrar datos DIFERENTES</li>
          <li>🔄 Los props hacen los componentes reutilizables</li>
          <li>📦 Pasamos datos desde el componente padre al hijo</li>
        </ul>
        <p>💡 <strong>Observa:</strong> Cada componente recibe props diferentes</p>
      </div>
      
      {/* 🎯 Header con props */}
      <HeaderConProps 
        titulo="¡Ahora uso Props!" 
        subtitulo="Los props nos permiten reutilizar componentes" 
      />
      
      {/* 🃏 Tarjetas con props diferentes - ¡Mismo componente, datos diferentes! */}
      <div style={{padding: '20px'}}>
        <h3 style={{textAlign: 'center', color: '#ff6b6b'}}>
          📋 Mira: El MISMO componente, datos DIFERENTES
        </h3>
        
        <TarjetaConProps 
          titulo="Mi primera tarjeta con props"
          descripcion="Esta tarjeta recibe datos desde la página"
          emoji="🎉"
        />
        
        <TarjetaConProps 
          titulo="¡Otra tarjeta diferente!"
          descripcion="El mismo componente TarjetaConProps pero con otros datos"
          emoji="⭐"
        />
        
        <TarjetaConProps 
          titulo="¡Una tercera tarjeta!"
          descripcion="¿Ves la magia? Un componente, múltiples usos"
          emoji="🚀"
        />
      </div>
      
      {/* 🔥 Botones con props diferentes */}
      <div style={{padding: '20px', textAlign: 'center'}}>
        <h3 style={{color: '#4caf50'}}>🔘 Botones con Props Diferentes</h3>
        
        <BotonConProps 
          texto="Botón Verde" 
          color="verde"
          onClick={() => mostrarMensaje('Botón verde presionado')}
        />
        
        <BotonConProps 
          texto="Botón Rojo" 
          color="rojo"
          onClick={() => mostrarMensaje('Botón rojo presionado')}
        />
        
        <BotonConProps 
          texto="Botón Azul" 
          color="azul"
          onClick={() => mostrarMensaje('Botón azul presionado')}
        />
      </div>
      
      {/* 🏆 Resumen */}
      <div style={{padding: '20px', background: '#d4edda', margin: '20px', borderRadius: '10px'}}>
        <h3>🏆 ¡Felicidades! Ya has hecho tus primeros props</h3>
        <p><strong>Has aprendido:</strong></p>
        <ul>
          <li>✅ Qué son los props y para qué sirven</li>
          <li>✅ Cómo pasar datos a los componentes</li>
          <li>✅ Cómo hacer componentes reutilizables</li>
          <li>✅ La diferencia entre componentes estáticos y dinámicos</li>
        </ul>
        <p>🚀 <strong>¡Ahora puedes crear aplicaciones React reales!</strong></p>
      </div>

      {/* 🎯 Siguiente paso - Práctica personal */}
      <div style={{padding: '30px', background: '#fff3cd', margin: '20px', borderRadius: '15px', textAlign: 'center', border: '3px solid #ffc107'}}>
        <h3 style={{color: '#856404', marginBottom: '15px'}}>🎯 ¿Listo para el siguiente nivel?</h3>
        <p style={{color: '#856404', marginBottom: '20px', fontSize: '16px'}}>
          ¡Ahora es tu turno! Pon en práctica todo lo que has aprendido
        </p>
        <Link 
          to="/practica-solo" 
          style={{
            background: '#fd7e14', 
            color: 'white', 
            padding: '15px 30px', 
            textDecoration: 'none', 
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            display: 'inline-block'
          }}
        >
          🏆 Ir al Reto Personal →
        </Link>
      </div>
    </div>
  )
}

export default ComponentesConProps