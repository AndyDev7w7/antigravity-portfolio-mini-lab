# Furina Quiz Game 🎭🌊

Un juego interactivo de preguntas y respuestas con estética de ópera teatral y agua, barra de progreso interactiva y evaluaciones de desempeño personalizadas.

## 📝 Descripción
Furina Quiz Game es una aplicación web de trivia estática. Ambientado en un escenario dramático, desafía a los usuarios con preguntas técnicas clave (desarrollo web, seguridad, APIs), dando retroalimentación inmediata y calificando el resultado final como si fuera una obra de teatro criticada por su público.

## 🛠️ Demostración Técnica
Este proyecto demuestra:
*   **Modelado y Estructura de Datos (JSON):** Organización limpia de preguntas, opciones e índices de acierto estructurados en arrays de objetos de JavaScript.
*   **Máquina de Estados de Flujo Básica:** Control de transiciones de pantalla (Inicio -> Juego -> Resultados) manipulando clases de visualización CSS (`hidden`) sin recargar la página.
*   **Validaciones y Control de Eventos:** Bloqueo dinámico de clicks en otras opciones una vez seleccionada una respuesta para asegurar la integridad de la partida.
*   **Animaciones y Retroalimentación Directa:** Inyección reactiva de clases de color (Verde para acierto, Rojo para error) y animación de parpadeo para revelar la opción correcta.
*   **Condicionales de UI Dinámicos:** Mapeo de puntajes finales a microcopys de resultados, cambiando emojis, títulos y textos descriptivos en base al desempeño.

## ✨ Características
*   **Temática Dramática e Inmersiva:** Estilo visual azul marino con detalles dorados y tipografía clásica.
*   **Preguntas Técnicas Reales:** Enfocado en evaluar conceptos prácticos de programación, Git, localStorage, entropía y observers.
*   **Progreso Visual Directo:** Barra de progreso reactiva y contador numérico en tiempo real.
*   **Retroalimentación Teatral:** Mensajes contextuales divertidos de felicitación o abucheo simulado.
*   **Resultados y Calificación:** Escena final con medidor de score y 3 rangos de reseña teatral (Ovación de pie, Aplausos del público, Silencio en la sala).

## 🚀 Tecnologías
*   HTML5.
*   CSS3 (Flexbox, variables, animaciones e inyecciones de estado).
*   JavaScript Vanilla (ES6+).
*   Google Fonts (Cinzel, Outfit & Inter).

## ⚙️ Cómo Ejecutar
Abre el archivo `index.html` en tu navegador web.

## 📂 Estructura del Proyecto
```txt
06-furina-quiz-game/
├── index.html   # Estructura del escenario, barras y pantallas
├── style.css    # Diseño de teatro, colores correctos/incorrectos y responsivo
├── app.js       # Listado de preguntas, validación de respuestas y máquina de estados
└── README.md    # Documentación del proyecto
```

## 🔮 Mejoras Futuras
*   Añadir un cronómetro regresivo de tiempo límite por pregunta (ej. 15 segundos para responder).
*   Implementar un banco de preguntas aleatorizado (barajar el orden de preguntas y de opciones).
*   Permitir seleccionar diferentes categorías de preguntas antes de iniciar (ej. Solo Frontend, Solo Backend, General).
