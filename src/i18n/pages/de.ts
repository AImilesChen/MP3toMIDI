import type { LocalePagesDictionary } from "@/i18n/types";

export const DE_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "SCHRITT",
  home: {
    metaTitle: "MP3 in MIDI umwandeln kostenlos — Unbegrenzt, privat & ohne Anmeldung",
    metaDescription:
      "Wandle MP3- und WAV-Dateien kostenlos und lokal im Browser in Standard-MIDI (.mid) um. Mit Audio-Trimmer, Mikrofonaufnahme, Piano Roll und Player ohne Server-Upload.",
    h1: "Kostenloser MP3-zu-MIDI-Konverter",
    subtitle:
      "Lade MP3/WAV hoch oder nimm per Mikrofon auf, schneide deinen Clip zu, prüfe die Noten in der Piano Roll und lade deine .mid-Datei herunter.",
    howKicker: "01 / So funktioniert's",
    howHeading: "MP3 lokal im Browser in 3 Schritten in MIDI umwandeln",
    steps: [
      {
        title: "Audio laden oder per Mikrofon aufnehmen",
        desc: "Ziehe eine MP3-, WAV-, M4A-, FLAC- oder OGG-Datei hinein oder singe eine Melodie direkt ein — alles bleibt lokal auf deinem Gerät.",
      },
      {
        title: "Ausschnitt trimmen & Genauigkeit wählen",
        desc: "Grenze mit dem Wellenform-Trimmer eine klare Passage (15–120 Sek.) ein und wähle zwischen Klar, Ausgewogen oder Detailliert.",
      },
      {
        title: "In der Piano Roll anhören & .mid laden",
        desc: "Prüfe Tonhöhe und Rhythmus direkt im Browser-Player und exportiere deine Standard-.mid-Datei mit einem Klick.",
      },
    ],
    casesKicker: "02 / Beste Ergebnisse & Grenzen",
    casesHeading: "Welche Audiodateien funktionieren am besten?",
    bestTitle: "Empfohlene Aufnahmen (hohe Genauigkeit)",
    bestPoints: [
      "Solo-Klavier, E-Piano, Akustikgitarre und saubere Gesangsmelodien",
      "Eingesummte Sprachmemos vom Smartphone als schnelle Melodie-Skizze",
      "Isolierte Einzelspuren (Stems) aus einem Vocal-/Instrument-Splitter",
      "Verlustfreie WAV-Dateien oder klare MP3s (ab 192 kbps)",
    ],
    limitsTitle: "Transparente Grenzen",
    limitsPoints: [
      "Dichte Band-Mixes (Schlagzeug + Bass + Gesang + verzerrte Gitarren) erzeugen oft Nebennoten",
      "Starker Hall oder Hintergrundrauschen erschwert die exakte Anschlagerkennung",
      "Funktioniert ausschließlich mit lokalen Dateien (keine YouTube- oder Spotify-Links)",
      "Bitte verarbeite nur Aufnahmen, für die du die erforderlichen Rechte besitzt",
    ],
    faqs: [
      {
        question: "Ist MP3toMIDI.cc wirklich kostenlos und ohne versteckte Limits?",
        lead: "Ja, unser MP3-zu-MIDI-Konverter und alle 10 Audio-Tools sind 100 % kostenlos.",
        body: "Keine Registrierung, keine Kreditkarte und keine Wasserzeichen. Du kannst Clips unbegrenzt schneiden, in der Piano Roll prüfen und als Standard-.mid herunterladen.",
      },
      {
        question: "Werden meine Audiodateien auf einen Server hochgeladen?",
        lead: "Nein, deine Dateien verlassen niemals dein Gerät.",
        body: "Dekodierung, Zuschnitt, Open-Source-KI-Transkription und MIDI-Export laufen vollständig lokal in deinem Browser. Beim Schließen des Tabs wird der Speicher sofort geleert.",
      },
      {
        question: "Wie genau ist MP3 zu MIDI bei kompletten Songs?",
        lead: "Sehr gut bei Solo-Instrumenten und klarem Gesang, ungenauer bei dichten Vollmixen.",
        body: "Schneide mit dem integrierten Trimmer eine ruhigere 15–120-Sekunden-Passage heraus oder nutze vorab getrennte Instrumenten-Stems für deutlich sauberere Noten.",
      },
      {
        question: "Wofür kann ich die heruntergeladene .mid-Datei verwenden?",
        lead: "Standard-.mid-Dateien funktionieren in jeder gängigen DAW und Lern-App.",
        body: "Importiere sie in FL Studio, Logic Pro, Ableton Live, GarageBand oder Cubase für beliebige Instrumente oder öffne sie in MuseScore und Synthesia.",
      },
      {
        question: "Warum klingt die MIDI-Vorschau anders als meine Original-MP3?",
        lead: "Eine MIDI-Datei speichert Notenbefehle, keine echte Audioaufnahme.",
        body: "Unser leichter Browser-Synthesizer dient zur schnellen Kontrolle von Tonhöhe und Timing, bevor du eigene Studio-Sounds in deiner DAW zuweist.",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "WAV in MIDI umwandeln kostenlos — Unbegrenzt, verlustfrei & ohne Anmeldung",
      metaDescription:
        "Wandle unkomprimierte WAV-Dateien (PCM) sowie MP3 lokal im Browser in Standard-MIDI (.mid) um. Mit Trimmer, Piano Roll und kostenlosem Export ohne Upload.",
      h1: "Kostenloser WAV-zu-MIDI-Konverter",
      subtitle:
        "Wandle unkomprimierte PCM-WAV-Aufnahmen (auch MP3-kompatibel) direkt lokal im Browser in bearbeitbare .mid-Noten um.",
      ctaLabel: "WAV- / Audiodatei wählen",
      stepsKicker: "01 / So funktioniert's",
      stepsHeading: "Studio-WAV in 3 Schritten in MIDI umwandeln",
      steps: [
        {
          title: "PCM-WAV-Datei laden",
          desc: "Wähle eine 16-Bit- oder 24-Bit-WAV-Aufnahme (oder MP3) ganz ohne lange Upload-Wartezeit.",
        },
        {
          title: "Musikalische Phrase eingrenzen",
          desc: "Nutze den Wellenform-Trimmer für einen klaren 15–120-Sekunden-Ausschnitt mit präziser Erkennung.",
        },
        {
          title: "Noten prüfen & .mid exportieren",
          desc: "Kontrolliere alle Noten in der Piano Roll, höre kurz rein und lade die Standard-.mid-Datei herunter.",
        },
      ],
      table: {
        kicker: "02 / Formatvergleich",
        heading: "WAV vs. MP3 für Audio-zu-MIDI-Transkription",
        columns: ["Faktor", "WAV (verlustfreies PCM)", "MP3 (komprimiert)"],
        rows: [
          ["Anschlag & Obertöne", "Bewahrt feine Klavier- und Gitarren-Transienten", "Höhenverlust bei niedriger Bitrate"],
          ["Dateigröße (1 Min.)", "ca. 10 MB (44,1 kHz 16-Bit)", "ca. 1 – 1,5 MB (128–192 kbps)"],
          ["Browser-Verarbeitung", "100 % lokal, keine Upload-Wartezeit", "100 % lokal, keine Upload-Wartezeit"],
          ["Optimal für", "DAW-Stems, Studio-Aufnahmen, präzises Heraushören", "Song-Ausschnitte, Handy-Sprachmemos"],
        ],
      },
      faqs: [
        {
          question: "Warum liefert WAV oft sauberere MIDI-Noten als MP3?",
          lead: "Unkomprimiertes PCM-WAV enthält unverfälschte Anschlags-Transienten und Obertöne.",
          body: "Gerade bei Klavier- und Gitarrenaufnahmen erkennt das Modell Notenanfänge ohne MP3-Kompressionsartefakte spürbar zuverlässiger.",
        },
        {
          question: "Dauert die Umwandlung großer WAV-Dateien im Browser lange?",
          lead: "Nein — da nichts hochgeladen wird, entfällt die Upload-Zeit komplett.",
          body: "Mit dem Trimmer auf 15–120 Sekunden gekürzt, ist die lokale Umwandlung meist in wenigen Sekunden fertig.",
        },
        {
          question: "Kann ich auf dieser Seite auch MP3-Dateien laden?",
          lead: "Ja, die Seite unterstützt ebenso MP3, FLAC, M4A und OGG.",
          body: "Du musst das Tool nicht wechseln, falls du gerade eine MP3-Datei zur Hand hast.",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "Audio in MIDI umwandeln kostenlos — Unbegrenzt, privat & ohne Anmeldung",
      metaDescription:
        "Konvertiere MP3, WAV, M4A, FLAC, OGG oder Mikrofonaufnahmen lokal im Browser in Standard-MIDI (.mid) — 100 % kostenlos und ohne Server-Upload.",
      h1: "Kostenloser Audio-zu-MIDI-Konverter",
      subtitle:
        "Transkribiere MP3, WAV, M4A, FLAC, OGG oder direkte Mikrofonaufnahmen lokal im Browser in Standard-.mid-Dateien.",
      stepsKicker: "01 / Anleitung",
      stepsHeading: "Beliebige Audiodatei in 3 Schritten zu MIDI machen",
      steps: [
        {
          title: "Audiodatei wählen oder einsprechen",
          desc: "Lade Smartphone-Memos (M4A), verlustfreie FLAC/WAV oder MP3 — oder nimm direkt über dein Mikrofon auf.",
        },
        {
          title: "Clip zuschneiden & Genauigkeit wählen",
          desc: "Wähle die sauberste Melodiepassage und passe die Empfindlichkeit (Klar, Ausgewogen, Detailliert) an.",
        },
        {
          title: "Als .mid in deiner DAW öffnen",
          desc: "Höre das Ergebnis in der Piano Roll ab und importiere die .mid-Datei in FL Studio, Logic, Ableton oder GarageBand.",
        },
      ],
      table: {
        kicker: "02 / Unterstützte Formate",
        heading: "Lokale Audioformate für die MIDI-Konvertierung",
        columns: ["Format", "Typische Quelle", "Browser-Unterstützung"],
        rows: [
          ["MP3 (.mp3)", "Songs, Beats, Podcasts", "Nativ in allen Browsern"],
          ["WAV (.wav)", "DAW-Exports, Audiorecorder", "Verlustfreies PCM in allen Browsern"],
          ["M4A / AAC", "iPhone-Sprachmemos, Handy-Aufnahmen", "Chrome / Edge / Safari"],
          ["FLAC / OGG", "Verlustfreie Archive, Open-Source-Audio", "Moderne Desktop-Browser"],
        ],
      },
      faqs: [
        {
          question: "Kann ich eine gesummte Handy-Aufnahme (M4A) in MIDI umwandeln?",
          lead: "Ja, lade die M4A-Datei hoch oder nutze direkt den Tab „Mikrofon aufnehmen“.",
          body: "Einstimmige Gesangsmelodien werden sehr zuverlässig als MIDI-Skizze erkannt.",
        },
        {
          question: "Trennt das Tool Gesang und Instrumente in eigene MIDI-Spuren?",
          lead: "Der Export erzeugt aktuell eine einzelne polyphone MIDI-Spur.",
          body: "Für komplette Songs empfiehlt sich vorab ein Stem-Splitter (Klavier, Gesang, Gitarre), um maximale Klarheit zu erreichen.",
        },
        {
          question: "Gibt es ein tägliches Limit für Konvertierungen?",
          lead: "Nein, es gibt keinerlei Limit und keinen Registrierungszwang.",
          body: "Da dein eigener Browser die Berechnung übernimmt, kannst du das Tool unbegrenzt nutzen.",
        },
      ],
    },

    "midi-player": {
      metaTitle: "Kostenloser Online MIDI Player — Piano Roll & ohne Anmeldung",
      metaDescription:
        "Spiele .mid- und .midi-Dateien direkt im Browser mit integriertem Synthesizer und visueller Piano Roll ab — kostenlos, lokal und ohne DAW.",
      h1: "Kostenloser Online MIDI Player",
      subtitle:
        "Öffne und höre beliebige .mid-Dateien direkt im Browser mit eingebautem Synthesizer und übersichtlicher Piano Roll.",
      stepsKicker: "01 / So funktioniert's",
      stepsHeading: "MIDI-Dateien in 3 Schritten online abspielen",
      steps: [
        {
          title: ".mid- oder .midi-Datei ablegen",
          desc: "Alle Spuren und Notenereignisse werden sofort lokal im Browser eingelesen.",
        },
        {
          title: "Noten in der Piano Roll prüfen",
          desc: "Der Tonumfang passt sich automatisch an, sodass du alle Noten ohne vertikales Scrollen überblickst.",
        },
        {
          title: "Direkt abspielen & Lautstärke regeln",
          desc: "Starte die Wiedergabe über den integrierten Browser-Synthesizer — ganz ohne zusätzliche Software.",
        },
      ],
      table: {
        kicker: "02 / Einsatzbereiche",
        heading: "Wann ist ein Online MIDI Player besonders praktisch?",
        columns: ["Anwendungsfall", "Typisches Problem", "Vorteil im Browser"],
        rows: [
          ["MIDI-Downloads prüfen", "Windows & macOS spielen .mid nicht mehr nativ ab", "In 1 Sekunde reinhören ohne Installation"],
          ["MIDI-Packs sortieren", "Starten einer kompletten DAW dauert zu lange", "Sofortige Piano-Roll-Vorschau & Wiedergabe"],
          ["Musikunterricht & Proben", "Schul-PC oder Smartphone ohne Musiksoftware", "Läuft sofort in jedem modernen Browser"],
        ],
      },
      faqs: [
        {
          question: "Warum spielt mein Computer .mid-Dateien nicht einfach per Doppelklick ab?",
          lead: "MIDI enthält keine Audiodaten, sondern Steuerbefehle für einen Synthesizer.",
          body: "Moderne Betriebssysteme bringen keinen eingebauten MIDI-Synth mehr mit. Unser Player stellt ihn direkt im Browser bereit.",
        },
        {
          question: "Funktionieren auch Mehrspur-MIDI-Dateien?",
          lead: "Ja, alle Notenspuren werden automatisch zusammengeführt und abgespielt.",
          body: "Ideal zum schnellen Vorhören von Klavierstücken, Akkordfolgen und Melodie-Packs.",
        },
        {
          question: "Kann ich die MIDI-Datei danach als MP3 oder Noten speichern?",
          lead: "Ja, nutze dazu einfach „MIDI zu MP3“ oder „Noten“ in der oberen Menüleiste.",
          body: "Alle Tools arbeiten 100 % lokal und kostenlos.",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "Kostenloser Online BPM Finder — Tempo, Metronom & ohne Anmeldung",
      metaDescription:
        "Ermittle das genaue Tempo (BPM), Nachkomma-BPM, Halb-/Doppeltempo und die Tonart jeder MP3- oder WAV-Datei lokal im Browser mit Metronom und Tap Tempo.",
      h1: "Kostenloser Online BPM Finder",
      subtitle:
        "Bestimme BPM-Tempo, Halb-/Doppeltempo und Tonart deiner MP3- oder WAV-Tracks lokal im Browser — inklusive Metronom und Tap Tempo.",
      stepsKicker: "01 / So misst du BPM",
      stepsHeading: "Song-Tempo (BPM) in 3 Schritten ermitteln",
      steps: [
        {
          title: "MP3- oder WAV-Datei laden",
          desc: "Die Rhythmusanalyse läuft sofort lokal in deinem Browser ohne Server-Upload.",
        },
        {
          title: "BPM, Halb- & Doppeltempo ablesen",
          desc: "Erhalte gerundete BPM, exakte 1-Dezimal-BPM, musikalische Tempoangabe sowie Halb- und Doppeltempo.",
        },
        {
          title: "Mit Metronom oder Tap Tempo prüfen",
          desc: "Schalte das eingebaute Metronom zum Track dazu oder tippe den Takt per Tap Tempo manuell mit.",
        },
      ],
      table: {
        kicker: "02 / Genre-Orientierung",
        heading: "Typische BPM-Bereiche nach Musikgenre",
        columns: ["Genre", "Typischer BPM-Bereich", "Verwendung"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "Rap-Beats, Chill-Playlists, Balladen"],
          ["Pop / Deutschpop / Reggaeton", "95 – 120 BPM", "Moderne Pop-Songs, Akustik, Social-Media-Clips"],
          ["House / EDM / Techno", "120 – 135 BPM", "Club-Tracks, DJ-Sets, Workout-Mixe"],
          ["Drum & Bass / Double-Time Trap", "140 – 175 BPM", "Schnelle Elektronik, energiegeladene Remixe"],
        ],
      },
      faqs: [
        {
          question: "Warum zeigt der BPM Finder manchmal das halbe oder doppelte Tempo an?",
          lead: "Viele Genres (z. B. Trap oder Rock) lassen sich sowohl im Halb- als auch im Doppeltempo zählen.",
          body: "Deshalb zeigen wir beide Referenzwerte direkt an und bieten ein klickbares Metronom zur sofortigen Kontrolle.",
        },
        {
          question: "Wofür ist der Geschwindigkeitsregler (0,5× – 1,5×) gedacht?",
          lead: "Damit kannst du den Track langsamer oder schneller anhören und siehst live den neuen Ziel-BPM.",
          body: "Ideal für DJs, Remixe und das Üben schneller Passagen.",
        },
        {
          question: "Bleiben meine Audiodateien privat?",
          lead: "Ja, 100 % der Analyse findet lokal auf deinem Gerät statt.",
          body: "Es werden keinerlei Audiodaten an Server übertragen.",
        },
      ],
    },

    "key-finder": {
      metaTitle: "Kostenloser Online Tonart-Finder (Key Finder) — Camelot & ohne Anmeldung",
      metaDescription:
        "Erkenne musikalische Tonart (Dur/Moll), Camelot-Code fürs DJ-Mixing, die 7 Töne der Tonleiter und das 12-Ton-Chromagramm jeder MP3- oder WAV-Datei lokal.",
      h1: "Kostenloser Online Tonart-Finder",
      subtitle:
        "Analysiere Tonart (Dur/Moll), Camelot-Mixing-Code, die 7 Tonleitertöne und das 12-Ton-Chromagramm deiner MP3- oder WAV-Datei lokal.",
      stepsKicker: "01 / So funktioniert's",
      stepsHeading: "Tonart und Tonleiter in 3 Schritten erkennen",
      steps: [
        {
          title: "MP3 oder WAV ablegen",
          desc: "Dein Browser berechnet lokal das 12-Ton-Energieprofil (Chromagramm) des Songs.",
        },
        {
          title: "Tonart, Paralleltonart & Camelot-Code ablesen",
          desc: "Erhalte die wahrscheinlichste Tonart, ihre Paralleltonart sowie harmonisch passende DJ-Übergänge.",
        },
        {
          title: "Tonleitertöne nutzen oder transponieren",
          desc: "Sieh alle 7 passenden Töne für Melodien/Auto-Tune und teste eine Halbton-Transposition.",
        },
      ],
      table: {
        kicker: "02 / Camelot-Wheel-Übersicht",
        heading: "Häufige Tonarten und Camelot-Codes fürs harmonische Mixing",
        columns: ["Tonart (Dur / Parallel-Moll)", "Camelot-Code", "Kompatible Nachbartonarten"],
        rows: [
          ["C-Dur (C) / A-Moll (Am)", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G-Dur (G) / E-Moll (Em)", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D-Dur (D) / H-Moll (Bm)", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F-Dur (F) / D-Moll (Dm)", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Es-Dur (Eb) / C-Moll (Cm)", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "Was bedeutet der Camelot-Code (z. B. 8B oder 8A)?",
          lead: "Das Camelot-System hilft DJs und Produzenten, zwei Tracks harmonisch sauber zu mixen.",
          body: "Tracks mit gleichem Code, ±1 Schritt (8B → 9B) oder Dur/Moll-Wechsel (8B ↔ 8A) passen klanglich ohne Reibung zusammen.",
        },
        {
          question: "Warum wird die Paralleltonart mit angezeigt?",
          lead: "Dur und Parallel-Moll bestehen aus exakt denselben 7 Tönen.",
          body: "So kannst du anhand der Stimmung des Songs (hell vs. melancholisch) sofort die passende Tonart bestätigen.",
        },
        {
          question: "Wie nutze ich das Ergebnis für Auto-Tune oder Melodyne?",
          lead: "Stelle einfach Grundton und Tongeschlecht (z. B. C Major / A Minor) im Plugin ein.",
          body: "Die Tonhöhenkorrektur rastet dann exakt auf den 7 Tönen der erkannten Tonleiter ein.",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "Akkorde erkennen kostenlos online — Klavierdiagramm, Transponieren & MIDI",
      metaDescription:
        "Erkenne Akkordfolgen aus MP3- und WAV-Dateien lokal im Browser — mit Live-Sync, Klaviertasten-Diagramm, 0,5× Zeitlupe, Transponieren (±6) und Akkord-MIDI-Export.",
      h1: "Kostenloser Online Akkord-Finder",
      subtitle:
        "Erkenne Akkordwechsel aus MP3 & WAV lokal im Browser — mit Live-Mitspielanzeige, Klavierdiagramm, Zeitlupe, Transponieren und .mid-Export.",
      stepsKicker: "01 / So erkennst du Akkorde",
      stepsHeading: "Song-Akkorde in 3 Schritten erkennen & mitspielen",
      steps: [
        {
          title: "MP3- oder WAV-Song laden",
          desc: "100 % lokale Erkennung der Dur- und Moll-Akkordfolge inklusive Tonart und BPM.",
        },
        {
          title: "Live mit Klavierdiagramm & Zeitlupe üben",
          desc: "Aktueller und nächster Akkord laufen synchron mit — inkl. Klaviertasten, 0,5× Tempo, Schleife und ±6 Halbtöne Transponieren.",
        },
        {
          title: "Akkorde kopieren oder als .mid exportieren",
          desc: "Kopiere die Zeitstempel-Akkordfolge oder lade die fertige Akkordspur als Standard-.mid für deine DAW herunter.",
        },
      ],
      table: {
        kicker: "02 / Beliebte Akkordfolgen",
        heading: "Klassische Pop-Akkordprogressionen im Überblick",
        columns: ["Akkordfolge (Beispiel C-Dur)", "Stufen", "Klang & typische Genres"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "Zeitlose Pop-Hymnen, warm und eingängig"],
          ["Am – F – C – G", "vi – IV – I – V", "Moderne Balladen & Akustikgitarre"],
          ["F – G – Em – Am", "IV – V – iii – vi", "Gefühlvoller Pop, Balladen & Soundtrack"],
          ["Dm – G – C – Am", "ii – V – I – vi", "Jazz-Pop, Soul und flüssiger R&B"],
        ],
      },
      faqs: [
        {
          question: "Wofür ist das Transponieren (±6 Halbtöne) nützlich?",
          lead: "Damit passt du alle Akkorde sofort an deinen Kapodaster oder deine Stimmlage an.",
          body: "Akkordkarten, Klaviertasten-Diagramm und der .mid-Export aktualisieren sich live.",
        },
        {
          question: "Was enthält die exportierte Akkord-.mid-Datei?",
          lead: "Eine saubere MIDI-Spur mit allen erkannten Dreiklängen im richtigen Timing und erkannten BPM.",
          body: "Ziehe sie einfach in FL Studio, Logic, Ableton oder GarageBand als sofortige Begleitspur.",
        },
        {
          question: "Wie übe ich eine schwierige Stelle in Ruhe?",
          lead: "Aktiviere „Schleife“ und stelle das Tempo auf 0,5× oder 0,75×.",
          body: "Klicke auf einen beliebigen Akkordblock, um genau diesen Abschnitt in Dauerschleife zu hören.",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "MIDI in MP3 umwandeln kostenlos — Unbegrenzt MP3/WAV, ohne Anmeldung",
      metaDescription:
        "Synthetisiere MIDI-Dateien (.mid) kostenlos und lokal im Browser zu abspielbaren 128-kbps-MP3- und verlustfreien WAV-Audiodateien ohne Server-Upload.",
      h1: "Kostenloser MIDI-zu-MP3-Konverter",
      subtitle:
        "Wandle beliebige .mid-Dateien lokal im Browser in abspielbare MP3- (128 kbps) und verlustfreie WAV-Audiodateien um.",
      stepsKicker: "01 / So funktioniert's",
      stepsHeading: "MIDI in 3 Schritten in MP3 umwandeln",
      steps: [
        {
          title: ".mid-Datei auswählen",
          desc: "Lege eine Standard-MIDI-Datei ab — ohne Upload-Wartezeit und ohne Größen-Paywall.",
        },
        {
          title: "Lokale Synthese & MP3-Kodierung",
          desc: "Unser Browser-Klaviersynth rendert alle Noten und kodiert automatisch 128-kbps-MP3 und PCM-WAV.",
        },
        {
          title: "Anhören & herunterladen",
          desc: "Prüfe das Ergebnis direkt auf der Seite und speichere .mp3 oder verlustfreies .wav mit einem Klick.",
        },
      ],
      table: {
        kicker: "02 / Formatratgeber",
        heading: "MIDI zu MP3 vs. MIDI zu WAV — Was passt besser?",
        columns: ["Format", "Typische Größe", "Optimaler Einsatz"],
        rows: [
          ["MIDI (.mid)", "ca. 1 – 50 KB", "Nachbearbeitung in DAW, Synthesia oder MuseScore"],
          ["MP3 (128 kbps)", "ca. 1 MB / Min.", "Teilen per Messenger/E-Mail, Abspielen auf jedem Handy"],
          ["WAV (16-Bit PCM)", "ca. 5 MB / Min.", "Verlustfreier Import für Videoschnitt oder Mastering"],
        ],
      },
      faqs: [
        {
          question: "Warum klingt die erzeugte MP3-Datei nach Klavier?",
          lead: "Ein leichter Klavier-Synthesizer ermöglicht blitzschnelle Umwandlung ohne riesige Soundbank-Downloads.",
          body: "Für Orchester-Streicher oder spezielle VST-Instrumente öffne deine .mid-Datei einfach in einer DAW.",
        },
        {
          question: "Kann ich Titel, Künstler und Cover zur neuen MP3 hinzufügen?",
          lead: "Ja — öffne die MP3 danach einfach in unserem kostenlosen MP3 Tag Editor.",
          body: "Die Metadaten werden verlustfrei und lokal ergänzt.",
        },
        {
          question: "Werden meine MIDI-Dateien auf einen Server hochgeladen?",
          lead: "Nein, Synthese und Kodierung laufen zu 100 % lokal in deinem Browser.",
          body: "Deine Kompositionen bleiben vollständig privat.",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "MIDI in Noten umwandeln kostenlos — Klaviernoten, PDF & MusicXML",
      metaDescription:
        "Verwandle .mid-Dateien lokal im Browser in lesbare Klaviernoten (Violin- & Bassschlüssel). Anhören, als PDF drucken oder als MusicXML für MuseScore exportieren.",
      h1: "Kostenloser MIDI-zu-Noten-Konverter",
      subtitle:
        "Zeige beliebige .mid-Dateien als Klaviernoten (Violin- & Bassschlüssel) an, höre mit, drucke als PDF oder exportiere MusicXML.",
      stepsKicker: "01 / So erstellst du Noten",
      stepsHeading: "MIDI in 3 Schritten in druckbare Noten umwandeln",
      steps: [
        {
          title: ".mid- oder .midi-Datei laden",
          desc: "Noten werden automatisch am mittleren C (C4) auf Violin- und Bassschlüssel aufgeteilt.",
        },
        {
          title: "Notenbild prüfen & anhören",
          desc: "Zoome nach Bedarf hinein und starte den Synthesizer, um die Takte direkt mitzuhören.",
        },
        {
          title: "Als PDF drucken oder MusicXML laden",
          desc: "Speichere das Notenblatt über Drucken als PDF oder exportiere .musicxml zur Weiterbearbeitung in MuseScore.",
        },
      ],
      table: {
        kicker: "02 / Export-Optionen",
        heading: "PDF-Druck vs. MusicXML — Welcher Export ist richtig?",
        columns: ["Export-Option", "Später bearbeitbar", "Ideal für"],
        rows: [
          ["Drucken / PDF speichern", "Fertiges Layout zum Lesen & Drucken", "Klavierschüler, schnelles Ausdrucken oder Tablet"],
          ["MusicXML (.musicxml)", "Vollständig editierbar (Noten, Fingersätze, Text)", "MuseScore, Sibelius, Finale, Dorico"],
          ["Online-Notenvorschau", "Sofortiger Zoom & Hörprobe", "Schnelle Kontrolle ohne Notationssoftware"],
        ],
      },
      faqs: [
        {
          question: "Welche Programme öffnen die exportierte MusicXML-Datei?",
          lead: "Praktisch jedes professionelle Notationsprogramm unterstützt MusicXML.",
          body: "Darunter das kostenlose MuseScore sowie Sibelius, Finale, Dorico und Guitar Pro.",
        },
        {
          question: "Kann ich auch aus einer MP3-Datei Noten erstellen?",
          lead: "Ja, in 2 kostenlosen Schritten: erst auf der Startseite MP3 zu MIDI umwandeln, dann die .mid hier öffnen.",
          body: "Beide Schritte laufen komplett lokal und ohne Anmeldung.",
        },
        {
          question: "Warum lohnt sich bei komplexen Stücken ein Feinschliff in MuseScore?",
          lead: "Frei eingespielte MIDI-Dateien enthalten feine menschliche Timing-Schwankungen.",
          body: "Mit dem .musicxml-Export kannst du Bindebögen, Dynamik und Stimmen bequem nachbearbeiten.",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "Kostenloser Online MP3 zu Noten Konverter — PDF, MusicXML & MIDI",
      metaDescription:
        "Wandeln Sie MP3-, WAV-, M4A- oder Mikrofonaufnahmen lokal im Browser direkt in druckbare Klaviernoten um. 100 % kostenlos, ohne Anmeldung, mit PDF, MusicXML & MIDI.",
      h1: "Kostenloser Online MP3 zu Noten Konverter",
      subtitle:
        "Transkribieren Sie MP3, WAV oder Mikrofonaufnahmen lokal per KI direkt in interaktive Klaviernoten — mit Live-Cursor, Notennamen, sauberem PDF-Druck, MusicXML, SVG und MIDI.",
      stepsKicker: "01 / Audio zu Noten",
      stepsHeading: "MP3 in 3 Schritten in druckbare Noten umwandeln",
      steps: [
        {
          title: "MP3 / WAV laden oder per Mikrofon aufnehmen",
          desc: "Öffnen Sie eine lokale Audiodatei oder summen Sie eine Melodie und schneiden Sie 15–120 Sekunden präzise zu.",
        },
        {
          title: "Genauigkeit & Notensystem wählen",
          desc: "Wählen Sie Sauber, Ausgewogen oder Detailliert sowie Klavier (Violin- & Bassschlüssel), nur Violin- oder nur Bassschlüssel.",
        },
        {
          title: "Live mitlesen und als PDF / MusicXML / MIDI exportieren",
          desc: "Hören Sie mit dem Live-Cursor mit, blenden Sie C D E / Do Re ein und laden Sie PDF, .musicxml, .svg oder .mid herunter.",
        },
      ],
      table: {
        kicker: "02 / Empfohlene Einstellungen",
        heading: "Optimale Presets für saubere MP3-zu-Noten-Ergebnisse",
        columns: ["Audioquelle", "Empfohlenes Preset", "Vorteil"],
        rows: [
          ["Solo-Klavier / E-Piano", "Ausgewogen + Beide Hände", "Trennt rechte und linke Hand automatisch am mittleren C (C4)"],
          ["Gesang, Flöte, Violine", "Sauber + nur Violinschlüssel", "Filtert tiefe Störgeräusche für eine klare Melodielinie"],
          ["Bass / Cello / linke Hand", "Sauber + nur Bassschlüssel", "Fokussiert auf tiefe Lagen ohne unnötige Hilfslinien"],
          ["Vollständiger Band-Mix", "15–60 s zuschneiden + Sauber", "Ruhige Refrains oder isolierte Stems liefern die saubersten Noten"],
        ],
      },
      faqs: [
        {
          question: "Kann ich eine MP3 kostenlos und ohne Konto in druckbare Klaviernoten (PDF) umwandeln?",
          lead: "Ja — 100 % kostenlos, ohne Registrierung und ohne Paywall nach 15 Sekunden.",
          body: "Unsere lokale Browser-KI erstellt direkt interaktive Noten inklusive sauberem PDF-Druck, MusicXML, SVG und .mid-Download.",
        },
        {
          question: "Warum sollte ich vorher 15–120 Sekunden zuschneiden?",
          lead: "Kürzere, gezielte Passagen werden schneller verarbeitet und ergeben deutlich übersichtlichere Notenblätter.",
          body: "Das Wegschneiden von Schlagzeug-Intros reduziert ungewollte Störnoten.",
        },
        {
          question: "Lassen sich Notennamen (C D E / Do Re) für Anfänger einblenden?",
          lead: "Ja, stellen Sie in der Leiste über den Noten einfach „Notennamen“ auf „C D E“ oder „Do Re“.",
          body: "Die Beschriftungen erscheinen direkt neben den Noten und bleiben auch im PDF-Druck sichtbar.",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "Kostenloser Online Klavier zu MIDI Konverter — 2 Spuren für Synthesia",
      metaDescription:
        "Wandeln Sie Solo-Klavieraufnahmen (MP3, WAV, M4A oder Mikrofon) lokal im Browser in 2-Spur-MIDI (Rechte/Linke Hand) für Synthesia & DAWs um. 100 % kostenlos.",
      h1: "Kostenloser Online Klavier zu MIDI Konverter",
      subtitle:
        "Transkribieren Sie Klavieraufnahmen lokal in 2-Spur-MIDI (Rechte & Linke Hand) für Synthesia — mit zweifarbiger Piano Roll, einstellbarem Split-Punkt und Hand-Solo-Wiedergabe.",
      stepsKicker: "01 / Klavier-Transkription",
      stepsHeading: "Klavier-Audio in 3 Schritten in 2-Spur-MIDI umwandeln",
      steps: [
        {
          title: "Klavieraufnahme laden oder live aufnehmen",
          desc: "Öffnen Sie eine MP3-, WAV- oder M4A-Klavierdatei und schneiden Sie den gewünschten Abschnitt zu.",
        },
        {
          title: "Split-Punkt anpassen & einzelne Hand anhören",
          desc: "Rechte Hand (Orange), Linke Hand (Blau): G3, C4 oder E4 live umschalten und bei 0,5×–1× üben.",
        },
        {
          title: "2-Spur-.mid für Synthesia oder DAW exportieren",
          desc: "Laden Sie eine echte 2-Spur-SMF-.mid-Datei für Synthesia, MuseScore, FL Studio oder Logic Pro herunter.",
        },
      ],
      table: {
        kicker: "02 / 2-Spur vs. 1-Spur MIDI",
        heading: "Warum 2-Spur-Klavier-MIDI für Synthesia & Üben besser ist",
        columns: ["Funktion", "2-Spur-Klavier-MIDI (hier)", "Standard 1-Spur-MIDI"],
        rows: [
          ["Synthesia Falling Notes", "Färbt Rechte Hand (Spur 1) & Linke Hand (Spur 2) getrennt ein", "Alle Noten nur in einer Farbe"],
          ["Split-Punkt", "Live zwischen G3, C4 und E4 umschaltbar ohne neuen KI-Lauf", "Keine Handtrennung"],
          ["Hand-Solo-Wiedergabe", "Nur Rechte oder nur Linke Hand bei 0,5×–1× hören", "Nur alle Noten gemeinsam"],
          ["88-Tasten-Bereich & Velocity", "Auf A0–C8 gefiltert inkl. Anschlagdynamik", "Allgemeiner Bereich"],
        ],
      },
      faqs: [
        {
          question: "Trennt die 2-Spur-.mid-Datei in Synthesia automatisch linke und rechte Hand?",
          lead: "Ja — die Datei enthält getrennte Spuren für Piano Right Hand und Piano Left Hand.",
          body: "Synthesia und MuseScore erkennen beide Hände sofort farblich getrennt.",
        },
        {
          question: "Welchen Split-Punkt (G3, C4 oder E4) sollte ich wählen?",
          lead: "Starten Sie mit dem mittleren C (C4) und prüfen Sie die Farben in der Piano Roll.",
          body: "Änderungen aktualisieren Farben und Export sofort ohne erneute Analyse.",
        },
        {
          question: "Bleibt die Anschlagdynamik (Velocity) erhalten?",
          lead: "Ja, jede erkannte Klaviernote behält ihre gemessene Velocity und Länge.",
          body: "Leise Begleitungen und betonte Melodien bleiben dynamisch erhalten.",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "Kostenloser Online Gesang & Summen zu MIDI Konverter — Monophon",
      metaDescription:
        "Wandeln Sie Gesang, Summen, Acapella oder M4A-Sprachmemos lokal im Browser in sauberes monophones MIDI (.mid) um. Mit Atemfilter, Stimmumfang & Transponieren.",
      h1: "Kostenloser Online Gesang zu MIDI Konverter",
      subtitle:
        "Singen oder summen Sie ins Mikrofon — oder laden Sie eine M4A-Sprachmemo — für saubere monophone MIDI-Melodien (.mid) mit Atemfilter, Stimmumfang und ±12-Transposition.",
      stepsKicker: "01 / Gesang zu MIDI",
      stepsHeading: "Gesang oder Summen in 3 Schritten in sauberes MIDI wandeln",
      steps: [
        {
          title: "Stimme aufnehmen oder Sprachmemo laden",
          desc: "Summen Sie direkt ins Mikrofon oder öffnen Sie MP3, WAV oder M4A und schneiden Sie die Passage zu.",
        },
        {
          title: "Monophon-Sperre, Atemfilter & Transponieren live nutzen",
          desc: "Entfernen Sie Oberton- und Atem-Störnoten (80/140ms) und verschieben Sie die Tonhöhe bis ±12 Halbtöne.",
        },
        {
          title: "Anhören und sauberes .mid für Ihre DAW laden",
          desc: "Ziehen Sie die Melodie direkt in FL Studio, Ableton Live, Logic Pro oder GarageBand.",
        },
      ],
      table: {
        kicker: "02 / Monophones Gesangs-MIDI vs. Standard",
        heading: "Warum ein spezieller Gesangs-Modus sauberere Melodien liefert",
        columns: ["Funktion", "Gesang zu MIDI (hier)", "Allgemeiner Polyphon-Konverter"],
        rows: [
          ["Monophon-Sperre", "Behält pro Zeitpunkt nur den stärksten Melodieton", "Erzeugt oft versehentliche Akkord-Artefakte"],
          ["Atemfilter (80/140ms)", "Entfernt ultrakurze Atem- und Konsonanten-Punkte", "Hinterlässt Störpunkte"],
          ["Stimmumfang (Mann/Frau)", "Filtert auf E2–G4, F3–C6 oder E2–C6", "Nimmt tiefes Raumbrummen auf"],
          ["Sofort-Transponieren (±12)", "Tonhöhe oder Oktave vor dem Export anpassen", "Manuell in der DAW nötig"],
        ],
      },
      faqs: [
        {
          question: "Kann ich einfach eine Melodie ins Mikrofon summen und als MIDI speichern?",
          lead: "Ja — Aufnahme starten, Melodie summen und in Sekunden eine Standard-.mid-Datei erhalten.",
          body: "Ideal für Songwriter ohne MIDI-Keyboard.",
        },
        {
          question: "Wozu dienen Monophon-Sperre und Atemfilter?",
          lead: "Sie entfernen überlappende Oberton-Geisternoten und kurze Atemgeräusche in Echtzeit.",
          body: "Jede Änderung aktualisiert Piano Roll und Export sofort ohne neue Analyse.",
        },
        {
          question: "Funktionieren iPhone-Sprachmemos (.m4a)?",
          lead: "Ja — .m4a, .mp3 und .wav werden 100 % lokal im Browser verarbeitet.",
          body: "Ihre unveröffentlichten Gesangsideen verlassen niemals Ihr Gerät.",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "Kostenloser Online M4A zu MIDI Konverter — iPhone-Sprachmemos in .mid",
      metaDescription:
        "Wandeln Sie M4A-(AAC-)Dateien und iPhone-Sprachmemos direkt lokal im Browser in MIDI (.mid) um. 100 % kostenlos, ohne Anmeldung, ohne Umweg über MP3.",
      h1: "Kostenloser Online M4A zu MIDI Konverter",
      subtitle:
        "Verwandeln Sie iPhone-Sprachmemos und M4A-(AAC-)Aufnahmen direkt lokal im Browser in editierbare .mid-Noten — mit Wellenform-Trimmer und Piano Roll.",
      ctaLabel: "M4A / Sprachmemo wählen",
      stepsKicker: "01 / Sprachmemo zu MIDI",
      stepsHeading: "M4A und iPhone-Sprachmemos in 3 Schritten in MIDI umwandeln",
      steps: [
        {
          title: "M4A-Datei oder Sprachmemo öffnen",
          desc: "Teilen Sie Ihr iPhone-Sprachmemo über Dateien oder AirDrop und legen Sie die .m4a-Datei direkt hier ab.",
        },
        {
          title: "Nebengeräusche wegschneiden & Qualität wählen",
          desc: "Entfernen Sie Griffgeräusche am Anfang/Ende per Trimmer und wählen Sie Sauber, Ausgewogen oder Detailliert.",
        },
        {
          title: "In der Piano Roll prüfen und .mid laden",
          desc: "Ziehen Sie die Standard-.mid-Datei direkt in GarageBand, Logic Pro, Ableton Live oder FL Studio.",
        },
      ],
      table: {
        kicker: "02 / M4A vs. MP3 vs. WAV",
        heading: "Warum direktes M4A-zu-MIDI besser ist als der Umweg über MP3",
        columns: ["Format", "Typische Quellen", "Hinweis zur MIDI-Erkennung"],
        rows: [
          ["M4A / AAC (.m4a)", "iPhone-Sprachmemos, Android-Rekorder, Apple-Exporte", "Nativ im Browser dekodiert — keine doppelte verlustbehaftete Kompression"],
          ["MP3 (.mp3)", "Songs, Playbacks, Demos", "Weit verbreitet, bei gleicher Bitrate etwas weniger effizient als AAC"],
          ["WAV (.wav)", "Studio-Stems & unkomprimierte DAW-Exporte", "Höchste Klarheit bei komplexen Klavierakkorden"],
        ],
      },
      faqs: [
        {
          question: "Wie wandle ich ein iPhone-Sprachmemo (.m4a) in eine MIDI-Datei um?",
          lead: "Tippen Sie in Sprachmemos auf Teilen → In Dateien sichern (oder AirDrop) und ziehen Sie die .m4a-Datei hier hinein.",
          body: "Nach dem Zuschneiden erhalten Sie in Sekunden eine fertige .mid-Datei.",
        },
        {
          question: "Muss ich M4A erst in MP3 oder WAV konvertieren?",
          lead: "Nein — moderne Browser dekodieren M4A (AAC) direkt lokal ohne Qualitätsverlust.",
          body: "Das spart Zeit und verhindert zusätzliche Kompressionsartefakte.",
        },
        {
          question: "Funktioniert die .mid-Datei in GarageBand und Logic Pro?",
          lead: "Ja, es wird eine Standard-SMF-.mid-Datei erzeugt, die jede DAW auf Mac, iPad und Windows öffnet.",
          body: "Einfach auf eine Software-Instrument-Spur ziehen und beliebigen Klang wählen.",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "MP3 Tag Editor kostenlos online — Unbegrenzt, verlustfrei & ohne Anmeldung",
      metaDescription:
        "Bearbeite Titel, Künstler, Album, Jahr, Genre, Kommentar und Albumcover deiner MP3-Dateien lokal im Browser. Verlustfreies ID3v2.3 ohne Neukodierung.",
      h1: "Kostenloser Online MP3 Tag Editor",
      subtitle:
        "Bearbeite ID3v2-Titel, Künstler, Album, Jahr, Genre und Albumcover direkt im Browser — 100 % verlustfrei und ohne Upload.",
      stepsKicker: "01 / So bearbeitest du MP3-Tags",
      stepsHeading: "MP3-Metadaten & Cover in 3 Schritten verlustfrei ändern",
      steps: [
        {
          title: "MP3-Datei ablegen",
          desc: "Vorhandene ID3v2.3-, ID3v2.4- oder ID3v1-Tags sowie das eingebettete Cover werden sofort lokal ausgelesen.",
        },
        {
          title: "Felder & Albumcover anpassen",
          desc: "Ändere Titel, Künstler, Album, Jahr, Titelnummer, Genre, Kommentar und lade ein JPG-/PNG-/WebP-Cover hoch.",
        },
        {
          title: "Verlustfreie .mp3 herunterladen",
          desc: "Der neue ID3v2.3-Header wird ohne Neukodierung geschrieben — die Audioqualität bleibt zu 100 % identisch.",
        },
      ],
      table: {
        kicker: "02 / ID3v2.3-Referenz",
        heading: "Unterstützte MP3-Felder & ID3v2-Frames",
        columns: ["Metadaten-Feld", "ID3v2-Frame", "Anzeige in Musikplayern"],
        rows: [
          ["Titel", "TIT2", "Songname in Apple Music, Windows Explorer, Spotify lokal & Autoradios"],
          ["Künstler / Album-Künstler", "TPE1 / TPE2", "Hält Alben und Sampler sauber gruppiert"],
          ["Album / Jahr / Titel-Nr.", "TALB / TYER / TRCK", "Sortiert Albumtitel in korrekter Reihenfolge (z. B. 1/12)"],
          ["Genre / Kommentar", "TCON / COMM", "Filterung nach Stil oder Notizen zu BPM, Tonart & Credits"],
          ["Albumcover", "APIC", "Bettet ein quadratisches JPG/PNG direkt im MP3-Header ein"],
        ],
      },
      faqs: [
        {
          question: "Verschlechtert das Bearbeiten von MP3-Tags die Tonqualität?",
          lead: "Nein — das Ändern von ID3v2-Tags ist zu 100 % verlustfrei.",
          body: "Nur der kleine Metadaten-Header am Dateianfang wird erneuert; die eigentlichen MP3-Audiodaten werden bitgenau übernommen.",
        },
        {
          question: "Werden deutsche Umlaute (ä, ö, ü, ß) überall richtig angezeigt?",
          lead: "Ja, wir speichern standardmäßig als ID3v2.3 mit UTF-16-Unicode.",
          body: "Das ist der weltweit kompatibelste Standard für Windows, macOS, iOS, Android, VLC und Autoradios.",
        },
        {
          question: "Welche Bildgröße eignet sich am besten für das Albumcover?",
          lead: "Ein quadratisches JPG oder PNG zwischen 500×500 und 1000×1000 Pixeln.",
          body: "WebP-Bilder werden lokal automatisch in kompatibles JPEG umgewandelt.",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "Über MP3toMIDI.cc — Kostenlose Audio- & MIDI-Tools im Browser",
      metaDescription:
        "Erfahre, wie MP3toMIDI.cc 10 kostenlose, private Audio- und MIDI-Tools lokal im Browser ohne Server-Uploads bereitstellt.",
      kicker: "Über uns",
      h1: "Über MP3toMIDI.cc",
      intro:
        "MP3toMIDI.cc ist eine 100 % kostenlose, datenschutzfreundliche Browser-Suite für Audio- und MIDI-Aufgaben — entwickelt für Musiker, Produzenten, Lehrkräfte und Hobby-Künstler.",
      sections: [
        {
          heading: "Warum lokale Verarbeitung im Browser?",
          body: "Statt Warteschlangen, versteckten Abos oder Cloud-Uploads laufen alle 10 Werkzeuge direkt auf deinem eigenen Gerät. Deine Audiodateien verlassen niemals deinen Browser.",
        },
        {
          heading: "Open-Source-Danksagung",
          body: "Die Audio-zu-MIDI-Erkennung basiert auf @spotify/basic-pitch (Apache-2.0), MIDI-Verarbeitung auf @tonejs/midi und Tone.js (MIT) sowie lokale MP3-Kodierung auf @breezystack/lamejs (LGPL-3.0).",
        },
      ],
      contactPrompt: "Fragen, Feedback oder Ideen? Schreib uns an:",
    },
    privacy: {
      metaTitle: "Datenschutzerklärung — MP3toMIDI.cc",
      metaDescription:
        "Datenschutzerklärung von MP3toMIDI.cc: Deine Audio-, MIDI- und Bilddateien werden ausschließlich lokal im Browser verarbeitet.",
      kicker: "Datenschutz",
      h1: "Datenschutzerklärung",
      updatedLabel: "Zuletzt aktualisiert: 2026",
      sections: [
        {
          heading: "1. Kein Upload von Audiodateien",
          body: "Alle Konvertierungs- und Analysefunktionen laufen zu 100 % im lokalen Arbeitsspeicher deines Browsers. MP3s, WAVs, MIDIs, Mikrofonaufnahmen und Coverbilder werden niemals an unsere Server gesendet.",
        },
        {
          heading: "2. Optionale Analyse-Cookies",
          body: "Google Analytics 4, Microsoft Clarity und Ahrefs Analytics werden erst geladen, wenn du im Cookie-Banner auf „Akzeptieren“ klickst. Bei „Nur notwendige“ bleiben alle Statistik-Skripte deaktiviert.",
        },
      ],
      contactPrompt: "Kontakt bei Datenschutzfragen:",
    },
    "cookie-policy": {
      metaTitle: "Cookie-Richtlinie — MP3toMIDI.cc",
      metaDescription:
        "Informationen zu essenziellem lokalen Speicher und optionalen Statistik-Cookies auf MP3toMIDI.cc.",
      kicker: "Cookies",
      h1: "Cookie-Richtlinie",
      sections: [
        {
          heading: "1. Essenzieller Speicher",
          body: "Wir speichern deine Cookie-Entscheidung im localStorage deines Browsers, damit das Banner nicht erneut erscheint. Da keine Anmeldung nötig ist, gibt es keine Login-Cookies.",
        },
        {
          heading: "2. Optionale Statistik-Cookies",
          body: "Werden nur nach deiner ausdrücklichen Zustimmung („Akzeptieren“) aktiviert, um Stabilität und Ladezeiten zu verbessern.",
        },
      ],
      contactPrompt: "Fragen zu Cookies:",
    },
    terms: {
      metaTitle: "Nutzungsbedingungen — MP3toMIDI.cc",
      metaDescription:
        "Nutzungsbedingungen von MP3toMIDI.cc: lokale Verarbeitung, Urheberrechtsverantwortung und Haftungsausschluss.",
      kicker: "Bedingungen",
      h1: "Nutzungsbedingungen",
      sections: [
        {
          heading: "1. Urheberrecht & zulässige Nutzung",
          body: "Du bestätigst, dass du die erforderlichen Rechte oder Genehmigungen für alle mit MP3toMIDI.cc verarbeiteten Audio-, MIDI- und Bilddateien besitzt. Die Umwandlung in MIDI überträgt keine Urheberrechte an geschützten Werken.",
        },
        {
          heading: "2. Bereitstellung „wie besehen“",
          body: "Alle Werkzeuge werden kostenlos ohne Gewähr bereitgestellt. Automatische Erkennungen (Noten, BPM, Tonart, Akkorde) können bei komplexen Mixes Abweichungen enthalten.",
        },
      ],
      contactPrompt: "Rechtliche Anfragen & Urheberrecht:",
    },
    contact: {
      metaTitle: "Kontakt & Urheberrecht — MP3toMIDI.cc",
      metaDescription:
        "Kontaktiere das Team von MP3toMIDI.cc für Fehlerberichte, Funktionswünsche oder Urheberrechtsanfragen.",
      kicker: "Kontakt & Support",
      h1: "Kontakt & Urheberrecht",
      intro:
        "Für technische Rückmeldungen, Übersetzungshinweise, Funktionswünsche oder rechtliche Anfragen erreichst du uns direkt per E-Mail.",
      sections: [
        {
          heading: "Hinweis zur lokalen Verarbeitung",
          body: "MP3toMIDI.cc stellt ausschließlich lokale Browser-Tools bereit und hostet, speichert oder verteilt keinerlei Benutzer-Audiodateien oder Inhalte von Streaming-Plattformen.",
        },
      ],
      contactPrompt: "Offizielle Kontakt-E-Mail:",
    },
  },
};
