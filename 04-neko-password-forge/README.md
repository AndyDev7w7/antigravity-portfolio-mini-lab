# Neko Password Forge 🐱⚔️

Un generador de contraseñas seguras con estética terminal cyberpunk, cálculo de entropía en tiempo real e inclusión garantizada de caracteres seleccionados.

## 📝 Descripción
Neko Password Forge es una utilidad estática para la forja de contraseñas. Permite configurar la longitud y la composición del string (mayúsculas, minúsculas, números y símbolos) y calcula matemáticamente la entropía del resultado para determinar su robustez de cifrado en tiempo real, todo con una experiencia de consola interactiva.

## 🛠️ Demostración Técnica
Este proyecto demuestra:
*   **Algoritmos de Generación Aleatoria Calificada:** En lugar de una selección completamente desestructurada, el generador garantiza que se incluya *al menos un carácter* de cada conjunto habilitado en la clave final para prevenir fallos lógicos en longitudes cortas.
*   **Mezcla de Cadenas Segura:** Uso del algoritmo de barajado de *Fisher-Yates* para reordenar aleatoriamente los caracteres y eliminar cualquier patrón predecible en el inicio del string.
*   **Cálculo de Entropía Dinámica (Seguridad Informática):** Implementación de la fórmula de entropía de información de contraseñas $E = L \times \log_2(R)$ (donde $L$ es la longitud y $R$ es el tamaño del conjunto total de caracteres elegibles) para dar una calificación científica de fuerza (Débil, Moderada, Fuerte).
*   **Integración con API de Portapapeles:** Interacción nativa y asíncrona con el portapapeles del sistema operativo usando la API `navigator.clipboard`.
*   **Interacciones en Tiempo Real:** Regeneración automática e inmediata de la contraseña al desplazar el deslizador o cambiar las configuraciones de casillas de verificación.

## ✨ Características
*   **Longitud Flexible:** Genera contraseñas desde 6 hasta 32 caracteres usando un range input estilizado.
*   **Fuerza de Cifrado Visual:** Barra de color reactiva (rojo, amarillo, verde) y texto descriptivo que calcula la entropía sobre la marcha.
*   **Copiado Rápido de un Clic:** Botón para copiar con tooltip animado de confirmación.
*   **Seguridad Inteligente:** Impide desmarcar todas las opciones de caracteres para evitar strings vacíos.
*   **Consola de Retroalimentación:** Línea de comandos simulada que da comentarios chistosos sobre la calidad de la contraseña.

## 🚀 Tecnologías
*   HTML5.
*   CSS3 (Glow filters, custom slider pseudoelements y flexbox).
*   JavaScript Vanilla (ES6+).
*   Google Fonts (Outfit, Inter & Fira Code para el visor y la consola).

## ⚙️ Cómo Ejecutar
Abre el archivo `index.html` en tu navegador de preferencia.

## 📂 Estructura del Proyecto
```txt
04-neko-password-forge/
├── index.html   # Estructura del panel de control e inputs
├── style.css    # Estilo cyberpunk neón, personalización de toggles y barra de fuerza
├── app.js       # Algoritmo de forjado, barajado de Fisher-Yates, clipboard y entropía
└── README.md    # Documentación del proyecto
```

## 🔮 Mejoras Futuras
*   Añadir generador de frases de contraseña legibles por humanos (estilo XKCD).
*   Permitir excluir caracteres similares/ambiguos (ej. `I, l, 1, O, 0`).
*   Agregar un efecto visual de desencriptación ("Matrix digital hacker effect") al generar la contraseña.
