# Antigravity Portfolio Mini-Lab 🧪✨

¡Bienvenido al **Mini-Lab de Portafolio**! Esta es una colección curada de pequeños proyectos web diseñados y desarrollados con un enfoque en la simplicidad, código limpio, UI moderna y atractiva, y fundamentos sólidos de desarrollo de software.

Este repositorio está construido en su totalidad con **Vanilla HTML, CSS y JavaScript**, priorizando la velocidad de carga, la portabilidad y la legibilidad del código. Cada proyecto se comporta como un módulo independiente con su propia identidad visual y documentación.

---

## 📂 Estructura de Proyectos

Aquí tienes la lista completa de proyectos integrados en el laboratorio, ordenados por su enfoque y las habilidades clave que demuestran:

| # | Proyecto | Descripción | Habilidades Demostradas |
| :--- | :--- | :--- | :--- |
| 01 | **[Aiko Notes](./01-aiko-notes/)** | Aplicación intuitiva de notas rápidas con búsqueda en tiempo real y persistencia local. | CRUD básico, manipulación avanzada del DOM, persistencia con `localStorage` y búsqueda dinámica. |
| 02 | **[Polar Calculator](./02-polar-calculator/)** | Calculadora científica minimalista y limpia con historial de operaciones y estética polar de vidrio esmerilado. | Lógica pura, validación de expresiones matemáticas, control de errores (división por cero). |
| 03 | **[Fetuccini Tasks](./03-fetuccini-tasks/)** | Gestor de tareas diario con filtros interactivos por estado (completadas, pendientes) y microcopy amigable. | Gestión de estados en UI, filtros dinámicos, persistencia local y UX conversacional. |
| 04 | **[Neko Password Forge](./04-neko-password-forge/)** | Generador de contraseñas seguras con indicador de entropía en tiempo real y copy-to-clipboard de un clic. | Algoritmos de aleatoriedad seguros, interactividad con API de portapapeles, cálculo de fuerza conceptual. |
| 05 | **[Lys Landing Page](./05-lys-landing-page/)** | Landing page de producto premium con estética ultra-moderna oscura para un asistente IA ficticio. | CSS avanzado, animaciones suaves sin librerías externas, maquetación responsive, jerarquía tipográfica. |
| 06 | **[Furina Quiz Game](./06-furina-quiz-game/)** | Juego de preguntas interactivo con barra de progreso, feedback inmediato de aciertos/errores y estética de teatro. | Manejo de estructuras de datos (JSON/Arrays), máquina de estados sencilla para juego, animaciones y flujos. |

---

## 🚀 Cómo Ejecutar los Proyectos

Todos los proyectos son completamente **estáticos y autónomos**. No requieren compilación ni bases de datos complejas.

### Ejecución Local Directa
1. **Clona** este repositorio en tu máquina local.
2. Abre el archivo **`index.html`** que se encuentra en la raíz del proyecto directamente en tu navegador web preferido (Google Chrome, Firefox, Safari, Edge).
3. Utiliza la interfaz del **Dashboard** centralizado para navegar de forma fluida entre todos los proyectos del portafolio.

*Opcional para desarrollo:* Si deseas usar un servidor de desarrollo local para recarga en vivo (Live Reload):
```bash
# Si tienes Node.js instalado, puedes usar:
npx serve .

# O si usas Python:
python -m http.server 8000
```
Luego abre `http://localhost:8000` (o el puerto indicado) en tu navegador.

---

## 🎨 Identidad Visual y Estilo

El laboratorio sigue las siguientes reglas estéticas:
*   **Modo Oscuro Integrado:** Todos los proyectos están diseñados para descansar la vista con paletas semi-oscuras muy cuidadas y acentos neón y pasteles.
*   **Microcopy Humano:** Frases con humor inteligente y guiños a la cultura tecnológica en momentos clave de la interacción de la app.
*   **Sin Assets Externos Protegidos:** Todo el apartado gráfico de íconos o placeholders se genera mediante **SVG y CSS inline** para garantizar que el repositorio funcione completamente sin conexión a internet y sin riesgos de copyright.

---

## 🛠️ Roadmap de Futuras Mejoras

Si bien el enfoque actual es mantener el portafolio ligero y en Vanilla JS, aquí están algunas mejoras planificadas para versiones futuras:
- [ ] **Soporte de Exportación de Datos:** Añadir la opción de descargar notas (`Aiko Notes`) y tareas (`Fetuccini Tasks`) en formato JSON o Markdown.
- [ ] **Modo Offline PWA:** Configurar un `ServiceWorker` simple para convertir todo el mini-laboratorio en una Progressive Web App (PWA) instalable y funcional sin internet.
- [ ] **Estadísticas de Tareas:** Incorporar un pequeño gráfico circular o barra de progreso visual de productividad semanal en `Fetuccini Tasks` usando SVG dinámico.
- [ ] **Tematización Dinámica:** Permitir alternar de forma global entre diferentes paletas de colores (Ciber-morado, Hielo-polar, Naranja-cálido) directamente desde el Dashboard.

---

Hecho con ☕, código limpio y dedicación por **Aiden / Andy / Nekophrenic**.
