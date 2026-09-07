(() => {
    'use strict';

    const clock = document.getElementById('taskbar-clock');
    function updateClock() {
        if (!clock) return;
        const now = new Date();
        clock.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
        clock.dateTime = now.toISOString();
        clock.title = now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
    updateClock();
    window.setInterval(updateClock, 30000);

    const startButton = document.getElementById('start-button');
    const startMenu = document.getElementById('start-menu');
    function closeStart(returnFocus = false) {
        if (!startMenu || !startButton) return;
        startMenu.hidden = true;
        startButton.setAttribute('aria-expanded', 'false');
        if (returnFocus) startButton.focus();
    }
    if (startButton && startMenu) {
        startButton.addEventListener('click', () => {
            const willOpen = startMenu.hidden;
            startMenu.hidden = !willOpen;
            startButton.setAttribute('aria-expanded', String(willOpen));
            if (willOpen) startMenu.querySelector('a').focus();
        });
        startMenu.addEventListener('click', event => {
            const link = event.target.closest('a');
            if (!link) return;
            closeStart();
            if (link.hash && link.pathname === window.location.pathname) {
                const target = document.getElementById(link.hash.slice(1));
                if (target) {
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
            }
        });
        document.addEventListener('click', event => {
            if (!startMenu.contains(event.target) && !startButton.contains(event.target)) closeStart();
        });
        document.addEventListener('focusin', event => {
            if (!startMenu.contains(event.target) && !startButton.contains(event.target)) closeStart();
        });
    }

    const musicButton = document.getElementById('music-button');
    const musicPanel = document.getElementById('music-panel');
    function closeMusic() {
        if (!musicPanel || !musicButton) return;
        musicPanel.hidden = true;
        musicButton.setAttribute('aria-expanded', 'false');
        document.getElementById('desktop-audio')?.pause();
        musicButton.focus();
    }
    musicButton?.addEventListener('click', () => {
        const willOpen = musicPanel.hidden;
        if (!willOpen) return closeMusic();
        closeStart();
        musicPanel.hidden = false;
        musicButton.setAttribute('aria-expanded', 'true');
        document.getElementById('close-music').focus();
    });
    document.getElementById('close-music')?.addEventListener('click', closeMusic);
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (startMenu && !startMenu.hidden) closeStart(true);
        else if (musicPanel && !musicPanel.hidden) closeMusic();
    });

    const copyEmail = document.getElementById('copy-email');
    copyEmail?.addEventListener('click', async () => {
        const status = document.getElementById('copy-status');
        try {
            await navigator.clipboard.writeText('sarwadiadevansh@gmail.com');
            status.textContent = 'Email address copied. Say hello!';
        } catch {
            status.textContent = 'Select the email address above to copy it, or choose Write an email.';
        }
    });

    const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                sectionLinks.forEach(link => {
                    if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
                    else link.removeAttribute('aria-current');
                });
            }
        }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
        sectionLinks.forEach(link => {
            const section = document.querySelector(link.hash);
            if (section) observer.observe(section);
        });
    }
})();
