// --- 1. MENÚ RESPONSIVE MÓVIL ---
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        navToggle.classList.toggle('toggle-active');
    });

    // Cerrar el menú móvil al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-active');
            navToggle.classList.remove('toggle-active');
        });
    });
}

// Inyectar algunos estilos CSS rápidos para el menú móvil dinámico
const mobileNavStyles = document.createElement('style');
mobileNavStyles.innerHTML = `
    @media (max-width: 768px) {
        .nav-links {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: rgba(8, 9, 12, 0.95);
            backdrop-filter: blur(15px);
            border-bottom: 1px solid var(--border-color);
            padding: 1.5rem 2rem;
            gap: 1.5rem;
            text-align: center;
            box-shadow: 0 10px 20px rgba(0,0,0,0.5);
            animation: slideDown 0.3s ease forwards;
        }
        
        .nav-links.mobile-active {
            display: flex;
        }

        .toggle-active span:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
        }
        .toggle-active span:nth-child(2) {
            opacity: 0;
        }
        .toggle-active span:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
        }
    }
    
    @keyframes slideDown {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(mobileNavStyles);


// --- 2. REVELADO AL HACER SCROLL (INTERSECTION OBSERVER) ---
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Dejar de observar una vez animado
        }
    });
}, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px" // Dispara un poco antes de entrar en pantalla
});

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});


// --- 3. TESTIMONIAL SLIDER ---
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.slider-dot');
let currentSlideIndex = 0;
let slideInterval;

const showSlide = (index) => {
    // Validar rango
    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    // Actualizar slides
    slides.forEach((slide, i) => {
        if (i === currentSlideIndex) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    // Actualizar dots
    dots.forEach((dot, i) => {
        if (i === currentSlideIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
};

const nextSlide = () => {
    showSlide(currentSlideIndex + 1);
};

const startSlideTimer = () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 6000); // Cambiar cada 6 segundos
};

// Eventos de clics en dots del slider
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const targetIndex = parseInt(dot.getAttribute('data-slide'));
        showSlide(targetIndex);
        startSlideTimer(); // Reiniciar cronómetro
    });
});

// Inicializar slider si existen diapositivas
if (slides.length > 0) {
    showSlide(0);
    startSlideTimer();
}
