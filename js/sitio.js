/* Fotos que se llenan de abajo hacia arriba cuando entran en pantalla.
   Sin este archivo, las fotos se ven igual desde el principio. */
(() => {
    if (!('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('js');
    const ver = new IntersectionObserver((entradas) => {
        entradas.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            target.classList.add('foto--llena');
            ver.unobserve(target);
        });
    }, { threshold: 0.15 });
    document.querySelectorAll('.foto').forEach((foto) => ver.observe(foto));
})();
