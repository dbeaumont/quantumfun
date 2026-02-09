/* ========================================
   Lessons Page - Dynamic rendering
   ======================================== */

(function() {
    const grid = document.getElementById('lessonsGrid');
    const filterTabs = document.querySelectorAll('.filter-tab');
    let currentFilter = 'all';

    function renderLessons(filter) {
        const filtered = filter === 'all'
            ? LESSONS
            : LESSONS.filter(l => l.level === filter);

        grid.innerHTML = filtered.map(lesson => {
            const completed = progress.isLessonCompleted(lesson.id);
            const levelLabels = {
                beginner: 'D\u00e9butant',
                intermediate: 'Interm\u00e9diaire',
                advanced: 'Avanc\u00e9',
                expert: 'Expert'
            };

            return `
                <a href="lesson.html?id=${lesson.id}" class="lesson-card ${completed ? 'completed' : ''}">
                    <span class="lesson-number">Le\u00e7on ${lesson.id}</span>
                    <span class="lesson-card-icon">${lesson.icon}</span>
                    <h3>${lesson.title}</h3>
                    <p>${lesson.description}</p>
                    <span class="lesson-level level-tag-${lesson.level}">${levelLabels[lesson.level]}</span>
                </a>
            `;
        }).join('');

        initScrollAnimations();
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            renderLessons(currentFilter);
        });
    });

    renderLessons('all');
})();
