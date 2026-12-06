document.addEventListener('DOMContentLoaded', function () {
    const themeToggle = document.querySelector('.theme-toggle-trigger');

    function applyTheme(isDark) {
        document.body.dataset.theme = isDark ? 'dark' : 'light';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }

    applyTheme(localStorage.getItem('theme') === 'dark');
    themeToggle.addEventListener('click', () => applyTheme(document.body.dataset.theme !== 'dark'));

    const sourceLabel = document.querySelector('#word-read-counter-popup #source-label');
    const wordCount = document.querySelector('#word-read-counter-popup #word-count');
    const charCount = document.querySelector('#word-read-counter-popup #char-count');
    const readTime = document.querySelector('#word-read-counter-popup #read-time');

    browser.tabs.query({ active: true, currentWindow: true })
        .then(tabs => browser.tabs.sendMessage(tabs[0].id, { action: "getStats" }))
        .then(stats => {
            sourceLabel.textContent = stats.isSelection ? "Selection" : "Page";
            wordCount.textContent = stats.words;
            charCount.textContent = stats.characters;
            readTime.textContent = stats.readSeconds < 60
                ? `${stats.readSeconds} sec`
                : `${Math.round(stats.readSeconds / 60)} min`;
        })
        .catch(() => {
            sourceLabel.textContent = "Unavailable";
        });
});
