// El personaje de TARIKU opina: comentarios sarcásticos con voz animada (ElevenLabs, voz "Winki") en algunas láminas,
// y el falso final ("como dijo tu ex: terminamos") que se corta con un rayón de disco y se rebobina.
// Una lámina lo pide con data-comenta="c1" data-comenta-en="2400" (ms tras entrar). Tecla M: silencia al personaje.
(function () {
  // Textos del globo y el segundo (dentro del audio) en que cambia cada uno.
  const DICHOS = {
    c1: [[0, 'Spoiler:'], [1.0, 'no está donde crees.']],
    c2: [[0, 'Veinte factores.'], [1.6, 'Más que mis excusas para no estudiar.']],
    c3: [[0, 'Doce sesiones.'], [1.8, 'Más organizadas que mi vida.']],
    c4: [[0, 'Tu contraseña está más segura que tus secretos en el grupo de WhatsApp.']],
    c5: [[0, 'Y como dijo tu ex...'], [3.2, 'terminamos.'], [5.2, 'No, mentira.'], [6.8, '¡Falta lo mejor: verla funcionar!']],
    c6: [[0, '355 soles.'], [2.5, 'Y ni uno para pizza.']],
    c7: [[0, 'Metas claras.'], [1.6, 'Como las de año nuevo...'], [3.1, '...pero estas sí las medimos.']],
    c8: [[0, 'Ahora sí, como dijo tu ex:'], [2.6, 'terminamos.'], [4.5, 'Y esta vez es de verdad.']],
  };
  const escenario = document.getElementById('escenario');
  const capa = document.createElement('div');
  capa.className = 'opina';
  capa.innerHTML = `<div class="globo"><small></small><p></p><i></i></div>
    <div class="insignia"><div class="personaje" data-pose="quieto" data-alto="240" data-ritmo="6"></div></div>`;
  escenario.appendChild(capa);
  const globo = capa.querySelector('.globo'), texto = capa.querySelector('p'), etiqueta = capa.querySelector('small');
  const insignia = capa.querySelector('.insignia');
  window.Personaje?.montar(capa);

  let silencio = false, timers = [], sonando = [];
  const despues = (ms, fn) => timers.push(setTimeout(fn, ms));
  function sonar(nombre, vol = 1) {
    if (silencio && nombre.startsWith('c')) return null;
    const a = new Audio(`media/audio/${nombre}.mp3`);
    a.volume = vol;
    a.play().catch(() => {}); // sin gesto previo el navegador puede negarse: la lámina sigue igual
    sonando.push(a);
    return a;
  }
  function callar() {
    timers.forEach(clearTimeout); timers = [];
    sonando.forEach((a) => a.pause()); sonando = [];
    capa.classList.remove('ve', 'ancla'); capa.removeAttribute('style');
  }

  function opinar(clave, lamina, alTerminar) {
    if (silencio) { alTerminar?.(); return; }
    const dichos = DICHOS[clave];
    const ancla = lamina.dataset.comentaPj && lamina.querySelector(lamina.dataset.comentaPj);
    // Con ancla, el globo habla desde un personaje que ya está en la lámina; sin ella sale la insignia.
    capa.classList.toggle('ancla', !!ancla);
    if (ancla) { capa.style.setProperty('--ax', `${1920 - ancla.offsetLeft + 20}px`); capa.style.setProperty('--ay', `${1080 - ancla.offsetTop + 10}px`); }
    capa.classList.toggle('lado-izq', lamina.dataset.comentaLado === 'izq');
    capa.dataset.pose = lamina.dataset.comentaPose || 'quieto';
    insignia.querySelector('.personaje').dataset.pose = capa.dataset.pose;
    etiqueta.textContent = clave === 'c4' ? 'El personaje · en voz baja' : 'El personaje opina';
    texto.textContent = dichos[0][1];
    sonar('pop', 0.45);
    capa.classList.add('ve');
    capa.closest('#escenario').querySelector('.lamina.activa')?.appendChild(capa);
    despues(120, () => {
      const voz = sonar(clave);
      dichos.slice(1).forEach(([t, frase]) => despues(t * 1000, () => {
        texto.textContent = frase;
        globo.classList.remove('cambia'); void globo.offsetWidth; globo.classList.add('cambia');
      }));
      // Termina cuando acaba la voz; si el navegador no la dejó sonar, por tiempo.
      let listo = false;
      const fin = () => { if (listo) return; listo = true; capa.classList.remove('ve'); despues(450, () => alTerminar?.()); };
      voz?.addEventListener('ended', () => despues(700, fin));
      despues((dichos[dichos.length - 1][0] + 4) * 1000, fin);
    });
  }

  // Falso final: grillos, rayón, "¿FIN?", el personaje y el rebobinado hacia la lámina siguiente.
  function falsoFinal(l) {
    l.classList.remove('rayado', 'rebobina');
    despues(2300, () => { sonar('grillos', 0.8); despues(700, () => sonar('grillos', 0.55)); });
    despues(3700, () => { sonar('rayon', 0.9); sonar('falla', 0.3); l.classList.add('rayado'); });
    despues(4300, () => opinar('c5', l, () => {
      l.classList.add('rebobina');
      sonar('rebobina', 0.75);
      despues(1500, () => window.Presentacion?.siguiente());
    }));
  }

  addEventListener('lamina-entra', (e) => {
    callar();
    const l = e.detail;
    if (l.dataset.falsoFinal !== undefined) { falsoFinal(l); return; }
    if (l.dataset.comenta) despues(Number(l.dataset.comentaEn || 2500), () => opinar(l.dataset.comenta, l));
  });
  addEventListener('lamina-sale', callar);
  addEventListener('keydown', (e) => {
    if (e.key !== 'm' && e.key !== 'M') return;
    silencio = !silencio;
    if (silencio) callar();
    const aviso = document.getElementById('aviso-opina');
    aviso.textContent = silencio ? 'Personaje en silencio · M' : 'Personaje activo · M';
    aviso.classList.remove('va'); void aviso.offsetWidth; aviso.classList.add('va');
  });
})();
