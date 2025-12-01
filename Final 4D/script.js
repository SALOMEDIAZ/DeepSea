// Cargar la animación
const anim = lottie.loadAnimation({
    container: document.getElementById('lottie'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: 'Comp 1.json'
});

// Sincronizar animación con el scroll
window.addEventListener('scroll', () => {
    const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercent = window.scrollY / maxScroll;

    const frame = scrollPercent * anim.totalFrames;

    anim.goToAndStop(frame, true);
});
