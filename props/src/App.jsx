/* 
📍 COMPONENTE PRINCIPAL: App.jsx
👉 Solo se encarga de definir las RUTAS de la aplicación
👉 NO renderiza componentes directamente, solo rutas
*/

import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import IntroEstado from './pages/IntroEstado'
import ComponentesBasicos from './pages/ComponentesBasicos'
import ComponentesConProps from './pages/ComponentesConProps'
import PracticaSolo from './pages/PracticaSolo'
import EjercicioLayout from './pages/EjercicioLayout'
import MainLayout from './components/MainLayout'
import Dashboard from './pages/Dashboard'
import Perfil from './pages/Perfil'
import Configuracion from './pages/Configuracion'

function App() {
  return (
    <div>
      {/* 🌐 Definimos todas las rutas de nuestra aplicación */}
      <Routes>
        {/* 🏠 Página de inicio */}
        <Route path="/" element={<Home />} />
        
        {/* 🧠 Ejercicio 0: Introducción al Estado */}
        <Route path="/intro-estado" element={<IntroEstado />} />
        
        {/* 📚 Ejercicio 1: Componentes básicos */}
        <Route path="/componentes-basicos" element={<ComponentesBasicos />} />
        
        {/* 🎆 Ejercicio 2: Componentes con Props */}
        <Route path="/componentes-con-props" element={<ComponentesConProps />} />
        
        {/* 🎯 Ejercicio 3: Práctica personal */}
        <Route path="/practica-solo" element={<PracticaSolo />} />
        
        {/* 🏗️ Ejercicio 4: Explicación de layouts */}
        <Route path="/ejercicio-layout" element={<EjercicioLayout />} />
        
        {/* 🔥 RUTAS ANIDADAS - Layout con Outlet */}
        <Route path="/layout" element={<MainLayout />}>
          {/* Estas rutas se renderizarán DENTRO del MainLayout usando <Outlet /> */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="configuracion" element={<Configuracion />} />
        </Route>
      </Routes>
    </div>
  )
}


export default App