// Maqueta real de la Facultad (campus/datos/3d/facultad.glb reducida a facultad.bin), la misma del promocional.
// Un solo lienzo WebGL que se muda al contenedor .maqueta de la lámina activa. Gira sola; se puede arrastrar.
import * as THREE from 'three';

const COL = {
  muro: 0xf5f2eb, losa: 0xc7c7c2, vidrio: 0x212830, vidrio_claro: 0xb3d1e0, puerta: 0x85261f, banda: 0x80241c,
  puerta_metal: 0x9ea6ad, marco: 0x1f2124, baranda: 0x1a1c1f, escalera: 0xb3b3ad, techo: 0xb8bdc2,
  columna_roja: 0x7a211c, columna_blanca: 0xf0ede6, parapeto: 0xe6e3db, terreno: 0xeadcc4,
};
const TRANS = { vidrio: 0.88, vidrio_claro: 0.3 };

async function cargar() {
  const buf = await (await fetch('media/facultad.bin')).arrayBuffer();
  const dv = new DataView(buf);
  const largo = dv.getUint32(4, true);
  const cab = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, largo)));
  let p = 8 + largo;
  const grupo = new THREE.Group();
  const [ox, oy, oz] = cab.origen, [sx, sy, sz] = cab.escala;
  for (const g of cab.grupos) {
    const pos = new Int16Array(buf, p, g.vertices * 3);
    p += Math.ceil((g.vertices * 6) / 4) * 4;
    const Tipo = g.bytesIndice === 2 ? Uint16Array : Uint32Array;
    const idx = new Tipo(buf, p, g.indices);
    p += Math.ceil((g.indices * g.bytesIndice) / 4) * 4;
    if (g.material === 'terreno') continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3, false));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    const a = TRANS[g.material];
    const mat = new THREE.MeshLambertMaterial({ color: COL[g.material] ?? COL.muro, flatShading: true, transparent: a != null, opacity: a ?? 1, depthWrite: a == null });
    const malla = new THREE.Mesh(geo, mat);
    malla.scale.set(sx, sy, sz);
    malla.position.set(ox + 32768 * sx, oy + 32768 * sy, oz + 32768 * sz);
    malla.renderOrder = a != null ? 1 : 0;
    grupo.add(malla);
  }
  const caja = new THREE.Box3().setFromObject(grupo);
  const centro = caja.getCenter(new THREE.Vector3());
  const radio = caja.getSize(new THREE.Vector3()).length() / 2;
  grupo.position.sub(new THREE.Vector3(centro.x, caja.min.y, centro.z));
  return { grupo, radio };
}

const { grupo, radio } = await cargar();
const escena = new THREE.Scene();
escena.add(grupo);
escena.add(new THREE.HemisphereLight(0xffffff, 0x8a7a66, 1.6));
const sol = new THREE.DirectionalLight(0xffffff, 1.9);
sol.position.set(-0.6, 1, 0.35);
escena.add(sol);
const camara = new THREE.PerspectiveCamera(30, 1, 1, 4000);
const render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
render.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));

let actual = null, inicio = 0, arrastre = 0, tomado = null;
render.domElement.addEventListener('pointerdown', (e) => { tomado = e.clientX; render.domElement.setPointerCapture(e.pointerId); e.stopPropagation(); });
render.domElement.addEventListener('pointermove', (e) => { if (tomado != null) { arrastre += (e.clientX - tomado) * 0.006; tomado = e.clientX; } });
render.domElement.addEventListener('pointerup', () => { tomado = null; });
render.domElement.addEventListener('click', (e) => e.stopPropagation());

function cuadro(ms) {
  const activo = document.querySelector('.lamina.activa .maqueta');
  if (activo !== actual) {
    actual = activo;
    inicio = ms;
    arrastre = 0;
    if (actual) {
      actual.appendChild(render.domElement);
      actual.classList.add('viva');
      render.setSize(actual.clientWidth, actual.clientHeight, false);
      camara.aspect = actual.clientWidth / actual.clientHeight;
      camara.updateProjectionMatrix();
    }
  }
  if (actual) {
    const d = actual.dataset;
    const t = (ms - inicio) / 1000;
    // Entrada: la cámara llega desde más lejos y más alta, y luego gira despacio.
    const llegada = 1 - Math.pow(1 - Math.min(1, t / 2.2), 3);
    const az = Number(d.az ?? -1.2) + t * Number(d.giro ?? 0.07) + arrastre;
    const alt = Number(d.alt ?? 0.6) + (1 - llegada) * 0.35;
    const dist = radio * 1.75 * Number(d.dist ?? 1.75) * (1 + (1 - llegada) * 0.5);
    camara.position.set(Math.cos(alt) * Math.sin(az) * dist, Math.sin(alt) * dist, Math.cos(alt) * Math.cos(az) * dist);
    camara.lookAt(0, radio * (0.05 + Number(d.mira ?? 0)), 0);
    render.render(escena, camara);
  }
  requestAnimationFrame(cuadro);
}
requestAnimationFrame(cuadro);
