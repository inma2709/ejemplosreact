# 📚 Mi Primer Ejercicio de React con Router

## 🎯 **¿Qué vamos a aprender?**

1. **Estructura de una aplicación React con rutas**
2. **Crear componentes básicos**
3. **Entender qué son los Props**
4. **Hacer componentes reutilizables**

---

## 📁 **Estructura del Proyecto**

```
src/
├── main.jsx          # 🌐 Configuración de React Router
├── App.jsx           # 🚦 Solo define las rutas
├── index.css         # 🎨 Estilos globales
├── pages/            # 📄 Páginas de la aplicación
│   ├── Home.jsx      # 🏠 Página de inicio
│   ├── ComponentesBasicos.jsx    # 📖 Ejercicio 1
│   └── ComponentesConProps.jsx   # 🚀 Ejercicio 2
└── components/       # 🧩 Componentes reutilizables
    ├── Header.jsx
    ├── Tarjeta.jsx
    ├── Boton.jsx
    ├── HeaderConProps.jsx
    ├── TarjetaConProps.jsx
    └── BotonConProps.jsx
```

---

## 🚀 **Cómo usar el proyecto**

### Paso 1: Ejecutar el proyecto
```bash
npm run dev
```

### Paso 2: Navegar por la aplicación
- **Página de inicio**: `http://localhost:5173/`
- **Ejercicio 1**: `http://localhost:5173/componentes-basicos`
- **Ejercicio 2**: `http://localhost:5173/componentes-con-props`
- **Ejercicio 3**: `http://localhost:5173/practica-solo`

---

## 📋 **Ejercicio 1: Componentes Básicos**

**Archivo**: `pages/ComponentesBasicos.jsx`

### Lo que aprenderás:
- ✅ Cómo importar componentes
- ✅ Cómo usar componentes en JSX
- ✅ Estructura básica de un componente

### Componentes que verás:
- `Header.jsx` - Un título simple
- `Boton.jsx` - Un botón con función
- `Tarjeta.jsx` - Una tarjeta con información

---

## 📋 **Ejercicio 2: Componentes con Props**

**Archivo**: `pages/ComponentesConProps.jsx`

### Lo que aprenderás:
- ✅ Qué son los props
- ✅ Cómo pasar datos a componentes
- ✅ Cómo hacer componentes reutilizables
- ✅ La diferencia entre estático y dinámico

### Ejemplo de Props:
```jsx
// Le pasamos datos al componente
<TarjetaConProps 
  titulo="Mi título"
  descripcion="Mi descripción" 
  emoji="🎉"
/>

// El componente los recibe
function TarjetaConProps({ titulo, descripcion, emoji }) {
  return (
    <div>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <p>{emoji}</p>
    </div>
  )
}
```

---

## � **Ejercicio 3: ¡Tu Turno de Practicar!**

**Archivo**: `pages/PracticaSolo.jsx`

### Lo que harás:
- 🎯 **Reto personal**: Crear una página de perfil usando componentes
- 🔨 **Crear 3 componentes propios**: PerfilUsuario, HabilidadCard, ContactoBoton
- 🎨 **Diseñar tu página**: Con tu información personal
- 🚀 **Poner en práctica**: Todo lo que aprendiste sobre props

### Tu misión:
Crear componentes que reciban props como:
- `PerfilUsuario` - nombre, edad, profesión
- `HabilidadCard` - habilidad, nivel, icono  
- `ContactoBoton` - tipo, valor, color

---

## �🔧 **Arquitectura Explicada**

### 📄 main.jsx
- Solo configura React Router
- Envuelve la app en `<BrowserRouter>`

### 🚦 App.jsx  
- Solo define rutas con `<Routes>` y `<Route>`
- NO renderiza componentes directamente

### 📄 Páginas (pages/)
- Cada página es donde se montan los componentes
- Contiene la lógica específica de cada ejercicio
- Incluye navegación entre páginas

### 🧩 Componentes (components/)
- Componentes reutilizables
- Unos sin props (básicos)
- Otros con props (dinámicos)

---

## 🏆 **¡Felicidades!**

Al completar este ejercicio sabrás:
- ✅ Estructurar una app React con rutas
- ✅ Crear y usar componentes básicos
- ✅ Entender y usar props
- ✅ Hacer componentes reutilizables
- ✅ Navegar entre páginas

**¡Ahora puedes crear aplicaciones React reales!** 🚀