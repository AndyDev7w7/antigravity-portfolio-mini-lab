// Conjuntos de caracteres
const CHAR_SETS = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:\',./<>?'
};

// Elementos del DOM
const passwordOutput = document.getElementById('password-output');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const copyTooltip = document.getElementById('copy-tooltip');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const strengthText = document.getElementById('strength-text');
const strengthBar = document.getElementById('strength-bar');
const terminalMessage = document.getElementById('terminal-message');

const optUppercase = document.getElementById('opt-uppercase');
const optLowercase = document.getElementById('opt-lowercase');
const optNumbers = document.getElementById('opt-numbers');
const optSymbols = document.getElementById('opt-symbols');

// Mensajes humorísticos del terminal Neko
const terminalQuotes = {
    weak: [
        "¡Cuidado! Esta clave es tan débil que un gatito podría descifrarla.",
        "Seguridad nivel galleta de la fortuna. Forja algo mejor.",
        "¿Una contraseña de este nivel? Aiko te está mirando con decepción."
    ],
    medium: [
        "Forjado aceptable. Detendrá a la mayoría de intrusos básicos.",
        "Contraseña con defensa moderada. Suficiente para uso casual.",
        "El escudo está arriba, pero tiene algunas grietas. Es decente."
    ],
    strong: [
        "¡Forja legendaria! Aiko aprueba este cifrado infranqueable. 🐱⚔️",
        "Seguridad máxima. Tus secretos están sellados en la blockchain neko.",
        "Cifrado forjado con éxito. Úsalo con sabiduría, comandante."
    ]
};

// Generar una contraseña aleatoria
const generatePassword = () => {
    const length = parseInt(lengthSlider.value);
    
    // Obtener los conjuntos activos
    const activePools = [];
    let combinedPool = '';
    
    if (optUppercase.checked) {
        activePools.push(CHAR_SETS.uppercase);
        combinedPool += CHAR_SETS.uppercase;
    }
    if (optLowercase.checked) {
        activePools.push(CHAR_SETS.lowercase);
        combinedPool += CHAR_SETS.lowercase;
    }
    if (optNumbers.checked) {
        activePools.push(CHAR_SETS.numbers);
        combinedPool += CHAR_SETS.numbers;
    }
    if (optSymbols.checked) {
        activePools.push(CHAR_SETS.symbols);
        combinedPool += CHAR_SETS.symbols;
    }

    // Validación básica: al menos un conjunto seleccionado
    if (activePools.length === 0) {
        passwordOutput.textContent = 'Selecciona una opción';
        passwordOutput.classList.add('placeholder-text');
        updateStrength(0, 0);
        terminalMessage.textContent = 'Error de forja: Se requiere al menos un conjunto de caracteres.';
        return;
    }

    let passwordChars = [];

    // 1. Garantizar al menos un carácter de cada tipo seleccionado para alta calidad
    activePools.forEach(pool => {
        const randIndex = Math.floor(Math.random() * pool.length);
        passwordChars.push(pool[randIndex]);
    });

    // 2. Rellenar el resto de la longitud con caracteres combinados
    for (let i = passwordChars.length; i < length; i++) {
        const randIndex = Math.floor(Math.random() * combinedPool.length);
        passwordChars.push(combinedPool[randIndex]);
    }

    // 3. Mezclar los caracteres (Fisher-Yates Shuffle) para no dejar los primeros en orden predecible
    for (let i = passwordChars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = passwordChars[i];
        passwordChars[i] = passwordChars[j];
        passwordChars[j] = temp;
    }

    const generatedPassword = passwordChars.join('');
    
    // Mostrar contraseña
    passwordOutput.textContent = generatedPassword;
    passwordOutput.classList.remove('placeholder-text');

    // Calcular y actualizar fuerza
    calculateAndRenderStrength(generatedPassword, combinedPool.length);
};

// Calcular la fuerza basándonos en la Entropía de la contraseña: E = L * log2(R)
const calculateAndRenderStrength = (password, poolSize) => {
    const length = password.length;
    const entropy = length * Math.log2(poolSize);
    
    // Quitar clases previas del bar
    strengthBar.className = 'strength-bar';
    
    let strengthCategory = '';
    
    if (entropy < 35) {
        // Débil
        strengthBar.classList.add('bar-weak');
        strengthBar.style.width = '30%';
        strengthText.textContent = 'Débil';
        strengthText.style.color = 'var(--strength-weak)';
        strengthCategory = 'weak';
    } else if (entropy >= 35 && entropy < 62) {
        // Media
        strengthBar.classList.add('bar-medium');
        strengthBar.style.width = '65%';
        strengthText.textContent = 'Moderada';
        strengthText.style.color = 'var(--strength-medium)';
        strengthCategory = 'medium';
    } else {
        // Fuerte
        strengthBar.classList.add('bar-strong');
        strengthBar.style.width = '100%';
        strengthText.textContent = 'Fuerte';
        strengthText.style.color = 'var(--strength-strong)';
        strengthCategory = 'strong';
    }

    // Actualizar mensaje del terminal aleatoriamente según la categoría
    const quotes = terminalQuotes[strengthCategory];
    const randQuote = quotes[Math.floor(Math.random() * quotes.length)];
    terminalMessage.textContent = randQuote;
};

// Actualizar barra a estado vacío
const updateStrength = (width, text) => {
    strengthBar.className = 'strength-bar';
    strengthBar.style.width = `${width}%`;
    strengthText.textContent = text ? 'Ninguno' : '';
    strengthText.style.color = 'var(--text-secondary)';
};

// Copiar al portapapeles
const copyToClipboard = () => {
    const password = passwordOutput.textContent;
    if (password === 'Selecciona una opción' || password === 'Generando clave...') return;

    navigator.clipboard.writeText(password).then(() => {
        // Cambiar tooltip a "¡Copiado!"
        copyTooltip.textContent = '¡Copiado!';
        copyTooltip.style.borderColor = 'var(--strength-strong)';
        
        // Volver a estado inicial tras 2 segundos
        setTimeout(() => {
            copyTooltip.textContent = 'Copiar';
            copyTooltip.style.borderColor = 'var(--primary-color)';
        }, 2000);
        
        terminalMessage.textContent = 'Contraseña copiada al portapapeles. Cuidado dónde la pegas.';
    }).catch(err => {
        terminalMessage.textContent = 'Error al copiar. Selecciona el texto manualmente.';
    });
};

// Controlar cambios en el slider
lengthSlider.addEventListener('input', (e) => {
    lengthVal.textContent = e.target.value;
    generatePassword();
});

// Forzar que al menos una opción esté marcada al hacer clic en checkboxes
const preventEmptyOptions = (clickedCheckbox) => {
    const checkboxes = [optUppercase, optLowercase, optNumbers, optSymbols];
    const checkedCount = checkboxes.filter(cb => cb.checked).length;
    
    if (checkedCount === 0) {
        clickedCheckbox.checked = true; // Deshacer el desmarcado
        terminalMessage.textContent = 'Aiko no te dejará generar una contraseña vacía.';
    } else {
        generatePassword();
    }
};

[optUppercase, optLowercase, optNumbers, optSymbols].forEach(cb => {
    cb.addEventListener('change', () => preventEmptyOptions(cb));
});

// Botón de generación
generateBtn.addEventListener('click', generatePassword);

// Botón de copiado
copyBtn.addEventListener('click', copyToClipboard);

// Inicializar la aplicación con una contraseña por defecto
generatePassword();
