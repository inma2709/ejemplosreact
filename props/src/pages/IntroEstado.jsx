/* 
🎯 PÁGINA: IntroEstado.jsx
👉 EJERCICIO 5: Estado Avanzado - Después de conocer componentes, props y layouts
👉 Ejercicios prácticos para dominar el estado en React
*/

import { Link } from 'react-router-dom'
import { useState } from 'react'

function IntroEstado() {
  // 🔢 Estados para los ejemplos y ejercicios
  const [contador, setContador] = useState(0)
  const [mensaje, setMensaje] = useState('¡Hola!')
  const [color, setColor] = useState('azul')
  const [visible, setVisible] = useState(true)
  
  // 🎮 Estados para el ejercicio práctico
  const [nombre, setNombre] = useState('')
  const [edad, setEdad] = useState(18)
  const [hobby, setHobby] = useState('programar')
  const [activo, setActivo] = useState(false)

  return (
    <div>
      {/* 🧭 Barra de navegación completa */}
      <nav style={{
        padding: '15px 25px', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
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
          <Link to="/ejercicio-layout" style={{color: 'white', textDecoration: 'none', fontSize: '14px', fontWeight: '400', opacity: 0.8}}>
            4️⃣ Layouts
          </Link>
          <span style={{color: 'white', fontSize: '14px', fontWeight: 'bold', padding: '5px 10px', borderRadius: '5px', background: 'rgba(255,255,255,0.3)'}}>
            5️⃣ Estado ← ACTUAL
          </span>
        </div>
      </nav>
      
      {/* 🎯 Introducción actualizada */}
      <div style={{padding: '30px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '20px', borderRadius: '15px', color: 'white', textAlign: 'center'}}>
        <h1 style={{margin: '0 0 15px 0', fontSize: '2.2rem'}}>🧠 Estado Avanzado en React</h1>
        <p style={{fontSize: '1.1rem', margin: 0}}>
          Ya sabes componentes, props y layouts. ¡Ahora domina el estado!
        </p>
      </div>

      {/* 📚 Recordatorio rápido */}
      <div style={{padding: '25px', background: '#e8f5e8', margin: '20px', borderRadius: '15px', border: '3px solid #28a745'}}>
        <h2 style={{color: '#155724', marginBottom: '15px'}}>🔄 Recordatorio: ¿Qué es el Estado?</h2>
        <p style={{fontSize: '16px', lineHeight: '1.7', color: '#155724', marginBottom: '15px'}}>
          El estado es la <strong>"memoria"</strong> de tu componente. Son datos que pueden <strong>cambiar</strong> 
          y cuando cambian, React <strong>re-dibuja</strong> automáticamente el componente.
        </p>
        <code style={{background: 'white', padding: '10px', borderRadius: '5px', display: 'block', color: '#495057'}}>
          const [estado, setEstado] = useState(valorInicial)
        </code>
      </div>

      {/* 🎮 Ejemplo 1: Contador Simple */}
      <div style={{padding: '25px', background: 'white', margin: '20px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#007bff', marginBottom: '20px'}}>🔢 Ejemplo 1: Un Simple Contador</h3>
        
        <div style={{textAlign: 'center', marginBottom: '20px'}}>
          <div style={{
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: '#28a745',
            background: '#f8f9fa',
            padding: '20px',
            borderRadius: '15px',
            marginBottom: '15px',
            border: '3px solid #28a745'
          }}>
            {contador}
          </div>
          
          <div style={{display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap'}}>
            <button 
              onClick={() => setContador(contador - 1)}
              style={{
                padding: '12px 20px',
                fontSize: '18px',
                borderRadius: '8px',
                border: 'none',
                background: '#dc3545',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              ➖ Restar
            </button>
            
            <button 
              onClick={() => setContador(0)}
              style={{
                padding: '12px 20px',
                fontSize: '18px',
                borderRadius: '8px',
                border: 'none',
                background: '#6c757d',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              🔄 Reset
            </button>
            
            <button 
              onClick={() => setContador(contador + 1)}
              style={{
                padding: '12px 20px',
                fontSize: '18px',
                borderRadius: '8px',
                border: 'none',
                background: '#28a745',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              ➕ Sumar
            </button>
          </div>
        </div>

        <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px'}}>
          <h4 style={{color: '#495057', marginBottom: '10px'}}>🔍 ¿Qué está pasando?</h4>
          <ul style={{color: '#6c757d', paddingLeft: '20px', lineHeight: '1.6'}}>
            <li><code>const [contador, setContador] = useState(0)</code> - Crea una "cajita" que empieza en 0</li>
            <li><code>setContador(contador + 1)</code> - Cambia el valor de la cajita</li>
            <li>React "redibuja" automáticamente cuando la cajita cambia</li>
            <li>El número que ves arriba es el contenido de la cajita</li>
          </ul>
        </div>
      </div>

      {/* 🎮 Ejemplo 2: Mensaje que Cambia */}
      <div style={{padding: '25px', background: 'white', margin: '20px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#17a2b8', marginBottom: '20px'}}>💬 Ejemplo 2: Mensaje que Cambia</h3>
        
        <div style={{textAlign: 'center', marginBottom: '20px'}}>
          <div style={{
            fontSize: '2rem', 
            fontWeight: 'bold', 
            color: '#17a2b8',
            background: '#f8f9fa',
            padding: '30px',
            borderRadius: '15px',
            marginBottom: '15px',
            border: '3px solid #17a2b8'
          }}>
            {mensaje}
          </div>
          
          <div style={{display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap'}}>
            <button onClick={() => setMensaje('¡Hola!')} style={{padding: '10px 15px', borderRadius: '5px', border: 'none', background: '#007bff', color: 'white', cursor: 'pointer'}}>
              👋 Hola
            </button>
            <button onClick={() => setMensaje('¡Adiós!')} style={{padding: '10px 15px', borderRadius: '5px', border: 'none', background: '#fd7e14', color: 'white', cursor: 'pointer'}}>
              👋 Adiós
            </button>
            <button onClick={() => setMensaje('¡Genial!')} style={{padding: '10px 15px', borderRadius: '5px', border: 'none', background: '#28a745', color: 'white', cursor: 'pointer'}}>
              ✨ Genial
            </button>
            <button onClick={() => setMensaje('🚀 React!')} style={{padding: '10px 15px', borderRadius: '5px', border: 'none', background: '#6f42c1', color: 'white', cursor: 'pointer'}}>
              🚀 React
            </button>
          </div>
        </div>

        <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px'}}>
          <h4 style={{color: '#495057', marginBottom: '10px'}}>🔍 Ahora con texto:</h4>
          <ul style={{color: '#6c757d', paddingLeft: '20px', lineHeight: '1.6'}}>
            <li><code>const [mensaje, setMensaje] = useState('¡Hola!')</code> - Una cajita con texto</li>
            <li>Cada botón ejecuta <code>setMensaje('texto diferente')</code></li>
            <li>El mensaje de arriba cambia instantáneamente</li>
            <li>¡El estado puede ser números, texto, o cualquier cosa!</li>
          </ul>
        </div>
      </div>

      {/* 🎮 Ejemplo 3: Cambiar Colores */}
      <div style={{padding: '25px', background: 'white', margin: '20px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#e83e8c', marginBottom: '20px'}}>🎨 Ejemplo 3: Cambiar Colores</h3>
        
        <div style={{textAlign: 'center', marginBottom: '20px'}}>
          <div style={{
            fontSize: '2rem', 
            fontWeight: 'bold', 
            color: color === 'azul' ? '#007bff' : color === 'rojo' ? '#dc3545' : color === 'verde' ? '#28a745' : '#6f42c1',
            background: '#f8f9fa',
            padding: '30px',
            borderRadius: '15px',
            marginBottom: '15px',
            border: `3px solid ${color === 'azul' ? '#007bff' : color === 'rojo' ? '#dc3545' : color === 'verde' ? '#28a745' : '#6f42c1'}`
          }}>
            Mi color favorito es {color}
          </div>
          
          <div style={{display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap'}}>
            <button onClick={() => setColor('azul')} style={{padding: '10px 15px', borderRadius: '5px', border: 'none', background: '#007bff', color: 'white', cursor: 'pointer'}}>
              🔵 Azul
            </button>
            <button onClick={() => setColor('rojo')} style={{padding: '10px 15px', borderRadius: '5px', border: 'none', background: '#dc3545', color: 'white', cursor: 'pointer'}}>
              🔴 Rojo
            </button>
            <button onClick={() => setColor('verde')} style={{padding: '10px 15px', borderRadius: '5px', border: 'none', background: '#28a745', color: 'white', cursor: 'pointer'}}>
              🟢 Verde
            </button>
            <button onClick={() => setColor('morado')} style={{padding: '10px 15px', borderRadius: '5px', border: 'none', background: '#6f42c1', color: 'white', cursor: 'pointer'}}>
              🟣 Morado
            </button>
          </div>
        </div>

        <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px'}}>
          <h4 style={{color: '#495057', marginBottom: '10px'}}>🔍 Estado para estilos:</h4>
          <p style={{color: '#6c757d', lineHeight: '1.6'}}>
            El estado <code>color</code> se usa para cambiar tanto el texto como el color del borde. 
            ¡Un cambio de estado puede afectar múltiples partes del componente!
          </p>
        </div>
      </div>

      {/* 🎮 Ejemplo 4: Mostrar/Ocultar */}
      <div style={{padding: '25px', background: 'white', margin: '20px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#fd7e14', marginBottom: '20px'}}>👻 Ejemplo 4: Mostrar/Ocultar</h3>
        
        <div style={{textAlign: 'center', marginBottom: '20px'}}>
          <button 
            onClick={() => setVisible(!visible)}
            style={{
              padding: '15px 25px',
              fontSize: '18px',
              borderRadius: '10px',
              border: 'none',
              background: visible ? '#dc3545' : '#28a745',
              color: 'white',
              cursor: 'pointer',
              marginBottom: '20px'
            }}
          >
            {visible ? '👁️ Ocultar Mensaje' : '👀 Mostrar Mensaje'}
          </button>
          
          {visible && (
            <div style={{
              fontSize: '1.8rem', 
              fontWeight: 'bold', 
              color: '#fd7e14',
              background: '#fff3cd',
              padding: '25px',
              borderRadius: '15px',
              border: '3px solid #fd7e14',
              animation: 'fadeIn 0.5s'
            }}>
              🎉 ¡Aquí estoy! ¡Soy un mensaje que aparece y desaparece!
            </div>
          )}
        </div>

        <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px'}}>
          <h4 style={{color: '#495057', marginBottom: '10px'}}>🔍 Estado booleano:</h4>
          <ul style={{color: '#6c757d', paddingLeft: '20px', lineHeight: '1.6'}}>
            <li><code>const [visible, setVisible] = useState(true)</code> - Estado true/false</li>
            <li><code>setVisible(!visible)</code> - Cambia de true a false (o viceversa)</li>
            <li><code>{`{visible && <div>...</div>}`}</code> - Solo muestra el div si visible es true</li>
            <li><strong>Estado actual:</strong> <code>visible = {visible ? 'true' : 'false'}</code></li>
          </ul>
        </div>
      </div>

      {/* 🎓 Resumen y ejercicio práctico */}
      <div style={{padding: '25px', background: '#fff3cd', margin: '20px', borderRadius: '15px', border: '3px solid #ffc107'}}>
        <h3 style={{color: '#856404', marginBottom: '20px'}}>🎯 ¡TU TURNO! Ejercicio Práctico</h3>
        
        <p style={{fontSize: '16px', lineHeight: '1.6', color: '#856404', marginBottom: '20px'}}>
          Crea tu perfil personal usando estados. ¡Rellena los campos y ve cómo cambia en tiempo real!
        </p>

        {/* 📝 Formulario del ejercicio */}
        <div style={{background: 'white', padding: '25px', borderRadius: '10px', marginBottom: '20px'}}>
          <h4 style={{color: '#856404', marginBottom: '20px'}}>✏️ Completa tu perfil:</h4>
          
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px'}}>
            <div>
              <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#495057'}}>
                👤 Tu Nombre:
              </label>
              <input 
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Escribe tu nombre"
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '5px',
                  border: '2px solid #ced4da',
                  fontSize: '16px'
                }}
              />
            </div>
            
            <div>
              <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#495057'}}>
                🎂 Tu Edad:
              </label>
              <input 
                type="number"
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
                min="1"
                max="100"
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '5px',
                  border: '2px solid #ced4da',
                  fontSize: '16px'
                }}
              />
            </div>
          </div>

          <div style={{marginBottom: '20px'}}>
            <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#495057'}}>
              🎮 Tu Hobby Favorito:
            </label>
            <select 
              value={hobby}
              onChange={(e) => setHobby(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '5px',
                border: '2px solid #ced4da',
                fontSize: '16px'
              }}
            >
              <option value="programar">💻 Programar</option>
              <option value="leer">📚 Leer</option>
              <option value="deporte">⚽ Hacer deporte</option>
              <option value="musica">🎵 Música</option>
              <option value="viajar">✈️ Viajar</option>
              <option value="cocinar">👨‍🍳 Cocinar</option>
            </select>
          </div>

          <div style={{marginBottom: '20px'}}>
            <label style={{display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer'}}>
              <input 
                type="checkbox"
                checked={activo}
                onChange={(e) => setActivo(e.target.checked)}
                style={{width: '20px', height: '20px'}}
              />
              <span style={{fontWeight: 'bold', color: '#495057'}}>
                🔥 ¿Estás activamente aprendiendo React?
              </span>
            </label>
          </div>
        </div>

        {/* 📊 Vista previa del perfil */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
          color: 'white', 
          padding: '25px', 
          borderRadius: '15px',
          textAlign: 'center'
        }}>
          <h4 style={{marginBottom: '15px'}}>👤 Tu Perfil en Tiempo Real:</h4>
          <div style={{fontSize: '18px', lineHeight: '2'}}>
            <p>🙋‍♂️ <strong>Nombre:</strong> {nombre || 'Anónimo'}</p>
            <p>🎂 <strong>Edad:</strong> {edad} años</p>
            <p>🎮 <strong>Hobby:</strong> {hobby}</p>
            <p>📚 <strong>Aprendiendo React:</strong> {activo ? '¡Sí! 🚀' : 'Aún no 😴'}</p>
          </div>
          
          {nombre && (
            <div style={{
              background: 'rgba(255,255,255,0.2)', 
              padding: '15px', 
              borderRadius: '10px', 
              marginTop: '15px'
            }}>
              <p style={{fontSize: '16px', margin: 0}}>
                ¡Hola {nombre}! Con {edad} años y tu pasión por {hobby}, 
                {activo ? ' estás en el camino perfecto para dominar React! 🎉' : ' deberías empezar a aprender React activamente! 💪'}
              </p>
            </div>
          )}
        </div>

        {/* 💡 Explicación del ejercicio */}
        <div style={{background: '#f8f9fa', padding: '20px', borderRadius: '10px', marginTop: '20px'}}>
          <h4 style={{color: '#495057', marginBottom: '15px'}}>🔍 ¿Qué acabas de hacer?</h4>
          <ul style={{color: '#6c757d', paddingLeft: '20px', lineHeight: '1.6'}}>
            <li><strong>4 estados diferentes</strong> - texto, número, select, checkbox</li>
            <li><strong>Eventos controlados</strong> - onChange actualiza cada estado</li>
            <li><strong>Renderizado dinámico</strong> - el perfil cambia automáticamente</li>
            <li><strong>Renderizado condicional</strong> - el mensaje aparece solo si escribes tu nombre</li>
          </ul>
          <p style={{color: '#6c757d', marginTop: '10px', fontStyle: 'italic'}}>
            ¡Esto es el poder del estado en React! 🚀
          </p>
        </div>
      </div>

      {/* 🏆 Siguiente paso */}
      <div style={{padding: '25px', background: '#d4edda', margin: '20px', borderRadius: '15px', border: '3px solid #28a745', textAlign: 'center'}}>
        <h3 style={{color: '#155724', marginBottom: '15px'}}>🏆 ¡Felicidades! Dominas el Estado</h3>
        <p style={{color: '#155724', marginBottom: '20px'}}>
          Has practicado con estados de texto, números, selects y checkboxes. ¡Ahora tienes las herramientas para crear apps increíbles!
        </p>
        <Link 
          to="/" 
          style={{
            background: '#28a745',
            color: 'white',
            padding: '15px 30px',
            textDecoration: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            display: 'inline-block'
          }}
        >
          🏠 Volver al Home
        </Link>
      </div>
    </div>
  )
}

export default IntroEstado