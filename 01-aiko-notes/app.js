// Estado de la aplicación
let notes = [];

// Elementos del DOM
const notesGrid = document.getElementById('notes-grid');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const addNoteBtn = document.getElementById('add-note-btn');
const noteModal = document.getElementById('note-modal');
const closeModalBtn = document.getElementById('close-modal');
const cancelBtn = document.getElementById('cancel-btn');
const noteForm = document.getElementById('note-form');
const modalTitleText = document.getElementById('modal-title-text');

// Inputs del formulario
const noteIdInput = document.getElementById('note-id');
const noteTitleInput = document.getElementById('note-title');
const noteContentInput = document.getElementById('note-content');

// Cargar notas desde el reino local al iniciar
const init = () => {
    const savedNotes = localStorage.getItem('aiko_notes_realm');
    if (savedNotes) {
        try {
            notes = JSON.parse(savedNotes);
        } catch (e) {
            notes = [];
        }
    }
    renderAikoNotes();
};

// Guardar notas en el almacenamiento local
const saveNotesToLocalRealm = () => {
    localStorage.setItem('aiko_notes_realm', JSON.stringify(notes));
};

// Renderizar la rejilla de notas
const renderAikoNotes = (notesList = notes) => {
    notesGrid.innerHTML = '';
    
    if (notesList.length === 0) {
        notesGrid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    notesGrid.classList.remove('hidden');
    emptyState.classList.add('hidden');

    notesList.forEach(note => {
        const card = document.createElement('div');
        card.className = `note-card note-${note.color}`;
        
        // Formatear fecha
        const dateFormatted = new Date(note.updatedAt).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        card.innerHTML = `
            <div class="note-header">
                <h3 class="note-title">${escapeHTML(note.title)}</h3>
                <div class="note-actions">
                    <button class="action-btn edit-btn" title="Editar nota">
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4z"/></svg>
                    </button>
                    <button class="action-btn delete-btn" title="Eliminar nota">
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                </div>
            </div>
            <p class="note-content">${escapeHTML(note.content)}</p>
            <div class="note-footer">
                <span>${dateFormatted}</span>
            </div>
        `;

        // Eventos para botones dentro de la tarjeta
        card.querySelector('.edit-btn').addEventListener('click', () => openNoteEditor(note.id));
        card.querySelector('.delete-btn').addEventListener('click', () => deleteAikoNote(note.id));

        notesGrid.appendChild(card);
    });
};

// Escapar HTML para evitar XSS
const escapeHTML = (text) => {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
};

// Modal de control
const openModal = () => {
    noteModal.style.display = 'flex';
};

const closeModal = () => {
    noteModal.style.display = 'none';
    noteForm.reset();
    noteIdInput.value = '';
};

// Crear nueva nota
addNoteBtn.addEventListener('click', () => {
    modalTitleText.textContent = 'Crear Nueva Nota';
    openModal();
});

// Editar nota existente
const openNoteEditor = (id) => {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    modalTitleText.textContent = 'Editar Nota';
    noteIdInput.value = note.id;
    noteTitleInput.value = note.title;
    noteContentInput.value = note.content;

    // Seleccionar color correcto en radio inputs
    const colorRadios = document.getElementsByName('note-color');
    colorRadios.forEach(radio => {
        if (radio.value === note.color) {
            radio.checked = true;
        }
    });

    openModal();
};

// Guardar nota (Form submit)
noteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = noteIdInput.value;
    const title = noteTitleInput.value.trim();
    const content = noteContentInput.value.trim();
    
    // Obtener color seleccionado
    let color = 'purple';
    const colorRadios = document.getElementsByName('note-color');
    for (const radio of colorRadios) {
        if (radio.checked) {
            color = radio.value;
            break;
        }
    }

    if (!title || !content) return;

    if (id) {
        // Modo Edición
        notes = notes.map(note => {
            if (note.id === id) {
                return {
                    ...note,
                    title,
                    content,
                    color,
                    updatedAt: new Date().toISOString()
                };
            }
            return note;
        });
    } else {
        // Modo Creación
        const newNote = {
            id: Date.now().toString(),
            title,
            content,
            color,
            updatedAt: new Date().toISOString()
        };
        notes.unshift(newNote); // Colocar al principio
    }

    saveNotesToLocalRealm();
    renderAikoNotes();
    closeModal();
    // Limpiar input de búsqueda si estuviera activo para mostrar los resultados actualizados
    searchInput.value = '';
});

// Eliminar nota
const deleteAikoNote = (id) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
        notes = notes.filter(note => note.id !== id);
        saveNotesToLocalRealm();
        renderAikoNotes();
    }
};

// Filtro de búsqueda en tiempo real
searchInput.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase().trim();
    if (!text) {
        renderAikoNotes(notes);
        return;
    }
    const filtered = notes.filter(note => 
        note.title.toLowerCase().includes(text) || 
        note.content.toLowerCase().includes(text)
    );
    renderAikoNotes(filtered);
});

// Eventos de cierre de modal
closeModalBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === noteModal) {
        closeModal();
    }
});

// Inicializar la app
init();
