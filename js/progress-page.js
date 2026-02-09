/* ========================================
   Progress Page - Dynamic rendering
   ======================================== */

(function() {
    const overviewEl = document.getElementById('progressOverview');
    const percentEl = document.getElementById('progressPercent');
    const fillEl = document.getElementById('progressFill');
    const levelGridEl = document.getElementById('levelProgressGrid');
    const checklistEl = document.getElementById('lessonChecklist');
    const resetBtn = document.getElementById('resetBtn');

    const levels = [
        { key: 'beginner', label: 'D\u00e9butant', icon: '\u{1F331}', ids: [1,2,3,4,5], color: '#34D399' },
        { key: 'intermediate', label: 'Interm\u00e9diaire', icon: '\u2B50', ids: [6,7,8,9,10], color: '#FBBF24' },
        { key: 'advanced', label: 'Avanc\u00e9', icon: '\u{1F680}', ids: [11,12,13,14,15], color: '#A855F7' },
        { key: 'expert', label: 'Expert', icon: '\u{1F947}', ids: [16,17,18,19,20], color: '#F472B6' },
    ];

    function render() {
        const data = progress.data;
        const percent = progress.getProgressPercent();
        const badgesCount = data.unlockedBadges.length;
        const exercisesCount = data.completedExercises.length;

        overviewEl.innerHTML = `
            <div class="progress-stat-card">
                <div class="progress-stat-number">${data.completedLessons.length}</div>
                <div class="progress-stat-label">Le\u00e7ons termin\u00e9es</div>
            </div>
            <div class="progress-stat-card">
                <div class="progress-stat-number">${exercisesCount}</div>
                <div class="progress-stat-label">Quiz r\u00e9ussis</div>
            </div>
            <div class="progress-stat-card">
                <div class="progress-stat-number">${badgesCount}</div>
                <div class="progress-stat-label">Badges d\u00e9bloqu\u00e9s</div>
            </div>
            <div class="progress-stat-card">
                <div class="progress-stat-number">${percent}%</div>
                <div class="progress-stat-label">Progression</div>
            </div>
        `;

        percentEl.textContent = percent + '%';
        setTimeout(() => {
            fillEl.style.width = percent + '%';
        }, 100);

        levelGridEl.innerHTML = levels.map(level => {
            const completed = level.ids.filter(id => data.completedLessons.includes(id)).length;
            const levelPercent = Math.round((completed / level.ids.length) * 100);

            return `
                <div class="level-progress-card">
                    <div class="level-progress-header">
                        <span class="level-progress-icon">${level.icon}</span>
                        <span class="level-progress-label">${level.label}</span>
                        <span class="level-progress-count">${completed}/${level.ids.length}</span>
                    </div>
                    <div class="level-progress-bar">
                        <div class="level-progress-fill" style="width: ${levelPercent}%; background: ${level.color};"></div>
                    </div>
                </div>
            `;
        }).join('');

        checklistEl.innerHTML = LESSONS.map(lesson => {
            const lessonDone = data.completedLessons.includes(lesson.id);
            const exerciseDone = data.completedExercises.includes(lesson.id);

            return `
                <div class="checklist-item ${lessonDone ? 'done' : ''}">
                    <span class="checklist-check">${lessonDone ? '\u2713' : ''}</span>
                    <span class="checklist-icon">${lesson.icon}</span>
                    <span class="checklist-title">
                        <strong>Le\u00e7on ${lesson.id}</strong> \u2014 ${lesson.title}
                    </span>
                    <span class="checklist-badges">
                        ${lessonDone ? '<span class="checklist-tag tag-lesson">Le\u00e7on</span>' : ''}
                        ${exerciseDone ? '<span class="checklist-tag tag-exercise">Quiz</span>' : ''}
                    </span>
                </div>
            `;
        }).join('');
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm('Es-tu s\u00fbr(e) de vouloir r\u00e9initialiser toute ta progression ? Cette action est irr\u00e9versible !')) {
                progress.reset();
                updateGlobalProgress();
                render();
            }
        });
    }

    render();
})();
