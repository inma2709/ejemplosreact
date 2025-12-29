/* 
🔥 COMPONENTE CON PROPS: BotonConProps.jsx
👉 Este botón recibe texto, color y función
👉 Los props nos permiten hacer componentes reutilizables
*/

import './BotonConProps.css'

function BotonConProps({ texto, color, onClick }) {
  return (
    <button 
      className={`boton-props boton-props--${color}`}
      onClick={onClick}
    >
      {texto}
    </button>
  )
}

export default BotonConProps