/*
🏠 PÁGINA: Dashboard.jsx  
👉 Esta página se renderiza DENTRO del MainLayout
👉 Se muestra cuando navegas a /layout/dashboard
*/

function Dashboard() {
  return (
    <div>
      <h2 style={{color: '#495057', marginBottom: '20px'}}>🏠 Dashboard</h2>
      
      <div style={{
        background: 'white', 
        padding: '30px', 
        borderRadius: '15px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h3 style={{color: '#007bff', marginBottom: '15px'}}>¡Bienvenido al Dashboard!</h3>
        <p style={{lineHeight: '1.6', color: '#6c757d'}}>
          Esta página se está renderizando <strong>DENTRO</strong> del MainLayout gracias al <code>&lt;Outlet /&gt;</code>.
        </p>
        <p style={{lineHeight: '1.6', color: '#6c757d'}}>
          Observa cómo el header, navegación y footer se mantienen, pero el contenido cambia.
        </p>
      </div>

      <div style={{
        background: '#e3f2fd', 
        padding: '20px', 
        borderRadius: '10px', 
        border: '2px solid #2196f3'
      }}>
        <h4 style={{color: '#1976d2', marginBottom: '10px'}}>💡 ¿Cómo funciona?</h4>
        <ul style={{color: '#1976d2', paddingLeft: '20px'}}>
          <li>El MainLayout envuelve esta página</li>
          <li>El &lt;Outlet /&gt; renderiza este componente</li>
          <li>La navegación y layout persisten</li>
          <li>Solo cambia el contenido principal</li>
        </ul>
      </div>
    </div>
  )
}

export default Dashboard