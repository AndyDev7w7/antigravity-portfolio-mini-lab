# Fetuccini Tasks 🍝

Un administrador de tareas diario minimalista con un divertido toque de cocina italiana, diseñado para organizar tu día a día "al dente".

## 📝 Descripción
Fetuccini Tasks es un gestor de tareas (To-Do List) estático. Incorpora una burbuja de voz interactiva donde el Chef Fetuccini reacciona y te da feedback humorístico según creas, completas o eliminas tareas. Incluye filtrado reactivo por pestañas y almacenamiento local persistente.

## 🛠️ Demostración Técnica
Este proyecto demuestra:
*   **Gestión de Estados e Interfaz de Usuario:** Sincronización del estado lógico en memoria (tareas pendientes vs completadas) con el DOM y las pestañas de filtrado dinámico.
*   **Diseño de UX Conversacional (Microcopy):** Integración de mensajes dinámicos aleatorios según la acción realizada por el usuario para crear una experiencia memorable.
*   **Event Delegation y Data Binding:** Vinculación directa de controladores de eventos dinámicos para operaciones CRUD en listas generadas al vuelo.
*   **Transiciones y Animaciones CSS:** Efectos visuales de tachado mediante pseudo-elementos, animaciones de flotado SVG para el estado vacío, y transiciones de opacidad fluidas.
*   **Almacenamiento Local Simple:** Guardado estructurado en `localStorage` con sanitización básica de cadenas.

## ✨ Características
*   **Administración Rápida:** Crea, marca y elimina tareas con facilidad.
*   **Pestañas de Filtrado:** Filtra rápidamente tus tareas entre "Todas", "Pendientes" y "Completadas".
*   **La Voz del Chef:** Comentarios de voz contextuales y chistosos del Chef Fetuccini para motivarte en tu día.
*   **Limpieza de Cocina:** Botón para purgar todas las tareas completadas del plato de un solo golpe.
*   **Contador Dinámico:** Muestra el número total de fideos (tareas) pendientes en tiempo real.
*   **Diseño Cálido Oscuro:** Combinación estética de colores gris carbón y naranja terracota.

## 🚀 Tecnologías
*   HTML5.
*   CSS3 (Flexbox, animaciones de opacidad/desplazamiento y variables).
*   JavaScript Vanilla (ES6+).
*   Google Fonts (Outfit & Inter).

## ⚙️ Cómo Ejecutar
Abre el archivo `index.html` en tu navegador web.

## 📂 Estructura del Proyecto
```txt
03-fetuccini-tasks/
├── index.html   # Estructura del To-Do y burbuja del chef
├── style.css    # Diseño de checkboxes personalizados, lista y tema naranja
├── app.js       # Mensajes del Chef, filtros, CRUD y localStorage
└── README.md    # Documentación del proyecto
```

## 🔮 Mejoras Futuras
*   Añadir categorías de tareas (ej. Trabajo, Hogar, Estudiar) con diferentes íconos de pasta.
*   Implementar fechas de vencimiento con recordatorio de "Cocción pasada".
*   Agregar un mini minijuego de clicker de cocina cuando el plato esté completamente vacío.
