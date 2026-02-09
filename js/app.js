/* ========================================
   QuantumFun - Main Application JavaScript
   ======================================== */

// ==========================================
// Data: Lessons & Badges
// ==========================================

const LESSONS = [
    { id: 1, title: "C'est quoi l'informatique quantique ?", icon: "\u269B", level: "beginner", description: "D\u00e9couvre un monde o\u00f9 les r\u00e8gles de la physique changent tout." },
    { id: 2, title: "Bits classiques vs Qubits", icon: "\u{1F4A1}", level: "beginner", description: "Comprends la diff\u00e9rence fondamentale entre un bit et un qubit." },
    { id: 3, title: "La superposition quantique", icon: "\u{1FA99}", level: "beginner", description: "\u00CAtre 0 ET 1 en m\u00eame temps ? Bienvenue dans la superposition !" },
    { id: 4, title: "L'intrication quantique", icon: "\u{1F517}", level: "beginner", description: "Deux particules li\u00e9es instantan\u00e9ment, m\u00eame \u00e0 des ann\u00e9es-lumi\u00e8re." },
    { id: 5, title: "La mesure quantique", icon: "\u{1F50D}", level: "beginner", description: "Pourquoi observer un qubit change son \u00e9tat ? Le myst\u00e8re de la mesure." },
    { id: 6, title: "Les portes quantiques", icon: "\u{1F6AA}", level: "intermediate", description: "Les op\u00e9rations de base pour manipuler les qubits." },
    { id: 7, title: "La porte de Hadamard", icon: "\u{1D43D}", level: "intermediate", description: "La porte magique qui cr\u00e9e la superposition." },
    { id: 8, title: "La porte CNOT et l'intrication", icon: "\u26A1", level: "intermediate", description: "Cr\u00e9e de l'intrication avec la porte CNOT." },
    { id: 9, title: "Les circuits quantiques", icon: "\u{1F4CB}", level: "intermediate", description: "Combine des portes pour cr\u00e9er des circuits quantiques." },
    { id: 10, title: "La notation de Dirac", icon: "\u2712", level: "intermediate", description: "Apprends \u00e0 lire et \u00e9crire les \u00e9tats quantiques avec |0\u27E9 et |1\u27E9." },
    { id: 11, title: "L'algorithme de Deutsch", icon: "\u{1F9EA}", level: "advanced", description: "Le premier algorithme quantique de l'histoire !" },
    { id: 12, title: "La t\u00e9l\u00e9portation quantique", icon: "\u{1F52E}", level: "advanced", description: "Transf\u00e8re un \u00e9tat quantique d'un qubit \u00e0 un autre." },
    { id: 13, title: "L'algorithme de Grover", icon: "\u{1F50E}", level: "advanced", description: "Recherche dans une base de donn\u00e9es \u00e0 vitesse quantique." },
    { id: 14, title: "L'algorithme de Shor", icon: "\u{1F510}", level: "advanced", description: "L'algorithme qui peut casser la cryptographie actuelle." },
    { id: 15, title: "La correction d'erreurs quantiques", icon: "\u{1F6E0}", level: "advanced", description: "Comment prot\u00e9ger les qubits fragiles des erreurs." },
    { id: 16, title: "L'avantage quantique", icon: "\u{1F3C6}", level: "expert", description: "Quand un ordinateur quantique d\u00e9passe un classique." },
    { id: 17, title: "Les vrais ordinateurs quantiques", icon: "\u{1F5A5}", level: "expert", description: "IBM, Google, et les machines quantiques d'aujourd'hui." },
    { id: 18, title: "La cryptographie quantique", icon: "\u{1F512}", level: "expert", description: "Une s\u00e9curit\u00e9 garantie par les lois de la physique." },
    { id: 19, title: "Le futur quantique", icon: "\u{1F52D}", level: "expert", description: "M\u00e9decine, climat, IA... les promesses du quantique." },
    { id: 20, title: "Projet final : ton circuit quantique", icon: "\u{1F3AE}", level: "expert", description: "Combine tout ce que tu as appris dans un mini-projet !" },
];

const BADGES = [
    { id: "first-step", title: "Premier Pas Quantique", icon: "\u{1F463}", description: "Termine ta premi\u00e8re le\u00e7on", condition: (progress) => progress.completedLessons.length >= 1 },
    { id: "qubit-born", title: "Qubit Nouveau-N\u00e9", icon: "\u269B", description: "Compl\u00e8te la le\u00e7on sur les qubits", condition: (progress) => progress.completedLessons.includes(2) },
    { id: "five-star", title: "5 \u00C9toiles", icon: "\u2B50", description: "Termine 5 le\u00e7ons", condition: (progress) => progress.completedLessons.length >= 5 },
    { id: "beginner-done", title: "Bases Quantiques", icon: "\u{1F331}", description: "Termine toutes les le\u00e7ons d\u00e9butant", condition: (progress) => [1,2,3,4,5].every(id => progress.completedLessons.includes(id)) },
    { id: "halfway", title: "Mi-Chemin", icon: "\u{1F3D4}", description: "Termine 10 le\u00e7ons", condition: (progress) => progress.completedLessons.length >= 10 },
    { id: "intermediate-done", title: "Ma\u00eetre des Portes", icon: "\u26A1", description: "Termine toutes les le\u00e7ons interm\u00e9diaire", condition: (progress) => [6,7,8,9,10].every(id => progress.completedLessons.includes(id)) },
    { id: "superposition-fan", title: "En Superposition", icon: "\u{1FA99}", description: "Compl\u00e8te la le\u00e7on sur la superposition", condition: (progress) => progress.completedLessons.includes(3) },
    { id: "entangled", title: "Intriqu\u00e9(e) !", icon: "\u{1F517}", description: "Compl\u00e8te la le\u00e7on sur l'intrication", condition: (progress) => progress.completedLessons.includes(4) },
    { id: "fifteen", title: "Sur la Lanc\u00e9e", icon: "\u{1F680}", description: "Termine 15 le\u00e7ons", condition: (progress) => progress.completedLessons.length >= 15 },
    { id: "advanced-done", title: "Alchimiste Quantique", icon: "\u{1F9EA}", description: "Termine toutes les le\u00e7ons avanc\u00e9es", condition: (progress) => [11,12,13,14,15].every(id => progress.completedLessons.includes(id)) },
    { id: "crypto-master", title: "Crypto Quantique", icon: "\u{1F512}", description: "Compl\u00e8te la le\u00e7on sur la cryptographie", condition: (progress) => progress.completedLessons.includes(18) },
    { id: "all-quizzes", title: "Quizzeur Assidu", icon: "\u{1F4AA}", description: "Compl\u00e8te 15 quiz", condition: (progress) => progress.completedExercises.length >= 15 },
    { id: "expert-done", title: "Expert Quantique", icon: "\u{1F451}", description: "Termine toutes les le\u00e7ons expert", condition: (progress) => [16,17,18,19,20].every(id => progress.completedLessons.includes(id)) },
    { id: "completionist", title: "Compl\u00e9tiste", icon: "\u{1F3C6}", description: "Termine les 20 le\u00e7ons", condition: (progress) => progress.completedLessons.length >= 20 },
    { id: "master", title: "Ma\u00eetre Quantique", icon: "\u{1F393}", description: "Obtiens tous les autres badges", condition: (progress, badges) => badges.filter(b => b.id !== 'master').every(b => progress.unlockedBadges.includes(b.id)) },
];

// ==========================================
// Progress Manager
// ==========================================

class ProgressManager {
    constructor() {
        this.data = this.load();
    }

    load() {
        const saved = localStorage.getItem('quantumfun-progress');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            completedLessons: [],
            completedExercises: [],
            unlockedBadges: [],
            startDate: new Date().toISOString(),
        };
    }

    save() {
        localStorage.setItem('quantumfun-progress', JSON.stringify(this.data));
    }

    completeLesson(lessonId) {
        if (!this.data.completedLessons.includes(lessonId)) {
            this.data.completedLessons.push(lessonId);
            this.save();
            this.checkBadges();
        }
    }

    completeExercise(lessonId) {
        if (!this.data.completedExercises.includes(lessonId)) {
            this.data.completedExercises.push(lessonId);
            this.save();
            this.checkBadges();
        }
    }

    isLessonCompleted(lessonId) {
        return this.data.completedLessons.includes(lessonId);
    }

    isExerciseCompleted(lessonId) {
        return this.data.completedExercises.includes(lessonId);
    }

    getProgressPercent() {
        return Math.round((this.data.completedLessons.length / LESSONS.length) * 100);
    }

    checkBadges() {
        let newBadges = [];
        BADGES.forEach(badge => {
            if (!this.data.unlockedBadges.includes(badge.id)) {
                if (badge.condition(this.data, BADGES)) {
                    this.data.unlockedBadges.push(badge.id);
                    newBadges.push(badge);
                }
            }
        });
        this.save();
        return newBadges;
    }

    isBadgeUnlocked(badgeId) {
        return this.data.unlockedBadges.includes(badgeId);
    }

    reset() {
        this.data = {
            completedLessons: [],
            completedExercises: [],
            unlockedBadges: [],
            startDate: new Date().toISOString(),
        };
        this.save();
    }
}

const progress = new ProgressManager();

// ==========================================
// UI Helpers
// ==========================================

function updateGlobalProgress() {
    const percent = progress.getProgressPercent();
    const fill = document.getElementById('globalProgress');
    const text = document.getElementById('globalProgressText');
    if (fill) fill.style.width = percent + '%';
    if (text) text.textContent = percent + '%';
}

function showBadgeNotification(badge) {
    const notification = document.createElement('div');
    notification.className = 'badge-notification';
    notification.innerHTML = `
        <div class="badge-notification-content">
            <span class="badge-notification-icon">${badge.icon}</span>
            <div>
                <strong>Nouveau badge !</strong>
                <p>${badge.title}</p>
            </div>
        </div>
    `;

    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'linear-gradient(135deg, #1E2640, #263354)',
        border: '2px solid #00D4FF',
        borderRadius: '16px',
        padding: '16px 24px',
        zIndex: '10000',
        animation: 'slide-up 0.5s ease',
        boxShadow: '0 8px 40px rgba(0, 212, 255, 0.35)',
        maxWidth: '320px',
    });

    const content = notification.querySelector('.badge-notification-content');
    Object.assign(content.style, {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    });

    const icon = notification.querySelector('.badge-notification-icon');
    Object.assign(icon.style, {
        fontSize: '2.5rem',
    });

    document.body.appendChild(notification);

    if (typeof launchConfetti === 'function') {
        launchConfetti();
    }

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        notification.style.transition = 'all 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// ==========================================
// Mobile Menu
// ==========================================

function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('open');
        });
    }
}

// ==========================================
// Particles Background
// ==========================================

function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const colors = ['#00D4FF', '#A855F7', '#67E8F9', '#F472B6', '#FBBF24', '#34D399', '#818CF8'];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 6 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];

        Object.assign(particle.style, {
            width: size + 'px',
            height: size + 'px',
            background: color,
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: Math.random() * 3 + 's',
        });

        container.appendChild(particle);
    }
}

// ==========================================
// Scroll Animations
// ==========================================

function initScrollAnimations() {
    const elements = document.querySelectorAll('.feature-card, .roadmap-item, .lesson-card, .badge-card');

    elements.forEach((el, i) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = (i % 6) * 0.1 + 's';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ==========================================
// Initialize
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    updateGlobalProgress();
    initMobileMenu();
    initParticles();
    initScrollAnimations();

    const newBadges = progress.checkBadges();
    newBadges.forEach((badge, i) => {
        setTimeout(() => showBadgeNotification(badge), i * 1000);
    });
});
