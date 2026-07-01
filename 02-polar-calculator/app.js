// Estado de la calculadora
let currentExpression = '';
let currentResult = '0';
let evaluated = false;
let history = [];

// Elementos del DOM
const screenExpr = document.getElementById('screen-expr');
const screenResult = document.getElementById('screen-result');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

// Cargar historial al iniciar
const init = () => {
    const savedHistory = localStorage.getItem('polar_calculator_history');
    if (savedHistory) {
        try {
            history = JSON.parse(savedHistory);
        } catch (e) {
            history = [];
        }
    }
    renderHistory();
};

// Guardar historial en localStorage
const saveHistory = () => {
    localStorage.setItem('polar_calculator_history', JSON.stringify(history));
};

// Renderizar lista de historial
const renderHistory = () => {
    if (history.length === 0) {
        historyList.innerHTML = '<div class="history-empty">No hay cálculos recientes.</div>';
        return;
    }

    historyList.innerHTML = '';
    history.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
            <div class="history-expr">${escapeHTML(item.expression)}</div>
            <div class="history-val">${escapeHTML(item.result)}</div>
        `;
        // Restaurar cálculo al hacer clic
        div.addEventListener('click', () => {
            currentExpression = item.expression;
            currentResult = item.result;
            evaluated = true;
            updateScreen();
        });
        historyList.appendChild(div);
    });
};

const escapeHTML = (text) => {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
};

// Actualizar la pantalla de la calculadora
const updateScreen = () => {
    // Reemplazar caracteres internos por visuales agradables
    let displayExpr = currentExpression
        .replace(/\*/g, ' × ')
        .replace(/\//g, ' ÷ ')
        .replace(/\+/g, ' + ')
        .replace(/\-/g, ' - ')
        .replace(/%/g, ' % ');

    screenExpr.textContent = displayExpr;
    screenResult.textContent = currentResult;

    // Reducir tamaño de fuente si el número es muy largo
    if (currentResult.length > 10) {
        screenResult.style.fontSize = '1.6rem';
    } else if (currentResult.length > 7) {
        screenResult.style.fontSize = '1.9rem';
    } else {
        screenResult.style.fontSize = '2.2rem';
    }
};

// Parser matemático seguro (Sin eval)
const safeEvaluate = (expr) => {
    // 1. Limpieza y tokenización
    // Agrupamos números (enteros y decimales) y operadores
    const tokens = expr.match(/(\d+\.?\d*)|([\+\-\*\/%])/g);
    
    if (!tokens || tokens.length === 0) return '0';

    // Si la expresión termina en un operador, lo removemos para el cálculo
    const operators = ['+', '-', '*', '/', '%'];
    if (operators.includes(tokens[tokens.length - 1])) {
        tokens.pop();
    }

    if (tokens.length === 0) return '0';

    // Manejar signo negativo inicial si existe
    if (tokens[0] === '-') {
        if (tokens.length > 1 && !isNaN(tokens[1])) {
            tokens.shift();
            tokens[0] = '-' + tokens[0];
        } else {
            return 'Error';
        }
    }

    // 2. Primera pasada: multiplicación, división y módulo
    const firstPassTokens = [];
    let i = 0;
    while (i < tokens.length) {
        const token = tokens[i];
        
        if (token === '*' || token === '/' || token === '%') {
            const leftVal = parseFloat(firstPassTokens.pop());
            const rightVal = parseFloat(tokens[i + 1]);
            
            if (isNaN(leftVal) || isNaN(rightVal)) {
                return 'Error';
            }

            let stepResult = 0;
            if (token === '*') {
                stepResult = leftVal * rightVal;
            } else if (token === '/') {
                if (rightVal === 0) {
                    return '¡Universo roto!'; // Mensaje de división por cero
                }
                stepResult = leftVal / rightVal;
            } else if (token === '%') {
                stepResult = leftVal % rightVal;
            }

            firstPassTokens.push(stepResult.toString());
            i += 2; // Saltar operador y operando derecho
        } else {
            firstPassTokens.push(token);
            i++;
        }
    }

    if (firstPassTokens.includes('¡Universo roto!')) {
        return '¡Universo roto!';
    }

    // 3. Segunda pasada: suma y resta
    if (firstPassTokens.length === 0) return '0';
    let total = parseFloat(firstPassTokens[0]);
    if (isNaN(total)) return 'Error';

    let j = 1;
    while (j < firstPassTokens.length) {
        const operator = firstPassTokens[j];
        const nextVal = parseFloat(firstPassTokens[j + 1]);

        if (isNaN(nextVal)) return 'Error';

        if (operator === '+') {
            total += nextVal;
        } else if (operator === '-') {
            total -= nextVal;
        }
        j += 2;
    }

    // Redondear a un número razonable de decimales para evitar problemas de coma flotante
    const rounded = Math.round(total * 100000000) / 100000000;
    return rounded.toString();
};

// Manejar presiones de teclas
const handleKeyPress = (value) => {
    const operators = ['+', '-', '*', '/', '%'];

    if (evaluated) {
        // Si acabamos de evaluar, escribir un número limpia la pantalla.
        // Pero escribir un operador continúa la operación sobre el resultado.
        if (operators.includes(value)) {
            currentExpression = currentResult;
        } else {
            currentExpression = '';
        }
        evaluated = false;
    }

    // Validar punto decimal
    if (value === '.') {
        // Encontrar el último segmento de número
        const segments = currentExpression.split(/[\+\-\*\/%]/);
        const lastSegment = segments[segments.length - 1];
        if (lastSegment.includes('.')) return; // Ignorar si ya tiene punto
        if (lastSegment === '') {
            currentExpression += '0'; // Poner 0 antes del punto si está vacío
        }
    }

    // Validar operadores consecutivos
    if (operators.includes(value)) {
        if (currentExpression === '') {
            if (value === '-') {
                currentExpression = '-'; // Permitir negativo inicial
                updateScreen();
            }
            return; // Ignorar otros operadores al inicio
        }

        const lastChar = currentExpression[currentExpression.length - 1];
        if (operators.includes(lastChar)) {
            // Reemplazar operador anterior
            currentExpression = currentExpression.slice(0, -1) + value;
            updateScreen();
            return;
        }
    }

    currentExpression += value;
    updateScreen();
};

// Acciones especiales
const handleAction = (action) => {
    if (action === 'clear') {
        currentExpression = '';
        currentResult = '0';
        evaluated = false;
        updateScreen();
    } else if (action === 'delete') {
        if (evaluated) {
            currentExpression = '';
            evaluated = false;
        } else {
            currentExpression = currentExpression.slice(0, -1);
        }
        updateScreen();
    } else if (action === 'calculate') {
        if (currentExpression === '') return;

        const result = safeEvaluate(currentExpression);
        
        if (result === 'Error') {
            currentResult = 'Error';
        } else {
            currentResult = result;
            
            // Añadir al historial si no es un error de división por cero o sintaxis
            if (result !== '¡Universo roto!' && result !== 'Error') {
                history.unshift({
                    expression: currentExpression,
                    result: currentResult
                });
                // Limitar historial a las últimas 5 operaciones
                if (history.length > 5) {
                    history.pop();
                }
                saveHistory();
                renderHistory();
            }
        }
        
        evaluated = true;
        updateScreen();
    }
};

// Configurar Event Listeners de los botones
document.querySelectorAll('.key').forEach(key => {
    key.addEventListener('click', () => {
        const val = key.getAttribute('data-val');
        const action = key.getAttribute('data-action');

        if (val) {
            handleKeyPress(val);
        } else if (action) {
            handleAction(action);
        }
    });
});

// Limpiar historial
clearHistoryBtn.addEventListener('click', () => {
    history = [];
    saveHistory();
    renderHistory();
});

// Soporte de entrada por teclado físico
window.addEventListener('keydown', (e) => {
    const keyMap = {
        '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
        '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
        '.': '.', ',': '.',
        '+': '+', '-': '-', '*': '*', '/': '/', '%': '%',
        'Enter': 'calculate', '=': 'calculate',
        'Backspace': 'delete',
        'Escape': 'clear'
    };

    const action = keyMap[e.key];
    if (action) {
        e.preventDefault();
        if (action === 'calculate' || action === 'delete' || action === 'clear') {
            handleAction(action);
        } else {
            handleKeyPress(action);
        }
    }
});

// Inicializar la app
init();
