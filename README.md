# ⚛️ QuantumFun

**Apprends l'informatique quantique en t'amusant !**

QuantumFun est un site web interactif conçu pour permettre aux adolescents de découvrir et comprendre les concepts de l'informatique quantique, de manière progressive et ludique.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 🚀 Démo

Ouvrir `index.html` dans un navigateur — aucune installation requise.

## 📚 Les 20 leçons

| Niveau | Leçons | Thèmes |
|--------|--------|--------|
| 🌱 Débutant | 1 à 5 | Intro au quantique, Bits vs Qubits, Superposition, Intrication, Mesure |
| ⭐ Intermédiaire | 6 à 10 | Portes quantiques, Hadamard, CNOT, Circuits quantiques, Notation de Dirac |
| 🚀 Avancé | 11 à 15 | Algorithme de Deutsch, Téléportation, Grover, Shor, Correction d'erreurs |
| 🥇 Expert | 16 à 20 | Avantage quantique, Vrais ordinateurs, Cryptographie, Futur, Projet final |

## ✨ Fonctionnalités

- **20 leçons progressives** avec explications détaillées, analogies et illustrations
- **Quiz interactif** à chaque leçon pour valider la compréhension
- **15 badges** à débloquer en progressant (avec effet confettis 🎉)
- **Suivi de progression** sauvegardé localement (localStorage)
- **Filtrage par niveau** sur la page des leçons
- **Design responsive** adapté mobile, tablette et desktop
- **Thème sombre** cyan/violet aux couleurs du quantique
- **Zéro dépendance** — HTML, CSS et JavaScript pur

## 🗂️ Structure du projet

```
quantumfun/
├── index.html           # Page d'accueil
├── lessons.html         # Liste des leçons
├── lesson.html          # Page de leçon individuelle
├── badges.html          # Collection de badges
├── progress.html        # Tableau de bord progression
├── css/
│   └── style.css        # Styles et design system
├── img/                 # Images utilisées
└── js/
    ├── app.js           # Données, progression, UI globale
    ├── confetti.js      # Effet confettis (badges)
    ├── lessons-data.js  # Initialisation du contenu
    ├── lessons-1-5.js   # Leçons débutant
    ├── lessons-6-10.js  # Leçons intermédiaire
    ├── lessons-11-15.js # Leçons avancé
    ├── lessons-16-20.js # Leçons expert
    ├── lessons-page.js  # Rendu grille des leçons
    ├── lesson-page.js   # Rendu page leçon + quiz
    ├── badges-page.js   # Rendu page badges
    └── progress-page.js # Rendu page progression
```

## 🛠️ Utilisation

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/votre-user/quantumfun.git
   ```
2. Ouvrir `index.html` dans un navigateur.

C'est tout — aucun serveur, aucun build, aucune dépendance.

## 📄 Licence

MIT
