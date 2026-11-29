# TARIKU · presentación RSU (HTML)

Diapositivas en HTML, CSS y JavaScript con animaciones de entrada, transición de ondas, la maqueta 3D real de la
Facultad (three.js, local en `vendor/`), el personaje animado y los videos del promocional y del documental.

## En línea
- https://rsu.aurx.pro (GitHub Pages, repositorio `Alexito-Hub/tariku-rsu`). Se arma con `python publicar.py`, que
  copia esta carpeta a `../../tariku-rsu-web` con el promocional dentro y el documental desde YouTube
  (enlace en `publicar.json`, campo `youtube`).

## Presentar
- Doble clic en `presentar.bat`: abre `http://localhost:8040/tariku-presentacion/` (necesita Python).
- Teclas: flechas, espacio o el control de diapositivas para avanzar; F pantalla completa; V reproduce el video;
  dos dígitos van a esa lámina. Clic en el tercio derecho avanza, en el izquierdo retrocede.
- Sin el servidor (abriendo `index.html` directo) todo funciona menos la maqueta 3D.

## Videos
Se leen desde `../tariku-promo/out/TARIKU-promocional-16x9-v3.mp4` y `../tariku-documental/out/TARIKU-documental-v2.mp4`.
Para presentar desde otra computadora, copia toda la carpeta TARIKU con esas dos subcarpetas, o copia los videos a
`media/` y cambia las rutas `src` en `index.html`.

## Datos
Contenido del informe (assets/docs) y de la presentación anterior en pptx. Sin cifras inventadas: la lámina de
evaluación muestra las metas del piloto, no resultados. El texto de privacidad sigue la regla 3 de CLAUDE.md
(Mantener la sesión).

## El personaje opina

- En las láminas 2, 5, 8, 14, 15, 16 y 18 el personaje de TARIKU aparece con un comentario sarcástico y su voz animada
  (ElevenLabs, voz "Winki"). Los audios están en `media/audio/c1.mp3` a `c8.mp3` y los textos en `comentarios.js`.
- La lámina 11 es un falso final: "Gracias por ver. FIN", grillos, un rayón de disco, "¿FIN?", el personaje dice
  "como dijo tu ex... terminamos. No, mentira" y todo se rebobina solo hacia la demostración.
- Tecla **M**: silencia o vuelve a activar al personaje (para una exposición más formal).
- El navegador solo deja sonar el audio después de la primera tecla o clic: empieza la presentación con una tecla.

## Pantalla completa

- `presentar.bat` abre la presentación directamente en pantalla completa (Chrome, o Edge si no hay Chrome), con el
  audio del personaje permitido desde el inicio. F11 o Esc salen; Alt+F4 cierra.
- Si se abre en un navegador normal, la primera tecla o clic la pone en pantalla completa. La tecla F la alterna.
