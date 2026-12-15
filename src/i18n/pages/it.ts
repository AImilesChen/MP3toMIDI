import type { LocalePagesDictionary } from "@/i18n/types";

export const IT_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "PASSO",
  home: {
    metaTitle: "Convertitore MP3 in MIDI gratis online — illimitato, locale e senza registrazione",
    metaDescription:
      "Converti file audio MP3 e WAV in MIDI (.mid) standard gratis direttamente nel browser. Ritaglio audio, registrazione microfono, Piano Roll e zero caricamenti su server.",
    h1: "Convertitore gratuito da MP3 a MIDI online",
    subtitle:
      "Apri un MP3 o WAV, registra dal microfono, ritaglia il passaggio desiderato, controlla le note sul Piano Roll e scarica un file .mid standard.",
    howKicker: "01 / COME FUNZIONA",
    howHeading: "Converti MP3 in MIDI nel browser in 3 passaggi",
    steps: [
      {
        title: "Scegli un file audio o registra dal microfono",
        desc: "Trascina file MP3, WAV, M4A, FLAC o OGG, oppure canticchia una melodia al microfono. Nessun file viene caricato su server.",
      },
      {
        title: "Ritaglia il passaggio e scegli la precisione",
        desc: "Isola 15–120 secondi di melodia pulita con lo strumento di ritaglio e scegli tra Pulito, Bilanciato o Dettagliato.",
      },
      {
        title: "Ascolta sul Piano Roll e scarica il .mid",
        desc: "Verifica intonazione e ritmo con il sintetizzatore integrato e scarica il file .mid standard in un clic.",
      },
    ],
    casesKicker: "02 / RISULTATI MIGLIORI E LIMITI",
    casesHeading: "Quali file audio funzionano meglio nella conversione in MIDI?",
    bestTitle: "Sorgenti audio ideali",
    bestPoints: [
      "Pianoforte solo, piano elettrico, chitarra acustica e linee vocali pulite",
      "Idee musicali canticchiate e registrate con lo smartphone",
      "Stem isolati di pianoforte, basso o voce estratti tramite separazione tracce",
      "File WAV senza compressione o MP3 nitidi da almeno 192 kbps",
    ],
    limitsTitle: "Limitazioni trasparenti",
    limitsPoints: [
      "Mix completi con batteria, basso, chitarre e voce insieme possono generare note extra",
      "Riverbero molto intenso o rumore ambientale riducono la precisione degli attacchi",
      "Supporta solo file locali (non estrae link da YouTube o Spotify)",
      "Converti solo file audio di cui detieni i diritti o l'autorizzazione d'uso",
    ],
    faqs: [
      {
        question: "MP3toMIDI.cc è davvero gratis al 100% e senza limiti nascosti?",
        lead: "Sì, il convertitore da MP3 a MIDI e tutti i 10 strumenti audio sono gratuiti e illimitati.",
        body: "Non richiediamo registrazione, carta di credito né abbonamenti, e i file .mid scaricati non hanno filigrane o blocchi.",
      },
      {
        question: "I miei file audio vengono caricati su un server?",
        lead: "No, i tuoi file non lasciano mai il dispositivo.",
        body: "Decodifica, ritaglio, trascrizione con IA open-source e creazione del .mid avvengono interamente nella memoria del browser.",
      },
      {
        question: "Quanto è precisa la conversione di una canzone MP3 completa in MIDI?",
        lead: "La precisione è elevata su strumenti solisti e voce pulita, e approssimativa sui mix densi.",
        body: "Per risultati più puliti, ritaglia un passaggio di 15–120 secondi oppure utilizza uno stem isolato di pianoforte o voce.",
      },
      {
        question: "Con quali programmi posso aprire il file .mid scaricato?",
        lead: "Con qualsiasi DAW (software di produzione musicale) o app per studiare il pianoforte.",
        body: "Importalo in FL Studio, Ableton Live, Logic Pro, Cubase o GarageBand per cambiare strumento virtuale, oppure in MuseScore e Synthesia.",
      },
      {
        question: "Perché l'anteprima MIDI suona diversa dall'MP3 originale?",
        lead: "Perché il MIDI memorizza istruzioni musicali (altezza, durata e tempo delle note), non l'audio registrato.",
        body: "Il sintetizzatore leggero del browser serve per verificare le note; nella tua DAW potrai assegnare qualsiasi timbro professionale.",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "Convertitore WAV in MIDI gratis online — senza perdita e senza registrazione",
      metaDescription:
        "Converti registrazioni WAV (PCM) non compresse in file MIDI (.mid) gratis nel browser. Ritaglio audio, Piano Roll e zero caricamenti su server.",
      h1: "Convertitore gratuito da WAV a MIDI online",
      subtitle:
        "Converti registrazioni WAV PCM senza perdita (compatibile anche con MP3) in file .mid modificabili localmente nel browser con Piano Roll.",
      ctaLabel: "Scegli file WAV / audio",
      stepsKicker: "01 / FASI DI CONVERSIONE",
      stepsHeading: "Converti WAV ad alta fedeltà in MIDI in 3 passaggi",
      steps: [
        {
          title: "Apri il tuo file WAV PCM",
          desc: "Trascina un WAV a 16 o 24 bit (o un MP3). Anche i file pesanti si aprono all'istante senza tempi di caricamento.",
        },
        {
          title: "Seleziona il passaggio melodico migliore",
          desc: "Ritaglia 15–120 secondi puliti per velocizzare l'analisi e ottenere note più precise.",
        },
        {
          title: "Controlla sul Piano Roll e scarica il .mid",
          desc: "Ascolta la trascrizione nel browser e salva un file .mid pronto per la tua DAW.",
        },
      ],
      table: {
        kicker: "02 / CONFRONTO FORMATI",
        heading: "WAV vs MP3 nella conversione in MIDI",
        columns: ["Criterio", "WAV (PCM non compresso)", "MP3 (compressione con perdita)"],
        rows: [
          ["Attacchi e armoniche", "Preserva intatti transienti e armoniche originali", "I bitrate bassi attenuano acuti e attacchi"],
          ["Dimensione al minuto", "~10 MB (44,1 kHz, 16 bit)", "~1–1,5 MB (128–192 kbps)"],
          ["Elaborazione locale", "100% nel browser, nessuna attesa di upload", "100% nel browser, nessuna attesa di upload"],
          ["Uso consigliato", "Stem da DAW, registrazioni in studio, trascrizioni precise", "Passaggi di brani comuni, note vocali da smartphone"],
        ],
      },
      faqs: [
        {
          question: "Perché il formato WAV produce un MIDI più pulito rispetto a un MP3 compresso?",
          lead: "Il WAV PCM mantiene intatti i transienti e le armoniche senza artefatti di compressione.",
          body: "Questo consente all'IA locale di rilevare con maggiore precisione l'attacco e la durata di ogni nota.",
        },
        {
          question: "I file WAV molto grandi rallentano il browser?",
          lead: "Non essendoci upload via internet, il file viene letto direttamente dal dispositivo in un attimo.",
          body: "Ritagliando un segmento di 15–120 secondi, la trascrizione richiede solo pochi secondi.",
        },
        {
          question: "Posso aprire anche un MP3 in questa pagina WAV in MIDI?",
          lead: "Sì, il motore supporta allo stesso modo WAV, MP3, FLAC, M4A e OGG.",
          body: "Non serve cambiare pagina per convertire altri formati compatibili.",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "Convertitore audio in MIDI gratis online — MP3, WAV, M4A, FLAC e voce",
      metaDescription:
        "Trascrivi file MP3, WAV, M4A, FLAC, OGG o registrazioni da microfono in MIDI (.mid) gratis nel browser. 100% locale e senza registrazione.",
      h1: "Convertitore gratuito da audio a MIDI online",
      subtitle:
        "Trascrivi MP3, WAV, M4A, FLAC, OGG o audio dal microfono in file .mid modificabili tramite IA locale nel browser.",
      stepsKicker: "01 / FASI DI TRASCRIZIONE",
      stepsHeading: "Trascrivi qualsiasi audio compatibile in MIDI in 3 passaggi",
      steps: [
        {
          title: "Scegli un file audio o registra dal microfono",
          desc: "Usa note vocali dello smartphone (M4A), file FLAC/WAV senza perdita, MP3 o registra la tua idea dal vivo.",
        },
        {
          title: "Ritaglia il segmento e regola la precisione",
          desc: "Seleziona il tratto più pulito sull'onda e scegli tra Pulito, Bilanciato o Dettagliato.",
        },
        {
          title: "Esporta il .mid nella tua DAW",
          desc: "Controlla le note sul Piano Roll e apri il .mid in FL Studio, Ableton, Logic o GarageBand.",
        },
      ],
      table: {
        kicker: "02 / FORMATI SUPPORTATI",
        heading: "Formati audio supportati localmente nel browser",
        columns: ["Formato", "Origine tipica", "Supporto nel browser"],
        rows: [
          ["MP3 (.mp3)", "Brani, basi musicali, podcast", "Supporto nativo su tutti i browser"],
          ["WAV (.wav)", "Esportazioni da DAW, registratori digitali", "Decodifica senza perdita su tutti i browser"],
          ["M4A / AAC", "Memo vocali iPhone e smartphone", "Compatibile con Chrome, Edge e Safari"],
          ["FLAC / OGG", "Librerie audio senza perdita, audio open-source", "Supporto diretto sui browser moderni"],
        ],
      },
      faqs: [
        {
          question: "Posso convertire un memo vocale dello smartphone (M4A) in MIDI?",
          lead: "Sì, apri il file M4A oppure registra direttamente nella scheda «Registra microfono».",
          body: "Le melodie canticchiate a cappella generano note molto pulite, ideali per abbozzare brani.",
        },
        {
          question: "Lo strumento separa voce e strumenti in più tracce MIDI?",
          lead: "Attualmente genera un'unica traccia MIDI polifonica.",
          body: "Per brani completi, conviene separare prima lo stem di pianoforte o voce e poi convertirlo.",
        },
        {
          question: "C'è un limite giornaliero di conversioni?",
          lead: "Nessun limite e nessuna registrazione richiesta.",
          body: "Tutta l'elaborazione gira localmente nel tuo browser in modo gratuito.",
        },
      ],
    },

    "midi-player": {
      metaTitle: "Lettore MIDI online gratis — ascolta .mid con Piano Roll senza DAW",
      metaDescription:
        "Riproduci qualsiasi file .mid o .midi nel browser con sintetizzatore integrato e Piano Roll completo. 100% gratis, locale e senza registrazione.",
      h1: "Lettore MIDI online gratuito",
      subtitle:
        "Riproduci qualsiasi file .mid nel browser con sintetizzatore immediato e visualizzazione completa sul Piano Roll — senza installare alcuna DAW.",
      stepsKicker: "01 / COME USARLO",
      stepsHeading: "Riproduci file MIDI online in 3 passaggi",
      steps: [
        {
          title: "Trascina il file .mid o .midi",
          desc: "Tutte le tracce e gli eventi delle note vengono caricati istantaneamente nel browser.",
        },
        {
          title: "Osserva tutte le note sul Piano Roll",
          desc: "L'adattamento automatico mostra l'intera estensione delle note senza dover scorrere verticalmente.",
        },
        {
          title: "Premi play e regola il volume",
          desc: "Ascolta subito con il sintetizzatore web integrato e spostati lungo la timeline.",
        },
      ],
      table: {
        kicker: "02 / QUANDO È UTILE",
        heading: "Perché usare un lettore MIDI nel browser",
        columns: ["Situazione", "Problema tipico", "Vantaggio del lettore online"],
        rows: [
          ["Verificare un .mid scaricato", "Windows e macOS non riproducono .mid nativamente", "Anteprima sonora in meno di 1 secondo"],
          ["Esplorare pacchetti MIDI", "Aprire una DAW pesante solo per ascoltare è scomodo", "Anteprima rapida con Piano Roll immediato"],
          ["Lezioni e studio musicale", "PC scolastici o smartphone privi di DAW", "Basta aprire la pagina e ascoltare localmente"],
        ],
      },
      faqs: [
        {
          question: "Perché il computer non emette suoni quando apro un file .mid?",
          lead: "Il MIDI contiene solo dati musicali e necessita di un sintetizzatore per produrre suono.",
          body: "I sistemi operativi moderni non includono più un synth MIDI predefinito, mentre questo lettore ne integra uno nel browser.",
        },
        {
          question: "Supporta file MIDI multitraccia?",
          lead: "Sì, tutte le tracce di note vengono unite per la riproduzione immediata e mostrate nel Piano Roll.",
          body: "Perfetto per controllare rapidamente arrangiamenti di pianoforte e progressioni di accordi.",
        },
        {
          question: "Posso convertire il MIDI in MP3 o spartito dopo l'ascolto?",
          lead: "Sì, usa gli strumenti «MIDI in MP3» o «Spartiti» dal menu in alto.",
          body: "Funzionano tutti gratis e localmente nel browser.",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "Rilevatore BPM gratis online — scopri tempo, metronomo e tonalità",
      metaDescription:
        "Scopri i BPM esatti, metà/doppio tempo e la tonalità di qualsiasi MP3 o WAV gratis nel browser. Include metronomo sincronizzato e Tap Tempo manuale.",
      h1: "Rilevatore BPM gratuito online",
      subtitle:
        "Misura i BPM (battiti per minuto), metà/doppio tempo e la tonalità di qualsiasi MP3 o WAV localmente nel browser, con metronomo e Tap Tempo.",
      stepsKicker: "01 / COME MISURARE",
      stepsHeading: "Scopri i BPM esatti di un brano in 3 passaggi",
      steps: [
        {
          title: "Apri il file MP3 o WAV",
          desc: "L'analisi DSP locale nel browser calcola subito gli intervalli ritmici senza inviare file al server.",
        },
        {
          title: "Leggi BPM intero, decimale e metà/doppio",
          desc: "Visualizza i BPM arrotondati, i BPM precisi al decimo, l'indicazione di andamento e i riferimenti 0,5× / 2×.",
        },
        {
          title: "Conferma con metronomo o Tap Tempo",
          desc: "Attiva il click del metronomo sopra il brano oppure batti il tempo manualmente per la massima sicurezza.",
        },
      ],
      table: {
        kicker: "02 / RIFERIMENTI PER GENERE",
        heading: "Intervalli tipici di BPM per genere musicale",
        columns: ["Genere musicale", "Intervallo BPM tipico", "Utilizzo frequente"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "Beat rap, musica d'atmosfera, ballate"],
          ["Pop / Cantautorato / Acustico", "95 – 128 BPM", "Brani radiofonici, chitarra e voce, video brevi"],
          ["House / EDM / Techno", "120 – 135 BPM", "DJ set, club, playlist per allenamento"],
          ["Drum & Bass / Trap veloce", "140 – 175 BPM", "Elettronica energica e ritmi in doppio tempo"],
        ],
      },
      faqs: [
        {
          question: "Perché a volte il rilevatore mostra la metà o il doppio dei BPM percepiti?",
          lead: "In generi come trap, rock o elettronica entrambe le pulsazioni (es. 70 e 140 BPM) sono musicalmente valide.",
          body: "Per questo mostriamo sempre metà e doppio tempo insieme al risultato, con un metronomo per scegliere subito.",
        },
        {
          question: "A cosa serve il cursore di velocità (0,5× – 1,5×)?",
          lead: "Ti permette di rallentare o velocizzare il brano vedendo in tempo reale i nuovi BPM risultanti.",
          body: "Utilissimo per DJ, remix e studio di passaggi veloci.",
        },
        {
          question: "Il mio brano viene caricato su un server durante l'analisi?",
          lead: "No, il calcolo avviene interamente nel browser sul tuo dispositivo.",
          body: "Puoi analizzare demo inedite in totale riservatezza.",
        },
      ],
    },

    "key-finder": {
      metaTitle: "Rilevatore di tonalità gratis online — scala, codice Camelot e cromagramma",
      metaDescription:
        "Scopri la tonalità (maggiore/minore), la relativa, il codice Camelot per DJ, le 7 note della scala e il cromagramma di qualsiasi MP3 o WAV gratis nel browser.",
      h1: "Rilevatore di tonalità (Key) gratuito online",
      subtitle:
        "Rileva la tonalità del brano, la relativa maggiore/minore, il codice Camelot, le 7 note della scala e il cromagramma a 12 note localmente nel browser.",
      stepsKicker: "01 / COME ANALIZZARE",
      stepsHeading: "Scopri tonalità e scala di una canzone in 3 passaggi",
      steps: [
        {
          title: "Scegli un file MP3 o WAV",
          desc: "Il browser calcola localmente la distribuzione energetica delle 12 altezze cromatiche (cromagramma).",
        },
        {
          title: "Consulta tonalità principale, relativa e Camelot",
          desc: "Ottieni subito la tonalità più probabile, la relativa maggiore/minore e le tonalità compatibili per il mixaggio.",
        },
        {
          title: "Usa le 7 note della scala o imposta l'Auto-Tune",
          desc: "Applica le 7 note visualizzate per improvvisazioni, linee di basso o correzione dell'intonazione vocale.",
        },
      ],
      table: {
        kicker: "02 / TABELLA CAMELOT",
        heading: "Tonalità comuni e ruota Camelot per il mixaggio armonico",
        columns: ["Tonalità (Maggiore / Relativa Minore)", "Codice Camelot", "Tonalità compatibili adiacenti"],
        rows: [
          ["C Maggiore / A Minore (Do / La minore)", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G Maggiore / E Minore (Sol / Mi minore)", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D Maggiore / B Minore (Re / Si minore)", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F Maggiore / D Minore (Fa / Re minore)", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Eb Maggiore / C Minore (Mi♭ / Do minore)", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "Cos'è il codice Camelot (es. 8B o 8A)?",
          lead: "È una codifica usata da DJ e produttori per mixare due brani senza dissonanze armoniche.",
          body: "Stesso numero, numero adiacente ±1 (8B→9B) o passaggio A↔B sullo stesso numero (8B↔8A) si combinano in modo armonioso.",
        },
        {
          question: "Perché la relativa (es. Do Maggiore e La Minore) viene mostrata insieme?",
          lead: "Perché una tonalità maggiore e la sua relativa minore condividono esattamente le stesse 7 note.",
          body: "Vederle entrambe aiuta a confermare subito il carattere luminoso o malinconico del brano.",
        },
        {
          question: "Come applicare il risultato su Auto-Tune o Melodyne?",
          lead: "Inserisci la tonica e il modo (Maggiore o Minore) rilevati nel campo Scale del plugin.",
          body: "La correzione vocale seguirà così con precisione le 7 note della scala del brano.",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "Rilevatore di accordi gratis online — tastiera piano, trasposizione e .mid",
      metaDescription:
        "Scopri gli accordi di qualsiasi brano MP3 o WAV gratis nel browser. Tastiera di pianoforte sincronizzata, velocità 0,5×, trasposizione (capotasto) ed export .mid.",
      h1: "Rilevatore di accordi gratuito online",
      subtitle:
        "Rileva la progressione di accordi di qualsiasi MP3 o WAV localmente, con tastiera di pianoforte sincronizzata, rallentamento, trasposizione (±6 semitoni) ed export .mid.",
      stepsKicker: "01 / COME RILEVARE GLI ACCORDI",
      stepsHeading: "Trova e suona gli accordi di una canzone in 3 passaggi",
      steps: [
        {
          title: "Apri il tuo brano MP3 o WAV",
          desc: "L'analisi locale estrae la timeline delle triadi maggiori e minori insieme a tonalità e BPM.",
        },
        {
          title: "Segui la tastiera con velocità ridotta e loop",
          desc: "L'accordo corrente e il successivo si illuminano durante l'ascolto; usa 0,5×, ripeti una sezione o trasponi di ±6 semitoni.",
        },
        {
          title: "Copia gli accordi o esporta la traccia .mid",
          desc: "Copia la griglia con i minutaggi oppure scarica un file .mid pronto per la tua DAW.",
        },
      ],
      table: {
        kicker: "02 / PROGRESSIONI CLASSICHE",
        heading: "Progressioni di accordi più usate nel pop, rock e cantautorato",
        columns: ["Progressione (in Do Maggiore)", "Gradi armonici", "Atmosfera e generi"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "Giro universale per pop, hit radiofoniche e ballate"],
          ["Am – F – C – G", "vi – IV – I – V", "Acustico emotivo, rock alternativo e chitarra"],
          ["F – G – Em – Am", "IV – V – iii – vi", "Giro melodico molto diffuso nel pop e nelle colonne sonore"],
          ["Dm – G – C – Am", "ii – V – I – vi", "Cadenza morbida per soul, R&B e jazz pop"],
        ],
      },
      faqs: [
        {
          question: "A cosa serve la trasposizione di ±6 semitoni?",
          lead: "Adatta all'istante gli accordi all'uso del capotasto sulla chitarra o alla tua estensione vocale.",
          body: "Le schede sulla timeline, la tastiera del pianoforte e il file .mid esportato si aggiornano in tempo reale.",
        },
        {
          question: "Cosa contiene il file «Esporta accordi .mid»?",
          lead: "Una traccia MIDI standard con le triadi rilevate sincronizzate al tempo e ai BPM del brano.",
          body: "Trascinala in FL Studio, Logic, Ableton o GarageBand per avere subito un accompagnamento di piano o pad.",
        },
        {
          question: "Posso ripetere in loop un passaggio difficile per esercitarmi?",
          lead: "Sì, attiva «Ripeti sezione» e imposta la velocità su 0,5× o 0,75×.",
          body: "Cliccando su qualsiasi blocco di accordo, il lettore ripeterà automaticamente quel segmento.",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "Convertitore MIDI in MP3 gratis online — MP3 e WAV senza registrazione",
      metaDescription:
        "Converti file MIDI (.mid) in audio MP3 a 128 kbps e WAV senza perdita gratis direttamente nel browser. Sintetizzatore di pianoforte locale e zero caricamenti.",
      h1: "Convertitore gratuito da MIDI a MP3 online",
      subtitle:
        "Sintetizza qualsiasi file .mid con pianoforte integrato nel browser e scarica audio MP3 (128 kbps) e WAV senza perdita all'istante.",
      stepsKicker: "01 / FASI DI CONVERSIONE",
      stepsHeading: "Trasforma MIDI in audio MP3 e WAV in 3 passaggi",
      steps: [
        {
          title: "Scegli il tuo file .mid",
          desc: "Trascina qualsiasi file MIDI standard. Nessuna coda su server né limiti a pagamento.",
        },
        {
          title: "Sintesi locale di pianoforte e codifica MP3",
          desc: "Il sintetizzatore integrato renderizza tutte le note e genera automaticamente MP3 (128 kbps) e WAV senza perdita.",
        },
        {
          title: "Ascolta l'anteprima e scarica",
          desc: "Riascolta direttamente nella pagina e scarica il file .mp3 o .wav in un clic.",
        },
      ],
      table: {
        kicker: "02 / FORMATI DI OUTPUT",
        heading: "MIDI in MP3 vs MIDI in WAV: quale scegliere?",
        columns: ["Formato", "Dimensione indicativa", "Uso consigliato"],
        rows: [
          ["MIDI (.mid)", "~1–50 KB", "Modifica in DAW, studio su Synthesia, spartito su MuseScore"],
          ["MP3 (128 kbps)", "~1 MB / min", "Condivisione su WhatsApp o email, ascolto da smartphone, demo veloci"],
          ["WAV (PCM 16 bit)", "~5 MB / min", "Importazione senza perdita in editor video o mixaggi successivi"],
        ],
      },
      faqs: [
        {
          question: "Perché l'MP3 convertito suona con timbro di pianoforte?",
          lead: "Usiamo un sintetizzatore di pianoforte leggero per convertire in pochi secondi senza scaricare librerie da centinaia di MB.",
          body: "Per suoni orchestrali o di chitarra, apri il file .mid nella tua DAW e assegna i tuoi strumenti virtuali.",
        },
        {
          question: "Posso aggiungere titolo, artista e copertina all'MP3 creato?",
          lead: "Sì, apri l'MP3 nel nostro Editor di tag MP3 per modificare metadati e copertina senza perdita di qualità.",
          body: "Anche questo strumento è gratuito e locale nel browser.",
        },
        {
          question: "Il mio file MIDI viene caricato su qualche server?",
          lead: "No, sia la sintesi sia la codifica LAME MP3 avvengono al 100% nel tuo browser.",
          body: "Le tue composizioni restano completamente private.",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "Convertitore MIDI in spartito gratis online — partitura PDF, SVG e MusicXML",
      metaDescription:
        "Visualizza file MIDI (.mid) come spartito interattivo per pianoforte (chiavi di violino e basso) gratis nel browser. Cursore live, nomi note, PDF, SVG e MusicXML.",
      h1: "Convertitore gratuito da MIDI a spartito online",
      subtitle:
        "Trasforma qualsiasi .mid in uno spartito interattivo per pianoforte con cursore live, nomi delle note, velocità ridotta, trasposizione, stampa PDF pulita, SVG e MusicXML.",
      stepsKicker: "01 / COME CREARE LO SPARTITO",
      stepsHeading: "Trasforma un MIDI in spartito interattivo e PDF in 3 passaggi",
      steps: [
        {
          title: "Apri il tuo file .mid o .midi",
          desc: "Le note vengono divise automaticamente al Do centrale (C4) tra mano destra (chiave di violino) e sinistra (chiave di basso).",
        },
        {
          title: "Personalizza vista, nomi delle note e ascolta dal vivo",
          desc: "Attiva i nomi C D E o Do Re Mi, scegli due mani o mano singola, rallenta a 0,5× e segui il cursore con note illuminate.",
        },
        {
          title: "Stampa un PDF pulito o scarica MusicXML / SVG",
          desc: "Modifica il titolo dello spartito e salva un foglio PDF pulito, un file vettoriale .svg oppure un .musicxml per MuseScore.",
        },
      ],
      table: {
        kicker: "02 / OPZIONI DI ESPORTAZIONE",
        heading: "Stampa PDF, grafica SVG e MusicXML: quale scegliere?",
        columns: ["Formato di esportazione", "Modificabile dopo?", "Ideale per"],
        rows: [
          ["Stampa / Salva PDF", "Layout pulito pronto per la stampa", "Studenti di pianoforte, insegnanti e lettura su tablet o carta"],
          ["MusicXML (.musicxml)", "100% modificabile (note, diteggiature, testo)", "Utenti di MuseScore, Sibelius, Finale e Dorico"],
          ["Vettoriale SVG (.svg)", "Grafica nitida a qualsiasi scala", "Inserire estratti di spartito in dispense o presentazioni"],
        ],
      },
      faqs: [
        {
          question: "Quali programmi aprono il file MusicXML esportato?",
          lead: "Praticamente tutti i software professionali di notazione musicale.",
          body: "Puoi aprire e modificare liberamente il file in MuseScore (gratuito), Dorico, Sibelius, Finale e Guitar Pro.",
        },
        {
          question: "Posso trasformare un brano MP3 in spartito?",
          lead: "Sì, in due passaggi gratuiti: prima converti MP3 in MIDI nella home e poi apri il .mid in questa pagina.",
          body: "Entrambi i passaggi girano localmente nel browser senza registrazione.",
        },
        {
          question: "Posso mostrare i nomi delle note (Do, Re, Mi) per chi sta imparando?",
          lead: "Sì, nella barra superiore imposta «Nomi note» su «C D E» oppure «Do Re».",
          body: "Le etichette appariranno accanto alle note e verranno incluse anche nella stampa PDF.",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "Convertitore gratuito online da MP3 a spartito — PDF, MusicXML e MIDI",
      metaDescription:
        "Trascrivi MP3, WAV, M4A o registrazioni dal microfono direttamente in spartito piano interattivo nel browser. 100% gratis, senza account, PDF pulito, MusicXML e MIDI.",
      h1: "Convertitore gratuito online da MP3 a spartito",
      subtitle:
        "Trascrivi qualsiasi MP3, WAV o melodia registrata al microfono direttamente in spartito interattivo (chiave di violino e basso) con cursore live, nomi note, PDF, MusicXML, SVG e .mid.",
      stepsKicker: "01 / Da audio a spartito",
      stepsHeading: "Converti un MP3 in spartito stampabile in 3 passaggi",
      steps: [
        {
          title: "Carica MP3 / WAV o registra dal microfono",
          desc: "Apri un audio locale o canticchia una melodia, poi ritaglia il segmento di 15–120 secondi.",
        },
        {
          title: "Scegli precisione e tipo di rigo",
          desc: "Seleziona Pulito, Bilanciato o Dettagliato e scegli Pianoforte (due mani), solo Violino o solo Basso.",
        },
        {
          title: "Ascolta col cursore live ed esporta PDF / MusicXML / MIDI",
          desc: "Attiva i nomi Do Re Mi o C D E e scarica PDF pulito, .musicxml, .svg o .mid in un clic.",
        },
      ],
      table: {
        kicker: "02 / Impostazioni consigliate",
        heading: "Preset ideali per trasformare MP3 in spartito pulito",
        columns: ["Sorgente audio", "Preset consigliato", "Perché funziona meglio"],
        rows: [
          ["Pianoforte solo / tastiera", "Bilanciato + Due mani", "Separa automaticamente mano destra e sinistra al Do centrale (C4)"],
          ["Voce, flauto, violino", "Pulito + solo Violino", "Filtra i rumori gravi per una linea melodica nitida"],
          ["Basso / violoncello", "Pulito + solo Basso", "Si concentra sul registro grave senza tagli addizionali superflui"],
          ["Brano completo con band", "Ritaglio 15–60 s + modalità Pulito", "Isolare un ritornello o uno stem piano/voce offre risultati più leggibili"],
        ],
      },
      faqs: [
        {
          question: "Posso convertire un MP3 in spartito piano PDF gratis senza registrarmi?",
          lead: "Sì, 100% gratis, senza account e senza blocchi dopo 15 secondi di anteprima.",
          body: "La nostra IA locale trascrive nel browser e sblocca subito stampa PDF pulita, MusicXML, SVG e .mid.",
        },
        {
          question: "Perché conviene ritagliare 15–120 secondi prima di generare lo spartito?",
          lead: "I frammenti mirati si elaborano più velocemente e producono spartiti molto più chiari.",
          body: "Tagliare le intro con batteria riduce le note spurie sul pentagramma.",
        },
        {
          question: "Posso mostrare i nomi delle note (Do Re Mi) per chi sta imparando?",
          lead: "Sì, imposta \"Nomi note\" su \"Do Re\" o \"C D E\" nella barra sopra lo spartito.",
          body: "I nomi appaiono accanto a ogni nota e restano visibili anche nella stampa PDF.",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "Convertitore gratuito Piano in MIDI online — 2 tracce per Synthesia",
      metaDescription:
        "Trascrivi registrazioni di pianoforte solo (MP3, WAV, M4A o microfono) in MIDI a 2 tracce (mano destra/sinistra) per Synthesia e DAW. 100% gratis e locale.",
      h1: "Convertitore gratuito Piano in MIDI online",
      subtitle:
        "Trascrivi l'audio di pianoforte in MIDI a 2 tracce (mano destra e sinistra) pronto per Synthesia, con Piano Roll bicolore, punto split regolabile e ascolto a mani separate.",
      stepsKicker: "01 / Trascrizione pianoforte",
      stepsHeading: "Converti audio di pianoforte in MIDI a 2 tracce in 3 passaggi",
      steps: [
        {
          title: "Carica un audio di pianoforte o registra dal microfono",
          desc: "Apri un MP3, WAV o M4A di pianoforte solo e ritaglia il passaggio desiderato.",
        },
        {
          title: "Regola il punto split e ascolta ogni mano",
          desc: "Mano destra in arancione e sinistra in blu: cambia G3, C4 o E4 dal vivo e rallenta a 0,5×–1×.",
        },
        {
          title: "Scarica .mid a 2 tracce per Synthesia o DAW",
          desc: "Esporta un file .mid standard a 2 tracce pronto per Synthesia, MuseScore, FL Studio o Logic Pro.",
        },
      ],
      table: {
        kicker: "02 / MIDI 2 tracce vs 1 traccia",
        heading: "Perché usare un MIDI per pianoforte a 2 tracce (destra/sinistra)?",
        columns: ["Funzione", "MIDI Piano 2 tracce (qui)", "MIDI 1 traccia generico"],
        rows: [
          ["Synthesia (note che cadono)", "Colora automaticamente mano destra (Traccia 1) e sinistra (Traccia 2)", "Tutte le note di un solo colore"],
          ["Punto di divisione", "Cambia G3, C4 o E4 dal vivo senza rilanciare l'IA", "Nessuna separazione mani"],
          ["Ascolto a mani separate", "Solo mano destra o sinistra a velocità 0,5×–1×", "Solo riproduzione completa"],
          ["Estensione 88 tasti e velocity", "Filtrato su A0–C8 preservando la dinamica del tocco", "Estensione generica"],
        ],
      },
      faqs: [
        {
          question: "Il file .mid a 2 tracce separa automaticamente mano destra e sinistra in Synthesia?",
          lead: "Sì — crea due tracce separate: Piano Right Hand e Piano Left Hand.",
          body: "Synthesia, Flowkey e MuseScore le colorano subito separatamente per studiare una mano alla volta.",
        },
        {
          question: "Come scegliere il punto split (G3, C4 o E4)?",
          lead: "Parti dal Do centrale (C4) e regola osservando i colori sul Piano Roll.",
          body: "Il cambio aggiorna colori ed esportazione all'istante senza rifare la trascrizione.",
        },
        {
          question: "Viene mantenuta la dinamica (velocity) dei tasti?",
          lead: "Sì, ogni nota conserva intensità di tocco e durata reali.",
          body: "Le sfumature piano e forte restano fedeli in Synthesia e nella tua DAW.",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "Convertitore gratuito Voce e Canticchio in MIDI — Monofonico",
      metaDescription:
        "Trasforma canto, melodie canticchiate, a cappella o memo vocali M4A in MIDI monofonico pulito nel browser. Filtro respiri, estensione vocale e trasposizione ±12.",
      h1: "Convertitore gratuito Voce e Canticchio in MIDI",
      subtitle:
        "Canta o canticchia al microfono — oppure carica un memo vocale M4A — per ottenere una melodia .mid monofonica pulita con filtro respiri, estensione vocale e trasposizione ±12.",
      stepsKicker: "01 / Da voce a MIDI",
      stepsHeading: "Trasforma voce o canticchio in MIDI pulito in 3 passaggi",
      steps: [
        {
          title: "Registra la voce o carica un memo vocale M4A",
          desc: "Canticchia nel microfono o apri un MP3, WAV o M4A e ritaglia la frase desiderata.",
        },
        {
          title: "Attiva blocco monofonico, filtro respiri e trasposizione",
          desc: "Rimuovi note spurie di respiro (80/140ms) e trasponi ±12 semitoni in tempo reale.",
        },
        {
          title: "Ascolta e scarica .mid pronto per la tua DAW",
          desc: "Trascina il file .mid in FL Studio, Ableton Live, Logic Pro o GarageBand con qualsiasi synth.",
        },
      ],
      table: {
        kicker: "02 / MIDI vocale monofonico vs generico",
        heading: "Perché la modalità vocale monofonica produce melodie più pulite",
        columns: ["Funzione", "Voce in MIDI (qui)", "Convertitore polifonico generico"],
        rows: [
          ["Blocco monofonico", "Mantiene solo la nota melodica principale in ogni istante", "Spesso crea accordi accidentali dagli armonici"],
          ["Filtro respiri (80/140ms)", "Elimina micro-note dovute a respiri e consonanti", "Lascia punti spuri"],
          ["Estensione Uomo / Donna", "Filtra su E2–G4, F3–C6 o E2–C6", "Cattura ronzii ambientali bassi"],
          ["Trasposizione live (±12)", "Sposta semitoni o ottave prima di scaricare il .mid", "Richiede trasposizione manuale nella DAW"],
        ],
      },
      faqs: [
        {
          question: "Posso semplicemente canticchiare al microfono per creare una melodia MIDI?",
          lead: "Sì — avvia la registrazione, canticchia l'idea e ottieni un file .mid standard in pochi secondi.",
          body: "Perfetto per fissare melodie senza tastiera MIDI.",
        },
        {
          question: "A cosa servono il blocco monofonico e il filtro respiri?",
          lead: "Ripuliscono in tempo reale le note fantasma causate da respiri e armonici vocali.",
          body: "Tutto si aggiorna subito sul Piano Roll senza ripetere l'analisi.",
        },
        {
          question: "Funziona con i memo vocali di iPhone (.m4a)?",
          lead: "Sì, .m4a, .mp3 e .wav sono elaborati al 100% localmente nel browser.",
          body: "Le tue demo vocali non vengono mai caricate su server.",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "Convertitore gratuito M4A in MIDI online — Memo vocali iPhone in .mid",
      metaDescription:
        "Converti file M4A (AAC) e memo vocali iPhone direttamente in note MIDI (.mid) nel browser. 100% gratis, senza account e senza passare prima da MP3.",
      h1: "Convertitore gratuito M4A in MIDI online",
      subtitle:
        "Trasforma memo vocali iPhone e registrazioni M4A (AAC) direttamente in note .mid modificabili nel browser, con ritaglio onda e Piano Roll.",
      ctaLabel: "Scegli M4A / Memo vocale",
      stepsKicker: "01 / Memo vocale in MIDI",
      stepsHeading: "Converti M4A e memo vocali iPhone in MIDI in 3 passaggi",
      steps: [
        {
          title: "Carica il tuo M4A o memo vocale iPhone",
          desc: "Da Memo Vocali iPhone tocca Condividi → Salva su File (o AirDrop) e trascina il file .m4a qui.",
        },
        {
          title: "Ritaglia i rumori iniziali e scegli la precisione",
          desc: "Taglia i clic del telefono all'inizio/fine e scegli Pulito, Bilanciato o Dettagliato.",
        },
        {
          title: "Ascolta sul Piano Roll e scarica .mid",
          desc: "Importa il file .mid standard direttamente in GarageBand, Logic Pro, Ableton Live o FL Studio.",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "Perché convertire M4A direttamente in MIDI è meglio che passare da MP3",
        columns: ["Formato", "Sorgenti comuni", "Note per la trascrizione MIDI"],
        rows: [
          ["M4A / AAC (.m4a)", "Memo vocali iPhone, Android, esportazioni Apple", "Decodifica nativa nel browser senza doppia compressione con perdita"],
          ["MP3 (.mp3)", "Brani, basi, demo", "Molto diffuso ma leggermente meno efficiente dell'AAC a parità di bitrate"],
          ["WAV (.wav)", "Stem da studio e PCM non compresso", "Massima chiarezza per pianoforte polifonico complesso"],
        ],
      },
      faqs: [
        {
          question: "Come posso convertire un Memo Vocale iPhone (.m4a) in file MIDI?",
          lead: "Tocca Condividi → Salva su File (o AirDrop) su iPhone e trascina qui il .m4a.",
          body: "Ritaglia la frase pulita e scarica il .mid standard in pochi secondi.",
        },
        {
          question: "Devo convertire prima l'M4A in MP3 o WAV?",
          lead: "No — il browser decodifica M4A (AAC) nativamente in locale.",
          body: "Evitare la conversione intermedia in MP3 preserva meglio la qualità del segnale.",
        },
        {
          question: "Il file .mid funziona con GarageBand e Logic Pro?",
          lead: "Sì, è un file SMF (.mid) standard compatibile con tutte le DAW su Mac, iPad e Windows.",
          body: "Trascinalo su una traccia strumento software per cambiare suono.",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "Editor di tag MP3 gratis online — modifica metadati ID3v2 e copertina senza perdita",
      metaDescription:
        "Modifica titolo, artista, album, anno, genere, commenti e copertina dei file MP3 gratis nel browser. Salvataggio ID3v2.3 senza ricodificare l'audio.",
      h1: "Editor di tag MP3 gratuito online",
      subtitle:
        "Modifica titolo, artista, album, genere e copertina dei tuoi file MP3 direttamente nel browser — 100% senza perdita audio e zero caricamenti su server.",
      stepsKicker: "01 / COME MODIFICARE",
      stepsHeading: "Modifica metadati e copertina MP3 senza perdite in 3 passaggi",
      steps: [
        {
          title: "Trascina il tuo file MP3",
          desc: "I tag esistenti ID3v2.3 / ID3v2.4 / ID3v1 e la copertina incorporata vengono letti subito localmente.",
        },
        {
          title: "Modifica i campi e scegli la copertina",
          desc: "Aggiorna titolo, artista, album, anno, traccia, genere, commento e seleziona una copertina JPG, PNG o WebP.",
        },
        {
          title: "Salva e scarica il .mp3 senza perdita",
          desc: "Viene riscritta solo l'intestazione ID3v2.3: i frame audio MP3 originali restano intatti bit per bit.",
        },
      ],
      table: {
        kicker: "02 / CAMPI ID3v2.3 SUPPORTATI",
        heading: "Metadati MP3 e frame ID3v2 modificabili",
        columns: ["Campo", "Frame ID3v2", "Dove appare nei lettori"],
        rows: [
          ["Titolo del brano", "TIT2", "Apple Music, Windows, Android, iOS e autoradio"],
          ["Artista / Artista album", "TPE1 / TPE2", "Credito dell'interprete e raggruppamento delle raccolte"],
          ["Album / Anno / Traccia", "TALB / TYER / TRCK", "Ordinamento del disco e sequenza corretta (es. 1/12)"],
          ["Genere / Commento", "TCON / COMM", "Catalogazione per stile o appunti su BPM e tonalità"],
          ["Copertina album", "APIC", "Immagine quadrata JPG/PNG incorporata nell'intestazione MP3"],
        ],
      },
      faqs: [
        {
          question: "Modificare i tag MP3 riduce la qualità dell'audio?",
          lead: "No, la modifica dei tag ID3v2 è al 100% senza perdite.",
          body: "Sostituiamo solo il blocco dei metadati all'inizio del file e copiamo i frame audio originali senza alcuna ricodifica.",
        },
        {
          question: "Le lettere accentate italiane (à, è, ì, ò, ù) si vedono bene su Windows e autoradio?",
          lead: "Sì, salviamo nel formato più compatibile ID3v2.3 con codifica Unicode UTF-16.",
          body: "Titoli e nomi artista compaiono senza caratteri corrotti su Windows, macOS, iOS, Android, VLC e autoradio.",
        },
        {
          question: "Quale dimensione è consigliata per la copertina dell'album?",
          lead: "Consigliamo un'immagine quadrata JPG o PNG tra 500×500 e 1000×1000 pixel.",
          body: "Se scegli un file WebP, il browser lo converte automaticamente in JPEG compatibile.",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "Chi siamo — MP3toMIDI.cc: strumenti audio e MIDI gratuiti nel browser",
      metaDescription:
        "Scopri come MP3toMIDI.cc offre 10 strumenti audio e MIDI gratuiti al 100% locali nel browser e consulta i crediti open-source.",
      kicker: "CHI SIAMO",
      h1: "Informazioni su MP3toMIDI.cc",
      intro:
        "MP3toMIDI.cc è una suite 100% gratuita e attenta alla privacy di strumenti audio e MIDI nel browser, progettata per musicisti, produttori indipendenti, insegnanti e studenti.",
      sections: [
        {
          heading: "Perché elaborazione locale al 100% nel browser?",
          body: "Per eliminare code, limiti a pagamento nascosti e trasferimenti di file verso server esterni, tutti i 10 strumenti sono stati progettati per girare interamente all'interno del tuo browser.",
        },
        {
          heading: "Crediti open-source",
          body: "La trascrizione da audio a MIDI utilizza @spotify/basic-pitch (Apache-2.0), la lettura e la sintesi MIDI si basano su @tonejs/midi e Tone.js (MIT) e la codifica MP3 locale utilizza @breezystack/lamejs (LGPL-3.0).",
        },
      ],
      contactPrompt: "Feedback, segnalazioni di bug o collaborazioni:",
    },
    privacy: {
      metaTitle: "Informativa sulla privacy — MP3toMIDI.cc",
      metaDescription:
        "Informativa sulla privacy di MP3toMIDI.cc: tutti i file audio, MIDI e immagine vengono elaborati localmente nel browser senza upload su server.",
      kicker: "PRIVACY",
      h1: "Informativa sulla privacy",
      updatedLabel: "Ultimo aggiornamento: 2026",
      sections: [
        {
          heading: "1. Zero caricamenti di audio o file su server",
          body: "Tutti gli strumenti di conversione e analisi operano esclusivamente nella memoria locale del tuo browser. Nessun file MP3, WAV, MIDI, registrazione da microfono o copertina viene trasmesso o archiviato sui nostri server.",
        },
        {
          heading: "2. Cookie analitici facoltativi",
          body: "Carichiamo Google Analytics 4, Microsoft Clarity e Ahrefs Analytics solo se clicchi su «Accetta» nel banner dei cookie. Scegliendo «Solo essenziali» non viene eseguito alcuno script di analisi.",
        },
      ],
      contactPrompt: "Domande sulla privacy:",
    },
    "cookie-policy": {
      metaTitle: "Cookie Policy — MP3toMIDI.cc",
      metaDescription:
        "Come MP3toMIDI.cc utilizza l'archiviazione locale essenziale e i cookie analitici facoltativi.",
      kicker: "COOKIE",
      h1: "Cookie Policy",
      sections: [
        {
          heading: "1. Archiviazione locale essenziale",
          body: "Salviamo la tua preferenza del banner cookie nel localStorage del browser per non riproporlo continuamente. Non essendoci account utente, non usiamo cookie di sessione di accesso.",
        },
        {
          heading: "2. Cookie statistici facoltativi",
          body: "Attivati solo dopo il clic su «Accetta» per aiutarci a migliorare stabilità e prestazioni degli strumenti.",
        },
      ],
      contactPrompt: "Domande sui cookie:",
    },
    terms: {
      metaTitle: "Termini di servizio — MP3toMIDI.cc",
      metaDescription:
        "Termini di servizio di MP3toMIDI.cc: elaborazione locale, responsabilità sui diritti d'autore e clausola di precisione.",
      kicker: "TERMINI",
      h1: "Termini di servizio",
      sections: [
        {
          heading: "1. Diritti d'autore e uso lecito",
          body: "Confermi di detenere i diritti o la debita autorizzazione sui file audio, MIDI o immagine elaborati tramite MP3toMIDI.cc. Convertire un brano commerciale in MIDI non trasferisce i diritti d'autore dell'opera originale.",
        },
        {
          heading: "2. Servizio fornito «così com'è»",
          body: "Tutti gli strumenti sono offerti gratuitamente nello stato in cui si trovano. I risultati automatici (note, BPM, tonalità, accordi) possono variare su mix complessi e vanno intesi come supporto creativo e didattico.",
        },
      ],
      contactPrompt: "Questioni legali o di copyright:",
    },
    contact: {
      metaTitle: "Contatti e diritti d'autore — MP3toMIDI.cc",
      metaDescription:
        "Contatta il team di MP3toMIDI.cc per segnalare errori, proporre nuove funzioni o inviare richieste sul copyright.",
      kicker: "SUPPORTO",
      h1: "Contatti e diritti d'autore",
      intro:
        "Se riscontri un problema di compatibilità con il browser, vuoi suggerire una funzione o inviare una comunicazione relativa al copyright, scrivici all'indirizzo email qui sotto.",
      sections: [
        {
          heading: "Avviso di mancato hosting di file",
          body: "MP3toMIDI.cc offre esclusivamente strumenti locali per audio e MIDI nel browser e non ospita, archivia né distribuisce file degli utenti o contenuti protetti da piattaforme di streaming.",
        },
      ],
      contactPrompt: "Email ufficiale di contatto:",
    },
  },
};
