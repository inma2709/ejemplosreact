# 🧩 Ejercicio Props: Botón Reutilizable

## 🎯 Objetivo
Aprender **qué son las props** y **para qué sirven** con un ejemplo real y práctico: un botón reutilizable.

## 🔥 Lo que aprenderás
- ✅ Qué son las props y por qué son importantes
- ✅ Cómo pasar datos del padre al hijo
- ✅ Cómo reutilizar un componente con diferentes configuraciones
- ✅ La diferencia entre repetir código y usar props

---

## 🚀 Cómo ejecutar el proyecto

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar el proyecto:**
   ```bash
   npm run dev
   ```

3. **Ver resultado:**
   Abre [http://localhost:5173](http://localhost:5173)

---

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── Boton.jsx       ← Componente HIJO (reutilizable)
│   └── Boton.css       ← Estilos del botón
├── App.jsx             ← Componente PADRE (usa el botón)
├── index.css           ← Estilos globales
└── main.jsx            ← Punto de entrada
```

---

## 🧠 Conceptos clave

### 🔑 ¿Qué son las props?
Las **props** son la forma de pasar información de un componente padre a un componente hijo.

### 🏠 Componente PADRE (App.jsx)
- Decide QUÉ mostrar
- Decide QUÉ color usar  
- Decide QUÉ función ejecutar
- **Pasa props al hijo**

### 👶 Componente HIJO (Boton.jsx)
- Recibe props del padre
- Muestra lo que le dicen
- Ejecuta lo que le pasan
- **Es reutilizable**

---

## 📊 Ejemplos en el código

### Ejemplo 1: Pasar texto
```jsx
// Padre pasa texto
<Boton texto="Guardar" />

// Hijo recibe texto
function Boton({ texto }) {
  return <button>{texto}</button>
}
```

### Ejemplo 2: Pasar múltiples props
```jsx
// Padre pasa varias props
<Boton 
  texto="Eliminar" 
  color="rojo" 
  onClick={eliminar}
/>

// Hijo recibe todas las props
function Boton({ texto, color, onClick }) {
  return (
    <button 
      className={`boton--${color}`}
      onClick={onClick}
    >
      {texto}
    </button>
  )
}
```

---

## 🎮 Ejercicios para practicar

### Nivel 1: Principiante
1. Agrega un botón "Morado" con el color que quieras
2. Cambia el texto de algún botón existente
3. Agrega una nueva función que muestre un alert diferente

### Nivel 2: Intermedio
1. Agrega una prop `tamaño` (pequeño, mediano, grande)
2. Crea estilos CSS para los diferentes tamaños
3. Usa la prop tamaño en algunos botones

### Nivel 3: Avanzado
1. Agrega una prop `icono` que muestre un emoji junto al texto
2. Crea una prop `tipo` (primario, secundario, fantasma)
3. Implementa diferentes estilos para cada tipo

---

## 🧩 Comparación: Sin props vs Con props

### ❌ Sin props (malo)
```jsx
<button>Guardar</button>
<button>Eliminar</button>
<button>Enviar</button>
```
👉 Código repetido
👉 Difícil de mantener
👉 No es reutilizable

### ✅ Con props (bueno)
```jsx
<Boton texto="Guardar" />
<Boton texto="Eliminar" />
<Boton texto="Enviar" />
```
👉 Un solo componente
👉 Fácil de mantener
👉 Completamente reutilizable

---

## 💡 Preguntas para reflexionar

1. **¿Qué pasaría si quisiéramos cambiar el estilo de TODOS los botones?**
   - Sin props: Cambiar cada botón individual
   - Con props: Cambiar solo el componente Boton.jsx

2. **¿Quién decide qué texto mostrar?**
   - El componente padre (App.jsx)
   - El hijo solo muestra lo que recibe

3. **¿Qué ventajas tiene esto?**
   - Reutilización de código
   - Mantenimiento más fácil
   - Código más limpio y organizado

---

## 🔄 Próximos pasos

Una vez que entiendas este ejemplo, podrás aplicar props a:
- Headers configurables
- Tarjetas de productos
- Listas dinámicas
- Formularios reutilizables
- ¡Y mucho más!

---

¡Felicitaciones! 🎉 Has aprendido uno de los conceptos MÁS importantes de React."# ejemplosreact" 
