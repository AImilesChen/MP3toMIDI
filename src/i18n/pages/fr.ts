import type { LocalePagesDictionary } from "@/i18n/types";

export const FR_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "ÉTAPE",
  home: {
    metaTitle: "Convertisseur MP3 en MIDI gratuit — Illimité, privé et sans inscription",
    metaDescription:
      "Convertissez gratuitement vos fichiers MP3 et WAV en MIDI (.mid) directement dans votre navigateur. Découpage audio, micro, Piano Roll et écoute intégrée sans téléversement.",
    h1: "Convertisseur MP3 en MIDI gratuit",
    subtitle:
      "Importez un MP3/WAV ou enregistrez au micro, découpez votre extrait, vérifiez les notes sur le Piano Roll et téléchargez un fichier .mid standard.",
    howKicker: "01 / Comment ça marche",
    howHeading: "Convertir un MP3 en MIDI localement en 3 étapes",
    steps: [
      {
        title: "Importez un audio ou enregistrez au micro",
        desc: "Déposez un fichier MP3, WAV, M4A, FLAC ou OGG, ou chantez directement au micro. Tout reste sur votre appareil.",
      },
      {
        title: "Découpez l'extrait et choisissez la précision",
        desc: "Isolez un passage mélodique clair (15 à 120 s recommandés) avec le découpeur de forme d'onde et choisissez Épuré, Équilibré ou Détaillé.",
      },
      {
        title: "Écoutez sur le Piano Roll et téléchargez .mid",
        desc: "Contrôlez les hauteurs et le rythme avec le lecteur MIDI intégré, puis exportez votre fichier .mid standard en un clic.",
      },
    ],
    casesKicker: "02 / Usages idéaux et limites",
    casesHeading: "Quels fichiers donnent les meilleurs résultats MIDI ?",
    bestTitle: "Sources recommandées (haute précision)",
    bestPoints: [
      "Piano solo, piano électrique, guitare acoustique et mélodies vocales claires",
      "Mémos vocaux fredonnés sur téléphone pour capturer rapidement une idée",
      "Pistes isolées (stems) issues d'un séparateur de voix/instruments",
      "Fichiers WAV sans perte ou MP3 propres (192 kbps et plus)",
    ],
    limitsTitle: "Limites transparentes",
    limitsPoints: [
      "Les mixages complets (batterie + basse + voix + guitares saturées) peuvent générer des notes parasites",
      "Une forte réverbération ou un bruit de fond réduit la précision des attaques",
      "L'outil fonctionne uniquement avec vos fichiers locaux (aucun lien YouTube ou Spotify)",
      "Assurez-vous de détenir les droits ou l'autorisation sur l'audio source",
    ],
    faqs: [
      {
        question: "MP3toMIDI.cc est-il vraiment gratuit et sans limite cachée ?",
        lead: "Oui, notre convertisseur MP3 en MIDI et nos 10 outils audio sont 100 % gratuits.",
        body: "Aucune inscription, aucune carte bancaire et aucun filigrane. Vous pouvez convertir, découper, prévisualiser sur le Piano Roll et télécharger vos fichiers .mid librement.",
      },
      {
        question: "Mes fichiers audio sont-ils envoyés sur un serveur ?",
        lead: "Non, vos fichiers ne quittent jamais votre appareil.",
        body: "Le décodage, le découpage, la transcription IA open source et l'export MIDI s'exécutent localement dans votre navigateur. Fermer l'onglet efface immédiatement la mémoire temporaire.",
      },
      {
        question: "Quelle est la précision de la conversion MP3 en MIDI sur une chanson complète ?",
        lead: "Excellente sur les instruments solos et les voix claires, plus approximative sur les mixages denses.",
        body: "Pour obtenir un MIDI propre à partir d'une chanson complète, utilisez le découpeur intégré pour isoler une phrase de 15 à 120 secondes ou utilisez une piste séparée (stem).",
      },
      {
        question: "Que puis-je faire avec le fichier .mid téléchargé ?",
        lead: "Les fichiers .mid standard sont compatibles avec tous les logiciels de MAO et d'apprentissage.",
        body: "Importez-le dans FL Studio, Logic Pro, Ableton Live, GarageBand ou Cubase pour changer d'instrument, ou ouvrez-le dans MuseScore et Synthesia.",
      },
      {
        question: "Pourquoi l'aperçu MIDI sonne-t-il différemment de mon MP3 d'origine ?",
        lead: "Un fichier MIDI contient des instructions de notes, pas un enregistrement audio.",
        body: "Le synthétiseur léger du navigateur vous permet de vérifier rapidement les notes avant d'assigner vos propres instruments virtuels dans votre DAW.",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "Convertisseur WAV en MIDI gratuit — Illimité, sans perte et sans inscription",
      metaDescription:
        "Convertissez vos enregistrements WAV (PCM) sans perte (et MP3) en fichiers MIDI (.mid) directement dans votre navigateur. Découpage, Piano Roll et export gratuit sans envoi.",
      h1: "Convertisseur WAV en MIDI gratuit",
      subtitle:
        "Transcrivez vos enregistrements WAV PCM sans perte (et MP3) en notes MIDI (.mid) directement dans votre navigateur.",
      ctaLabel: "Choisir un fichier WAV / audio",
      stepsKicker: "01 / Comment convertir",
      stepsHeading: "Convertir un WAV studio en MIDI en 3 étapes",
      steps: [
        {
          title: "Chargez votre fichier WAV PCM",
          desc: "Importez un enregistrement WAV 16 bits ou 24 bits (compatible aussi avec MP3) sans temps de téléversement.",
        },
        {
          title: "Isolez le passage musical clé",
          desc: "Ajustez les poignées de découpe pour sélectionner un extrait propre de 15 à 120 secondes.",
        },
        {
          title: "Vérifiez sur le Piano Roll et exportez",
          desc: "Écoutez le résultat au synthétiseur intégré et téléchargez votre fichier .mid standard.",
        },
      ],
      table: {
        kicker: "02 / Comparatif formats",
        heading: "WAV vs MP3 pour la transcription audio en MIDI",
        columns: ["Critère", "WAV (PCM sans perte)", "MP3 (compressé)"],
        rows: [
          ["Attaque et harmoniques", "Préserve intactes les transitoires piano/guitare", "Lissage des aigus à bas débit"],
          ["Taille moyenne (1 min)", "~10 Mo (44,1 kHz 16 bits)", "~1 à 1,5 Mo (128–192 kbps)"],
          ["Traitement navigateur", "Décodage 100 % local, sans attente d'envoi", "Décodage 100 % local, sans attente d'envoi"],
          ["Usage recommandé", "Stems de DAW, enregistreurs pro, relevé précis", "Extraits de chansons, mémos téléphone"],
        ],
      },
      faqs: [
        {
          question: "Pourquoi un WAV donne-t-il souvent un meilleur MIDI qu'un MP3 ?",
          lead: "Le format WAV PCM conserve toutes les transitoires d'attaque sans compression destructive.",
          body: "Les modèles de détection de hauteur s'appuient sur la clarté des attaques de notes, en particulier pour le piano et la guitare acoustique.",
        },
        {
          question: "Les gros fichiers WAV sont-ils lents à traiter dans le navigateur ?",
          lead: "Non, car aucun envoi serveur n'est nécessaire.",
          body: "En découpant votre extrait sur 15 à 120 secondes avec le curseur intégré, le traitement local prend généralement quelques secondes.",
        },
        {
          question: "Puis-je aussi importer un fichier MP3 sur cette page ?",
          lead: "Oui, cette page accepte également MP3, FLAC, M4A et OGG.",
          body: "Vous pouvez glisser directement votre fichier sans changer d'outil.",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "Convertisseur audio en MIDI gratuit — Illimité, privé et sans inscription",
      metaDescription:
        "Convertissez vos fichiers MP3, WAV, M4A, FLAC, OGG ou enregistrements micro en fichiers MIDI (.mid) directement dans votre navigateur — gratuit et sans téléversement.",
      h1: "Convertisseur audio en MIDI gratuit",
      subtitle:
        "Transcrivez vos fichiers MP3, WAV, M4A, FLAC, OGG ou votre voix au micro en notes MIDI éditables localement.",
      stepsKicker: "01 / Comment ça marche",
      stepsHeading: "Transformer n'importe quel audio en MIDI en 3 étapes",
      steps: [
        {
          title: "Importez un audio ou utilisez le micro",
          desc: "Glissez un mémo vocal M4A, un FLAC sans perte ou un MP3, ou enregistrez directement une mélodie.",
        },
        {
          title: "Découpez et ajustez la sensibilité",
          desc: "Sélectionnez votre phrase musicale et choisissez entre Épuré, Équilibré ou Détaillé.",
        },
        {
          title: "Exportez le .mid vers votre DAW",
          desc: "Écoutez l'aperçu Piano Roll puis ouvrez le fichier .mid dans FL Studio, Logic, Ableton ou GarageBand.",
        },
      ],
      table: {
        kicker: "02 / Formats pris en charge",
        heading: "Formats audio compatibles en local",
        columns: ["Format", "Sources courantes", "Prise en charge navigateur"],
        rows: [
          ["MP3 (.mp3)", "Chansons, instrumentales, podcasts", "Décodage natif sur tous les navigateurs"],
          ["WAV (.wav)", "Exports de DAW, enregistreurs studio", "Décodage PCM sans perte universel"],
          ["M4A / AAC", "Dictaphone iPhone, enregistrements mobiles", "Chrome / Edge / Safari"],
          ["FLAC / OGG", "Bibliothèques sans perte, audio open source", "Navigateurs de bureau modernes"],
        ],
      },
      faqs: [
        {
          question: "Puis-je convertir un mémo vocal (M4A) fredonné sur téléphone ?",
          lead: "Oui, importez votre M4A ou utilisez directement l'onglet Enregistrer au micro.",
          body: "Les voix seules sans accompagnement se transcrivent très proprement pour esquisser une mélodie.",
        },
        {
          question: "L'outil sépare-t-il chaque instrument sur une piste MIDI différente ?",
          lead: "La conversion produit actuellement une piste MIDI polyphonique unique.",
          body: "Pour les morceaux complets, passez d'abord par un séparateur de stems (piano, voix, guitare) pour un résultat optimal.",
        },
        {
          question: "Y a-t-il une limite quotidienne de conversions ?",
          lead: "Aucune limite et aucun compte requis.",
          body: "Comme tout s'exécute sur votre appareil, vous pouvez convertir autant d'extraits que nécessaire.",
        },
      ],
    },

    "midi-player": {
      metaTitle: "Lecteur MIDI en ligne gratuit — Piano Roll intégré et sans inscription",
      metaDescription:
        "Écoutez vos fichiers .mid et .midi directement dans votre navigateur grâce au synthétiseur intégré et au Piano Roll visuel — gratuit et sans installer de DAW.",
      h1: "Lecteur MIDI en ligne gratuit",
      subtitle:
        "Ouvrez et écoutez n'importe quel fichier .mid dans votre navigateur avec synthétiseur intégré et vue Piano Roll complète.",
      stepsKicker: "01 / Comment écouter",
      stepsHeading: "Lire et inspecter un fichier MIDI en 3 étapes",
      steps: [
        {
          title: "Déposez votre fichier .mid ou .midi",
          desc: "Analyse instantanée en local de toutes les pistes et événements de notes.",
        },
        {
          title: "Visualisez les notes sur le Piano Roll",
          desc: "L'affichage s'ajuste automatiquement à la tessiture pour voir toutes les notes sans défilement vertical.",
        },
        {
          title: "Lancez la lecture audio",
          desc: "Écoutez immédiatement avec le synthétiseur intégré et ajustez le volume à la volée.",
        },
      ],
      table: {
        kicker: "02 / Cas d'usage",
        heading: "Pourquoi utiliser un lecteur MIDI dans le navigateur ?",
        columns: ["Situation", "Problème courant", "Avantage du lecteur en ligne"],
        rows: [
          ["Vérifier un .mid téléchargé", "Windows/macOS ne lit plus les .mid nativement", "Écoute immédiate en 1 seconde sans logiciel"],
          ["Trier des packs MIDI", "Ouvrir un DAW entier prend trop de temps", "Aperçu instantané du Piano Roll et de la mélodie"],
          ["Cours et répétitions", "Ordinateur scolaire ou mobile sans MAO", "Lecture directe depuis n'importe quel navigateur"],
        ],
      },
      faqs: [
        {
          question: "Pourquoi mon ordinateur ne lit-il pas les fichiers .mid par défaut ?",
          lead: "Un fichier MIDI ne contient pas d'audio : il nécessite un synthétiseur pour produire un son.",
          body: "Notre lecteur embarque un synthétiseur Web Audio léger qui joue vos fichiers dès leur chargement.",
        },
        {
          question: "Les fichiers MIDI multipistes sont-ils pris en charge ?",
          lead: "Oui, toutes les pistes de notes sont regroupées pour une lecture et un aperçu immédiats.",
          body: "Idéal pour écouter des partitions piano, accords et mélodies avant import dans un DAW.",
        },
        {
          question: "Puis-je convertir ensuite ce MIDI en MP3 ou en partition ?",
          lead: "Oui, utilisez nos outils MIDI en MP3 et Partitions dans la barre supérieure.",
          body: "Tout fonctionne gratuitement et localement dans le navigateur.",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "Détecteur de BPM gratuit en ligne — Tempo, métronome et sans inscription",
      metaDescription:
        "Calculez le BPM (battements par minute) précis, le demi-tempo, le double-tempo et la tonalité de tout MP3 ou WAV localement avec métronome et Tap Tempo.",
      h1: "Détecteur de BPM gratuit en ligne",
      subtitle:
        "Estimez le tempo exact (BPM), le demi/double-tempo et la tonalité d'un MP3 ou WAV localement, avec métronome et Tap Tempo.",
      stepsKicker: "01 / Comment mesurer",
      stepsHeading: "Trouver le BPM exact d'une chanson en 3 étapes",
      steps: [
        {
          title: "Importez votre MP3 ou WAV",
          desc: "Le fichier est analysé instantanément dans votre navigateur sans aucun téléversement.",
        },
        {
          title: "Consultez le tempo et les équivalents",
          desc: "Obtenez le BPM arrondi, le BPM précis à 1 décimale, l'indication musicale et le demi/double-tempo.",
        },
        {
          title: "Validez au métronome ou au Tap Tempo",
          desc: "Activez le clic métronome intégré ou battez la mesure manuellement pour confirmer le tempo.",
        },
      ],
      table: {
        kicker: "02 / Repères par style",
        heading: "Plages de BPM courantes par genre musical",
        columns: ["Genre musical", "Plage BPM typique", "Usages courants"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "Instrumentales rap, ambiances chill, ballades"],
          ["Pop / Variété / Reggaeton", "95 – 120 BPM", "Pop moderne, acoustique, vidéos courtes"],
          ["House / EDM / Techno", "120 – 135 BPM", "Club, mix DJ, playlists sportives"],
          ["Drum & Bass / Trap rapide", "140 – 175 BPM", "Électro énergique, trap en double-temps"],
        ],
      },
      faqs: [
        {
          question: "Pourquoi le BPM détecté correspond-il parfois à la moitié ou au double ?",
          lead: "De nombreux styles (Trap, Rock, DnB) peuvent se compter en demi-temps ou en double-temps.",
          body: "Nous affichons directement les valeurs demi-tempo et double-tempo ainsi qu'un métronome cliquable pour vérifier en un instant.",
        },
        {
          question: "À quoi sert le curseur de vitesse (0,5× à 1,5×) ?",
          lead: "Il permet d'écouter le morceau ralenti ou accéléré tout en recalculant le BPM en direct.",
          body: "Pratique pour les DJ, les remixes et le travail instrumental au ralenti.",
        },
        {
          question: "Mes fichiers audio sont-ils envoyés en ligne pour l'analyse ?",
          lead: "Non, l'analyse rythmique s'exécute à 100 % en local.",
          body: "Aucune donnée audio ne quitte votre navigateur.",
        },
      ],
    },

    "key-finder": {
      metaTitle: "Détecteur de tonalité gratuit — Gamme, roue Camelot et sans inscription",
      metaDescription:
        "Détectez la tonalité musicale (majeure/mineure), le code Camelot, les 7 notes de la gamme et le chromagramme 12 tons de tout MP3 ou WAV localement.",
      h1: "Détecteur de tonalité gratuit en ligne",
      subtitle:
        "Identifiez la tonalité musicale, le code Camelot DJ, les 7 notes de la gamme et le chromagramme d'un MP3 ou WAV en local.",
      stepsKicker: "01 / Comment détecter",
      stepsHeading: "Trouver la tonalité et la gamme d'un morceau en 3 étapes",
      steps: [
        {
          title: "Chargez votre MP3 ou WAV",
          desc: "Le navigateur calcule localement l'énergie des 12 classes de hauteurs (chromagramme).",
        },
        {
          title: "Obtenez la tonalité et le code Camelot",
          desc: "Compare le profil harmonique pour afficher la tonalité principale, sa relative et les tonalités compatibles pour le mixage.",
        },
        {
          title: "Explorez les 7 notes ou transposez",
          desc: "Consultez les notes exactes de la gamme pour improviser ou régler Auto-Tune, et testez une transposition en demi-tons.",
        },
      ],
      table: {
        kicker: "02 / Roue Camelot",
        heading: "Correspondance des tonalités courantes et codes Camelot",
        columns: ["Tonalité (Majeure / Relative mineure)", "Code Camelot", "Tonalités compatibles"],
        rows: [
          ["Do majeur (C) / La mineur (Am)", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["Sol majeur (G) / Mi mineur (Em)", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["Ré majeur (D) / Si mineur (Bm)", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["Fa majeur (F) / Ré mineur (Dm)", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Mi bémol (Eb) / Do mineur (Cm)", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "Qu'est-ce que le code Camelot (ex. 8B, 8A) ?",
          lead: "C'est le système utilisé par les DJ pour enchaîner deux morceaux harmoniquement.",
          body: "Deux titres avec le même code, un écart de ±1 (8B → 9B) ou un passage majeur/mineur (8B ↔ 8A) se mixent sans dissonance.",
        },
        {
          question: "Pourquoi la tonalité relative apparaît-elle aussi dans le rapport ?",
          lead: "Une gamme majeure et sa relative mineure partagent exactement les 7 mêmes notes.",
          body: "Afficher les deux vous permet de confirmer rapidement la couleur majeure ou mineure du morceau à l'oreille.",
        },
        {
          question: "Comment utiliser ce résultat dans Auto-Tune ou Melodyne ?",
          lead: "Renseignez simplement la tonique et le mode (ex. C Major ou A Minor) dans votre plugin de correction vocale.",
          body: "Vos prises vocales resteront parfaitement justes sur les 7 notes de la gamme.",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "Détecteur d'accords gratuit — Piano, transposition et export MIDI",
      metaDescription:
        "Détectez la grille d'accords de vos fichiers MP3 et WAV en local avec suivi en temps réel, diagramme piano, ralenti 0,5×, transposition (±6) et export accords .mid.",
      h1: "Détecteur d'accords gratuit en ligne",
      subtitle:
        "Relevez les accords de vos MP3 et WAV en local avec suivi synchronisé, diagramme piano, ralenti, transposition et export .mid.",
      stepsKicker: "01 / Comment relever les accords",
      stepsHeading: "Détecter et jouer les accords d'un morceau en 3 étapes",
      steps: [
        {
          title: "Déposez votre MP3 ou WAV",
          desc: "Analyse 100 % locale de la grille d'accords majeurs et mineurs, accompagnée de la tonalité et du BPM.",
        },
        {
          title: "Jouez en direct avec le diagramme piano",
          desc: "L'accord en cours et l'accord suivant s'affichent en temps réel avec les touches piano, le ralenti 0,5× et la transposition ±6.",
        },
        {
          title: "Copiez la grille ou exportez en .mid",
          desc: "Copiez la progression horodatée ou téléchargez directement la piste d'accords en fichier MIDI (.mid).",
        },
      ],
      table: {
        kicker: "02 / Progressions classiques",
        heading: "Grilles d'accords pop les plus fréquentes",
        columns: ["Progression (en Do majeur)", "Degrés", "Style et ambiance"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "Classique pop internationale, lumineux"],
          ["Am – F – C – G", "vi – IV – I – V", "Ballades modernes et guitare acoustique"],
          ["F – G – Em – Am", "IV – V – iii – vi", "Pop mélodique, chanson et musiques d'anime"],
          ["Dm – G – C – Am", "ii – V – I – vi", "Pop jazzy, soul et R&B fluide"],
        ],
      },
      faqs: [
        {
          question: "À quoi sert la transposition (±6 demi-tons) ?",
          lead: "Elle adapte instantanément toute la grille d'accords à votre capodastre ou à votre tessiture vocale.",
          body: "Tous les accords, le diagramme piano et l'export .mid se mettent à jour en temps réel.",
        },
        {
          question: "Que contient le fichier .mid exporté depuis le détecteur d'accords ?",
          lead: "Une piste MIDI standard contenant toutes les triades placées au bon timing avec le BPM détecté.",
          body: "Glissez-le dans votre DAW (FL Studio, Logic, Ableton, GarageBand) pour créer instantanément un accompagnement.",
        },
        {
          question: "Comment travailler un passage difficile ?",
          lead: "Activez « Boucle » et passez la vitesse sur 0,5× ou 0,75×.",
          body: "Cliquez sur n'importe quel bloc d'accord pour faire tourner ce passage en boucle.",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "Convertisseur MIDI en MP3 gratuit — Illimité MP3/WAV, sans inscription",
      metaDescription:
        "Synthétisez gratuitement vos fichiers MIDI (.mid) en audio MP3 128 kbps et WAV sans perte directement dans votre navigateur — rapide et sans envoi serveur.",
      h1: "Convertisseur MIDI en MP3 gratuit",
      subtitle:
        "Transformez n'importe quel fichier .mid en audio MP3 (128 kbps) ou WAV sans perte directement dans votre navigateur.",
      stepsKicker: "01 / Comment convertir",
      stepsHeading: "Convertir un MIDI en MP3 en 3 étapes",
      steps: [
        {
          title: "Sélectionnez votre fichier .mid",
          desc: "Importez votre fichier MIDI standard sans attente ni limite payante.",
        },
        {
          title: "Synthèse piano et encodage local",
          desc: "Le synthétiseur intégré génère l'audio et encode un MP3 128 kbps ainsi qu'un WAV sans perte.",
        },
        {
          title: "Écoutez et téléchargez",
          desc: "Vérifiez le rendu sur la page et enregistrez le .mp3 ou le .wav en un clic.",
        },
      ],
      table: {
        kicker: "02 / Choix du format",
        heading: "MIDI vers MP3 ou MIDI vers WAV : lequel choisir ?",
        columns: ["Format", "Taille estimée", "Meilleur usage"],
        rows: [
          ["MIDI (.mid)", "~1 à 50 Ko", "Édition dans un DAW, Synthesia ou partition MuseScore"],
          ["MP3 (128 kbps)", "~1 Mo / min", "Partage rapide par message/e-mail, écoute sur smartphone"],
          ["WAV (PCM 16 bits)", "~5 Mo / min", "Montage vidéo ou import audio sans perte"],
        ],
      },
      faqs: [
        {
          question: "Pourquoi le MP3 généré utilise-t-il un son de piano ?",
          lead: "Un synthétiseur piano léger permet une conversion quasi instantanée sans télécharger des centaines de mégaoctets.",
          body: "Pour des sonorités orchestrales ou des plugins VST spécifiques, importez votre .mid dans un DAW comme Logic, FL Studio ou Ableton.",
        },
        {
          question: "Puis-je ajouter un titre et une pochette au MP3 généré ?",
          lead: "Oui, ouvrez ensuite notre Éditeur de tags MP3 pour ajouter titre, artiste et pochette sans perte.",
          body: "Tout fonctionne en local dans votre navigateur.",
        },
        {
          question: "Mes fichiers MIDI sont-ils envoyés sur vos serveurs ?",
          lead: "Non, la synthèse et l'encodage MP3 tournent à 100 % en local.",
          body: "Vos compositions restent totalement privées.",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "MIDI en partition gratuit — Clés de sol/fa, PDF et MusicXML",
      metaDescription:
        "Transformez vos fichiers .mid en partitions piano lisibles (clés de sol et fa) dans votre navigateur. Écoutez, imprimez en PDF ou exportez en MusicXML pour MuseScore.",
      h1: "Convertisseur MIDI en partition gratuit",
      subtitle:
        "Affichez tout fichier .mid en partition piano (clés de sol et fa), écoutez, imprimez en PDF ou exportez en MusicXML.",
      stepsKicker: "01 / Comment générer une partition",
      stepsHeading: "Transformer un MIDI en partition en 3 étapes",
      steps: [
        {
          title: "Importez votre fichier .mid",
          desc: "Les notes sont automatiquement réparties entre la main droite (clé de sol) et la main gauche (clé de fa).",
        },
        {
          title: "Prévisualisez et écoutez",
          desc: "Zoomez sur la partition et lancez l'écoute au synthétiseur pour vérifier les mesures.",
        },
        {
          title: "Imprimez en PDF ou exportez MusicXML",
          desc: "Enregistrez la partition en PDF via l'impression ou exportez un fichier .musicxml éditable pour MuseScore.",
        },
      ],
      table: {
        kicker: "02 / Options d'export",
        heading: "PDF vs MusicXML : quelle sortie choisir ?",
        columns: ["Option d'export", "Éditable ensuite", "Pour qui ?"],
        rows: [
          ["Impression / PDF", "Mise en page figée prête à imprimer", "Pianistes, élèves, lecture rapide sur tablette"],
          ["MusicXML (.musicxml)", "100 % éditable (notes, doigtés, paroles)", "Utilisateurs de MuseScore, Finale, Sibelius ou Dorico"],
          ["Aperçu en ligne", "Zoom instantané et écoute intégrée", "Vérification rapide sans logiciel d'édition"],
        ],
      },
      faqs: [
        {
          question: "Quels logiciels ouvrent le fichier MusicXML exporté ?",
          lead: "Tous les grands logiciels de notation musicale le supportent.",
          body: "Notamment MuseScore (gratuit), Sibelius, Finale, Dorico et Guitar Pro.",
        },
        {
          question: "Puis-je créer une partition à partir d'un MP3 ?",
          lead: "Oui, en 2 étapes gratuites : convertissez d'abord votre MP3 en MIDI sur la page d'accueil, puis importez le .mid ici.",
          body: "Les deux étapes sont 100 % locales et sans inscription.",
        },
        {
          question: "Pourquoi retoucher les morceaux complexes dans MuseScore ?",
          lead: "Un enregistrement MIDI libre comporte des micro-décalages humains de tempo.",
          body: "L'export MusicXML vous permet d'affiner facilement les liaisons, nuances et doigtés.",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "Convertisseur MP3 en partition gratuit en ligne — PDF, MusicXML et MIDI",
      metaDescription:
        "Transcrivez gratuitement vos fichiers MP3, WAV, M4A ou enregistrements micro en partition de piano interactive dans votre navigateur. PDF propre, MusicXML, SVG et MIDI.",
      h1: "Convertisseur MP3 en partition gratuit en ligne",
      subtitle:
        "Transcrivez directement un MP3, WAV ou mémo vocal en partition piano interactive avec curseur en direct, noms des notes, impression PDF propre, MusicXML, SVG et .mid.",
      stepsKicker: "01 / Audio vers partition",
      stepsHeading: "Convertir un MP3 en partition imprimable en 3 étapes",
      steps: [
        {
          title: "Déposez un MP3 / WAV ou enregistrez au micro",
          desc: "Chargez un extrait local ou fredonnez une mélodie, puis découpez précisément les 15 à 120 secondes souhaitées.",
        },
        {
          title: "Choisissez la précision et la portée",
          desc: "Sélectionnez Simple, Équilibré ou Détaillé, puis Piano (Sol + Fa), Clé de Sol ou Clé de Fa.",
        },
        {
          title: "Suivez en direct et exportez PDF / MusicXML / MIDI",
          desc: "Écoutez avec le curseur synchronisé, affichez Do Ré Mi ou C D E et exportez en PDF, .musicxml, .svg ou .mid.",
        },
      ],
      table: {
        kicker: "02 / Réglages conseillés par instrument",
        heading: "Quels réglages choisir pour une partition MP3 propre ?",
        columns: ["Source audio", "Réglage recommandé", "Pourquoi c'est optimal"],
        rows: [
          ["Piano solo / piano électrique", "Équilibré + Piano (Sol et Fa)", "Sépare automatiquement main droite et main gauche au Do central (C4)"],
          ["Voix, flûte, violon ou fredonnement", "Simple + Clé de Sol seule", "Élimine les parasites graves pour une mélodie lisible"],
          ["Basse / violoncelle / main gauche", "Simple + Clé de Fa seule", "Affiche uniquement la portée grave sans lignes supplémentaires"],
          ["Chanson complète multi-instruments", "Découpe 15–60 s + mode Simple", "Isoler un refrain calme ou un stem piano/voix donne un résultat plus net"],
        ],
      },
      faqs: [
        {
          question: "Puis-je convertir un MP3 en partition piano PDF gratuitement sans compte ?",
          lead: "Oui, 100 % gratuit, sans inscription et sans blocage après 15 secondes d'aperçu.",
          body: "Notre IA locale transcrit votre extrait directement dans le navigateur et débloque l'impression PDF propre ainsi que les exports MusicXML, SVG et .mid.",
        },
        {
          question: "Pourquoi découper un extrait de 15 à 120 secondes avant de transcrire ?",
          lead: "Les extraits ciblés sont plus rapides à analyser et produisent des partitions nettement plus lisibles.",
          body: "Couper les intros percussives évite les fausses notes sur la portée.",
        },
        {
          question: "Puis-je afficher les noms des notes (Do Ré Mi) pour les débutants ?",
          lead: "Oui, activez « Do Re » ou « C D E » dans la barre d'outils au-dessus de la partition.",
          body: "Les noms s'affichent à côté de chaque note et sont conservés lors de l'impression PDF.",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "Convertisseur Piano en MIDI gratuit en ligne — 2 pistes pour Synthesia",
      metaDescription:
        "Transcrivez vos enregistrements de piano solo (MP3, WAV, M4A ou micro) en MIDI 2 pistes main droite/gauche pour Synthesia et DAW. 100 % gratuit et local.",
      h1: "Convertisseur Piano en MIDI gratuit en ligne",
      subtitle:
        "Transcrivez un enregistrement piano en MIDI 2 pistes (Main droite / Main gauche) prêt pour Synthesia, avec Piano Roll bicolore, point de séparation réglable et écoute main séparée.",
      stepsKicker: "01 / Transcription piano",
      stepsHeading: "Convertir un audio piano en MIDI 2 pistes en 3 étapes",
      steps: [
        {
          title: "Chargez un enregistrement piano ou enregistrez au micro",
          desc: "Importez un MP3, WAV ou M4A de piano solo et découpez exactement le passage souhaité.",
        },
        {
          title: "Réglez le point de séparation et écoutez chaque main",
          desc: "Main droite en orange, main gauche en bleu : ajustez G3, C4 ou E4 en direct et écoutez à 0,5×–1×.",
        },
        {
          title: "Exportez en .mid 2 pistes pour Synthesia ou DAW",
          desc: "Téléchargez un fichier .mid standard à 2 pistes pour Synthesia, MuseScore, Logic Pro ou FL Studio.",
        },
      ],
      table: {
        kicker: "02 / MIDI 2 pistes vs 1 piste",
        heading: "Pourquoi choisir le MIDI piano 2 pistes (main droite / gauche) ?",
        columns: ["Fonction", "MIDI Piano 2 pistes (ici)", "MIDI 1 piste classique"],
        rows: [
          ["Synthesia (notes tombantes)", "Colore automatiquement main droite et main gauche séparément", "Toutes les notes dans une seule couleur"],
          ["Point de séparation", "Réglable en direct (G3, C4, E4) sans relancer l'IA", "Aucun réglage"],
          ["Écoute main séparée", "Solo main droite ou main gauche à 0,5×–1×", "Lecture globale uniquement"],
          ["Étendue 88 touches & vélocité", "Filtré sur A0–C8 avec dynamique de toucher préservée", "Plage multi-instruments générique"],
        ],
      },
      faqs: [
        {
          question: "Le fichier .mid 2 pistes sépare-t-il automatiquement les mains dans Synthesia ?",
          lead: "Oui — il contient deux pistes distinctes : Piano Right Hand et Piano Left Hand.",
          body: "Synthesia, Flowkey et MuseScore reconnaissent immédiatement les deux mains pour la pratique séparée.",
        },
        {
          question: "Comment choisir le point de séparation (G3, C4 ou E4) ?",
          lead: "Commencez par Do central (C4) puis ajustez selon les couleurs du Piano Roll.",
          body: "Le changement met à jour les couleurs et l'export instantanément sans relancer la transcription.",
        },
        {
          question: "La vélocité (nuances de jeu au piano) est-elle conservée ?",
          lead: "Oui, chaque note conserve sa vélocité et sa durée mesurées.",
          body: "Vos nuances douces et fortes restent audibles dans Synthesia ou votre DAW.",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "Convertisseur Voix / Fredonnement en MIDI gratuit — Monophonique",
      metaDescription:
        "Transformez chant, fredonnement, acapella ou mémo vocal M4A en MIDI monophonique propre dans votre navigateur. Filtre de souffle, tessiture et transposition ±12.",
      h1: "Convertisseur Voix en MIDI gratuit",
      subtitle:
        "Chantez ou fredonnez au micro — ou importez un mémo vocal M4A — pour extraire une mélodie .mid monophonique propre avec filtre de souffle, choix de tessiture et transposition.",
      stepsKicker: "01 / Voix vers MIDI",
      stepsHeading: "Transformer une voix ou un fredonnement en MIDI en 3 étapes",
      steps: [
        {
          title: "Enregistrez votre voix ou importez un mémo vocal",
          desc: "Fredonnez au micro ou déposez un MP3, WAV ou M4A et découpez la phrase souhaitée.",
        },
        {
          title: "Nettoyez les souffles et verrouillez en monophonique",
          desc: "Gardez le mode monophonique actif, réglez le filtre 80ms/140ms et transposez ±12 demi-tons en direct.",
        },
        {
          title: "Écoutez et téléchargez un .mid prêt pour votre DAW",
          desc: "Glissez le fichier .mid dans FL Studio, Ableton Live, Logic Pro ou GarageBand sur n'importe quel synthé.",
        },
      ],
      table: {
        kicker: "02 / MIDI vocal monophonique vs générique",
        heading: "Pourquoi un mode vocal monophonique donne des mélodies plus propres ?",
        columns: ["Fonction", "Voix en MIDI (ici)", "Convertisseur polyphonique générique"],
        rows: [
          ["Verrouillage monophonique", "Supprime les harmoniques parasites pour garder une seule ligne mélodique", "Crée souvent des accords involontaires"],
          ["Filtre de souffle (80/140ms)", "Retire les micro-notes dues aux respirations et consonnes", "Laisse des points parasites"],
          ["Tessiture Homme / Femme", "Filtre sur E2–G4, F3–C6 ou E2–C6", "Capte les bruits graves de la pièce"],
          ["Transposition instantanée (±12)", "Décalez la hauteur avant d'exporter le .mid", "Oblige à transposer dans le DAW"],
        ],
      },
      faqs: [
        {
          question: "Puis-je simplement fredonner au micro sans savoir jouer d'instrument ?",
          lead: "Oui — cliquez sur Démarrer l'enregistrement, fredonnez et obtenez un .mid en quelques secondes.",
          body: "Idéal pour capturer une idée de mélodie et lui attribuer un piano ou un synthé dans votre DAW.",
        },
        {
          question: "À quoi servent le verrouillage monophonique et le filtre de souffle ?",
          lead: "Ils éliminent instantanément les notes parasites créées par les respirations et harmoniques vocales.",
          body: "Tout se met à jour en direct sur le Piano Roll sans relancer la transcription.",
        },
        {
          question: "Les mémos vocaux iPhone (.m4a) sont-ils compatibles ?",
          lead: "Oui, déposez directement vos fichiers .m4a, .mp3 ou .wav — 100 % en local dans le navigateur.",
          body: "Aucun fichier n'est envoyé sur nos serveurs.",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "Convertisseur M4A en MIDI gratuit en ligne — Mémos vocaux iPhone en .mid",
      metaDescription:
        "Convertissez directement vos fichiers M4A (AAC) et mémos vocaux iPhone en notes MIDI (.mid) dans votre navigateur. 100 % gratuit, sans conversion MP3 préalable.",
      h1: "Convertisseur M4A en MIDI gratuit",
      subtitle:
        "Transformez vos mémos vocaux iPhone et enregistrements M4A (AAC) directement en notes .mid dans votre navigateur, avec découpe de forme d'onde et Piano Roll.",
      ctaLabel: "Choisir un M4A / Mémo vocal",
      stepsKicker: "01 / Mémo vocal vers MIDI",
      stepsHeading: "Convertir un M4A ou mémo vocal iPhone en MIDI en 3 étapes",
      steps: [
        {
          title: "Déposez votre M4A ou mémo vocal iPhone",
          desc: "Exportez votre mémo via Partager → Enregistrer dans Fichiers ou AirDrop, sans passer par le MP3.",
        },
        {
          title: "Coupez les bruits parasites et choisissez la précision",
          desc: "Retirez les bruits de manipulation au début ou à la fin grâce au curseur de découpe.",
        },
        {
          title: "Écoutez sur le Piano Roll et téléchargez le .mid",
          desc: "Importez directement votre .mid dans GarageBand, Logic Pro, Ableton Live ou FL Studio.",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "Pourquoi convertir M4A en MIDI directement sans passer par le MP3 ?",
        columns: ["Format", "Sources courantes", "Remarque de transcription MIDI"],
        rows: [
          ["M4A / AAC (.m4a)", "Mémos vocaux iPhone, Android, exports Apple", "Décodage natif dans le navigateur sans double compression destructive"],
          ["MP3 (.mp3)", "Chansons, playbacks, démos", "Très répandu mais légèrement moins efficace que l'AAC à débit égal"],
          ["WAV (.wav)", "Stems studio et exports DAW non compressés", "Précision maximale pour le piano polyphonique complexe"],
        ],
      },
      faqs: [
        {
          question: "Comment convertir un Mémo vocal iPhone (.m4a) en fichier MIDI ?",
          lead: "Dans Dictaphone iPhone, touchez Partager → Enregistrer dans Fichiers (ou AirDrop), puis déposez le .m4a ici.",
          body: "Découpez le passage utile, écoutez sur le Piano Roll et téléchargez le .mid en un clic.",
        },
        {
          question: "Faut-il d'abord convertir le M4A en MP3 ou WAV ?",
          lead: "Non — votre navigateur décode directement le M4A (AAC) en local.",
          body: "Cela évite une seconde compression et donne des notes MIDI plus propres.",
        },
        {
          question: "Le fichier .mid fonctionne-t-il dans GarageBand et Logic Pro ?",
          lead: "Oui, c'est un fichier SMF (.mid) standard compatible avec tous les DAW sur Mac, iPad et Windows.",
          body: "Glissez-le simplement sur une piste d'instrument logiciel.",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "Éditeur de tags MP3 gratuit — Illimité, sans perte et sans inscription",
      metaDescription:
        "Modifiez gratuitement le titre, l'artiste, l'album, l'année, le genre et la pochette de vos MP3 dans votre navigateur. Édition ID3v2.3 sans perte et sans réencodage.",
      h1: "Éditeur de tags MP3 gratuit en ligne",
      subtitle:
        "Modifiez titre, artiste, album, année, genre et pochette d'album directement dans votre navigateur — 100 % sans perte et sans téléversement.",
      stepsKicker: "01 / Comment modifier vos tags",
      stepsHeading: "Éditer les métadonnées et pochettes MP3 en 3 étapes",
      steps: [
        {
          title: "Déposez votre fichier MP3",
          desc: "Les tags ID3v2.3, ID3v2.4 ou ID3v1 et la pochette existante sont lus instantanément en local.",
        },
        {
          title: "Modifiez les champs et la pochette",
          desc: "Mettez à jour titre, artiste, album, année, numéro de piste, genre, commentaire et image JPG/PNG/WebP.",
        },
        {
          title: "Enregistrez votre MP3 sans perte",
          desc: "Le nouvel en-tête ID3v2.3 est écrit sans toucher aux données audio : qualité sonore 100 % identique.",
        },
      ],
      table: {
        kicker: "02 / Référence ID3v2.3",
        heading: "Champs MP3 et frames ID3v2 pris en charge",
        columns: ["Champ", "Frame ID3v2", "Affichage dans les lecteurs"],
        rows: [
          ["Titre du morceau", "TIT2", "Nom affiché dans Apple Music, Spotify local, Windows et autoradios"],
          ["Artiste / Artiste de l'album", "TPE1 / TPE2", "Regroupe proprement les albums et compilations"],
          ["Album / Année / Piste", "TALB / TYER / TRCK", "Trie les pistes dans l'ordre (ex. 1/12) sur tous les lecteurs"],
          ["Genre / Commentaire", "TCON / COMM", "Classement par style ou ajout du BPM, tonalité et notes"],
          ["Pochette d'album", "APIC", "Intègre une image carrée JPG ou PNG directement dans l'en-tête MP3"],
        ],
      },
      faqs: [
        {
          question: "Modifier les tags MP3 réduit-il la qualité audio ?",
          lead: "Non, l'édition des tags ID3v2 est 100 % sans perte.",
          body: "Seul l'en-tête de métadonnées au début du fichier est réécrit ; les trames audio MP3 originales sont copiées bit pour bit sans réencodage.",
        },
        {
          question: "Les accents français (é, è, ê, ç) s'affichent-ils correctement partout ?",
          lead: "Oui, nous enregistrons en ID3v2.3 avec encodage Unicode UTF-16.",
          body: "C'est le standard le plus compatible sur Windows, macOS, iOS, Android, VLC et les systèmes audio embarqués.",
        },
        {
          question: "Quelle taille recommandez-vous pour la pochette d'album ?",
          lead: "Une image carrée JPG ou PNG entre 500×500 et 1000×1000 pixels.",
          body: "Les images WebP sont automatiquement converties en JPEG standard localement pour une compatibilité maximale.",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "À propos de MP3toMIDI.cc — Suite audio et MIDI gratuite dans le navigateur",
      metaDescription:
        "Découvrez comment MP3toMIDI.cc propose 10 outils audio et MIDI gratuits, privés et exécutés localement dans votre navigateur sans envoi serveur.",
      kicker: "À propos",
      h1: "À propos de MP3toMIDI.cc",
      intro:
        "MP3toMIDI.cc est une suite d'outils audio et MIDI 100 % gratuite et respectueuse de la vie privée, conçue pour les musiciens, producteurs indépendants, professeurs et amateurs.",
      sections: [
        {
          heading: "Pourquoi le traitement local dans le navigateur ?",
          body: "Contrairement aux sites qui imposent des files d'attente, des abonnements cachés ou le téléversement de vos fichiers sur des serveurs tiers, nos 10 outils fonctionnent entièrement sur votre appareil.",
        },
        {
          heading: "Crédits open source",
          body: "La transcription audio-MIDI utilise le modèle open source @spotify/basic-pitch (Apache-2.0), la lecture/écriture MIDI s'appuie sur @tonejs/midi et Tone.js (MIT), et l'encodage MP3 local utilise @breezystack/lamejs (LGPL-3.0).",
        },
      ],
      contactPrompt: "Pour toute question ou suggestion, écrivez-nous à :",
    },
    privacy: {
      metaTitle: "Politique de confidentialité — MP3toMIDI.cc",
      metaDescription:
        "Politique de confidentialité de MP3toMIDI.cc : vos fichiers audio, MIDI et images sont traités localement dans votre navigateur sans envoi serveur.",
      kicker: "Confidentialité",
      h1: "Politique de confidentialité",
      updatedLabel: "Dernière mise à jour : 2026",
      sections: [
        {
          heading: "1. Zéro téléversement de fichiers audio",
          body: "Toutes les fonctions de conversion et d'analyse s'exécutent à 100 % dans la mémoire locale de votre navigateur. Vos fichiers MP3, WAV, MIDI, enregistrements micro et pochettes ne sont jamais transmis à nos serveurs.",
        },
        {
          heading: "2. Statistiques anonymes et cookies",
          body: "Google Analytics 4, Microsoft Clarity et Ahrefs Analytics ne sont chargés que si vous cliquez sur « Accepter » dans la bannière cookies. En choisissant « Essentiels uniquement », aucun script d'analyse n'est exécuté.",
        },
      ],
      contactPrompt: "Pour toute demande liée à la confidentialité :",
    },
    "cookie-policy": {
      metaTitle: "Politique de cookies — MP3toMIDI.cc",
      metaDescription:
        "Découvrez comment MP3toMIDI.cc utilise le stockage local essentiel et les cookies d'analyse optionnels.",
      kicker: "Cookies",
      h1: "Politique de cookies",
      sections: [
        {
          heading: "1. Stockage essentiel",
          body: "Nous enregistrons votre choix de consentement dans le localStorage du navigateur afin de ne pas réafficher la bannière à chaque visite. Aucun cookie de compte n'est utilisé.",
        },
        {
          heading: "2. Cookies d'analyse optionnels",
          body: "Activés uniquement après votre accord explicite (« Accepter ») afin de mesurer la stabilité et les performances des outils.",
        },
      ],
      contactPrompt: "Questions relatives aux cookies :",
    },
    terms: {
      metaTitle: "Conditions d'utilisation — MP3toMIDI.cc",
      metaDescription:
        "Conditions d'utilisation de MP3toMIDI.cc : traitement local, responsabilité des droits d'auteur et limites de précision.",
      kicker: "Conditions",
      h1: "Conditions d'utilisation",
      sections: [
        {
          heading: "1. Droits d'auteur et usage légal",
          body: "Vous garantissez détenir les droits ou l'autorisation légale sur tout fichier audio, MIDI ou image que vous traitez avec MP3toMIDI.cc. La conversion en MIDI ne confère aucun droit sur une œuvre protégée.",
        },
        {
          heading: "2. Service fourni « en l'état »",
          body: "Les outils sont fournis gratuitement en l'état. Les estimations automatiques (notes, BPM, tonalité, accords) peuvent comporter des imprécisions sur les mixages complexes.",
        },
      ],
      contactPrompt: "Contact juridique et droits d'auteur :",
    },
    contact: {
      metaTitle: "Contact et droits d'auteur — MP3toMIDI.cc",
      metaDescription:
        "Contactez l'équipe MP3toMIDI.cc pour signaler un bug, proposer une amélioration ou pour toute demande liée aux droits d'auteur.",
      kicker: "Support & Contact",
      h1: "Contact et droits d'auteur",
      intro:
        "Pour signaler un problème technique, suggérer une fonctionnalité ou nous adresser une demande liée aux droits d'auteur, contactez-nous par e-mail.",
      sections: [
        {
          heading: "Déclaration de non-hébergement",
          body: "MP3toMIDI.cc fournit exclusivement des outils de traitement local dans le navigateur et n'héberge, ne stocke ni ne diffuse aucun fichier audio utilisateur ou contenu de plateformes de streaming.",
        },
      ],
      contactPrompt: "Adresse e-mail officielle :",
    },
  },
};
