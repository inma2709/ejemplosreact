/* 
🔥 MI SEGUNDO COMPONENTE: Boton.jsx
👉 Un botón simple que muestra una alerta
*/

import './Boton.css'

function Boton() {
  const saludar = () => {
    alert('¡Hola! Soy un botón')
  }

  return (
    <button className="boton" onClick={saludar}>
      ¡Haz click aquí!
    </button>
  )
}

export default Boton