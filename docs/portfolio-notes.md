# Notas del Portafolio: Mini Lab

Este documento recopila las decisiones de diseño, la arquitectura del código y las notas de desarrollo durante la construcción del mini laboratorio.

## Decisiones de Arquitectura

1.  **Enfoque Sin Dependencias (Zero Dependencies):**
    Para garantizar la portabilidad y la facilidad de ejecución local, todos los proyectos web utilizan tecnologías puras (HTML5, CSS3, JavaScript Vanilla). No es necesario ejecutar `npm install` ni levantar servidores complejos; cualquier navegador moderno puede renderizar los proyectos abriendo el archivo `index.html`.
2.  **Modularidad de Estilos:**
    Cada proyecto tiene su propia hoja de estilos (`style.css`), lo que los hace completamente autónomos e independientes. De esta manera, se evita que los cambios en un proyecto afecten a los demás y se permite que cada uno tenga una identidad de color única.
3.  **Persistencia Simple:**
    En los proyectos que requieren guardar datos (`Aiko Notes` y `Fetuccini Tasks`), se optó por la API `localStorage`. Esto permite persistencia de datos del lado del cliente sin la sobrecarga de configurar una base de datos local o backend.
4.  **Manejo de Errores y Validaciones:**
    *   **Polar Calculator:** Se implementa un analizador de expresiones simple que valida la entrada antes de evaluar, asegurándose de no realizar llamadas directas e inseguras a `eval`. Se gestiona la división por cero de forma explícita para evitar que retorne `Infinity` en la interfaz.
    *   **Neko Password Forge:** La lógica de generación asegura la inclusión real de las opciones seleccionadas y calcula la seguridad de la contraseña basándose en entropía básica (número de tipos de caracteres y longitud).

## Sistema de Diseño y Estética

*   **Identidad Visual:** Todos los proyectos siguen una estética moderna semi-oscura y oscura con bordes redondeados y tipografía tipográfica limpia de Google Fonts (usando principalmente *Outfit* e *Inter*).
*   **Acentos de Color:**
    *   *Dashboard:* `#6366f1` (Indigo/Glow)
    *   *Aiko Notes:* `#8b5cf6` (Morado/Violeta)
    *   *Polar Calculator:* `#06b6d4` (Azul Polar/Cian)
    *   *Fetuccini Tasks:* `#f97316` (Naranja Terracota/Pasta)
    *   *Neko Password Forge:* `#ec4899` (Cyberpunk Rosa/Magenta)
    *   *Lys Landing Page:* `#14b8a6` (Verde Azulado / Dorado Metálico)
    *   *Furina Quiz Game:* `#3b82f6` (Azul Real/Dorado Teatral)
