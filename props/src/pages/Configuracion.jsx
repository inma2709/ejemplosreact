/*
⚙️ PÁGINA: Configuracion.jsx  
👉 Tercera página que se renderiza DENTRO del MainLayout
👉 Se muestra cuando navegas a /layout/configuracion
*/

import { useState } from 'react'

function Configuracion() {
  // 🔄 Estados simples para hacer la página interactiva
  const [temaOscuro, setTemaOscuro] = useState(false)
  const [notificaciones, setNotificaciones] = useState(true)
  const [nombre, setNombre] = useState('Usuario')

  // 🎨 Función simple para cambiar el tema
  const cambiarTema = () => {
    setTemaOscuro(!temaOscuro)
    alert(temaOscuro ? '☀️ Cambiaste a tema claro' : '🌙 Cambiaste a tema oscuro')
  }

  // 🔔 Función para las notificaciones
  const cambiarNotificaciones = () => {
    setNotificaciones(!notificaciones)
    alert(notificaciones ? '🔕 Notificaciones desactivadas' : '🔔 Notificaciones activadas')
  }

  // 💾 Función simple para "guardar"
  const guardarConfiguracion = () => {
    alert(`✅ Configuración guardada para ${nombre}!\n🎨 Tema: ${temaOscuro ? 'Oscuro' : 'Claro'}\n🔔 Notificaciones: ${notificaciones ? 'Activadas' : 'Desactivadas'}`)
  }

  return (
    <div>
      <h2 style={{color: '#495057', marginBottom: '20px'}}>⚙️ Mi Configuración</h2>
      
      <div style={{
        background: 'white', 
        padding: '25px', 
        borderRadius: '15px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h3 style={{color: '#007bff', marginBottom: '20px'}}>👋 Hola, {nombre}!</h3>
        
        {/* 📝 Cambiar nombre */}
        <div style={{marginBottom: '20px'}}>
          <h4 style={{color: '#495057', marginBottom: '10px'}}>✏️ Tu Nombre</h4>
          <input 
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={{
              padding: '8px 12px',
              borderRadius: '5px',
              border: '1px solid #ced4da',
              fontSize: '16px',
              width: '200px'
            }}
            placeholder="Escribe tu nombre"
          />
          <div style={{
            background: '#f8f9fa',
            padding: '10px',
            borderRadius: '5px',
            marginTop: '10px',
            fontSize: '14px',
            color: '#6c757d'
          }}>
            <strong>💡 Esto hace:</strong> <code>onChange=(e) =&gt; setNombre(e.target.value)</code><br/>
            Cada vez que escribes, actualiza el estado con useState
          </div>
        </div>

        {/* 🌙 Cambiar tema */}
        <div style={{marginBottom: '20px'}}>
          <h4 style={{color: '#495057', marginBottom: '10px'}}>🎨 Tema</h4>
          <button 
            onClick={cambiarTema}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: 'none',
              background: temaOscuro ? '#343a40' : '#007bff',
              color: 'white',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            {temaOscuro ? '🌙 Tema Oscuro' : '☀️ Tema Claro'}
          </button>
          <div style={{
            background: '#f8f9fa',
            padding: '10px',
            borderRadius: '5px',
            marginTop: '10px',
            fontSize: '14px',
            color: '#6c757d'
          }}>
            <strong>💡 Esto hace:</strong> <code>onClick=cambiarTema</code><br/>
            Ejecuta la función que cambia <code>temaOscuro</code> de true a false (o viceversa)<br/>
            <strong>Renderizado condicional:</strong> {temaOscuro ? 'Mostrando tema oscuro' : 'Mostrando tema claro'}
          </div>
        </div>

        {/* 🔔 Notificaciones */}
        <div style={{marginBottom: '25px'}}>
          <h4 style={{color: '#495057', marginBottom: '10px'}}>🔔 Notificaciones</h4>
          <button 
            onClick={cambiarNotificaciones}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: 'none',
              background: notificaciones ? '#28a745' : '#dc3545',
              color: 'white',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            {notificaciones ? '🔔 Activadas' : '🔕 Desactivadas'}
          </button>
          <div style={{
            background: '#f8f9fa',
            padding: '10px',
            borderRadius: '5px',
            marginTop: '10px',
            fontSize: '14px',
            color: '#6c757d'
          }}>
            <strong>💡 Esto hace:</strong> <code>onClick=cambiarNotificaciones</code><br/>
            Función que hace <code>setNotificaciones(!notificaciones)</code><br/>
            <strong>Estado actual:</strong> <code>notificaciones = {notificaciones ? 'true' : 'false'}</code>
          </div>
        </div>

        {/* 💾 Botón guardar */}
        <button 
          onClick={guardarConfiguracion}
          style={{
            padding: '12px 24px',
            borderRadius: '8px',
            border: 'none',
            background: '#fd7e14',
            color: 'white',
            cursor: 'pointer',
            fontSize: '18px',
            fontWeight: 'bold'
          }}
        >
          💾 Guardar Configuración
        </button>
        <div style={{
          background: '#f8f9fa',
          padding: '10px',
          borderRadius: '5px',
          marginTop: '10px',
          fontSize: '14px',
          color: '#6c757d'
        }}>
          <strong>💡 Esto hace:</strong> <code>onClick=guardarConfiguracion</code><br/>
          Ejecuta una función que lee todos los estados y muestra un resumen
        </div>
      </div>

      {/* 🎓 Sección de repaso educativo */}
      <div style={{
        background: '#e3f2fd', 
        padding: '20px', 
        borderRadius: '10px', 
        border: '2px solid #2196f3',
        marginBottom: '20px'
      }}>
        <h4 style={{color: '#1976d2', marginBottom: '15px'}}>🎓 Conceptos React en esta página:</h4>
        
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>
          <div style={{background: 'white', padding: '15px', borderRadius: '8px'}}>
            <h5 style={{color: '#1976d2', marginBottom: '8px'}}>🔄 useState</h5>
            <p style={{fontSize: '13px', color: '#6c757d', lineHeight: '1.5'}}>
              <code>const [estado, setEstado] = useState(valorInicial)</code><br/>
              Permite guardar y cambiar datos en el componente
            </p>
          </div>
          
          <div style={{background: 'white', padding: '15px', borderRadius: '8px'}}>
            <h5 style={{color: '#1976d2', marginBottom: '8px'}}>🖱️ Eventos onClick</h5>
            <p style={{fontSize: '13px', color: '#6c757d', lineHeight: '1.5'}}>
              <code>onClick=miFuncion</code><br/>
              Ejecuta una función cuando haces click en un elemento
            </p>
          </div>
          
          <div style={{background: 'white', padding: '15px', borderRadius: '8px'}}>
            <h5 style={{color: '#1976d2', marginBottom: '8px'}}>⌨️ Eventos onChange</h5>
            <p style={{fontSize: '13px', color: '#6c757d', lineHeight: '1.5'}}>
              <code>onChange=(e) =&gt; setValor(e.target.value)</code><br/>
              Actualiza el estado cuando escribes en un input
            </p>
          </div>
          
          <div style={{background: 'white', padding: '15px', borderRadius: '8px'}}>
            <h5 style={{color: '#1976d2', marginBottom: '8px'}}>🔀 Renderizado Condicional</h5>
            <p style={{fontSize: '13px', color: '#6c757d', lineHeight: '1.5'}}>
              <code>{`{condicion ? 'Si' : 'No'}`}</code><br/>
              Muestra contenido diferente según una condición
            </p>
          </div>
        </div>
      </div>

      {/* 💡 Explicación educativa */}
      <div style={{
        background: '#d4edda', 
        padding: '20px', 
        borderRadius: '10px', 
        border: '2px solid #28a745'
      }}>
        <h4 style={{color: '#155724', marginBottom: '10px'}}>💡 ¿Qué hace esta página?</h4>
        <ul style={{color: '#155724', lineHeight: '1.6', paddingLeft: '20px'}}>
          <li><strong>useState</strong> - Maneja el estado de los datos (nombre, tema, notificaciones)</li>
          <li><strong>Eventos onClick/onChange</strong> - Responde a las acciones del usuario</li>
          <li><strong>Interactividad</strong> - Los botones y inputs realmente funcionan</li>
          <li><strong>Layout compartido</strong> - Misma estructura que las otras páginas</li>
        </ul>
        <p style={{color: '#155724', marginTop: '15px', fontStyle: 'italic'}}>
          ¡Prueba a cambiar tu nombre, el tema y las notificaciones! 🎮
        </p>
      </div>
    </div>
  )
}

export default Configuracion