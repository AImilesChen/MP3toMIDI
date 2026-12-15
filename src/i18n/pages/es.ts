import type { LocalePagesDictionary } from "@/i18n/types";

export const ES_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "PASO",
  home: {
    metaTitle: "Convertir MP3 a MIDI gratis online — Sin límites, privado y sin registro",
    metaDescription:
      "Convierte archivos MP3 y WAV a MIDI (.mid) gratis y en local desde tu navegador. Recorta audio, graba con micrófono, revisa el Piano Roll y descarga sin subir archivos.",
    h1: "Conversor gratuito de MP3 a MIDI",
    subtitle:
      "Sube un MP3/WAV o graba con tu micrófono, recorta el fragmento, revisa las notas en el Piano Roll y descarga un archivo .mid estándar.",
    howKicker: "01 / Cómo funciona",
    howHeading: "Convierte MP3 a MIDI localmente en 3 pasos",
    steps: [
      {
        title: "Sube un audio o graba con el micrófono",
        desc: "Arrastra un archivo MP3, WAV, M4A, FLAC u OGG, o tararea una melodía directamente. Todo se queda en tu dispositivo.",
      },
      {
        title: "Recorta el clip y elige la precisión",
        desc: "Usa el recortador de forma de onda para aislar una frase clara (15–120 s) y elige entre Limpio, Equilibrado o Detallado.",
      },
      {
        title: "Escucha en el Piano Roll y descarga .mid",
        desc: "Comprueba afinación y ritmo en el reproductor MIDI integrado y descarga tu archivo .mid estándar en un clic.",
      },
    ],
    casesKicker: "02 / Mejores usos y límites",
    casesHeading: "¿Qué grabaciones dan los mejores resultados MIDI?",
    bestTitle: "Entradas recomendadas (alta precisión)",
    bestPoints: [
      "Piano solo, piano eléctrico, guitarra acústica y melodías vocales limpias",
      "Notas de voz tarareadas desde el móvil para capturar ideas rápidas",
      "Pistas separadas (stems) extraídas de un separador de voz o instrumentos",
      "Archivos WAV sin pérdida o MP3 nítidos (192 kbps o superior)",
    ],
    limitsTitle: "Límites transparentes",
    limitsPoints: [
      "Las mezclas densas de banda completa (batería + bajo + voz + guitarras) pueden generar notas extra",
      "Mucha reverberación o ruido de fondo reduce la precisión de los ataques",
      "Solo procesa archivos locales (no admite enlaces de YouTube ni Spotify)",
      "Asegúrate de contar con derechos o permiso sobre el audio original",
    ],
    faqs: [
      {
        question: "¿MP3toMIDI.cc es realmente gratis y sin límites ocultos?",
        lead: "Sí, nuestro conversor de MP3 a MIDI y las 10 herramientas de audio son 100 % gratis.",
        body: "Sin cuentas, sin tarjeta de crédito y sin marcas de agua. Puedes recortar, previsualizar en el Piano Roll y descargar archivos .mid estándar libremente.",
      },
      {
        question: "¿Mis archivos de audio se suben a un servidor?",
        lead: "No, tus archivos nunca salen de tu dispositivo.",
        body: "La decodificación, el recorte, la transcripción con IA open source y la generación del MIDI ocurren localmente en tu navegador. Al cerrar la pestaña se libera la memoria al instante.",
      },
      {
        question: "¿Qué tan precisa es la conversión de MP3 a MIDI en canciones completas?",
        lead: "Muy precisa en instrumentos solos y voces limpias; más aproximada en mezclas densas.",
        body: "Para lograr mejores resultados en una canción completa, recorta un fragmento de 15 a 120 segundos o separa antes la pista de piano o voz.",
      },
      {
        question: "¿Para qué sirve el archivo .mid que descargo?",
        lead: "Es un archivo MIDI estándar compatible con todos los DAW y apps de aprendizaje.",
        body: "Impórtalo en FL Studio, Logic Pro, Ableton Live, GarageBand o Cubase para cambiar de instrumento, o ábrelo en MuseScore y Synthesia.",
      },
      {
        question: "¿Por qué la vista previa MIDI suena diferente a mi MP3 original?",
        lead: "Un archivo MIDI guarda instrucciones de notas, no audio grabado.",
        body: "El sintetizador ligero del navegador sirve para verificar rápidamente las notas antes de cargar tus propios instrumentos virtuales en un DAW.",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "Convertir WAV a MIDI gratis online — Sin límites, sin pérdida y sin registro",
      metaDescription:
        "Convierte grabaciones WAV (PCM) sin pérdida y MP3 a archivos MIDI (.mid) localmente en tu navegador. Recorta, revisa el Piano Roll y descarga gratis sin subir archivos.",
      h1: "Conversor gratuito de WAV a MIDI",
      subtitle:
        "Convierte grabaciones PCM WAV sin pérdida (también compatible con MP3) en notas .mid editables directamente en tu navegador.",
      ctaLabel: "Elegir archivo WAV / audio",
      stepsKicker: "01 / Cómo convertir",
      stepsHeading: "Convierte WAV de estudio a MIDI en 3 pasos",
      steps: [
        {
          title: "Carga tu archivo WAV PCM",
          desc: "Selecciona una grabación WAV de 16 o 24 bits (o MP3) sin esperas de subida.",
        },
        {
          title: "Aísla la frase musical clave",
          desc: "Arrastra el recortador para seleccionar un fragmento limpio de 15 a 120 segundos.",
        },
        {
          title: "Revisa notas y exporta .mid",
          desc: "Verifica cada nota en el Piano Roll, escucha con el sintetizador integrado y descarga tu .mid.",
        },
      ],
      table: {
        kicker: "02 / Comparativa de formatos",
        heading: "WAV vs. MP3 para transcripción de audio a MIDI",
        columns: ["Factor", "WAV (PCM sin pérdida)", "MP3 (comprimido)"],
        rows: [
          ["Ataque y armónicos", "Conserva intactos los transitorios de piano y guitarra", "Pérdida de agudos en bitrates bajos"],
          ["Tamaño típico (1 min)", "~10 MB (44,1 kHz 16 bits)", "~1 – 1,5 MB (128–192 kbps)"],
          ["Proceso en navegador", "Decodificación 100 % local sin esperas", "Decodificación 100 % local sin esperas"],
          ["Mejor uso", "Stems de DAW, grabadoras de estudio, transcripción fina", "Fragmentos de canciones, notas de voz"],
        ],
      },
      faqs: [
        {
          question: "¿Por qué WAV suele dar mejores notas MIDI que un MP3?",
          lead: "El audio WAV PCM conserva los ataques y armónicos sin compresión con pérdida.",
          body: "Los modelos de detección de tono distinguen con mayor claridad el inicio de cada nota en piano y guitarra acústica.",
        },
        {
          question: "¿Los archivos WAV grandes tardan mucho en procesarse?",
          lead: "No, al no subirse a ningún servidor te ahorras por completo el tiempo de carga.",
          body: "Si recortas tu clip a 15–120 segundos, el navegador completa la conversión en pocos segundos.",
        },
        {
          question: "¿También puedo subir archivos MP3 en esta página?",
          lead: "Sí, admite WAV, MP3, FLAC, M4A y OGG sin necesidad de cambiar de página.",
          body: "Solo arrastra el archivo que tengas a mano.",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "Convertir audio a MIDI gratis online — Sin límites, privado y sin registro",
      metaDescription:
        "Transcribe archivos MP3, WAV, M4A, FLAC, OGG o grabaciones de micrófono a archivos MIDI (.mid) directamente en tu navegador — 100 % gratis y sin subidas.",
      h1: "Conversor gratuito de audio a MIDI",
      subtitle:
        "Convierte MP3, WAV, M4A, FLAC, OGG o grabaciones de voz en archivos MIDI (.mid) editables localmente en tu navegador.",
      stepsKicker: "01 / Cómo funciona",
      stepsHeading: "Convierte cualquier audio a MIDI en 3 pasos",
      steps: [
        {
          title: "Sube tu audio o graba con el micro",
          desc: "Importa notas de voz M4A, FLAC sin pérdida, WAV o MP3, o graba tu melodía en directo.",
        },
        {
          title: "Recorta y ajusta la sensibilidad",
          desc: "Aísla el pasaje melódico y alterna entre Limpio, Equilibrado y Detallado.",
        },
        {
          title: "Exporta .mid para tu DAW",
          desc: "Escucha el Piano Roll y lleva tu .mid a FL Studio, Logic, Ableton o GarageBand.",
        },
      ],
      table: {
        kicker: "02 / Formatos compatibles",
        heading: "Formatos de audio admitidos localmente",
        columns: ["Formato", "Origen habitual", "Soporte en navegador"],
        rows: [
          ["MP3 (.mp3)", "Canciones, bases, podcasts", "Decodificación nativa universal"],
          ["WAV (.wav)", "Exports de DAW, grabadoras pro", "Decodificación PCM sin pérdida"],
          ["M4A / AAC", "Notas de voz de iPhone y móviles", "Chrome / Edge / Safari"],
          ["FLAC / OGG", "Bibliotecas sin pérdida, audio abierto", "Navegadores de escritorio modernos"],
        ],
      },
      faqs: [
        {
          question: "¿Puedo convertir una melodía tarareada en M4A desde el móvil?",
          lead: "Sí, arrastra el archivo M4A o usa directamente la pestaña «Grabar micrófono».",
          body: "Las voces limpias sin acompañamiento se transcriben muy bien como boceto MIDI.",
        },
        {
          question: "¿Separa la voz y los instrumentos en pistas MIDI distintas?",
          lead: "Actualmente exporta una única pista MIDI polifónica.",
          body: "Para canciones completas, separa primero la pista de piano o voz con un divisor de stems.",
        },
        {
          question: "¿Existe un límite diario de archivos?",
          lead: "No hay ningún límite ni necesitas crear cuenta.",
          body: "Todo el procesamiento se ejecuta en tu propio navegador.",
        },
      ],
    },

    "midi-player": {
      metaTitle: "Reproductor MIDI online gratis — Piano Roll integrado y sin registro",
      metaDescription:
        "Reproduce archivos .mid y .midi directamente en tu navegador con sintetizador integrado y Piano Roll visual — gratis, local y sin instalar DAW.",
      h1: "Reproductor MIDI online gratis",
      subtitle:
        "Abre y escucha cualquier archivo .mid en tu navegador con sintetizador integrado y vista completa en Piano Roll.",
      stepsKicker: "01 / Cómo reproducir",
      stepsHeading: "Reproduce e inspecciona archivos MIDI en 3 pasos",
      steps: [
        {
          title: "Arrastra tu archivo .mid o .midi",
          desc: "Analiza al instante todas las pistas y eventos de notas localmente.",
        },
        {
          title: "Explora las notas en el Piano Roll",
          desc: "La cuadrícula se ajusta automáticamente al rango de notas para verlo todo sin scroll vertical.",
        },
        {
          title: "Pulsa reproducir y ajusta el volumen",
          desc: "Escucha al momento con el sintetizador integrado sin descargar programas.",
        },
      ],
      table: {
        kicker: "02 / Casos de uso",
        heading: "¿Cuándo conviene usar un reproductor MIDI online?",
        columns: ["Situación", "Problema habitual", "Ventaja en el navegador"],
        rows: [
          ["Comprobar un .mid descargado", "Windows y macOS ya no reproducen .mid de fábrica", "Escucha en 1 segundo sin instalar nada"],
          ["Filtrar librerías MIDI", "Abrir un DAW completo lleva demasiado tiempo", "Vista instantánea del Piano Roll y melodía"],
          ["Clases y ensayos", "Ordenadores escolares o móviles sin software musical", "Funciona al instante en cualquier navegador"],
        ],
      },
      faqs: [
        {
          question: "¿Por qué mi ordenador no reproduce archivos .mid con doble clic?",
          lead: "Un archivo MIDI no contiene audio grabado, sino instrucciones para un sintetizador.",
          body: "Nuestro reproductor incluye un sintetizador Web Audio listo para sonar en cuanto cargas el archivo.",
        },
        {
          question: "¿Admite archivos MIDI multipista?",
          lead: "Sí, combina todas las pistas de notas para escucharlas y verlas juntas.",
          body: "Perfecto para revisar arreglos de piano, acordes y melodías antes de abrirlos en tu DAW.",
        },
        {
          question: "¿Puedo convertir después el MIDI a MP3 o partitura?",
          lead: "Sí, usa nuestras herramientas «MIDI a MP3» o «Partituras» en el menú superior.",
          body: "Todas son 100 % gratuitas y locales.",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "Detector de BPM gratis online — Tempo, metrónomo y sin registro",
      metaDescription:
        "Calcula los BPM (pulsaciones por minuto), BPM con decimal, mitad/doble tempo y tonalidad de cualquier MP3 o WAV localmente con metrónomo y Tap Tempo.",
      h1: "Detector de BPM gratis online",
      subtitle:
        "Calcula el tempo exacto (BPM), mitad/doble tempo y tonalidad de cualquier MP3 o WAV en local, con metrónomo y Tap Tempo.",
      stepsKicker: "01 / Cómo medir BPM",
      stepsHeading: "Averigua los BPM de una canción en 3 pasos",
      steps: [
        {
          title: "Carga tu archivo MP3 o WAV",
          desc: "El análisis rítmico se realiza al instante en tu navegador sin subir el archivo.",
        },
        {
          title: "Consulta BPM, mitad y doble tempo",
          desc: "Obtén BPM redondeado, BPM preciso con 1 decimal, indicación musical y referencias de mitad/doble tempo.",
        },
        {
          title: "Verifica con metrónomo o Tap Tempo",
          desc: "Activa el clic de metrónomo integrado o pulsa el ritmo manualmente con Tap Tempo.",
        },
      ],
      table: {
        kicker: "02 / Referencia por género",
        heading: "Rangos de BPM habituales según estilo musical",
        columns: ["Género musical", "Rango BPM típico", "Usos frecuentes"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "Bases de rap, música chill, baladas"],
          ["Pop / Reggaetón / Latino", "95 – 120 BPM", "Pop actual, reggaetón, acústico y reels"],
          ["House / EDM / Techno", "120 – 135 BPM", "Club, sesiones DJ, playlists de entrenamiento"],
          ["Drum & Bass / Trap rápido", "140 – 175 BPM", "Electrónica energética y trap a doble tiempo"],
        ],
      },
      faqs: [
        {
          question: "¿Por qué a veces los BPM detectados son la mitad o el doble?",
          lead: "Muchos estilos (Trap, Rock, Reggaetón) pueden sentirse tanto a medio tiempo como a doble tiempo.",
          body: "Mostramos ambos valores de referencia junto a un metrónomo clicable para confirmarlo de oído.",
        },
        {
          question: "¿Para qué sirve el deslizador de velocidad (0,5× – 1,5×)?",
          lead: "Te permite escuchar la pista más lenta o rápida mientras recalcula el nuevo BPM en directo.",
          body: "Muy práctico para DJs, remixes y práctica instrumental lenta.",
        },
        {
          question: "¿Mis archivos de audio se mantienen privados?",
          lead: "Sí, el 100 % del análisis ocurre localmente en tu dispositivo.",
          body: "Ningún archivo se transmite a servidores externos.",
        },
      ],
    },

    "key-finder": {
      metaTitle: "Detector de tonalidad gratis online — Escala, rueda Camelot y sin registro",
      metaDescription:
        "Detecta la tonalidad musical (mayor/menor), código Camelot para DJ, las 7 notas de la escala y el cromagrama de 12 tonos de cualquier MP3 o WAV localmente.",
      h1: "Detector de tonalidad gratis online",
      subtitle:
        "Identifica la tonalidad musical, código Camelot, las 7 notas de la escala y el cromagrama de cualquier MP3 o WAV en local.",
      stepsKicker: "01 / Cómo detectar tonalidad",
      stepsHeading: "Descubre la tonalidad y escala de una canción en 3 pasos",
      steps: [
        {
          title: "Arrastra tu MP3 o WAV",
          desc: "El navegador calcula localmente la energía de las 12 clases de altura (cromagrama).",
        },
        {
          title: "Obtén tonalidad, relativa y código Camelot",
          desc: "Muestra la tonalidad principal, su relativa mayor/menor y tonalidades compatibles para mezcla armónica.",
        },
        {
          title: "Usa las 7 notas de la escala o transpón",
          desc: "Consulta las notas exactas para improvisar o configurar Auto-Tune y prueba la transposición por semitonos.",
        },
      ],
      table: {
        kicker: "02 / Guía rueda Camelot",
        heading: "Tonalidades comunes y códigos Camelot para mezcla armónica",
        columns: ["Tonalidad (Mayor / Relativa menor)", "Código Camelot", "Tonalidades compatibles"],
        rows: [
          ["Do mayor (C) / La menor (Am)", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["Sol mayor (G) / Mi menor (Em)", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["Re mayor (D) / Si menor (Bm)", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["Fa mayor (F) / Re menor (Dm)", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Mi bemol (Eb) / Do menor (Cm)", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "¿Qué es el código Camelot (p. ej. 8B, 8A)?",
          lead: "Es el sistema que usan los DJs para mezclar dos canciones sin que choquen armónicamente.",
          body: "Dos pistas con el mismo código, diferencia de ±1 (8B → 9B) o cambio mayor/menor (8B ↔ 8A) mezclan de forma suave.",
        },
        {
          question: "¿Por qué aparece también la tonalidad relativa?",
          lead: "Una tonalidad mayor y su relativa menor comparten exactamente las mismas 7 notas.",
          body: "Ver ambas te ayuda a confirmar de oído si la canción suena brillante (mayor) o melancólica (menor).",
        },
        {
          question: "¿Cómo uso este resultado en Auto-Tune o Melodyne?",
          lead: "Introduce la nota tónica y el modo (Mayor o Menor) en el selector de escala de tu plugin.",
          body: "La afinación vocal se ajustará automáticamente a las 7 notas correctas.",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "Detector de acordes gratis online — Piano, transposición y exportar MIDI",
      metaDescription:
        "Detecta los acordes de tus archivos MP3 y WAV localmente con seguimiento en vivo, diagrama de piano, cámara lenta 0,5×, transposición (±6) y exportación .mid.",
      h1: "Detector de acordes gratis online",
      subtitle:
        "Detecta la progresión de acordes de tus MP3 y WAV en local con seguimiento sincronizado, diagrama de piano, cámara lenta, transposición y exportación .mid.",
      stepsKicker: "01 / Cómo sacar acordes",
      stepsHeading: "Detecta y toca los acordes de una canción en 3 pasos",
      steps: [
        {
          title: "Carga tu canción en MP3 o WAV",
          desc: "Análisis 100 % local de la progresión de acordes mayores y menores junto con la tonalidad y los BPM.",
        },
        {
          title: "Practica en vivo con diagrama de piano",
          desc: "Ve el acorde actual y el siguiente en tiempo real con teclas iluminadas, velocidad 0,5×, bucle y transposición ±6.",
        },
        {
          title: "Copia los acordes o exporta a .mid",
          desc: "Copia la progresión con marcas de tiempo o descarga la pista de acordes en MIDI (.mid) para tu DAW.",
        },
      ],
      table: {
        kicker: "02 / Progresiones populares",
        heading: "Progresiones de acordes más usadas en pop y guitarra",
        columns: ["Progresión (en Do mayor)", "Grados", "Sensación y estilos"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "Fórmula pop universal, brillante y emotiva"],
          ["Am – F – C – G", "vi – IV – I – V", "Baladas modernas y guitarra acústica"],
          ["F – G – Em – Am", "IV – V – iii – vi", "Pop melódico, balada latina y bandas sonoras"],
          ["Dm – G – C – Am", "ii – V – I – vi", "Pop con toque jazz, soul y R&B suave"],
        ],
      },
      faqs: [
        {
          question: "¿Para qué sirve transponer (±6 semitonos)?",
          lead: "Adapta toda la progresión de acordes al instante para usar cejilla (capo) o ajustar a tu voz.",
          body: "Todas las tarjetas, el diagrama de piano y el archivo .mid exportado se actualizan al momento.",
        },
        {
          question: "¿Qué contiene el archivo .mid exportado?",
          lead: "Una pista MIDI estándar con todas las tríadas colocadas en su tiempo exacto y con los BPM detectados.",
          body: "Arrástralo a FL Studio, Logic, Ableton o GarageBand para tener una base armónica lista.",
        },
        {
          question: "¿Cómo practico un cambio de acordes difícil?",
          lead: "Activa «Bucle» y baja la velocidad a 0,5× o 0,75×.",
          body: "Haz clic en el bloque del acorde para repetir ese fragmento en bucle continuo.",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "Convertir MIDI a MP3 gratis online — Sin límites MP3/WAV, sin registro",
      metaDescription:
        "Sintetiza archivos MIDI (.mid) gratis y localmente en tu navegador a audio MP3 de 128 kbps y WAV sin pérdida — rápido y sin subir archivos.",
      h1: "Conversor gratuito de MIDI a MP3",
      subtitle:
        "Convierte cualquier archivo .mid en audio MP3 (128 kbps) o WAV sin pérdida directamente en tu navegador.",
      stepsKicker: "01 / Cómo convertir",
      stepsHeading: "Convierte MIDI a MP3 en 3 pasos",
      steps: [
        {
          title: "Selecciona tu archivo .mid",
          desc: "Arrastra cualquier archivo MIDI estándar sin colas ni límites de pago.",
        },
        {
          title: "Síntesis de piano y codificación local",
          desc: "El sintetizador integrado renderiza todas las notas y codifica MP3 de 128 kbps y WAV sin pérdida.",
        },
        {
          title: "Escucha y descarga en un clic",
          desc: "Escucha el resultado en la página y descarga tu .mp3 o .wav sin pérdida.",
        },
      ],
      table: {
        kicker: "02 / Guía de formatos",
        heading: "MIDI a MP3 vs. MIDI a WAV: ¿cuál elegir?",
        columns: ["Formato", "Tamaño aprox.", "Mejor uso"],
        rows: [
          ["MIDI (.mid)", "~1 – 50 KB", "Editar notas en DAW, Synthesia o MuseScore"],
          ["MP3 (128 kbps)", "~1 MB / min", "Compartir por WhatsApp/correo, reproducir en cualquier móvil"],
          ["WAV (PCM 16 bits)", "~5 MB / min", "Edición de vídeo o importación de audio sin pérdida"],
        ],
      },
      faqs: [
        {
          question: "¿Por qué el MP3 generado suena a piano?",
          lead: "Usamos un sintetizador de piano ligero para convertir en segundos sin descargar gigas de librerías.",
          body: "Si buscas cuerdas orquestales o guitarras VST, importa tu .mid en un DAW como FL Studio, Logic o Ableton.",
        },
        {
          question: "¿Puedo añadir título, artista y portada al MP3 resultante?",
          lead: "Sí, abre el archivo en nuestro Editor de etiquetas MP3 para editar metadatos sin pérdida.",
          body: "Todo funciona en local en tu navegador.",
        },
        {
          question: "¿Se suben mis archivos MIDI a internet?",
          lead: "No, tanto la síntesis como la codificación MP3 se ejecutan 100 % en local.",
          body: "Tus melodías permanecen privadas.",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "MIDI a partitura gratis online — Claves de sol/fa, PDF y MusicXML",
      metaDescription:
        "Convierte archivos .mid en partituras de piano (claves de sol y fa) localmente en tu navegador. Escucha, imprime en PDF o exporta MusicXML para MuseScore.",
      h1: "Conversor gratuito de MIDI a partitura",
      subtitle:
        "Visualiza cualquier archivo .mid como partitura de piano (claves de sol y fa), escucha, imprime en PDF o exporta MusicXML.",
      stepsKicker: "01 / Cómo crear partituras",
      stepsHeading: "Convierte un archivo MIDI en partitura en 3 pasos",
      steps: [
        {
          title: "Carga tu archivo .mid o .midi",
          desc: "Las notas se dividen automáticamente en Do central (C4) entre clave de sol y clave de fa.",
        },
        {
          title: "Previsualiza y escucha al mismo tiempo",
          desc: "Haz zoom sobre los compases y reproduce el sintetizador integrado mientras lees.",
        },
        {
          title: "Imprime en PDF o exporta MusicXML",
          desc: "Guarda la partitura en PDF o descarga .musicxml para editar detalles en MuseScore.",
        },
      ],
      table: {
        kicker: "02 / Opciones de exportación",
        heading: "PDF vs. MusicXML: ¿cuál necesitas?",
        columns: ["Opción", "Editable después", "Ideal para"],
        rows: [
          ["Imprimir / Guardar PDF", "Diseño fijo listo para imprimir", "Estudiantes de piano, lectura rápida en tablet"],
          ["MusicXML (.musicxml)", "100 % editable (notas, digitación, letra)", "Usuarios de MuseScore, Sibelius, Finale o Dorico"],
          ["Vista previa online", "Zoom y audio integrados", "Revisar una partitura rápido sin instalar programas"],
        ],
      },
      faqs: [
        {
          question: "¿Qué programas abren el archivo MusicXML exportado?",
          lead: "Todos los principales editores de partituras admiten MusicXML.",
          body: "Incluidos MuseScore (gratuito), Sibelius, Finale, Dorico y Guitar Pro.",
        },
        {
          question: "¿Puedo sacar la partitura a partir de un MP3?",
          lead: "Sí, en 2 pasos gratuitos: convierte primero el MP3 a MIDI en la portada y luego abre ese .mid aquí.",
          body: "Ambos pasos son locales y sin registro.",
        },
        {
          question: "¿Por qué conviene afinar piezas complejas en MuseScore?",
          lead: "Los archivos MIDI grabados en vivo tienen pequeñas variaciones humanas de tiempo.",
          body: "El archivo .musicxml te permite pulir ligaduras, voces y dinámicas fácilmente.",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "Convertidor gratis de MP3 a partitura online — PDF, MusicXML y MIDI",
      metaDescription:
        "Convierte MP3, WAV, M4A o grabaciones de micrófono directamente en partituras de piano interactivas en tu navegador. 100 % gratis, sin registro, PDF, MusicXML y MIDI.",
      h1: "Convertidor gratis de MP3 a partitura online",
      subtitle:
        "Transcribe cualquier MP3, WAV o melodía grabada con micrófono directamente a partitura de piano interactiva con cursor en vivo, nombres de notas, PDF limpio, MusicXML, SVG y .mid.",
      stepsKicker: "01 / Audio a partitura",
      stepsHeading: "Convierte un MP3 en partitura imprimible en 3 pasos",
      steps: [
        {
          title: "Sube un MP3 / WAV o graba con micrófono",
          desc: "Abre un audio local o tararea una melodía y recorta exactamente el tramo de 15–120 segundos que quieres transcribir.",
        },
        {
          title: "Elige precisión y tipo de pentagrama",
          desc: "Selecciona Limpio, Equilibrado o Detallado y elige Piano (Sol y Fa), solo Clave de Sol o solo Clave de Fa.",
        },
        {
          title: "Sigue en vivo y exporta PDF / MusicXML / MIDI",
          desc: "Escucha con el cursor en tiempo real, activa Do Re Mi o C D E y exporta PDF limpio, .musicxml, .svg o .mid.",
        },
      ],
      table: {
        kicker: "02 / Ajustes recomendados",
        heading: "Mejores ajustes según el instrumento para pasar MP3 a partitura",
        columns: ["Fuente de audio", "Ajuste recomendado", "Por qué funciona mejor"],
        rows: [
          ["Piano solo / teclado", "Equilibrado + Piano (Sol y Fa)", "Divide automáticamente mano derecha e izquierda en Do central (C4)"],
          ["Voz, flauta, violín o silbido", "Limpio + solo Clave de Sol", "Elimina ruido grave para una melodía clara en un solo pentagrama"],
          ["Bajo / violonchelo", "Limpio + solo Clave de Fa", "Se enfoca en el registro grave sin líneas adicionales innecesarias"],
          ["Canción completa con banda", "Recortar 15–60 s + modo Limpio", "Aislar un estribillo suave o un stem de piano/voz da partituras más limpias"],
        ],
      },
      faqs: [
        {
          question: "¿Puedo convertir un MP3 en partitura de piano PDF gratis y sin registro?",
          lead: "Sí, 100 % gratis, sin cuenta y sin bloqueo tras 15 segundos de vista previa.",
          body: "Nuestra IA local transcribe tu fragmento en el navegador y desbloquea impresión PDF limpia, MusicXML, SVG y .mid al instante.",
        },
        {
          question: "¿Por qué conviene recortar 15–120 segundos antes de generar la partitura?",
          lead: "Los fragmentos concretos se procesan más rápido y producen partituras mucho más legibles.",
          body: "Omitir introducciones con batería reduce notas sobrantes en el pentagrama.",
        },
        {
          question: "¿Se pueden mostrar los nombres de las notas (Do Re Mi) para principiantes?",
          lead: "Sí, cambia «Nombres» a «Do Re» o «C D E» en la barra superior de la partitura.",
          body: "Aparecen junto a cada nota en pantalla y también al imprimir o guardar en PDF.",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "Convertidor gratis de Piano a MIDI online — 2 pistas para Synthesia",
      metaDescription:
        "Convierte grabaciones de piano solo (MP3, WAV, M4A o micrófono) en MIDI de 2 pistas (mano derecha e izquierda) para Synthesia y DAW. 100 % gratis y local.",
      h1: "Convertidor gratis de Piano a MIDI online",
      subtitle:
        "Transcribe audio de piano en MIDI de 2 pistas (mano derecha e izquierda) listo para Synthesia, con Piano Roll bicolor, punto de división ajustable y escucha por mano.",
      stepsKicker: "01 / Transcripción de piano",
      stepsHeading: "Convierte audio de piano en MIDI de 2 pistas en 3 pasos",
      steps: [
        {
          title: "Carga un audio de piano o graba con micrófono",
          desc: "Abre un MP3, WAV o M4A de piano solo y recorta exactamente el fragmento deseado.",
        },
        {
          title: "Ajusta la división de manos y escucha cada mano",
          desc: "Mano derecha en naranja y mano izquierda en azul: cambia entre G3, C4 o E4 en vivo y practica a 0,5×–1×.",
        },
        {
          title: "Descarga .mid de 2 pistas para Synthesia o DAW",
          desc: "Exporta un archivo .mid estándar de 2 pistas listo para Synthesia, MuseScore, FL Studio o Logic Pro.",
        },
      ],
      table: {
        kicker: "02 / MIDI 2 pistas vs 1 pista",
        heading: "Ventajas del MIDI de piano en 2 pistas (mano derecha e izquierda)",
        columns: ["Función", "MIDI Piano 2 pistas (aquí)", "MIDI 1 pista genérico"],
        rows: [
          ["Synthesia (notas cayendo)", "Colorea mano derecha (Pista 1) e izquierda (Pista 2) por separado", "Todas las notas en un solo color"],
          ["Punto de división", "Cambia G3, C4 o E4 al instante sin repetir la IA", "Sin separación de manos"],
          ["Práctica por mano", "Escucha solo derecha o izquierda a velocidad 0,5×–1×", "Solo reproducción conjunta"],
          ["Rango 88 teclas y velocidad", "Filtrado a A0–C8 conservando la dinámica (velocity)", "Rango genérico"],
        ],
      },
      faqs: [
        {
          question: "¿El archivo .mid de 2 pistas separa automáticamente mano derecha e izquierda en Synthesia?",
          lead: "Sí — incluye pistas independientes de Piano Right Hand y Piano Left Hand.",
          body: "Al abrirlo en Synthesia, Flowkey o MuseScore, cada mano aparece con su propio color.",
        },
        {
          question: "¿Cómo elegir el punto de división (G3, C4 o E4)?",
          lead: "Empieza con Do central (C4) y ajústalo mirando el Piano Roll bicolor.",
          body: "El cambio actualiza los colores y la exportación al instante sin volver a transcribir.",
        },
        {
          question: "¿Se conserva la dinámica (velocity) de las teclas del piano?",
          lead: "Sí, cada nota guarda su fuerza de pulsación y duración reales.",
          body: "Las notas suaves y fuertes mantienen su expresividad en Synthesia y en tu DAW.",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "Convertidor gratis de Voz / Tarareo a MIDI online — Monofónico",
      metaDescription:
        "Convierte canto, tarareo, acapella o notas de voz M4A en MIDI monofónico limpio en tu navegador. Incluye bloqueo monofónico, filtro de aire, rango vocal y transposición.",
      h1: "Convertidor gratis de Voz a MIDI online",
      subtitle:
        "Canta o tararea al micrófono — o sube una nota de voz M4A — para extraer melodías .mid monofónicas limpias en local con filtro de respiración, rango vocal y transposición ±12.",
      stepsKicker: "01 / Voz a MIDI",
      stepsHeading: "Convierte tu voz o tarareo en MIDI limpio en 3 pasos",
      steps: [
        {
          title: "Graba tu voz o sube una nota de voz M4A",
          desc: "Tararea al micrófono o abre un MP3, WAV o M4A y recorta exactamente la frase vocal.",
        },
        {
          title: "Activa bloqueo monofónico, filtro de aire y transposición",
          desc: "Elimina notas parásitas de respiración (80/140ms) y transpone ±12 semitonos al instante sin repetir la IA.",
        },
        {
          title: "Escucha y descarga .mid listo para tu DAW",
          desc: "Arrastra la melodía a FL Studio, Ableton Live, Logic Pro o GarageBand y asígnale cualquier instrumento.",
        },
      ],
      table: {
        kicker: "02 / MIDI vocal monofónico vs genérico",
        heading: "Por qué el modo vocal monofónico genera melodías mucho más limpias",
        columns: ["Función", "Voz a MIDI (aquí)", "Convertidor polifónico genérico"],
        rows: [
          ["Bloqueo monofónico", "Deja solo la nota principal más fuerte en cada instante", "Suele generar acordes accidentales por armónicos"],
          ["Filtro de respiración (80/140ms)", "Borra micro-notas de aire y consonantes al instante", "Deja puntos sueltos"],
          ["Rango Hombre / Mujer", "Filtra en E2–G4, F3–C6 o E2–C6", "Capta ruido grave de ambiente"],
          ["Transposición en vivo (±12)", "Sube o baja semitonos u octavas antes de exportar", "Requiere ajustar manualmente en DAW"],
        ],
      },
      faqs: [
        {
          question: "¿Puedo tararear o silbar al micrófono para crear una melodía MIDI?",
          lead: "Sí — pulsa Iniciar grabación, tararea tu idea y obtén un .mid estándar en segundos.",
          body: "No necesitas tocar piano ni teclado MIDI para llevar tu melodía al DAW.",
        },
        {
          question: "¿Para qué sirven el bloqueo monofónico y el filtro de aire?",
          lead: "Limpian notas fantasma provocadas por respiraciones y armónicos vocales en tiempo real.",
          body: "Se actualizan al instante en el Piano Roll sin repetir el análisis.",
        },
        {
          question: "¿Puedo subir notas de voz del iPhone (.m4a)?",
          lead: "Sí, acepta .m4a, .mp3 y .wav 100 % localmente en tu navegador.",
          body: "Tus ideas vocales nunca se suben a ningún servidor.",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "Convertidor gratis de M4A a MIDI online — Notas de voz iPhone a .mid",
      metaDescription:
        "Convierte archivos M4A (AAC) y notas de voz del iPhone directamente a MIDI (.mid) en tu navegador. 100 % gratis, sin registro, sin pasar por MP3.",
      h1: "Convertidor gratis de M4A a MIDI online",
      subtitle:
        "Convierte notas de voz del iPhone y grabaciones M4A (AAC) directamente en notas .mid editables en tu navegador, con recorte de onda y Piano Roll.",
      ctaLabel: "Elegir M4A / Nota de voz",
      stepsKicker: "01 / Nota de voz a MIDI",
      stepsHeading: "Convierte M4A y notas de voz de iPhone a MIDI en 3 pasos",
      steps: [
        {
          title: "Abre tu archivo M4A o nota de voz",
          desc: "Comparte tu nota de voz del iPhone a Archivos o por AirDrop y suéltala directamente aquí sin pasar por MP3.",
        },
        {
          title: "Recorta ruidos iniciales y elige precisión",
          desc: "Elimina ruidos al manipular el teléfono con el recortador y elige Limpio, Equilibrado o Detallado.",
        },
        {
          title: "Escucha en el Piano Roll y descarga .mid",
          desc: "Importa el archivo .mid estándar directamente en GarageBand, Logic Pro, Ableton Live o FL Studio.",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "Por qué convertir M4A a MIDI directamente es mejor que pasarlo a MP3",
        columns: ["Formato", "Fuentes habituales", "Nota sobre transcripción MIDI"],
        rows: [
          ["M4A / AAC (.m4a)", "Notas de voz iPhone, Android, exportaciones Apple", "Decodificación nativa en navegador sin doble compresión con pérdida"],
          ["MP3 (.mp3)", "Canciones, pistas, demos", "Muy compatible, algo menos eficiente que AAC al mismo bitrate"],
          ["WAV (.wav)", "Stems de estudio y audio PCM sin comprimir", "Máxima nitidez en piano polifónico complejo"],
        ],
      },
      faqs: [
        {
          question: "¿Cómo paso una nota de voz del iPhone (.m4a) a archivo MIDI?",
          lead: "En Notas de Voz toca Compartir → Guardar en Archivos (o AirDrop) y arrastra el .m4a aquí.",
          body: "Recorta el tramo limpio y descarga tu .mid estándar al instante.",
        },
        {
          question: "¿Tengo que convertir M4A a MP3 o WAV antes de pasarlo a MIDI?",
          lead: "No — tu navegador decodifica M4A (AAC) directamente de forma local.",
          body: "Evitar la conversión intermedia a MP3 mantiene la señal más limpia.",
        },
        {
          question: "¿Sirve el .mid generado para GarageBand y Logic Pro?",
          lead: "Sí, es un archivo SMF (.mid) estándar compatible con todos los DAW en Mac, iPad y Windows.",
          body: "Solo arrástralo a una pista de instrumento virtual.",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "Editor de etiquetas MP3 gratis online — Sin límites, sin pérdida y sin registro",
      metaDescription:
        "Edita título, artista, álbum, año, género, comentario y portada de tus archivos MP3 en el navegador. Edición ID3v2.3 sin pérdida y sin recodificar audio.",
      h1: "Editor de etiquetas MP3 gratis online",
      subtitle:
        "Edita título, artista, álbum, año, género y portada de álbum en tu navegador — 100 % sin pérdida y sin subir archivos.",
      stepsKicker: "01 / Cómo editar etiquetas",
      stepsHeading: "Edita metadatos y portadas MP3 en 3 pasos",
      steps: [
        {
          title: "Arrastra tu archivo MP3",
          desc: "Lee al instante las etiquetas ID3v2.3, ID3v2.4 o ID3v1 y la portada existente localmente.",
        },
        {
          title: "Actualiza metadatos y portada",
          desc: "Edita título, artista, álbum, año, pista, género y comentario, o sube una portada JPG/PNG/WebP.",
        },
        {
          title: "Guarda tu MP3 sin pérdida",
          desc: "Escribe la nueva cabecera ID3v2.3 sin tocar el audio: calidad sonora 100 % intacta.",
        },
      ],
      table: {
        kicker: "02 / Referencia ID3v2.3",
        heading: "Campos MP3 y frames ID3v2 compatibles",
        columns: ["Campo", "Frame ID3v2", "Uso en reproductores"],
        rows: [
          ["Título de la pista", "TIT2", "Nombre mostrado en Apple Music, Spotify local, Windows y coches"],
          ["Artista / Artista del álbum", "TPE1 / TPE2", "Agrupa correctamente álbumes y recopilatorios"],
          ["Álbum / Año / N.º pista", "TALB / TYER / TRCK", "Ordena las canciones del álbum (p. ej. 1/12)"],
          ["Género / Comentario", "TCON / COMM", "Organización por estilo o notas de BPM, tonalidad y créditos"],
          ["Portada del álbum", "APIC", "Incrusta una imagen cuadrada JPG o PNG en la cabecera MP3"],
        ],
      },
      faqs: [
        {
          question: "¿Editar las etiquetas MP3 reduce la calidad del sonido?",
          lead: "No, editar metadatos ID3v2 es 100 % sin pérdida.",
          body: "Solo se reescribe la pequeña cabecera inicial y los datos de audio originales se copian intactos sin recodificar.",
        },
        {
          question: "¿Las tildes y la ñ (á, é, í, ó, ú, ñ) se muestran bien en todos los dispositivos?",
          lead: "Sí, guardamos en ID3v2.3 con codificación Unicode UTF-16.",
          body: "Es el estándar con mayor compatibilidad en Windows, macOS, iOS, Android, VLC y estéreos de coche.",
        },
        {
          question: "¿Qué tamaño de imagen recomiendan para la portada?",
          lead: "Una imagen cuadrada JPG o PNG de entre 500×500 y 1000×1000 píxeles.",
          body: "Las imágenes WebP se convierten automáticamente a JPEG localmente para máxima compatibilidad.",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "Acerca de MP3toMIDI.cc — Suite gratuita de audio y MIDI en el navegador",
      metaDescription:
        "Descubre cómo MP3toMIDI.cc ofrece 10 herramientas gratuitas y privadas de audio y MIDI ejecutadas localmente sin subidas al servidor.",
      kicker: "Acerca de",
      h1: "Acerca de MP3toMIDI.cc",
      intro:
        "MP3toMIDI.cc es una suite 100 % gratuita y privada de herramientas de audio y MIDI diseñada para músicos, productores independientes, docentes y estudiantes.",
      sections: [
        {
          heading: "¿Por qué procesamiento local en el navegador?",
          body: "A diferencia de sitios con colas, muros de pago ocultos o subidas a servidores de terceros, nuestras 10 herramientas se ejecutan íntegramente en tu dispositivo.",
        },
        {
          heading: "Créditos open source",
          body: "La transcripción de audio a MIDI utiliza @spotify/basic-pitch (Apache-2.0), la lectura/reproducción MIDI usa @tonejs/midi y Tone.js (MIT) y la codificación MP3 local usa @breezystack/lamejs (LGPL-3.0).",
        },
      ],
      contactPrompt: "¿Tienes sugerencias o comentarios? Escríbenos a:",
    },
    privacy: {
      metaTitle: "Política de privacidad — MP3toMIDI.cc",
      metaDescription:
        "Política de privacidad de MP3toMIDI.cc: tus archivos de audio, MIDI e imágenes se procesan localmente en tu navegador sin subirse a servidores.",
      kicker: "Privacidad",
      h1: "Política de privacidad",
      updatedLabel: "Última actualización: 2026",
      sections: [
        {
          heading: "1. Cero subidas de audio",
          body: "Todas las herramientas de conversión y análisis se ejecutan 100 % en la memoria local de tu navegador. Tus MP3, WAV, MIDI, grabaciones de micrófono y portadas nunca se envían a nuestros servidores.",
        },
        {
          heading: "2. Analítica opcional y cookies",
          body: "Google Analytics 4, Microsoft Clarity y Ahrefs Analytics solo se cargan si pulsas «Aceptar» en el aviso de cookies. Si eliges «Solo esenciales», no se carga ningún script analítico.",
        },
      ],
      contactPrompt: "Consultas sobre privacidad:",
    },
    "cookie-policy": {
      metaTitle: "Política de cookies — MP3toMIDI.cc",
      metaDescription:
        "Información sobre el almacenamiento local esencial y las cookies analíticas opcionales en MP3toMIDI.cc.",
      kicker: "Cookies",
      h1: "Política de cookies",
      sections: [
        {
          heading: "1. Almacenamiento esencial",
          body: "Guardamos tu preferencia de cookies en el localStorage del navegador para no repetir el aviso. Al no requerir registro, no usamos cookies de sesión.",
        },
        {
          heading: "2. Cookies analíticas opcionales",
          body: "Solo se activan con tu consentimiento explícito («Aceptar») para medir el rendimiento y detectar errores.",
        },
      ],
      contactPrompt: "Dudas sobre cookies:",
    },
    terms: {
      metaTitle: "Términos de servicio — MP3toMIDI.cc",
      metaDescription:
        "Términos de servicio de MP3toMIDI.cc: procesamiento local, responsabilidad de derechos de autor y límites de precisión.",
      kicker: "Términos",
      h1: "Términos de servicio",
      sections: [
        {
          heading: "1. Derechos de autor y uso legítimo",
          body: "Confirmas que posees los derechos o autorización legal sobre cualquier archivo de audio, MIDI o imagen que proceses en MP3toMIDI.cc. Convertir una canción protegida a MIDI no otorga derechos sobre la obra original.",
        },
        {
          heading: "2. Servicio «tal cual»",
          body: "Las herramientas se ofrecen gratis tal cual. Las detecciones automáticas (notas, BPM, tonalidad, acordes) pueden variar en mezclas complejas.",
        },
      ],
      contactPrompt: "Contacto legal y derechos de autor:",
    },
    contact: {
      metaTitle: "Contacto y derechos de autor — MP3toMIDI.cc",
      metaDescription:
        "Contacta con el equipo de MP3toMIDI.cc para informar errores, sugerir funciones o consultas sobre derechos de autor.",
      kicker: "Soporte y contacto",
      h1: "Contacto y derechos de autor",
      intro:
        "Si encuentras un problema técnico, tienes una sugerencia de mejora o una consulta sobre derechos de autor, escríbenos directamente por correo electrónico.",
      sections: [
        {
          heading: "Declaración de no alojamiento",
          body: "MP3toMIDI.cc ofrece únicamente herramientas locales en el navegador y no aloja, almacena ni distribuye archivos de audio de usuarios ni contenido de plataformas de streaming.",
        },
      ],
      contactPrompt: "Correo oficial de contacto:",
    },
  },
};
