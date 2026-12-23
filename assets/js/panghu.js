(() => {
    const cat = document.querySelector('.panghu');
    const button = cat.querySelector('button');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let timer, heartTimer, next = 'groom';
    function schedule() {
        clearTimeout(timer);
        delete cat.dataset.pose;
        if (!motion.matches || document.hidden) return;
        timer = setTimeout(() => {
            const hour = new Date().getHours();
            const night = hour >= 22 || hour < 6;
            const pose = night && next === 'sleep' ? 'sleep' : next === 'groom' ? 'groom' : 'stretch';
            next = pose === 'groom' ? 'stretch' : pose === 'stretch' && night ? 'sleep' : 'groom';
            cat.dataset.pose = pose;
            timer = setTimeout(schedule, { groom: 2800, stretch: 2200, sleep: 8500 }[pose]);
        }, 9500 + Math.random() * 6500);
    }
    button.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') cat.classList.add('curious');
    });
    button.addEventListener('pointerleave', () => cat.classList.remove('curious'));
    button.addEventListener('click', () => {
        clearTimeout(heartTimer);
        cat.classList.add('petted');
        heartTimer = setTimeout(() => cat.classList.remove('petted'), 1400);
    });
    motion.addEventListener('change', schedule);
    document.addEventListener('visibilitychange', schedule);
    schedule();
})();
