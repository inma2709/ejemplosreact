/*
🎯 COMPONENTE CON PROPS: HeaderConProps.jsx
👉 Este Header RECIBE datos desde el componente padre
👉 Los props son como parámetros de una función
*/

import './Header.css'

function HeaderConProps({ titulo, subtitulo }) {
  return (
    <header className="header">
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
    </header>
  )
}

export default HeaderConProps