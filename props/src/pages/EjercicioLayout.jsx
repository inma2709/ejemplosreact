/* 
🏗️ PÁGINA: EjercicioLayout.jsx
👉 EJERCICIO 4: Explicación de layouts y rutas anidadas con Outlet
👉 Esta página enseña el concepto antes de la práctica
*/

import { Link } from 'react-router-dom'

function EjercicioLayout() {
  return (
    <div>
      {/* 🧭 Barra de navegación completa */}
      <nav style={{
        padding: '15px 25px', 
        background: 'linear-gradient(135deg, #6f42c1 0%, #e83e8c 100%)', 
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
          <Link to="/practica-solo" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            3️⃣ Práctica
          </Link>
          <span style={{color: 'white', fontSize: '14px', fontWeight: 'bold', padding: '5px 10px', borderRadius: '5px', background: 'rgba(255,255,255,0.3)'}}>
            4️⃣ Layouts ← ACTUAL
          </span>
          <Link to="/intro-estado" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            5️⃣ Estado
          </Link>
        </div>
      </nav>
      {/* 🧭 Navegación */}
      <nav style={{padding: '20px', background: '#f0f0f0', marginBottom: '20px'}}>
        <Link to="/" style={{marginRight: '20px'}}>← Volver al Home</Link>
        <Link to="/practica-solo" style={{marginRight: '20px'}}>← Ejercicio 3</Link>
        <span><strong>Ejercicio 4:</strong> Layouts con Outlet</span>
      </nav>
      
      {/* 🎯 Introducción al concepto */}
      <div style={{padding: '30px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '20px', borderRadius: '15px', color: 'white', textAlign: 'center'}}>
        <h1 style={{margin: '0 0 15px 0', fontSize: '2.5rem'}}>🏗️ Layouts con Outlet</h1>
        <p style={{fontSize: '1.2rem', margin: 0}}>
          Aprende a crear layouts reutilizables para aplicaciones reales
        </p>
      </div>

      {/* 📚 ¿Qué es un Layout? */}
      <div style={{padding: '30px', background: '#e3f2fd', margin: '20px', borderRadius: '15px'}}>
        <h2 style={{color: '#1976d2', marginBottom: '20px'}}>🤔 ¿Qué es un Layout?</h2>
        <p style={{fontSize: '16px', lineHeight: '1.6', color: '#1565c0', marginBottom: '15px'}}>
          Un <strong>layout</strong> es como el "esqueleto" de tu aplicación. Imagina que todas las páginas 
          de una app comparten el mismo header, menú de navegación y footer.
        </p>
        <p style={{fontSize: '16px', lineHeight: '1.6', color: '#1565c0'}}>
          En lugar de copiar y pegar el mismo código en cada página, 
          creamos UN layout que envuelve todas las páginas. ¡Solo cambia el contenido del centro!
        </p>
        
        <div style={{background: 'white', padding: '20px', borderRadius: '10px', marginTop: '20px'}}>
          <h4 style={{color: '#1976d2', marginBottom: '10px'}}>🏠 Ejemplo de la vida real:</h4>
          <p style={{color: '#6c757d', lineHeight: '1.6'}}>
            Piensa en Netflix: el header con el logo y menú siempre está ahí, pero el contenido cambia 
            (películas, series, mi lista, etc.). ¡Eso es un layout!
          </p>
        </div>
      </div>

      {/* 🔥 ¿Qué es Outlet? */}
      <div style={{padding: '30px', background: '#f8f9fa', margin: '20px', borderRadius: '15px', border: '2px solid #28a745'}}>
        <h2 style={{color: '#28a745', marginBottom: '20px'}}>🔥 ¿Qué es &lt;Outlet /&gt;?</h2>
        <p style={{fontSize: '16px', lineHeight: '1.6', color: '#495057', marginBottom: '20px'}}>
          <code>&lt;Outlet /&gt;</code> es como un <strong>"hueco mágico"</strong> en tu layout donde 
          React Router coloca el contenido de cada página.
        </p>
        
        <div style={{background: '#d4edda', padding: '20px', borderRadius: '10px', marginBottom: '20px'}}>
          <h4 style={{color: '#155724', marginBottom: '15px'}}>📋 Cómo funciona:</h4>
          <ol style={{color: '#155724', paddingLeft: '20px', lineHeight: '1.8'}}>
            <li>Creas un Layout con header, footer y un <code>&lt;Outlet /&gt;</code> en el medio</li>
            <li>Defines rutas "anidadas" que usan ese Layout</li>
            <li>React Router renderiza cada página DENTRO del <code>&lt;Outlet /&gt;</code></li>
            <li>El header y footer siempre están ahí, solo cambia el contenido</li>
          </ol>
        </div>

        <div style={{background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #dee2e6'}}>
          <h4 style={{color: '#495057', marginBottom: '15px'}}>🔧 Estructura básica:</h4>
          <pre style={{
            background: '#f8f9fa',
            padding: '15px',
            borderRadius: '8px',
            fontSize: '14px',
            color: '#495057',
            overflow: 'auto',
            lineHeight: '1.4'
          }}>
{`function MiLayout() {
  return (
    <div>
      <header>Mi Header</header>
      <main>
        <Outlet /> {/* Aquí va cada página */}
      </main>
      <footer>Mi Footer</footer>
    </div>
  )
}`}
          </pre>
        </div>
      </div>

      {/* 🎯 El reto práctico */}
      <div style={{padding: '30px', background: '#fff3cd', margin: '20px', borderRadius: '15px', border: '3px solid #ffc107'}}>
        <h2 style={{color: '#856404', marginBottom: '20px'}}>🎯 Tu Misión: Explorar el Layout</h2>
        <p style={{fontSize: '16px', lineHeight: '1.6', color: '#856404', marginBottom: '20px'}}>
          He creado un ejemplo completo de layout con 3 páginas. Tu trabajo es:
        </p>
        
        <div style={{background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '20px'}}>
          <h4 style={{color: '#856404', marginBottom: '15px'}}>📝 Instrucciones:</h4>
          <ol style={{color: '#6c757d', paddingLeft: '20px', lineHeight: '1.8'}}>
            <li><strong>Explora</strong> las 3 páginas del layout (Dashboard, Perfil, Configuración)</li>
            <li><strong>Observa</strong> cómo el header y footer nunca cambian</li>
            <li><strong>Nota</strong> cómo solo el contenido central se actualiza</li>
            <li><strong>Examina</strong> el código de MainLayout.jsx y las páginas</li>
          </ol>
        </div>

        <div style={{textAlign: 'center'}}>
          <Link 
            to="/layout/dashboard" 
            style={{
              background: '#ffc107',
              color: '#212529',
              padding: '15px 30px',
              textDecoration: 'none',
              borderRadius: '10px',
              fontSize: '18px',
              fontWeight: 'bold',
              display: 'inline-block',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }}
          >
            🚀 Explorar el Layout →
          </Link>
        </div>
      </div>

      {/* 💡 Conceptos clave */}
      <div style={{padding: '25px', background: '#d1ecf1', margin: '20px', borderRadius: '15px', borderLeft: '5px solid #17a2b8'}}>
        <h3 style={{color: '#0c5460', marginBottom: '20px'}}>💡 Conceptos que aprenderás:</h3>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px'}}>
          <div style={{background: 'white', padding: '20px', borderRadius: '10px'}}>
            <h4 style={{color: '#17a2b8', marginBottom: '10px'}}>🏗️ Layouts Reutilizables</h4>
            <p style={{color: '#6c757d', fontSize: '14px'}}>Una estructura que se comparte entre múltiples páginas</p>
          </div>
          
          <div style={{background: 'white', padding: '20px', borderRadius: '10px'}}>
            <h4 style={{color: '#17a2b8', marginBottom: '10px'}}>🔄 Rutas Anidadas</h4>
            <p style={{color: '#6c757d', fontSize: '14px'}}>Rutas que se renderizan dentro de un layout padre</p>
          </div>
          
          <div style={{background: 'white', padding: '20px', borderRadius: '10px'}}>
            <h4 style={{color: '#17a2b8', marginBottom: '10px'}}>🎯 Outlet Component</h4>
            <p style={{color: '#6c757d', fontSize: '14px'}}>El "hueco" donde se renderiza cada página</p>
          </div>
        </div>
      </div>

      {/* 🎓 Después de explorar */}
      <div style={{padding: '25px', background: '#f1f3f4', margin: '20px', borderRadius: '15px', textAlign: 'center', border: '2px dashed #6c757d'}}>
        <h3 style={{color: '#495057', marginBottom: '15px'}}>🎓 Después de explorar el layout</h3>
        <p style={{color: '#6c757d', marginBottom: '20px'}}>
          Una vez que entiendas cómo funciona, ¡podrás crear layouts increíbles en tus propias apps!
        </p>
        <Link 
          to="/" 
          style={{
            background: '#6c757d',
            color: 'white',
            padding: '12px 24px',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: 'bold'
          }}
        >
          🏠 Volver al Home
        </Link>
      </div>
    </div>
  )
}

export default EjercicioLayout