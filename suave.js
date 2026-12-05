// Scroll suave con inercia para la rueda del ratón (sin librerías).
// Cada giro de rueda fija un destino y la página se desliza hasta él con una
// curva que frena al final, en vez de saltar a tirones.
// No actúa: en pantallas táctiles (ya es suave), con «reducir movimiento»,
// con Ctrl + rueda (zoom), con touchpad, en scroll horizontal ni dentro de cajas con scroll propio.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!matchMedia("(pointer: fine)").matches) return;

  const SUAVIDAD = 0.1; // fracción del camino que se recorre en cada fotograma (a 60 fps)
  let objetivo = scrollY;
  let actual = scrollY;
  let animando = false;
  let ultimo = 0;

  const maximo = () => document.documentElement.scrollHeight - innerHeight;
  const ir = (y) => scrollTo({ top: y, behavior: "instant" });

  // ¿Lo tiene que mover un elemento con scroll propio (un menú, una caja de texto…)?
  const scrollPropio = (el, dy) => {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) {
        const arriba = el.scrollTop <= 0, abajo = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
        if ((dy < 0 && !arriba) || (dy > 0 && !abajo)) return true;
      }
    }
    return false;
  };

  // Touchpad: muchos eventos en píxeles con saltos pequeños, decimales o con
  // componente horizontal. Ya es suave de por sí, así que se le deja en paz
  // (y durante un momento después, para no mezclar al final del gesto).
  let touchpadHasta = 0;
  const esTouchpad = (e) => {
    if (e.deltaMode !== 0) return false; // ruedas «por líneas» (Firefox): ratón
    const dy = Math.abs(e.deltaY);
    const pareceTouchpad =
      e.deltaX !== 0 || dy < 50 || !Number.isInteger(e.deltaY) ||
      (e.wheelDeltaY !== undefined && e.wheelDeltaY === -3 * e.deltaY);
    const ahora = performance.now();
    if (pareceTouchpad) touchpadHasta = ahora + 400;
    return ahora < touchpadHasta;
  };

  const paso = (t) => {
    // Si algo más ha movido la página mientras se deslizaba (teclado, barra,
    // un enlace interno), se suelta y se respeta ese movimiento.
    if (Math.abs(scrollY - Math.round(actual)) > 3) {
      actual = objetivo = scrollY;
      animando = false;
      ultimo = 0;
      return;
    }
    const dt = ultimo ? Math.min(64, t - ultimo) : 16.7;
    ultimo = t;
    // Misma suavidad a 60, 120 o 144 Hz.
    const k = 1 - Math.pow(1 - SUAVIDAD, dt / 16.7);
    actual += (objetivo - actual) * k;
    if (Math.abs(objetivo - actual) < 0.5) {
      actual = objetivo;
      animando = false;
    }
    ir(actual);
    if (animando) requestAnimationFrame(paso);
    else ultimo = 0;
  };

  addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.defaultPrevented) return; // zoom del navegador
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // scroll horizontal
      if (esTouchpad(e)) { animando = false; return; } // nativo, sin inercia añadida
      if (scrollPropio(e.target, e.deltaY)) return;
      e.preventDefault();
      if (!animando) actual = objetivo = scrollY; // por si se movió con teclado, barra o enlace
      const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      objetivo = Math.max(0, Math.min(maximo(), objetivo + d));
      if (!animando) {
        animando = true;
        requestAnimationFrame(paso);
      }
    },
    { passive: false },
  );

  // Teclado, barra de desplazamiento o enlaces internos: el siguiente giro parte de ahí.
  addEventListener("scroll", () => { if (!animando) actual = objetivo = scrollY; }, { passive: true });
  addEventListener("resize", () => { objetivo = Math.min(objetivo, maximo()); });
})();
