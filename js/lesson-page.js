/* ========================================
   Single Lesson Page - Dynamic rendering
   ======================================== */

(function() {
    const container = document.getElementById('lessonContainer');

    const params = new URLSearchParams(window.location.search);
    const lessonId = parseInt(params.get('id'));

    if (!lessonId || lessonId < 1 || lessonId > 20) {
        container.innerHTML = `
            <div class="lesson-header">
                <div class="lesson-breadcrumb">
                    <a href="lessons.html">Le\u00e7ons</a> <span>\u203A</span> <span>Erreur</span>
                </div>
                <h1 class="page-title">Le\u00e7on introuvable</h1>
                <p class="page-subtitle">Cette le\u00e7on n'existe pas. <a href="lessons.html" style="color: var(--primary);">Retour aux le\u00e7ons</a></p>
            </div>
        `;
        return;
    }

    const lessonMeta = LESSONS.find(l => l.id === lessonId);
    const lessonContent = typeof LESSONS_CONTENT !== 'undefined' ? LESSONS_CONTENT[lessonId] : null;

    if (!lessonContent) {
        container.innerHTML = `
            <div class="lesson-header">
                <div class="lesson-breadcrumb">
                    <a href="lessons.html">Le\u00e7ons</a> <span>\u203A</span> <span>Le\u00e7on ${lessonId}</span>
                </div>
                <h1 class="page-title">${lessonMeta.icon} ${lessonMeta.title}</h1>
                <p class="page-subtitle">Cette le\u00e7on arrive bient\u00f4t ! <a href="lessons.html" style="color: var(--primary);">Retour aux le\u00e7ons</a></p>
            </div>
        `;
        return;
    }

    document.title = `Le\u00e7on ${lessonId}: ${lessonMeta.title} - QuantumFun`;

    const levelLabels = {
        beginner: 'D\u00e9butant',
        intermediate: 'Interm\u00e9diaire',
        advanced: 'Avanc\u00e9',
        expert: 'Expert'
    };

    container.innerHTML = `
        <div class="lesson-header">
            <div class="lesson-breadcrumb">
                <a href="lessons.html">Le\u00e7ons</a> <span>\u203A</span> <span>Le\u00e7on ${lessonId}</span>
            </div>
            <h1 class="page-title">${lessonMeta.icon} ${lessonMeta.title}</h1>
            <div class="lesson-meta">
                <span class="lesson-meta-item">
                    <span class="lesson-level level-tag-${lessonMeta.level}">${levelLabels[lessonMeta.level]}</span>
                </span>
                <span class="lesson-meta-item">\u{1F4D6} Le\u00e7on ${lessonId}/20</span>
            </div>
        </div>

        <div class="lesson-content">
            ${lessonContent.html}
        </div>

        <!-- Exercise Section -->
        <div class="exercise-section">
            <h2 class="exercise-title">\u{1F9E0} Quiz</h2>
            <div class="exercise-description">${lessonContent.exercise.description}</div>
            <div class="exercise-editor">
                <textarea id="exerciseCode" spellcheck="false" placeholder="\u00C9cris ta r\u00e9ponse ici...">${lessonContent.exercise.starterCode}</textarea>
            </div>
            <div class="exercise-actions">
                <button class="btn btn-primary" id="checkExercise">
                    <span class="btn-icon">\u25B6</span> V\u00e9rifier
                </button>
                <button class="btn btn-outline btn-sm" id="resetExercise">R\u00e9initialiser</button>
                <button class="btn btn-outline btn-sm" id="showHint">\u{1F4A1} Indice</button>
            </div>
            <div class="exercise-result" id="exerciseResult"></div>
            <div class="exercise-result" id="exerciseHint" style="display:none;"></div>
        </div>

        <!-- Complete lesson button -->
        <div style="text-align: center; margin-top: var(--space-xl);">
            <button class="btn btn-primary btn-lg" id="completeLesson" ${progress.isLessonCompleted(lessonId) ? 'disabled style="opacity:0.5;"' : ''}>
                ${progress.isLessonCompleted(lessonId) ? '\u2705 Le\u00e7on termin\u00e9e !' : '\u2705 Marquer comme termin\u00e9e'}
            </button>
        </div>

        <!-- Navigation -->
        <div class="lesson-nav">
            ${lessonId > 1 ? `
                <a href="lesson.html?id=${lessonId - 1}" class="lesson-nav-btn">
                    \u2190 Le\u00e7on ${lessonId - 1}
                </a>
            ` : '<div></div>'}
            ${lessonId < 20 ? `
                <a href="lesson.html?id=${lessonId + 1}" class="lesson-nav-btn">
                    Le\u00e7on ${lessonId + 1} \u2192
                </a>
            ` : `
                <a href="badges.html" class="lesson-nav-btn">
                    Voir mes badges \u{1F3C6}
                </a>
            `}
        </div>
    `;

    // Exercise check
    const checkBtn = document.getElementById('checkExercise');
    const resetBtn = document.getElementById('resetExercise');
    const hintBtn = document.getElementById('showHint');
    const resultEl = document.getElementById('exerciseResult');
    const hintEl = document.getElementById('exerciseHint');
    const codeArea = document.getElementById('exerciseCode');

    checkBtn.addEventListener('click', () => {
        const code = codeArea.value;
        const validation = lessonContent.exercise.validate(code);

        if (validation.success) {
            resultEl.className = 'exercise-result success';
            resultEl.innerHTML = '\u2705 ' + validation.message;
            resultEl.style.display = 'block';
            progress.completeExercise(lessonId);
            updateGlobalProgress();

            const newBadges = progress.checkBadges();
            newBadges.forEach((badge, i) => {
                setTimeout(() => showBadgeNotification(badge), i * 1000);
            });
        } else {
            resultEl.className = 'exercise-result error';
            resultEl.innerHTML = '\u274C ' + validation.message;
            resultEl.style.display = 'block';
        }
    });

    resetBtn.addEventListener('click', () => {
        codeArea.value = lessonContent.exercise.starterCode;
        resultEl.style.display = 'none';
        hintEl.style.display = 'none';
    });

    hintBtn.addEventListener('click', () => {
        hintEl.className = 'exercise-result';
        hintEl.style.display = 'block';
        hintEl.style.background = 'rgba(251, 191, 36, 0.08)';
        hintEl.style.border = '1px solid rgba(251, 191, 36, 0.3)';
        hintEl.style.color = '#FBBF24';
        hintEl.innerHTML = '\u{1F4A1} ' + lessonContent.exercise.hint;
    });

    // Complete lesson button
    const completeBtn = document.getElementById('completeLesson');
    if (completeBtn && !progress.isLessonCompleted(lessonId)) {
        completeBtn.addEventListener('click', () => {
            progress.completeLesson(lessonId);
            updateGlobalProgress();
            completeBtn.innerHTML = '\u2705 Le\u00e7on termin\u00e9e !';
            completeBtn.disabled = true;
            completeBtn.style.opacity = '0.5';

            const newBadges = progress.checkBadges();
            newBadges.forEach((badge, i) => {
                setTimeout(() => showBadgeNotification(badge), i * 1000);
            });
        });
    }

    // Copy buttons for code blocks
    document.querySelectorAll('.code-block-copy').forEach(btn => {
        btn.addEventListener('click', () => {
            const code = btn.closest('.code-block').querySelector('pre').textContent;
            navigator.clipboard.writeText(code).then(() => {
                btn.textContent = 'Copi\u00e9 !';
                setTimeout(() => btn.textContent = 'Copier', 2000);
            });
        });
    });
})();
