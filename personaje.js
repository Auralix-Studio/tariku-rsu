// Personaje de TARIKU en vector: el mismo trazo de pintarAvatar (lib/features/ubicacion/presentation/avatar.dart),
// lienzo de 48x64 con los pies en (24, 58). Cada <div class="personaje" data-pose="quieto|camina|celebra"
// data-alto="240"> se dibuja y se anima solo mientras su lámina está a la vista.
(function () {
  const TINTA = '#15120F', ACENTO = '#97252F', SOBRE = '#FCF4EA', CARA = '#FFFDF8';
  const ondas = [0, 1, 2].map((i) => {
    const ancho = 13 + 0.8 * i, y = 33 + 3.4 * i;
    let d = `M ${24 - ancho / 2} ${y}`;
    for (let j = 0; j < 4; j++) d += ` q ${ancho / 8} ${j % 2 === 0 ? -1.6 : 1.6} ${ancho / 4} 0`;
    return `<path d="${d}" fill="none" stroke="${SOBRE}" stroke-width="1.4" stroke-linecap="round"/>`;
  }).join('');
  const sonrisa = (() => {
    const a = 0.3, b = Math.PI - 0.3;
    return `M ${24 + 2 * Math.cos(a)} ${22.4 + 1.3 * Math.sin(a)} A 2 1.3 0 0 1 ${24 + 2 * Math.cos(b)} ${22.4 + 1.3 * Math.sin(b)}`;
  })();

  function svg(pose, t, ritmo) {
    const ciclo = t / ritmo; // cuartos de ciclo
    const k = Math.floor(ciclo) % 4;
    const fase = (ciclo / 4) * 2 * Math.PI;
    const camina = pose === 'camina', llego = pose === 'celebra';
    const levanta = camina ? Math.sin(fase) : 0;
    const rebote = camina ? -0.7 * (1 + Math.cos(2 * fase)) : llego ? -2.6 * Math.abs(Math.sin(fase)) : -0.7 * Math.sin(fase);
    const linea = (x1, y1, x2, y2, g) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${TINTA}" stroke-width="${g}" stroke-linecap="round"/>`;
    let piernas = '', brazos = '';
    for (const lado of [-1, 1]) {
      piernas += linea(24 + 3.4 * lado, 44, 24 + 3.8 * lado, 56 - rebote - 5 * Math.max(0, levanta * -lado), 5);
      brazos += llego
        ? linea(24 + 6 * lado, 30, 24 + 13 * lado, 15 - 1.5 * Math.sin(fase), 4)
        : linea(24 + 6 * lado, 30, 24 + 11 * lado, 42 - 2.2 * Math.max(0, levanta * lado), 4);
    }
    const an = (ciclo % 4) / 4;
    const anillo = llego
      ? `<ellipse cx="24" cy="58" rx="${(30 + 16 * an) / 2}" ry="${(9 + 4.8 * an) / 2}" fill="none" stroke="${ACENTO}" stroke-width="2.2" opacity="${0.9 - 0.8 * an}"/>`
      : '';
    const ojos = pose === 'quieto' && k === 3
      ? linea(20.6, 20.4, 22.4, 20.4, 1.3) + linea(25.6, 20.4, 27.4, 20.4, 1.3)
      : `<circle cx="21.5" cy="20.3" r="1.1" fill="${TINTA}"/><circle cx="26.5" cy="20.3" r="1.1" fill="${TINTA}"/>`;
    return `<ellipse cx="24" cy="58" rx="${(22 + rebote) / 2}" ry="3" fill="${TINTA}" opacity=".2"/>${anillo}
      <g transform="translate(0 ${rebote})">${piernas}${brazos}
      <path d="M 17 27 Q 24 24.5 31 27 L 35.5 44 Q 24 47.5 12.5 44 Z" fill="${ACENTO}" stroke="${TINTA}" stroke-width="2" stroke-linejoin="round"/>${ondas}
      <circle cx="24" cy="18" r="7.5" fill="${CARA}" stroke="${TINTA}" stroke-width="2"/>
      <path d="M 16.8 15.8 A 7.6 7.6 0 0 1 31.2 15.8 L 31.7 19.4 L 30.2 16.6 L 17.8 16.6 L 16.3 19.4 Z" fill="${ACENTO}" stroke="${TINTA}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="24" cy="8.6" r="2.4" fill="${TINTA}"/>${ojos}
      <path d="${sonrisa}" fill="none" stroke="${TINTA}" stroke-width="1.1" stroke-linecap="round"/></g>`;
  }

  const todos = [];
  function montar(raiz = document) {
    raiz.querySelectorAll('.personaje').forEach((el) => {
      if (el._svg) return;
      const alto = Number(el.dataset.alto || 200);
      el.innerHTML = `<svg width="${(alto * 48) / 64}" height="${alto}" viewBox="0 0 48 64" style="display:block;overflow:visible"></svg>`;
      el._svg = el.firstChild;
      todos.push(el);
    });
  }
  function cuadro(ms) {
    const t = (ms / 1000) * 30; // cuadros a 30 por segundo, como el video
    for (const el of todos) {
      if (!el.closest('.lamina.activa')) continue;
      const pose = el.dataset.pose || 'quieto';
      const ritmo = Number(el.dataset.ritmo || (pose === 'quieto' ? 9 : pose === 'celebra' ? 6 : 4));
      el._svg.innerHTML = svg(pose, t, ritmo);
    }
    requestAnimationFrame(cuadro);
  }
  window.Personaje = { montar };
  document.addEventListener('DOMContentLoaded', () => { montar(); requestAnimationFrame(cuadro); });
})();
