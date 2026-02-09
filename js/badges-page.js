/* ========================================
   Badges Page - Dynamic rendering
   ======================================== */

(function() {
    const grid = document.getElementById('badgesGrid');
    const countEl = document.getElementById('badgesCount');

    function renderBadges() {
        const unlockedCount = BADGES.filter(b => progress.isBadgeUnlocked(b.id)).length;
        if (countEl) countEl.textContent = unlockedCount;

        grid.innerHTML = BADGES.map(badge => {
            const unlocked = progress.isBadgeUnlocked(badge.id);

            return `
                <div class="badge-card ${unlocked ? '' : 'locked'}">
                    <span class="badge-icon">${badge.icon}</span>
                    <h3>${badge.title}</h3>
                    <p>${badge.description}</p>
                    ${unlocked ? '<span class="badge-unlocked-date">D\u00e9bloqu\u00e9 !</span>' : '<span class="badge-locked-text">Verrouill\u00e9</span>'}
                </div>
            `;
        }).join('');

        initScrollAnimations();
    }

    renderBadges();
})();
