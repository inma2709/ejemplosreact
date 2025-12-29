/*
🃏 COMPONENTE CON PROPS: TarjetaConProps.jsx  
👉 Esta tarjeta recibe título, descripción y emoji
👉 ¡El mismo componente puede mostrar datos diferentes!
*/

import './Tarjeta.css'

function TarjetaConProps({ titulo, descripcion, emoji }) {
  return (
    <div className="tarjeta">
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <p style={{fontSize: '30px'}}>{emoji}</p>
    </div>
  )
}

export default TarjetaConProps