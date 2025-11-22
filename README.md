# Proyecto — Gestor de Tareas Profesional  

Este proyecto fue desarrollado como parte de una prueba técnica, con el objetivo de crear un gestor de tareas funcional, moderno y fácil de usar.  
Además de cumplir con los requisitos solicitados, decidí añadir varias mejoras visuales y de experiencia de usuario para elevar la calidad general de la aplicación.

Mi intención fue construir una herramienta que no solo cumpliera con su propósito, sino que también ofreciera una sensación agradable, fluida y estética al momento de usarla.

---

## 🚀 Características principales

### ✔ Agregar nuevas tareas  
Permite registrar tareas de forma sencilla. La animación al agregarlas hace que la experiencia sea más dinámica.

### ✔ Marcar tareas como completadas  
Cada tarea puede marcarse como realizada sin refrescar la página.

### ✔ Filtros de visualización  
Se puede alternar entre:  
- Todas  
- Pendientes  
- Completadas  

De esta manera se mantiene un control más claro de lo que falta por hacer.

### ✔ Eliminar tareas  
Las tareas se pueden eliminar con una animación suave.  
Además añadí un **historial de tareas eliminadas** para poder recuperarlas cuando sea necesario.

### ✔ Contador de tareas pendientes  
El sistema muestra en tiempo real cuántas tareas faltan por hacer.

### ✔ Persistencia con localStorage  
Todo queda guardado:  
- Tareas  
- Tema claro/oscuro  
- Historial  
- Preferencias  

Aunque cierres la pestaña, la información permanece.

---

## 🎨 Mejoras adicionales que implementé

Además de los requisitos, decidí agregar varias funciones extra para mejorar la estética y la experiencia general del usuario.

### ✨ Sistema de partículas en el fondo  
- Las partículas caen suavemente por la pantalla.  
- No se reinician al cambiar el tema.  
- Cambian de color automáticamente según si el modo es claro u oscuro.  
- Aumenté la cantidad para un efecto visual más llamativo:

```js
const count = Math.round((w * h) / 18000) + 80;


📁 Estructura del proyecto

src/
│
├── components/
│   ├── Particles.jsx
│   ├── TaskItem.jsx
│   ├── TaskForm.jsx
│   ├── Tutorial.jsx
│   └── ToggleTheme.jsx
│
├── pages/
│   └── Home.jsx
│
├── styles/
│   ├── styles.css
│   └── particles.css
│
├── App.jsx
└── main.jsx

------------------------------------------------------------------------------

🛠 Tecnologías utilizadas

El proyecto fue construido con:

React + Vite

JavaScript (ES6+)

CSS puro (sin frameworks de UI)

localStorage

React Hooks:

useState

useEffect

useRef

------------------------------------------------------------------------------

