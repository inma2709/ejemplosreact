/* 
🏠 ARCHIVO PRINCIPAL: main.jsx
👉 Aquí configuramos React Router para navegar entre páginas
👉 Este archivo solo se encarga de la configuración inicial
*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'  // 📍 Importamos el Router
import App from './App.jsx'
import './index.css'

// 🌐 Envolvemos toda nuestra aplicación en BrowserRouter
// Esto nos permite usar rutas y navegar entre páginas
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />  
    </BrowserRouter>
  </StrictMode>,
)