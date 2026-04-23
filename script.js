document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('fade'), 1200);

    document.querySelectorAll('.magnetic').forEach(el => {
        el.addEventListener('mousemove', e => {
            const { left, top, width, height } = el.getBoundingClientRect();
            const x = (e.clientX - left - width / 2) * 0.4;
            const y = (e.clientY - top - height / 2) * 0.4;
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
        el.addEventListener('mouseleave', () => el.style.transform = 'translate(0,0)');
    });

    const cursor = document.getElementById('cursor');
    if (window.innerWidth > 900) {
        document.addEventListener('mousemove', (e) => {
            window.requestAnimationFrame(() => {
                cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            });
        });
        document.querySelectorAll('[data-cursor]').forEach(card => {
            card.addEventListener('mouseenter', () => cursor.classList.add('active'));
            card.addEventListener('mouseleave', () => cursor.classList.remove('active'));
        });
    }

    window.addEventListener('scroll', () => {
        const scroll = window.pageYOffset;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        document.getElementById('scroll-progress').style.width = (scroll / total) * 100 + '%';
        const vid = document.getElementById('heroVid');
        if(vid) vid.style.transform = `translateY(${scroll * 0.2}px)`;
    });

    setInterval(() => {
        const time = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Tbilisi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
        }).format(new Date());
        if(document.getElementById('radar')) document.getElementById('radar').innerText = time;
    }, 1000);

    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('active'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
});