/* 
🎯 PÁGINA: PracticaSolo.jsx
👉 EJERCICIO 3: ¡Ahora tú lo haces solo!
👉 Propuesta de ejercicio para que el alumno practique
*/

import { Link } from 'react-router-dom'

function PracticaSolo() {
  return (
    <div>
      {/* 🧭 Barra de navegación completa */}
      <nav style={{
        padding: '15px 25px', 
        background: 'linear-gradient(135deg, #fd7e14 0%, #e55a4e 100%)', 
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
          <Link to="/componentes-con-props" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            2️⃣ Props
          </Link>
          <span style={{color: 'white', fontSize: '14px', fontWeight: 'bold', padding: '5px 10px', borderRadius: '5px', background: 'rgba(255,255,255,0.3)'}}>
            3️⃣ Práctica ← ACTUAL
          </span>
          <Link to="/ejercicio-layout" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            4️⃣ Layouts
          </Link>
          <Link to="/intro-estado" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            5️⃣ Estado
          </Link>
        </div>
      </nav>
      {/* 🧭 Navegación */}
      <nav style={{padding: '20px', background: '#f0f0f0', marginBottom: '20px'}}>
        <Link to="/" style={{marginRight: '20px'}}>← Volver al Home</Link>
        <Link to="/componentes-con-props" style={{marginRight: '20px'}}>← Ejercicio 2</Link>
        <span><strong>Ejercicio 3:</strong> ¡Tu turno de practicar!</span>
      </nav>
      
      {/* 🎯 Reto del ejercicio */}
      <div style={{padding: '30px', background: '#fff3cd', margin: '20px', borderRadius: '15px', border: '3px solid #ffc107'}}>
        <h1 style={{textAlign: 'center', color: '#856404', marginBottom: '20px'}}>
          🏆 ¡RETO PERSONAL! 
        </h1>
        <h2 style={{textAlign: 'center', color: '#856404', marginBottom: '30px'}}>
          Ahora crea tus propios componentes
        </h2>
        
        <div style={{fontSize: '18px', lineHeight: '1.6', color: '#856404'}}>
          <p><strong>💪 Tu misión:</strong> Crear una página de perfil personal usando componentes con props</p>
        </div>
      </div>

      {/* 📋 Instrucciones detalladas */}
      <div style={{padding: '30px', background: '#f8f9fa', margin: '20px', borderRadius: '15px'}}>
        <h3 style={{color: '#495057', marginBottom: '25px'}}>📋 Instrucciones paso a paso:</h3>
        
        <div style={{marginBottom: '30px'}}>
          <h4 style={{color: '#007bff', marginBottom: '15px'}}>🔨 1. Crea estos componentes:</h4>
          <ul style={{lineHeight: '1.8', color: '#6c757d', paddingLeft: '20px'}}>
            <li><strong>PerfilUsuario.jsx</strong> - Recibe: nombre, edad, profesión, foto</li>
            <li><strong>HabilidadCard.jsx</strong> - Recibe: nombre de habilidad, nivel (1-5), icono</li>
            <li><strong>ContactoBoton.jsx</strong> - Recibe: tipo (email/telefono), valor, color</li>
          </ul>
        </div>

        <div style={{marginBottom: '30px'}}>
          <h4 style={{color: '#28a745', marginBottom: '15px'}}>🎨 2. Diseña tu página:</h4>
          <ul style={{lineHeight: '1.8', color: '#6c757d', paddingLeft: '20px'}}>
            <li>Un perfil con tu nombre, edad y profesión</li>
            <li>3 tarjetas de habilidades (ej: React ⭐⭐⭐, CSS ⭐⭐⭐⭐, JS ⭐⭐⭐⭐⭐)</li>
            <li>Botones de contacto (Email, GitHub, LinkedIn)</li>
          </ul>
        </div>

        <div>
          <h4 style={{color: '#dc3545', marginBottom: '15px'}}>🚀 3. Extra (opcional):</h4>
          <ul style={{lineHeight: '1.8', color: '#6c757d', paddingLeft: '20px'}}>
            <li>Añade un componente ProyectoCard con tus proyectos</li>
            <li>Haz que los botones cambien de color al pasar el mouse</li>
            <li>Añade emojis y haz que se vea bonito</li>
          </ul>
        </div>
      </div>

      {/* 💡 Ayudas y tips */}
      <div style={{padding: '25px', background: '#d1ecf1', margin: '20px', borderRadius: '10px', borderLeft: '5px solid #17a2b8'}}>
        <h4 style={{color: '#0c5460', marginBottom: '15px'}}>💡 Tips que te ayudarán:</h4>
        
        <div style={{marginBottom: '20px'}}>
          <h5 style={{color: '#0c5460', marginBottom: '10px'}}>Ejemplo de estructura:</h5>
          <pre style={{
            background: '#f8f9fa', 
            padding: '15px', 
            borderRadius: '8px', 
            fontSize: '14px', 
            color: '#495057',
            overflowX: 'auto',
            border: '1px solid #dee2e6'
          }}>
{`// En tu nueva página:
<PerfilUsuario 
  nombre="Tu Nombre"
  edad={25}
  profesion="Desarrollador React" 
/>

<HabilidadCard 
  habilidad="React" 
  nivel={4}
  icono="⚛️" 
/>

<ContactoBoton 
  tipo="email"
  valor="tu@email.com"
  color="azul" 
/>`}
          </pre>
        </div>

        <div>
          <p style={{color: '#0c5460', fontWeight: '500', marginBottom: '10px'}}>🎯 Recuerda:</p>
          <ul style={{color: '#0c5460', paddingLeft: '20px', lineHeight: '1.6'}}>
            <li>Los props se pasan como atributos: <code>nombre="Juan"</code></li>
            <li>Los números van sin comillas: <code>edad={25}</code></li>
            <li>En el componente los recibes: <code>function MiComponente({`{nombre, edad}`})</code></li>
            <li>Los usas en JSX: <code>{`<h1>{nombre}</h1>`}</code></li>
          </ul>
        </div>
      </div>

      {/* 📁 Estructura sugerida */}
      <div style={{padding: '25px', background: '#d4edda', margin: '20px', borderRadius: '10px', borderLeft: '5px solid #28a745'}}>
        <h4 style={{color: '#155724', marginBottom: '15px'}}>📁 Crea estos archivos:</h4>
        <pre style={{
          background: '#f8f9fa', 
          padding: '15px', 
          borderRadius: '8px', 
          fontSize: '14px', 
          color: '#495057',
          border: '1px solid #dee2e6'
        }}>
{`src/
└── components/
    ├── PerfilUsuario.jsx
    ├── PerfilUsuario.css
    ├── HabilidadCard.jsx  
    ├── HabilidadCard.css
    ├── ContactoBoton.jsx
    └── ContactoBoton.css`}
        </pre>
      </div>

      {/* 🏁 Siguiente paso */}
      <div style={{padding: '30px', background: '#f1f3f4', margin: '20px', borderRadius: '15px', textAlign: 'center', border: '2px dashed #6c757d'}}>
        <h3 style={{color: '#495057', marginBottom: '15px'}}>🏁 ¿Ya terminaste?</h3>
        <p style={{color: '#6c757d', marginBottom: '20px', fontSize: '16px'}}>
          ¡Genial! Ahora ya sabes crear componentes reutilizables con props
        </p>
        <div style={{display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap'}}>
          <Link 
            to="/componentes-con-props" 
            style={{
              background: '#6c757d', 
              color: 'white', 
              padding: '12px 20px', 
              textDecoration: 'none', 
              borderRadius: '8px',
              fontWeight: 'bold'
            }}
          >
            ← Revisar Ejercicio 2
          </Link>
          <Link 
            to="/" 
            style={{
              background: '#007bff', 
              color: 'white', 
              padding: '12px 20px', 
              textDecoration: 'none', 
              borderRadius: '8px',
              fontWeight: 'bold'
            }}
          >
            🏠 Volver al Home
          </Link>
          <Link 
            to="/ejercicio-layout" 
            style={{
              background: '#6f42c1', 
              color: 'white', 
              padding: '12px 20px', 
              textDecoration: 'none', 
              borderRadius: '8px',
              fontWeight: 'bold'
            }}
          >
            🏗️ Siguiente: Layouts →
          </Link>
        </div>
      </div>

      {/* 🎉 Motivación final */}
      <div style={{padding: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '20px', borderRadius: '15px', textAlign: 'center', color: 'white'}}>
        <h3 style={{marginBottom: '10px'}}>🎉 ¡Tú puedes hacerlo!</h3>
        <p style={{fontSize: '18px', fontWeight: '500'}}>
          La práctica hace al maestro. ¡Experimenta y diviértete creando! 🚀
        </p>
      </div>
    </div>
  )
}

export default PracticaSolo