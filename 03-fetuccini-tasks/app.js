// Estado de la aplicación
let tasks = [];
let activeFilter = 'all';

// Elementos del DOM
const tasksList = document.getElementById('tasks-list');
const emptyState = document.getElementById('empty-state');
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const chefMessage = document.getElementById('chef-message');
const pendingCount = document.getElementById('pending-count');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const filterTabs = document.querySelectorAll('.filter-tab');

// Mensajes de personalidad del Chef Fetuccini
const chefQuotes = {
    welcome: [
        "¡Mamma mia! Bienvenido a tu cocina de productividad. ¿Qué cocinaremos hoy?",
        "El ingrediente secreto de la productividad es... ¡hacer tus tareas!",
        "Un fideo a la vez, comandante. Todo saldrá al dente.",
        "La cocina está lista, los códigos calientes. ¡A trabajar!"
    ],
    create: [
        "¡Nueva tarea agregada a la olla! Cocinando a fuego lento...",
        "¡Añadimos una pizca de responsabilidad a nuestro plato!",
        "Ingrediente preparado. ¡Esta receta va a quedar espectacular!",
        "¡Listo! Tarea anotada. Fetuccini nunca olvida un ingrediente."
    ],
    complete: [
        "¡Fetuccini aprueba esta tarea! ¡Bellísimo! 🍝",
        "¡Excelente! Esta tarea está cocinada y lista para servir.",
        "¡Plato limpio! Tu productividad está en su punto ideal hoy.",
        "¡Mamma mia! Eso es lo que yo llamo eficiencia al dente."
    ],
    delete: [
        "Tarea eliminada. ¡Mantener la cocina limpia es vital!",
        "Descartando ingredientes viejos. ¡Solo calidad en este plato!",
        "¡Fuera de mi cocina! Haremos espacio para mejores cosas."
    ],
    clearCompleted: [
        "¡Mesa limpia! Hemos retirado todos los platos terminados.",
        "¡Cocina despejada! Listos para la siguiente orden de tareas.",
        "Espacio liberado. ¡Huele a productividad fresca!"
    ],
    allDone: [
        "¡Increíble! No queda nada en el plato. ¡Es hora de un buen espresso! ☕",
        "¡Todos los fideos terminados! Fetuccini te felicita con orgullo.",
        "¡Menú completado! Eres el chef supremo de la organización."
    ]
};

// Obtener una frase aleatoria según la categoría
const getRandomQuote = (category) => {
    const list = chefQuotes[category];
    const randomIndex = Math.floor(Math.random() * list.length);
    return list[randomIndex];
};

// Actualizar el mensaje del Chef
const updateChefMessage = (category) => {
    const text = getRandomQuote(category);
    
    // Animación simple de desvanecimiento de texto
    chefMessage.style.opacity = 0;
    setTimeout(() => {
        chefMessage.textContent = text;
        chefMessage.style.opacity = 1;
    }, 150);
};

// Estilo CSS para animación rápida de opacidad
chefMessage.style.transition = 'opacity 0.2s ease';

// Cargar tareas al iniciar
const init = () => {
    const savedTasks = localStorage.getItem('fetuccini_tasks_realm');
    if (savedTasks) {
        try {
            tasks = JSON.parse(savedTasks);
        } catch (e) {
            tasks = [];
        }
    }
    
    // Mensaje de bienvenida inicial
    updateChefMessage('welcome');
    renderFetucciniTasks();
};

// Guardar tareas en localStorage
const saveTasksToLocalRealm = () => {
    localStorage.setItem('fetuccini_tasks_realm', JSON.stringify(tasks));
};

// Renderizar lista de tareas
const renderFetucciniTasks = () => {
    tasksList.innerHTML = '';
    
    // Contar pendientes
    const activeTasksCount = tasks.filter(t => !t.completed).length;
    pendingCount.textContent = `${activeTasksCount} tarea${activeTasksCount !== 1 ? 's' : ''} pendiente${activeTasksCount !== 1 ? 's' : ''}`;

    // Mostrar/ocultar botón de limpiar completadas
    const hasCompletedTasks = tasks.some(t => t.completed);
    if (hasCompletedTasks) {
        clearCompletedBtn.classList.remove('hidden');
    } else {
        clearCompletedBtn.classList.add('hidden');
    }

    // Filtrar tareas según la pestaña activa
    let filteredTasks = tasks;
    if (activeFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (activeFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }

    // Estado vacío
    if (filteredTasks.length === 0) {
        tasksList.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    tasksList.classList.remove('hidden');
    emptyState.classList.add('hidden');

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="task-left">
                <label class="task-checkbox-container">
                    <input type="checkbox" ${task.completed ? 'checked' : ''}>
                    <span class="checkmark"></span>
                </label>
                <span class="task-text">${escapeHTML(task.text)}</span>
            </div>
            <button class="delete-task-btn" title="Eliminar tarea">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
        `;

        // Evento checkbox toggle
        const checkbox = li.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', () => toggleTaskStatus(task.id));

        // Evento eliminar
        const deleteBtn = li.querySelector('.delete-task-btn');
        deleteBtn.addEventListener('click', () => deleteFetucciniTask(task.id));

        tasksList.appendChild(li);
    });
};

const escapeHTML = (text) => {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
};

// Agregar tarea
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;

    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.unshift(newTask);
    saveTasksToLocalRealm();
    renderFetucciniTasks();
    taskInput.value = '';

    updateChefMessage('create');
});

// Cambiar estado completada/pendiente
const toggleTaskStatus = (id) => {
    let targetCompleted = false;
    tasks = tasks.map(task => {
        if (task.id === id) {
            targetCompleted = !task.completed;
            return { ...task, completed: targetCompleted };
        }
        return task;
    });

    saveTasksToLocalRealm();
    renderFetucciniTasks();

    if (targetCompleted) {
        // Verificar si completó TODO
        const allCompleted = tasks.length > 0 && tasks.every(t => t.completed);
        if (allCompleted) {
            updateChefMessage('allDone');
        } else {
            updateChefMessage('complete');
        }
    }
};

// Eliminar tarea
const deleteFetucciniTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
    saveTasksToLocalRealm();
    renderFetucciniTasks();
    updateChefMessage('delete');
};

// Limpiar completadas
clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasksToLocalRealm();
    renderFetucciniTasks();
    updateChefMessage('clearCompleted');
});

// Configurar filtros dinámicos
filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Quitar clase activa de los otros
        filterTabs.forEach(t => t.classList.remove('active'));
        // Agregar clase activa al actual
        tab.classList.add('active');
        
        activeFilter = tab.getAttribute('data-filter');
        renderFetucciniTasks();
    });
});

// Inicializar la app
init();
