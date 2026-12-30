/* Molinillo: suma al CSS el giro con el dedo o el mouse y el café que se muele.
   Los botones (radios) mandan: el aro sólo los marca. */
(() => {
    const raiz = document.querySelector('.molinillo');
    if (!raiz) return;

    const PASO = 45;            // grados entre una molienda y la siguiente
    const ULTIMA = 3;           // 0 gruesa, 1 media, 2 media fina, 3 fina
    const quieto = matchMedia('(prefers-reduced-motion: reduce)');
    const disco = raiz.querySelector('.molinillo__disco');
    const opciones = [...raiz.querySelectorAll('.cafeteras input')];
    const aviso = raiz.querySelector('.molinillo__aviso');
    const lienzo = raiz.querySelector('.molinillo__cafe');
    const ctx = lienzo.getContext('2d');

    const tope = (n, min, max) => Math.min(max, Math.max(min, n));

    let molienda = Math.max(0, opciones.findIndex((o) => o.checked));
    let punto = molienda;       // posición real del aro, con decimales
    let cuadro = 0;

    /* --- Café: los mismos lugares, con granos cada vez más chicos --- */
    const TONOS = ['#1f110b', '#2e1a11', '#3d2316', '#4d2e1d'];
    const RADIOS = [0.074, 0.043, 0.025, 0.0135];      // sobre el radio del plato
    const CANTIDAD = [230, 640, 1500, 2600];
    const entre = (lista, t) => {
        const i = Math.min(ULTIMA - 1, Math.floor(t));
        return lista[i] * (lista[i + 1] / lista[i]) ** (t - i);
    };

    let semilla = 11;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;

    // Cada forma de grano se dibuja una sola vez, en tres tamaños, y después se
    // estampa. Así el giro se mantiene fluido en celulares modestos.
    const FORMAS = 24;
    const formas = Array.from({ length: FORMAS }, () => Array.from({ length: 6 }, (_, k) => {
        const a = ((k + 0.7 * azar()) / 6) * Math.PI * 2;
        const r = 0.72 + 0.5 * azar();
        return [Math.cos(a) * r, Math.sin(a) * r];
    }));
    const AIRE = 1.7;           // la estampa mide 1,7 radios para cada lado
    const sellos = [96, 40, 18].map((lado) => {
        const hoja = document.createElement('canvas');
        hoja.width = lado * FORMAS;
        hoja.height = lado;
        const h = hoja.getContext('2d');
        const u = lado / 2 / AIRE;
        formas.forEach((puntas, f) => {
            const capa = (color, corrida, tamano) => {
                h.fillStyle = color;
                h.beginPath();
                puntas.forEach(([a, b]) => h.lineTo(
                    lado * (f + 0.5) + (a * tamano + corrida) * u,
                    lado / 2 + (b * tamano + corrida) * u,
                ));
                h.fill();
            };
            capa('rgba(24, 12, 8, 0.4)', 0.28, 1.08);
            capa(TONOS[f % TONOS.length], 0, 1);
            capa('rgba(196, 140, 104, 0.22)', -0.22, 0.5);
        });
        return { lado, hoja };
    });

    const granos = Array.from({ length: CANTIDAD[ULTIMA] }, (_, i) => {
        // Sucesión R2: reparte parejo sin importar cuántos granos se dibujen
        const largo = Math.sqrt((0.5 + i * 0.7548776662) % 1) * (0.74 + 0.2 * azar());
        const lado = ((0.5 + i * 0.569840291) % 1) * Math.PI * 2 + 0.5 * (azar() - 0.5);
        return {
            x: Math.cos(lado) * largo,
            y: Math.sin(lado) * largo,
            forma: Math.floor(azar() * FORMAS),
            escala: 0.75 + 0.5 * azar(),
        };
    });

    function dibujar() {
        const lado = lienzo.width;
        const R = lado / 2;
        const t = tope(punto, 0, ULTIMA);
        const medio = entre(RADIOS, t) * R * AIRE;
        const cuantos = Math.round(entre(CANTIDAD, t));
        const cos = Math.cos(t * 0.5);
        const sen = Math.sin(t * 0.5);
        ctx.clearRect(0, 0, lado, lado);

        // Cuanto más fino, menos se ve el fondo del plato
        const fuerza = 0.25 + 0.72 * (t / ULTIMA);
        const cama = ctx.createRadialGradient(R, R, R * 0.5, R, R, R * 0.92);
        cama.addColorStop(0, `rgba(43, 25, 16, ${fuerza})`);
        cama.addColorStop(0.82, `rgba(43, 25, 16, ${fuerza * 0.85})`);
        cama.addColorStop(1, 'rgba(43, 25, 16, 0)');
        ctx.fillStyle = cama;
        ctx.fillRect(0, 0, lado, lado);

        const sello = sellos.filter((s) => s.lado >= medio * 2).pop() || sellos[0];
        for (let i = 0; i < cuantos; i++) {
            const g = granos[i];
            const m = medio * g.escala;
            ctx.drawImage(
                sello.hoja, g.forma * sello.lado, 0, sello.lado, sello.lado,
                R + (g.x * cos - g.y * sen) * R - m, R + (g.x * sen + g.y * cos) * R - m, m * 2, m * 2,
            );
        }
    }

    function pintar() {
        raiz.style.setProperty('--giro', `${-punto * PASO}deg`);
        dibujar();
    }

    /* --- Llegar a una molienda --- */
    function elegir(i, demora = 560) {
        molienda = i;
        opciones[i].checked = true;
        cancelAnimationFrame(cuadro);
        const desde = punto;
        const inicio = performance.now();
        const dura = quieto.matches ? 0 : demora;
        const paso = (ahora) => {
            const p = dura ? tope((ahora - inicio) / dura, 0, 1) : 1;
            punto = desde + (i - desde) * (1 - (1 - p) ** 4);
            pintar();
            if (p < 1) cuadro = requestAnimationFrame(paso);
        };
        paso(inicio);
    }

    raiz.querySelector('.cafeteras').addEventListener('change', (e) => elegir(opciones.indexOf(e.target)));

    /* --- Giro con el dedo o el mouse --- */
    let agarre = null;
    const angulo = (e) => {
        const c = disco.getBoundingClientRect();
        return (Math.atan2(e.clientY - c.top - c.height / 2, e.clientX - c.left - c.width / 2) * 180) / Math.PI;
    };
    const vuelta = (g) => ((((g + 180) % 360) + 360) % 360) - 180;

    disco.addEventListener('pointerdown', (e) => {
        if (e.button || agarre) return;
        cancelAnimationFrame(cuadro);
        agarre = { id: e.pointerId, previo: angulo(e), recorrido: 0, desde: molienda };
        disco.setPointerCapture(e.pointerId);
        disco.classList.add('molinillo__disco--girando');
    });

    disco.addEventListener('pointermove', (e) => {
        if (e.pointerId !== agarre?.id) return;
        const a = angulo(e);
        const giro = vuelta(a - agarre.previo);
        agarre.previo = a;
        agarre.recorrido += Math.abs(giro);
        // En las puntas hace tope, con un poco de juego
        punto = tope(punto - giro / PASO, -0.25, ULTIMA + 0.25);
        molienda = tope(Math.round(punto), 0, ULTIMA);
        opciones[molienda].checked = true;
        cancelAnimationFrame(cuadro);
        cuadro = requestAnimationFrame(pintar);
    });

    const soltar = (e) => {
        if (e.pointerId !== agarre?.id) return;
        // Si el dedo terminó bajando la página, la molienda queda como estaba
        if (e.type === 'pointercancel') molienda = agarre.desde;
        const toque = e.type === 'pointerup' && agarre.recorrido < 3;
        agarre = null;
        disco.classList.remove('molinillo__disco--girando');
        if (toque) {
            // Un toque sobre un rótulo del aro lo trae a la aguja
            const punta = parseFloat(getComputedStyle(raiz).getPropertyValue('--punta'));
            const lugar = vuelta(angulo(e) + 90 - punta + punto * PASO) / PASO;
            if (lugar > -0.5 && lugar < ULTIMA + 0.5) molienda = tope(Math.round(lugar), 0, ULTIMA);
        }
        elegir(molienda);
        aviso.textContent = opciones[molienda].parentElement.textContent.trim();
    };
    disco.addEventListener('pointerup', soltar);
    disco.addEventListener('pointercancel', soltar);

    /* --- Tamaño del dibujo --- */
    raiz.classList.add('molinillo--gira');
    new ResizeObserver(() => {
        const lado = Math.round(lienzo.clientWidth * Math.min(2, devicePixelRatio || 1));
        if (!lado || lado === lienzo.width) return;
        lienzo.width = lado;
        lienzo.height = lado;
        pintar();
    }).observe(lienzo);

    // Al abrir, el aro se acomoda solo: así se ve que gira
    if (!quieto.matches) {
        punto = Math.min(ULTIMA, molienda + 0.7);
        elegir(molienda, 1100);
    }
})();
