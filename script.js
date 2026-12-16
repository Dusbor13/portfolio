// --- TICKER JOUR/NUIT ---
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = '☀️ Jour';
    } else {
        themeToggleBtn.textContent = '🌙 Nuit';
    }
});

// --- TICKER FR/ENG ---
const langToggleBtn = document.getElementById('lang-toggle');
let currentLang = 'fr'; // Langue par défaut

langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'fr' ? 'en' : 'fr';
    
    if (currentLang === 'fr') {
        langToggleBtn.innerHTML = '<strong>FR</strong> | ENG';
    } else {
        langToggleBtn.innerHTML = 'FR | <strong>ENG</strong>';
    }

    // Traduction dynamique de tous les éléments possédant la classe .lang-text
    const translatableElements = document.querySelectorAll('.lang-text');
    translatableElements.forEach(el => {
        const translation = el.getAttribute(`data-${currentLang}`);
        if (translation) {
            el.textContent = translation;
        }
    });
});

// Initialisation visuelle du bouton de langue
langToggleBtn.innerHTML = '<strong>FR</strong> | ENG';