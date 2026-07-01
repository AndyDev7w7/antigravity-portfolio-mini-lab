# Polar Calculator ❄️

Una calculadora minimalista con un diseño moderno de vidrio esmerilado (glassmorphism) y un motor de cálculo seguro libre de dependencias.

## 📝 Descripción
Polar Calculator es una aplicación web de cálculo estática. Con una estética limpia inspirada en el invierno ártico, ofrece las operaciones aritméticas esenciales, un historial interactivo persistente de tus últimos cálculos y un control robusto de errores matemáticos e inputs inválidos.

## 🛠️ Demostración Técnica
Este proyecto demuestra:
*   **Analizador Sintáctico Seguro (Parser sin eval):** Implementación de una función personalizada de tokenización y análisis que respeta la precedencia de operadores aritméticos (multiplicación/división antes que suma/resta) de manera 100% segura, evitando el uso de `eval()` y los riesgos de inyección de código asociados.
*   **Control de Flujos y Manejo de Errores:** Intercepción explícita de divisiones por cero, devolviendo un mensaje personalizado interactivo en lugar del valor indeterminado `Infinity`.
*   **Validaciones de Entrada Complejas:** Evita la entrada de operadores repetidos consecutivos, gestiona puntos decimales múltiples en un solo operando y permite el uso de signos negativos al inicio de la expresión.
*   **Integración de Historial:** Permite almacenar de forma persistente en `localStorage` los últimos 5 cálculos realizados y recuperarlos directamente a la pantalla al hacer clic sobre ellos.
*   **Compatibilidad con Teclado Físico:** Mapeo de eventos de teclado (`keydown`) para permitir operar la calculadora tanto con ratón como con teclado numérico.

## ✨ Características
*   **Operaciones Básicas:** Suma, resta, multiplicación, división y porcentaje.
*   **Historial Polar:** Panel lateral que almacena y muestra tus últimos 5 cálculos. Al hacer clic en un elemento del historial, se carga de nuevo en la calculadora.
*   **Manejo de División por Cero:** Muestra *"¡Universo roto!"* con humor ante divisiones inválidas.
*   **Entrada Inteligente:** Soporte completo de teclado numérico físico y controles de tecla de borrar carácter individual (`DEL`) y borrar todo (`AC`).
*   **Diseño Glassmorphism Premium:** Interfaz translúcida con sombras difusas, desenfoque de fondo y acentos cian brillantes.

## 🚀 Tecnologías
*   HTML5.
*   CSS3 (Backdrop Filters, CSS Grid y Flexbox).
*   JavaScript Vanilla (ES6+).
*   Google Fonts (Outfit, Inter & Fira Code para el display digital).

## ⚙️ Cómo Ejecutar
Abre el archivo `index.html` en tu navegador web.

## 📂 Estructura del Proyecto
```txt
02-polar-calculator/
├── index.html   # Estructura del teclado y display
├── style.css    # Estilo de vidrio esmerilado, grid de botones y responsivo
├── app.js       # Parser seguro, soporte de teclado e historial
└── README.md    # Documentación del proyecto
```

## 🔮 Mejoras Futuras
*   Añadir operaciones científicas básicas (potencias, raíces cuadradas, logaritmos).
*   Implementar un tema alternativo "Cálido" para contrastar el diseño frío.
*   Añadir función de exportar el historial a un archivo de texto plano.
