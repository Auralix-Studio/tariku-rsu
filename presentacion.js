// Motor de la presentación: escala, navegación, transición de ondas y animaciones que dependen del tiempo.
(function () {
  const escenario = document.getElementById('escenario');
  const laminas = [...document.querySelectorAll('.lamina')];
  const barrido = document.getElementById('barrido');
  const progreso = document.getElementById('progreso');
  const contador = document.getElementById('contador');
  const papel = document.querySelector('.papel');
  let actual = -1, ocupado = false;

  // Escala del escenario de 1920x1080 a la ventana.
  function ajustar() {
    const k = Math.min(innerWidth / 1920, innerHeight / 1080);
    escenario.style.transform = `scale(${k}) translate(-50%, -50%)`;
  }
  addEventListener('resize', ajustar);
  ajustar();

  // Numeración de láminas, cabeceras y cajetín.
  const total = laminas.length;
  laminas.forEach((l, i) => {
    const n = String(i + 1).padStart(2, '0');
    const nombre = l.dataset.nombre || '';
    const cab = document.createElement('div');
    cab.className = 'cab';
    cab.innerHTML = `<b>${n}/${String(total).padStart(2, '0')}</b><span>${nombre}</span>`;
    l.appendChild(cab);
    if (!l.classList.contains('oscura')) {
      l.insertAdjacentHTML('beforeend', `<div class="norte"><svg width="22" height="40" viewBox="0 0 18 34"><path d="M9 1 L16 17 L9 13 L2 17 Z" fill="#5E554C"/><path d="M2 17 L9 33 L16 17" fill="none" stroke="#5E554C" stroke-width="1.4"/></svg>N</div>`);
      l.insertAdjacentHTML('beforeend', `<div class="cajetin"><span>TARIKU</span><span>RSU · 2026-II</span><span>Lámina ${n}</span></div>`);
    }
  });

  // Títulos que suben palabra por palabra.
  document.querySelectorAll('[data-palabras]').forEach((el) => {
    const base = Number(el.style.getPropertyValue('--d') || el.dataset.palabras || 0);
    let i = 0;
    const envolver = (nodo) => {
      const frag = document.createDocumentFragment();
      for (const hijo of [...nodo.childNodes]) {
        if (hijo.nodeType === 3) {
          hijo.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const s = document.createElement('span');
            s.className = 'pal';
            s.innerHTML = `<i style="--d:${base + i++ * 70}">${p}</i>`;
            frag.appendChild(s);
          });
        } else if (hijo.nodeName === 'BR') {
          frag.appendChild(hijo.cloneNode());
        } else {
          const s = document.createElement('span');
          s.className = 'pal';
          const dentro = hijo.cloneNode(true);
          const i2 = document.createElement('i');
          i2.style.setProperty('--d', base + i++ * 70);
          i2.appendChild(dentro);
          s.appendChild(i2);
          frag.appendChild(s);
        }
      }
      nodo.innerHTML = '';
      nodo.appendChild(frag);
    };
    envolver(el);
  });

  // Cifras que cuentan desde cero.
  function contar(l) {
    l.querySelectorAll('[data-cuenta]').forEach((el) => {
      const fin = Number(el.dataset.cuenta);
      const retraso = Number(el.style.getPropertyValue('--d') || 0);
      const dur = 1500;
      const t0 = performance.now() + retraso;
      el.textContent = '0';
      const paso = (ms) => {
        if (!l.classList.contains('activa')) return;
        const t = Math.max(0, Math.min(1, (ms - t0) / dur));
        const v = 1 - Math.pow(1 - t, 4);
        el.textContent = String(Math.round(fin * v));
        if (t < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }

  // Teléfonos que pasan pantallas; si hay una lista enlazada (data-lista), resalta su elemento.
  const ciclos = new Map();
  function ciclar(l) {
    l.querySelectorAll('.telefono[data-ciclo]').forEach((tel) => {
      const imgs = [...tel.querySelectorAll('.pantalla img')];
      const lista = tel.dataset.lista ? [...l.querySelectorAll(tel.dataset.lista)] : [];
      let i = 0;
      const mostrar = () => {
        imgs.forEach((im, j) => im.classList.toggle('ve', j === i % imgs.length));
        lista.forEach((li, j) => li.classList.toggle('resalta', j === i % imgs.length));
      };
      mostrar();
      clearInterval(ciclos.get(tel));
      ciclos.set(tel, setInterval(() => { i++; mostrar(); }, Number(tel.dataset.ciclo)));
    });
  }

  // Personajes que caminan por una ruta SVG y celebran al llegar.
  function caminar(l) {
    l.querySelectorAll('[data-ruta]').forEach((pj) => {
      const ruta = l.querySelector(pj.dataset.ruta);
      const largo = ruta.getTotalLength();
      const dur = Number(pj.dataset.dur || 8000), retraso = Number(pj.dataset.retraso || 0);
      const alto = Number(pj.dataset.alto || 120);
      const t0 = performance.now() + retraso;
      const paradas = [...l.querySelectorAll(pj.dataset.paradas || '.nada')];
      const paso = (ms) => {
        if (!l.classList.contains('activa')) return;
        const t = Math.max(0, Math.min(1, (ms - t0) / dur));
        const p = ruta.getPointAtLength(largo * t);
        pj.style.transform = `translate(${p.x - (alto * 24) / 64}px, ${p.y - (alto * 58) / 64}px)`;
        pj.dataset.pose = t >= 1 ? 'celebra' : t > 0 ? 'camina' : 'quieto';
        paradas.forEach((pa, j) => pa.classList.toggle('pasada', t >= (j / Math.max(1, paradas.length - 1)) - 0.001 && t > 0));
        if (t < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
  }

  function salir(l) {
    dispatchEvent(new CustomEvent('lamina-sale', { detail: l }));
    l.classList.remove('activa', 'on');
    l.querySelectorAll('video').forEach((v) => { v.pause(); v.closest('.video')?.classList.remove('suena'); });
    l.querySelectorAll('.telefono[data-ciclo]').forEach((t) => clearInterval(ciclos.get(t)));
  }
  function entrar(l) {
    l.classList.add('activa');
    void l.offsetWidth; // reinicia las animaciones de entrada
    l.classList.add('on');
    contar(l);
    ciclar(l);
    caminar(l);
    dispatchEvent(new CustomEvent('lamina-entra', { detail: l }));
  }

  function ir(n, sinBarrido) {
    n = Math.max(0, Math.min(total - 1, n));
    if (n === actual || ocupado) return;
    const antes = laminas[actual];
    const cambiar = () => {
      if (antes) salir(antes);
      actual = n;
      entrar(laminas[n]);
      progreso.style.width = `${((n + 1) / total) * 100}%`;
      contador.textContent = `${String(n + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      papel.style.transform = `translate(${(n % 5) * -8}px, ${(n % 3) * -10}px)`;
      history.replaceState(null, '', `#${n + 1}`);
    };
    if (sinBarrido || !antes) { cambiar(); return; }
    ocupado = true;
    barrido.classList.remove('va');
    void barrido.offsetWidth;
    barrido.classList.add('va');
    setTimeout(cambiar, 600);
    setTimeout(() => { barrido.classList.remove('va'); ocupado = false; }, 1350);
  }

  // Una lámina puede usar la pulsación por dentro (el cronograma abre la ficha de cada sesión antes de seguir).
  function avanzar(dir) {
    if (!ocupado && window.pasoInterno?.(laminas[actual], dir)) return;
    ir(actual + dir);
  }

  window.Presentacion = { siguiente: () => ir(actual + 1) };

  function videoActivo() { return laminas[actual]?.querySelector('video'); }
  function alternarVideo(v) {
    if (!v) return;
    const caja = v.closest('.video');
    if (v.paused) { v.play(); caja.classList.add('suena'); } else { v.pause(); caja.classList.remove('suena'); }
  }
  document.querySelectorAll('.video').forEach((caja) => {
    const v = caja.querySelector('video');
    caja.addEventListener('click', (e) => { e.stopPropagation(); alternarVideo(v); });
    v.addEventListener('ended', () => caja.classList.remove('suena'));
  });

  // Pantalla completa sola con la primera tecla o clic (el navegador no la permite sin un gesto).
  let yaCompleta = false;
  function completa(e) {
    if (yaCompleta) return;
    yaCompleta = true;
    if (e.key === 'f' || e.key === 'F' || document.fullscreenElement) return;
    if (innerHeight >= screen.height - 2) return; // ya está a pantalla completa (F11 o presentar.bat)
    document.documentElement.requestFullscreen?.().catch(() => {});
  }
  addEventListener('keydown', completa, true);
  addEventListener('pointerdown', completa, true);

  addEventListener('keydown', (e) => {
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); avanzar(1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); avanzar(-1); }
    else if (k === 'Home') ir(0);
    else if (k === 'End') ir(total - 1);
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
    else if (k === 'v' || k === 'V' || k === 'k' || k === 'K') alternarVideo(videoActivo());
    else if (/^[0-9]$/.test(k)) { /* número de lámina con dos dígitos */
      clearTimeout(ir._t); ir._b = (ir._b || '') + k; ir._t = setTimeout(() => { ir(Number(ir._b) - 1); ir._b = ''; }, 600);
    }
  });
  escenario.addEventListener('click', (e) => {
    if (e.target.closest('a, button, .video, .maqueta, .parada, .act-panel, .act-velo')) return;
    avanzar(e.clientX > innerWidth * 0.25 ? 1 : -1);
  });
  // El cursor se esconde tras dos segundos quieto.
  let quieto;
  addEventListener('mousemove', () => { document.body.classList.remove('sin-cursor'); clearTimeout(quieto); quieto = setTimeout(() => document.body.classList.add('sin-cursor'), 2000); });

  ir(Math.max(0, (Number(location.hash.slice(1)) || 1) - 1), true);
  addEventListener('hashchange', () => { const n = (Number(location.hash.slice(1)) || 1) - 1; if (n !== actual) ir(n, true); });
})();
