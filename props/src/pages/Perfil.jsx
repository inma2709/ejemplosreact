/*
👤 PÁGINA: Perfil.jsx  
👉 Esta página también se renderiza DENTRO del MainLayout
👉 Se muestra cuando navegas a /layout/perfil
*/

function Perfil() {
  return (
    <div>
      <h2 style={{color: '#495057', marginBottom: '20px'}}>👤 Mi Perfil</h2>
      
      <div style={{
        background: 'white', 
        padding: '30px', 
        borderRadius: '15px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <div style={{display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px'}}>
          <div style={{fontSize: '60px'}}>👨‍💻</div>
          <div>
            <h3 style={{color: '#28a745', margin: '0 0 5px 0'}}>Juan Pérez</h3>
            <p style={{color: '#6c757d', margin: 0}}>Desarrollador React Junior</p>
          </div>
        </div>
        
        <div style={{
          background: '#f8f9fa', 
          padding: '15px', 
          borderRadius: '8px',
          marginBottom: '15px'
        }}>
          <h4 style={{color: '#495057', margin: '0 0 10px 0'}}>📧 Información de Contacto</h4>
          <p style={{margin: '5px 0', color: '#6c757d'}}>Email: juan@ejemplo.com</p>
          <p style={{margin: '5px 0', color: '#6c757d'}}>Teléfono: +34 123 456 789</p>
        </div>
      </div>

      <div style={{
        background: '#d4edda', 
        padding: '20px', 
        borderRadius: '10px', 
        border: '2px solid #28a745'
      }}>
        <h4 style={{color: '#155724', marginBottom: '10px'}}>✨ ¡Mira esto!</h4>
        <p style={{color: '#155724', lineHeight: '1.6'}}>
          Esta página comparte el <strong>mismo layout</strong> que Dashboard, pero muestra contenido completamente diferente.
          El poder del <code>&lt;Outlet /&gt;</code> es que permite reutilizar layouts fácilmente.
        </p>
      </div>
    </div>
  )
}

export default Perfil