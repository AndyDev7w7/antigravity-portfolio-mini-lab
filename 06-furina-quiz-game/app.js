// Estructura de preguntas
const questions = [
    {
        question: "¿Cuál es el principal beneficio de usar LocalStorage en el desarrollo web frontend?",
        options: [
            "Envía datos automáticamente a una base de datos central en la nube.",
            "Persiste datos estructurados en el navegador del usuario de forma local y offline.",
            "Compila código JavaScript en tiempo de ejecución para mayor velocidad.",
            "Permite aplicar estilos CSS dinámicos de forma automática."
        ],
        correctIndex: 1, // B
        letter: "B"
    },
    {
        question: "¿Qué tecnologías componen el núcleo recomendado para crear interfaces responsivas rápidas y sin dependencias pesadas?",
        options: [
            "Kubernetes, Docker y configuraciones YAML.",
            "Java, SQL Server y servidores Apache Tomcat.",
            "HTML5 semántico y CSS3 puro (Flexbox/Grid).",
            "NodeJS, Express y bases de datos PostgreSQL."
        ],
        correctIndex: 2, // C
        letter: "C"
    },
    {
        question: "En ciberseguridad, ¿qué mide conceptualmente la 'entropía' de una contraseña?",
        options: [
            "La velocidad de transferencia de la clave en una red local.",
            "El espacio de almacenamiento que ocupa el archivo de la clave.",
            "La cantidad de bits de información aleatoria y su nivel de complejidad matemática.",
            "El número de veces que se ha ingresado la clave de forma errónea."
        ],
        correctIndex: 2, // C
        letter: "C"
    },
    {
        question: "¿Para qué sirve principalmente la API nativa de JavaScript 'Intersection Observer'?",
        options: [
            "Para escuchar eventos de clic y doble clic en dispositivos móviles.",
            "Para detectar asíncronamente cuándo un elemento entra o sale del viewport del navegador.",
            "Para encriptar strings y contraseñas usando algoritmos simétricos.",
            "Para realizar peticiones HTTP de tipo GET y POST a servidores remotos."
        ],
        correctIndex: 1, // B
        letter: "B"
    },
    {
        question: "¿Cuál es el propósito fundamental de un sistema de control de versiones como Git?",
        options: [
            "Alojar páginas web y darlas de alta en buscadores.",
            "Monitorear la velocidad de carga de un servidor en producción.",
            "Medir el rendimiento del procesador de la máquina local.",
            "Registrar el historial de cambios del código fuente y facilitar el trabajo colaborativo."
        ],
        correctIndex: 3, // D
        letter: "D"
    }
];

// Estado del Quiz
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;

// Elementos del DOM
const screenStart = document.getElementById('screen-start');
const screenQuiz = document.getElementById('screen-quiz');
const screenResults = document.getElementById('screen-results');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionCounter = document.getElementById('question-counter');
const progressBarFill = document.getElementById('progress-bar-fill');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackMessage = document.getElementById('feedback-message');

const resultEmoji = document.getElementById('result-emoji');
const resultTitle = document.getElementById('result-title');
const resultScore = document.getElementById('result-score');
const resultDesc = document.getElementById('result-desc');

// Iniciar cuestionario
const startQuiz = () => {
    screenStart.classList.add('hidden');
    screenResults.classList.add('hidden');
    screenQuiz.classList.remove('hidden');
    
    currentQuestionIndex = 0;
    score = 0;
    
    loadQuestion();
};

// Cargar pregunta actual
const loadQuestion = () => {
    selectedOptionIndex = null;
    nextBtn.classList.add('hidden');
    feedbackMessage.innerHTML = '';
    feedbackMessage.className = 'feedback-message';
    
    const question = questions[currentQuestionIndex];
    
    // Actualizar progreso
    const totalQuestions = questions.length;
    const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    progressBarFill.style.width = `${progressPercent}%`;
    questionCounter.textContent = `Pregunta ${currentQuestionIndex + 1} de ${totalQuestions}`;
    
    // Título de la pregunta
    questionText.textContent = question.question;
    
    // Limpiar y renderizar opciones
    optionsContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    
    question.options.forEach((option, index) => {
        const card = document.createElement('div');
        card.className = 'option-card';
        card.innerHTML = `
            <span class="option-letter">${letters[index]}</span>
            <span class="option-text">${escapeHTML(option)}</span>
        `;
        
        card.addEventListener('click', () => selectOption(card, index));
        optionsContainer.appendChild(card);
    });
};

const escapeHTML = (text) => {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
};

// Seleccionar respuesta
const selectOption = (selectedCard, optionIndex) => {
    if (selectedOptionIndex !== null) return; // Evitar múltiples selecciones
    
    selectedOptionIndex = optionIndex;
    const question = questions[currentQuestionIndex];
    const isCorrect = optionIndex === question.correctIndex;
    const allCards = optionsContainer.querySelectorAll('.option-card');
    
    // Desactivar interacciones
    allCards.forEach(card => card.classList.add('disabled'));
    
    if (isCorrect) {
        score++;
        selectedCard.classList.add('correct');
        feedbackMessage.textContent = '¡Una actuación brillante! Respuesta correcta.';
        feedbackMessage.classList.add('feedback-correct');
    } else {
        selectedCard.classList.add('incorrect');
        feedbackMessage.textContent = `¡Abucheos en la sala! La respuesta correcta era la opción ${question.letter}.`;
        feedbackMessage.classList.add('feedback-incorrect');
        
        // Revelar cuál era la correcta
        allCards[question.correctIndex].classList.add('revealed-correct');
    }
    
    nextBtn.classList.remove('hidden');
};

// Pasar a la siguiente escena
const nextQuestion = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
};

// Mostrar pantalla de resultados
const showResults = () => {
    screenQuiz.classList.add('hidden');
    screenResults.classList.remove('hidden');
    
    const total = questions.length;
    resultScore.textContent = `${score}/${total}`;
    
    if (score === total) {
        resultEmoji.textContent = '👑';
        resultTitle.textContent = '¡Ovación de Pie!';
        resultDesc.textContent = '¡Una actuación verdaderamente divina! La crítica aclama tu intelecto y el público del teatro arroja flores al escenario. Eres un maestro absoluto.';
    } else if (score >= 3) {
        resultEmoji.textContent = '👏';
        resultTitle.textContent = 'Aplausos del Público';
        resultDesc.textContent = '¡Muy buena función! El teatro reconoce tu esfuerzo y te despide con un cálido aplauso general. Tienes fundamentos excelentes.';
    } else {
        resultEmoji.textContent = '🎭';
        resultTitle.textContent = 'Silencio en la Sala';
        resultDesc.textContent = 'El telón cae en un silencio reflexivo. Tal vez haga falta otra ronda de ensayos antes de volver a presentarse ante este público tan exigente.';
    }
};

// Reiniciar cuestionario
const restartQuiz = () => {
    screenResults.classList.add('hidden');
    screenQuiz.classList.add('hidden');
    screenStart.classList.remove('hidden');
};

// Configurar Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
