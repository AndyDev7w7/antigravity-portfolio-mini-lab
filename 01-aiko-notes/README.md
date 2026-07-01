# Aiko Notes 💜

Un bloc de notas dinámico y responsivo con una estética ciber-violeta, diseñado para organizar ideas de forma rápida y sencilla.

## 📝 Descripción
Aiko Notes es una aplicación web estática que permite a los usuarios gestionar notas rápidas. Cada nota puede personalizarse con colores temáticos individuales para organizar la información de forma visual. Cuenta con persistencia local automática y filtrado reactivo.

## 🛠️ Demostración Técnica
Este proyecto demuestra:
*   **Manipulación dinámica del DOM:** Creación y modificación de elementos HTML en tiempo real mediante JavaScript.
*   **Persistencia de datos:** Lectura y escritura en la API `localStorage` del navegador para mantener los datos tras recargar la página.
*   **Búsqueda interactiva:** Filtrado dinámico en tiempo real basado en coincidencia de subcadenas (case-insensitive) sobre títulos y contenidos.
*   **Gestión de ventanas emergentes (Modales):** Manejo de modales nativos para creación y edición de elementos sin recargar la página o redirigir.
*   **UX/UI responsiva:** Diseño CSS moderno basado en Flexbox y Grid, adaptable tanto a dispositivos móviles como a pantallas de escritorio.

## ✨ Características
*   **CRUD Completo:** Crear, Leer, Actualizar (Editar) y Borrar notas.
*   **Persistencia Local:** Tus notas permanecen guardadas en tu navegador.
*   **Búsqueda Reactiva:** Filtra las notas de inmediato mientras escribes en la barra de búsqueda.
*   **Clasificación por Colores:** Elige entre 5 tonalidades pasteles para etiquetar tus notas.
*   **Diseño Oscuro y Responsivo:** Visualización adaptada y cómoda con un fondo violeta oscuro elegante.

## 🚀 Tecnologías
*   HTML5 semántico.
*   CSS3 (Variables personalizadas, Flexbox, Grid y animaciones).
*   JavaScript Vanilla (ES6+).
*   Google Fonts (Outfit & Inter).

## ⚙️ Cómo Ejecutar
Abre el archivo `index.html` directamente en cualquier navegador moderno.

## 📂 Estructura del Proyecto
```txt
01-aiko-notes/
├── index.html   # Estructura e interfaz
├── style.css    # Diseño, animaciones y tema ciber-violeta
├── app.js       # Lógica del CRUD, búsqueda y localStorage
└── README.md    # Documentación del proyecto
```

## 🔮 Mejoras Futuras
*   Añadir un editor de texto enriquecido (Rich Text) básico.
*   Permitir ordenar notas por fecha de creación o de última modificación.
*   Añadir la opción de fijar (pin) notas importantes al inicio de la rejilla.
