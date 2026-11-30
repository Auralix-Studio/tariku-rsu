// Cronograma interactivo: el personaje camina de sesión en sesión. Al llegar, la siguiente pulsación (flecha, clic o
// control remoto) abre la ficha de la actividad con su fecha, objetivo, descripción y evidencias; la otra la cierra y
// el personaje sigue a la próxima sesión. Tras la sesión 12, la presentación continúa. Clic en una parada: va directo.
(function () {
  const L = document.querySelector('.lamina[data-cronograma]');
  if (!L) return;
  const A = window.ACTIVIDADES || [];
  const ruta = L.querySelector('#rutaCrono');
  const paradas = [...L.querySelectorAll('.parada')];
  const pj = L.querySelector('.personaje.crono');
  const alto = Number(pj.dataset.alto || 110);
  const velo = L.querySelector('.act-velo');
  const panel = L.querySelector('.act-panel');
  const largo = ruta.getTotalLength();

  // Largo de la ruta en el que queda cada parada (el punto de la ruta más cercano a su círculo).
  const enRuta = paradas.map((p) => {
    const x = parseFloat(p.style.left), y = parseFloat(p.style.top) + 17;
    let mejor = 0, dmin = Infinity;
    for (let s = 0; s <= largo; s += 3) {
      const q = ruta.getPointAtLength(s);
      const d = (q.x - x) ** 2 + (q.y - y) ** 2;
      if (d < dmin) { dmin = d; mejor = s; }
    }
    return mejor;
  });

  let k = -1, abierto = false, andando = false, s0 = 0, ficha = 0, visto = [];

  function colocar(s, atras) {
    const p = ruta.getPointAtLength(s);
    pj.style.transform = `translate(${p.x - (alto * 24) / 64}px, ${p.y - (alto * 58) / 64}px)${atras ? ' scaleX(-1)' : ''}`;
  }
  function marcar() {
    paradas.forEach((pa, j) => { pa.classList.toggle('pasada', j <= k); pa.classList.toggle('actual', j === k); });
  }

  function andar(j, alLlegar) {
    const mi = ficha, desde = s0, hasta = enRuta[j];
    const atras = hasta < desde;
    const dur = Math.max(650, Math.abs(hasta - desde) / 0.5);
    const t0 = performance.now();
    andando = true;
    pj.dataset.pose = 'camina';
    const paso = (ms) => {
      if (mi !== ficha) return;
      const t = Math.min(1, (ms - t0) / dur);
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      s0 = desde + (hasta - desde) * e;
      colocar(s0, atras);
      if (t < 1) { requestAnimationFrame(paso); return; }
      andando = false;
      k = j;
      pj.dataset.pose = 'celebra';
      setTimeout(() => { if (mi === ficha && !andando) pj.dataset.pose = 'quieto'; }, 900);
      marcar();
      alLlegar?.();
    };
    requestAnimationFrame(paso);
  }

  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function abrir(j) {
    const a = A[j];
    if (!a) return;
    const fotos = a.fotos.slice(0, 4);
    panel.innerHTML = `
      <div class="act-texto">
        <div class="act-cab"><b>Sesión ${String(a.n).padStart(2, '0')}</b><span>${esc(a.fecha)}</span><span>${esc(a.dur)}</span><span>S/ ${a.pre}</span></div>
        <h2>${esc(a.titulo)}</h2>
        <h4>Objetivo</h4>
        <p class="act-obj">${esc(a.obj)}</p>
        <h4>Descripción</h4>
        <dl>
          <dt>Inicio</dt><dd>${esc(a.ini)}</dd>
          <dt>Desarrollo</dt><dd>${esc(a.dev)}</dd>
          <dt>Cierre</dt><dd>${esc(a.cie)}</dd>
        </dl>
      </div>
      <div class="act-evid">
        <h4>Evidencias de la actividad ${a.n}</h4>
        <div class="act-fotos n${fotos.length}${[4, 5, 6, 7, 11].includes(a.n) ? ' contiene' : ''}">${fotos.map((f) => `<img src="media/act/${f}" alt="">`).join('')}</div>
        <div class="act-pie">${a.fotos.length > fotos.length ? `${a.fotos.length} evidencias en el informe · ` : ''}Informe final, apartado VII</div>
      </div>
      <button class="act-cerrar" aria-label="Cerrar">×</button>
      <div class="act-ayuda">→ ${j < A.length - 1 ? 'siguiente sesión' : 'continuar'} · ← cerrar</div>`;
    panel.querySelector('.act-cerrar').addEventListener('click', (e) => { e.stopPropagation(); cerrar(); });
    visto[j] = true;
    abierto = true;
    L.classList.add('con-ficha');
  }
  function cerrar() {
    abierto = false;
    L.classList.remove('con-ficha');
  }

  // Lo llama presentacion.js antes de cambiar de lámina. Devuelve true si la pulsación se usó aquí.
  window.pasoInterno = (lamina, dir) => {
    if (lamina !== L) return false;
    if (andando) return true;
    if (dir > 0) {
      if (abierto) { cerrar(); if (k < A.length - 1) andar(k + 1); return true; }
      if (k < 0) { andar(0); return true; }
      if (!visto[k]) { abrir(k); return true; }
      if (k < A.length - 1) { andar(k + 1); return true; }
      return false;
    }
    if (abierto) { cerrar(); return true; }
    if (k > 0) { andar(k - 1); return true; }
    return false;
  };

  paradas.forEach((pa, j) => pa.addEventListener('click', (e) => {
    e.stopPropagation();
    if (andando) return;
    cerrar();
    if (j === k) { abrir(j); return; }
    andar(j, () => abrir(j));
  }));
  panel.addEventListener('click', (e) => e.stopPropagation());
  velo.addEventListener('click', (e) => { e.stopPropagation(); cerrar(); });

  addEventListener('lamina-entra', (e) => {
    if (e.detail !== L) return;
    ficha++;
    k = -1; s0 = 0; visto = []; andando = false;
    cerrar(); marcar();
    pj.dataset.pose = 'quieto';
    colocar(0);
    const mi = ficha;
    setTimeout(() => { if (mi === ficha && k < 0 && !andando) andar(0); }, 1900);
  });
  addEventListener('lamina-sale', (e) => { if (e.detail === L) { ficha++; andando = false; cerrar(); } });
  // Si la lámina ya estaba activa al cargar este archivo (entrada directa por #número).
  if (L.classList.contains('activa')) dispatchEvent(new CustomEvent('lamina-entra', { detail: L }));
})();
