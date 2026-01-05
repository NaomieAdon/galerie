/**
 * ============================================
 * GESTION DU THÈME CLAIR/SOMBRE
 * ============================================
 */

// Récupération des éléments DOM
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// Vérifier le thème sauvegardé ou utiliser le thème clair par défaut
const savedTheme = localStorage.getItem('theme') || 'light';
body.classList.add(`${savedTheme}-theme`);

// Mettre à jour l'icône selon le thème actuel
updateThemeIcon(savedTheme);

/**
 * Fonction pour basculer entre les thèmes
 */
function toggleTheme() {
    // Retirer les classes de thème existantes
    body.classList.remove('light-theme', 'dark-theme');
    
    // Déterminer le nouveau thème
    const currentTheme = body.classList.contains('dark-theme') ? 'dark' : 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Appliquer le nouveau thème
    body.classList.add(`${newTheme}-theme`);
    
    // Sauvegarder dans le localStorage
    localStorage.setItem('theme', newTheme);
    
    // Mettre à jour l'icône
    updateThemeIcon(newTheme);
}

/**
 * Met à jour l'icône du bouton selon le thème
 * @param {string} theme - 'light' ou 'dark'
 */
function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
}

// Écouter le clic sur le bouton de thème
themeToggle.addEventListener('click', toggleTheme);

/**
 * ============================================
 * ANIMATIONS D'APPARITION DES CARTES
 * ============================================
 */

// Récupérer toutes les cartes de produit
const productCards = document.querySelectorAll('.product-card');

/**
 * Fonction pour animer l'apparition des cartes
 */
function animateCardsOnLoad() {
    productCards.forEach((card, index) => {
        // Récupérer le délai d'animation depuis l'attribut data
        const delay = parseFloat(card.getAttribute('data-animation-delay')) || index * 0.1;
        
        // Appliquer l'animation avec un délai
        setTimeout(() => {
            card.classList.add('animate-in');
        }, delay * 1000);
    });
}

/**
 * Fonction pour vérifier si les images sont chargées
 * et déclencher l'animation seulement après le chargement complet
 */
function initAnimations() {
    // Si toutes les images sont déjà chargées, animer immédiatement
    if (document.readyState === 'complete') {
        animateCardsOnLoad();
    } else {
        // Sinon, attendre le chargement complet de la page
        window.addEventListener('load', animateCardsOnLoad);
    }
}

// Initialiser les animations au chargement du DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
} else {
    initAnimations();
}

/**
 * ============================================
 * EFFETS INTERACTIFS SUPPLÉMENTAIRES
 * ============================================
 */

// Ajouter un effet de clic sur les cartes
productCards.forEach(card => {
    card.addEventListener('click', function() {
        // Animation de "pulse" au clic
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Améliorer l'accessibilité : navigation au clavier
productCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'article');
    
    // Gérer la navigation au clavier
    card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const button = this.querySelector('.card-button');
            if (button) {
                button.click();
            }
        }
    });
});

// Animation au survol des boutons
const cardButtons = document.querySelectorAll('.card-button');
cardButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation(); // Empêcher la propagation au clic de la carte
        
        // Animation de feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // Ici, vous pouvez ajouter votre logique de navigation ou d'action
        console.log('Bouton cliqué pour:', this.closest('.product-card').querySelector('.card-title').textContent);
    });
});

/**
 * ============================================
 * OPTIMISATION DES PERFORMANCES
 * ============================================
 */

// Utiliser Intersection Observer pour animer les cartes seulement quand elles sont visibles
// (utile si la page devient plus longue)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observer toutes les cartes (optionnel, pour des performances optimales)
// productCards.forEach(card => observer.observe(card));

