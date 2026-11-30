// Las doce actividades del informe final (apartado VII): fecha, objetivo, descripción y evidencias.
window.ACTIVIDADES = [
 {
  "n": 1,
  "corto": "Mapeo",
  "titulo": "Mapeo de la Facultad de Ingeniería de la Universidad Peruana Los Andes (UPLA)",
  "fecha": "29 sep 2026",
  "dur": "2 h",
  "pre": 5,
  "obj": "El grupo recorrió la Facultad de Ingeniería para reconocer la distribución de los pabellones, los pisos y los ambientes. El propósito fue reunir fotografías de los planos de evacuación de Defensa Civil y registrar las referencias que ayudan a identificar los espacios visitados y su relación con los accesos y pasillos.",
  "ini": "El grupo organizó el recorrido por la Facultad y acordó registrar las referencias que permitieran reconocer sus ambientes. Para ello, preparó los celulares y las fichas que utilizó durante el mapeo.",
  "dev": "El equipo recorrió las instalaciones y fotografió los planos de evacuación de Defensa Civil expuestos en los pabellones y las aulas. A partir de los planos y de lo que observó durante el recorrido, identificó la distribución de los ambientes, así como los accesos y pasillos que los conectan.",
  "cie": "El grupo reunió las fotografías y ordenó las referencias de campo por pabellón y piso. Al término del recorrido quedó registrado el material obtenido durante la visita.",
  "fotos": [
   "a01-1.jpg",
   "a01-2.jpg",
   "a01-3.jpg",
   "a01-4.jpg"
  ]
 },
 {
  "n": 2,
  "corto": "Encuesta inicial",
  "titulo": "Encuesta inicial sobre la propuesta de un aplicativo de orientación universitaria",
  "fecha": "2 oct 2026",
  "dur": "2 h",
  "pre": 20,
  "obj": "El grupo consultó a 30 estudiantes de primer ciclo de Ingeniería de Sistemas y Computación para conocer su opinión sobre la propuesta de un aplicativo de orientación universitaria. La encuesta se centró en la experiencia de los ingresantes al buscar ambientes dentro de la Facultad y en el tipo de ayuda que les resultaría útil para ubicarse.",
  "ini": "El grupo preparó el cuestionario y los materiales de la encuesta. Planteó la consulta a partir de la experiencia de los ingresantes al orientarse en una Facultad que todavía estaban conociendo.",
  "dev": "El equipo aplicó la encuesta a 30 estudiantes de primer ciclo de Ingeniería de Sistemas y Computación y utilizó hojas reciclables. Las preguntas buscaron conocer su opinión sobre la propuesta, qué información necesitaban cuando buscaban un aula u otro ambiente y en qué situaciones considerarían útil el aplicativo.",
  "cie": "El grupo reunió las respuestas de los 30 participantes. Al concluir la consulta, dejó registrado el conjunto de opiniones recogidas sobre la propuesta de orientación universitaria.",
  "fotos": [
   "a02-1.jpg"
  ]
 },
 {
  "n": 3,
  "corto": "Roles e identidad",
  "titulo": "Definición de roles, funcionalidades e identidad del aplicativo",
  "fecha": "6 oct 2026",
  "dur": "3 h",
  "pre": 10,
  "obj": "El grupo se reunió para definir las formas de acceso y las funciones de orientación del aplicativo, tomando en cuenta las necesidades de los estudiantes de primer ciclo y de quienes visitan la Facultad de Ingeniería. También buscó elegir un nombre que identificara la propuesta y se vinculara con su propósito de orientar a la comunidad universitaria.",
  "ini": "El grupo retomó el mapeo y la encuesta para distinguir las consultas de estudiantes y visitantes. A partir de ellas, delimitó la información de orientación común a todos.",
  "dev": "El equipo planteó un solo ingreso con código y contraseña de la UPLA y la opción \"Explorar sin cuenta\". Definió consultas por pabellón y piso, el horario de clases y un permiso optativo de ubicación para los recorridos exteriores.",
  "cie": "El grupo acordó las funciones y eligió el nombre TARIKU para identificar la propuesta de orientación universitaria en la Facultad. Con esa decisión definió la identidad del aplicativo.",
  "fotos": [
   "a03-1.jpg",
   "a03-2.jpg",
   "a03-3.jpg",
   "a03-4.jpg"
  ]
 },
 {
  "n": 4,
  "corto": "Prototipo",
  "titulo": "Búsqueda y selección de prototipos de TARIKU para el mapeo y la orientación universitaria",
  "fecha": "13 oct 2026",
  "dur": "2 h",
  "pre": 10,
  "obj": "El grupo se reunió para comparar dos formas de encontrar un ambiente de la Facultad de Ingeniería en TARIKU y seleccionar la que guiaría el diseño de las pantallas. Buscó que la propuesta elegida permitiera relacionar el destino con el mapa de la Facultad y consultar las indicaciones necesarias para llegar, según el punto de partida. Se consideró tanto a quien conoce el código o el nombre del destino como a quien necesita explorar la distribución de la Facultad para encontrarlo.",
  "ini": "El grupo preparó dos bosquejos con la misma finalidad de orientar a quienes buscan un ambiente de la Facultad. Para plantearlos, tomó como referencia el mapeo y los perfiles de acceso. El primer bosquejo dejó los detalles de las vistas y de la ruta abiertos para la comparación.",
  "dev": "En la propuesta A, el grupo planteó una búsqueda directa por código o nombre. En la propuesta B, organizó la consulta por pabellón y piso, con planta 2D, modelos 3D e indicaciones para los tramos exteriores e interiores previstos. La búsqueda de A se incorporó a B como acceso complementario. A dejó la representación y la ruta en un esquema general. B concretó esa idea en la ficha y sus vistas.",
  "cie": "El grupo comparó la claridad de ambas opciones y eligió la propuesta B. Esta permitía reconocer el pabellón y el piso, relacionar el destino con su ruta y conservar el buscador. Con esta elección, la ficha y las indicaciones quedaron integradas en una misma consulta.",
  "fotos": [
   "a04-1.jpg",
   "a04-2.jpg"
  ]
 },
 {
  "n": 5,
  "corto": "Interfaz en Figma",
  "titulo": "Diseño de la interfaz de TARIKU a partir del prototipo seleccionado",
  "fecha": "20 oct 2026",
  "dur": "5 h",
  "pre": 45,
  "obj": "El grupo se reunió para convertir el prototipo seleccionado en un diseño de interfaz que permitiera buscar un ambiente, reconocer su ubicación y consultar cómo llegar. En Figma Design se organizó la secuencia de pantallas que conecta el acceso, la planta por piso, la vista tridimensional y las rutas dentro y alrededor de la Facultad.",
  "ini": "El grupo retomó el prototipo seleccionado y ordenó las pantallas según el recorrido del usuario. Mantuvo la búsqueda directa para quien ya conoce el nombre o el código de su destino.",
  "dev": "El equipo diseñó en Figma las pantallas de acceso, búsqueda, mapa, planta y rutas. Incorporó controles para elegir el pabellón y el piso, consultar los ambientes y abrir la vista 3D. En la pantalla de ruta, colocó el trazado y las indicaciones junto al mapa para facilitar su lectura.",
  "cie": "El grupo revisó la secuencia de navegación y estableció cómo pasar del mapa general a la planta, al modelo 3D o a las indicaciones de recorrido.",
  "fotos": [
   "a05-1.jpg"
  ]
 },
 {
  "n": 6,
  "corto": "Herramientas",
  "titulo": "Adquisición de herramientas tecnológicas para TARIKU",
  "fecha": "27 nov 2026",
  "dur": "3 h",
  "pre": 150,
  "obj": "El grupo se reunió para seleccionar los recursos para convertir el diseño en una aplicación Android. Buscó herramientas para diseñar en equipo, vectorizar los planos de la Facultad, guardar los archivos de trabajo y programar las vistas cartográficas. También organizó los recursos que necesitaba para probar la lógica del aplicativo y preparar su versión instalable.",
  "ini": "El grupo identificó las herramientas necesarias para editar la interfaz, convertir los planos en datos cartográficos y comprobar la aplicación en celulares de prueba.",
  "dev": "El equipo reunió Figma Pro, servicios en la nube, Claude y un entorno de desarrollo con Flutter y Dart. Usó Claude como apoyo en la vectorización de los planos, que exige asociar los contornos y las conexiones con el pabellón y el piso correspondientes. Integró el catálogo, los modelos 3D y las redes de rutas. Usó Riverpod para el estado, GoRouter para navegar, OpenFreeMap como mapa base y Gradle para compilar el APK.",
  "cie": "El equipo organizó los recursos, realizó pruebas unitarias de la lógica del aplicativo y empaquetó la versión Android con los datos y modelos que utiliza TARIKU.",
  "fotos": [
   "a06-1.jpg"
  ]
 },
 {
  "n": 7,
  "corto": "Desarrollo inicial",
  "titulo": "Desarrollo inicial de la aplicación TARIKU",
  "fecha": "3 al 17 nov 2026",
  "dur": "3 semanas",
  "pre": 10,
  "obj": "El grupo se reunió para programar la primera versión de TARIKU a partir del diseño de interfaz y de las herramientas reunidas. Buscó que la aplicación permitiera ingresar con la cuenta UPLA o sin cuenta, buscar un ambiente de la Facultad, elegir el pabellón y el piso, y consultar su ubicación y el recorrido para llegar. La versión resultante quedó lista para la valoración que los estudiantes realizaron en la sesión siguiente.",
  "ini": "El grupo retomó el diseño de las pantallas y el registro de ambientes y rutas, y distribuyó las tareas de programación entre los integrantes del equipo.",
  "dev": "El equipo programó en Flutter y Dart el acceso con código y contraseña de la UPLA y la opción \"Explorar sin cuenta\". Desarrolló el buscador por código o nombre, la selección de pabellón y piso, y la planta 2D con MapLibre GL. Incorporó el catálogo de ambientes, las vistas 3D y las indicaciones de ruta para los tramos exteriores e interiores.",
  "cie": "El grupo ejecutó la aplicación en los celulares de prueba, comprobó que las pantallas se sucedieran según el diseño y generó la versión inicial para Android, destinada a la valoración con estudiantes.",
  "fotos": [
   "a07-1.jpg",
   "a07-2.jpg",
   "a07-3.jpg",
   "a07-4.jpg",
   "a07-5.jpg",
   "a07-6.jpg"
  ]
 },
 {
  "n": 8,
  "corto": "Valoración",
  "titulo": "Encuesta de valoración de la versión inicial de TARIKU",
  "fecha": "17 nov 2026",
  "dur": "3 h",
  "pre": 25,
  "obj": "El grupo convocó a estudiantes de primer ciclo para que probaran la versión inicial de TARIKU y dieran su opinión sobre ella. La encuesta se centró en la claridad de las indicaciones, el uso de las fotografías y la facilidad para buscar un ambiente y seguir su recorrido, con el fin de reunir observaciones que orientaran las mejoras del desarrollo final.",
  "ini": "El grupo instaló la versión inicial en los celulares de prueba y preparó el cuestionario de valoración y la ficha de observaciones. Explicó a los participantes el procedimiento de la consulta.",
  "dev": "Los estudiantes buscaron un ambiente en TARIKU, consultaron su ubicación y siguieron la ruta indicada. Luego respondieron la encuesta sobre la facilidad de uso, la claridad de las indicaciones y la utilidad de la aplicación para localizar aulas. El equipo registró, además, las dudas y los problemas que aparecieron durante el uso.",
  "cie": "El grupo reunió las respuestas y las observaciones y las organizó en una hoja de cálculo. Con ello identificó los aspectos de la aplicación que requerían corrección.",
  "fotos": [
   "a08-1.jpg",
   "a08-2.jpg",
   "a08-3.jpg",
   "a08-4.jpg"
  ]
 },
 {
  "n": 9,
  "corto": "Desarrollo final",
  "titulo": "Desarrollo final de TARIKU y pruebas finales",
  "fecha": "18 al 26 nov 2026",
  "dur": "3 semanas",
  "pre": 10,
  "obj": "El grupo incorporó a TARIKU las mejoras identificadas en la valoración de la versión inicial, completó las funciones del piloto y comprobó su funcionamiento. Así preparó la versión que utilizaron los participantes.",
  "ini": "El grupo revisó las respuestas y observaciones de los estudiantes. Priorizó las correcciones de la búsqueda de ambientes y de la lectura de las rutas.",
  "dev": "El equipo corrigió las indicaciones, las fotografías de referencia y los problemas de uso. Completó las funciones del piloto y realizó pruebas unitarias. En los celulares de prueba verificó la búsqueda por código, la secuencia de las rutas y la lectura de las pantallas. Habilitar la consulta sin conexión exigía superar las pruebas.",
  "cie": "El grupo registró las pruebas y las correcciones, y empaquetó la versión final de TARIKU para Android que utilizaron los participantes.",
  "fotos": [
   "a09-1.jpg",
   "a09-2.jpg",
   "a09-3.jpg",
   "a09-4.jpg"
  ]
 },
 {
  "n": 10,
  "corto": "Encuesta final",
  "titulo": "Encuesta final sobre el uso de TARIKU",
  "fecha": "26 nov 2026",
  "dur": "3 h",
  "pre": 25,
  "obj": "El grupo aplicó a los participantes del proyecto la encuesta final después del uso de TARIKU. La encuesta conservó los mismos enunciados de la medición inicial para poder comparar las respuestas, e incluyó un apartado independiente sobre el uso y la satisfacción con la aplicación. También se repitió la tarea práctica de localización, esta vez con el apoyo de TARIKU.",
  "ini": "El grupo preparó los cuestionarios y las fichas de la tarea práctica, y recordó a los participantes que cada uno debía conservar el código anónimo con el que respondió la encuesta inicial.",
  "dev": "Los participantes respondieron la encuesta final y el apartado de uso y satisfacción, que consideró la claridad de las indicaciones, las fotografías, la facilidad de uso y la utilidad para localizar aulas. Luego realizaron la tarea práctica con TARIKU, mientras el equipo anotó la llegada, el tiempo, las ayudas recibidas y los desvíos.",
  "cie": "El grupo reunió los cuestionarios y las fichas de la tarea práctica, y los codificó para vincularlos con las respuestas de la medición inicial. Así quedó registrada la medición final de los participantes.",
  "fotos": [
   "a10-1.jpg",
   "a10-2.jpg",
   "a10-3.jpg"
  ]
 },
 {
  "n": 11,
  "corto": "Video y guía",
  "titulo": "Demostración y orientación del uso de TARIKU mediante video y guía rápida",
  "fecha": "27 nov 2026",
  "dur": "1 día",
  "pre": 30,
  "obj": "El equipo preparó una demostración que los ingresantes de 2027-I pudieran consultar al incorporarse a la Facultad. Elaboró un video corto y una guía rápida con los pasos para ingresar a TARIKU, buscar un ambiente y seguir su ruta. Ambos materiales quedaron listos para su difusión.",
  "ini": "El grupo conversó sobre lo que un ingresante que no conoce la Facultad necesitaría entender para usar TARIKU por su cuenta. Con esas ideas, organizó el guion del video y los pasos de la guía.",
  "dev": "El equipo grabó la pantalla de la aplicación mientras mostraba cómo ingresar con o sin cuenta, buscar un ambiente por código o nombre, reconocer su pabellón y su piso, y abrir la ruta con sus indicaciones y vistas 3D. Después editó el video, le añadió una explicación breve y elaboró una guía ilustrada de una página con los pasos principales.",
  "cie": "El grupo revisó que el video y la guía se entendieran sin ayuda de quien los hizo y preparó su difusión mediante un enlace o código QR para que llegaran a los futuros ingresantes.",
  "fotos": [
   "a11-1.jpg",
   "a11-2.jpg",
   "a11-3.jpg"
  ]
 },
 {
  "n": 12,
  "corto": "Prueba final",
  "titulo": "Prueba final de uso de TARIKU con estudiantes de primer ciclo y presentación del proyecto final",
  "fecha": "30 nov 2026 (programada)",
  "dur": "3 h",
  "pre": 15,
  "obj": "El grupo invitó a estudiantes de primer ciclo a probar TARIKU con el video y la guía rápida para observar cómo un nuevo ingresante podría orientarse en la Facultad.",
  "ini": "El grupo recibió a los estudiantes, les mostró el video y la guía rápida, y preparó los celulares y el material de exposición.",
  "dev": "Los estudiantes buscaron ambientes y siguieron las rutas con el video y la guía. El equipo registró sus dudas y comentarios. Luego presentó a la docente el problema, las actividades, la aplicación, la comparación de las mediciones y los aprendizajes del proyecto.",
  "cie": "La docente y los asistentes compartieron sus observaciones. El grupo agradeció a los estudiantes con caramelos de limón y propuso entregar TARIKU a la Facultad para 2027-I, previa autorización.",
  "fotos": [
   "a12-1.jpg",
   "a12-2.jpg",
   "a12-3.jpg",
   "a12-4.jpg"
  ]
 }
];
