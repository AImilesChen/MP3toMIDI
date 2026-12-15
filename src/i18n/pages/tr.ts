import type { LocalePagesDictionary } from "@/i18n/types";

export const TR_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "Adım",
  home: {
    metaTitle: "Ücretsiz Online MP3'ten MIDI'ye Dönüştürücü — Sunucuya Yükleme Yok | MP3toMIDI.cc",
    metaDescription:
      "MP3, WAV, M4A, FLAC ve mikrofon kayıtlarını doğrudan tarayıcınızda standart .mid dosyalarına dönüştürün. %100 ücretsiz, kayıt gerektirmez, Piano Roll önizlemeli.",
    h1: "Ücretsiz Online MP3'ten MIDI'ye Dönüştürücü",
    subtitle:
      "MP3/WAV seçin veya mikrofonla kaydedin, istediğiniz bölümü kırpın, Piano Roll'da notaları dinleyin ve standart .mid dosyasını indirin.",
    howKicker: "01 / Nasıl Çalışır",
    howHeading: "MP3'ten düzenlenebilir .mid dosyasına 3 adımda",
    steps: [
      {
        title: "Ses dosyası seçin veya mikrofonla kaydedin",
        desc: "MP3, WAV, M4A, FLAC ya da OGG dosyasını bırakın veya melodinizi doğrudan mikrofonla kaydedin.",
      },
      {
        title: "Dalga formunda kırpın ve yerel yapay zekâyla dönüştürün",
        desc: "Dönüştürmek istediğiniz bölümü seçin, Temiz / Dengeli / Detaylı modunu belirleyin ve notaları tarayıcıda çıkarın.",
      },
      {
        title: "Piano Roll'da önizleyin ve .mid indirin",
        desc: "Yerleşik piyano sentezleyiciyle notaları hemen dinleyin ve DAW'a hazır standart .mid dosyasını indirin.",
      },
    ],
    casesKicker: "02 / En İyi Kaynaklar ve Sınırlar",
    casesHeading: "En temiz MIDI çıktısını hangi sesler verir?",
    bestTitle: "En iyi sonuç verir",
    bestPoints: [
      "Solo piyano, akustik gitar, keman, flüt veya tek vokal kayıtları",
      "Ayrılmış enstrüman kanalları (stem): piyano, bas veya vokal izleri",
      "Ağır yankı (reverb) içermeyen, net çalınmış kısa melodiler ve riffler",
      "Sıkıştırılmamış WAV veya yüksek bit hızına sahip MP3 kayıtları",
    ],
    limitsTitle: "Bilmeniz gereken sınırlar",
    limitsPoints: [
      "Davul, yoğun bas ve çoklu enstrüman içeren karmaşık mikslerde ek nota parazitleri çıkabilir",
      "Çok yoğun distortion gitarlar veya uzun reverb kuyrukları nota sınırlarını bulanıklaştırabilir",
      "MIDI ses kaydı değil nota verisidir; .mid dosyasını açtığınızda sesi DAW içindeki enstrüman üretir",
      "Yalnızca kendi cihazınızdaki ses dosyalarıyla çalışır (YouTube veya Spotify bağlantısı desteklenmez)",
    ],
    faqs: [
      {
        question: "MP3 dosyalarım gerçekten sunucuya yüklenmiyor mu?",
        lead: "Evet, %100 tarayıcınızda yerel olarak işlenir.",
        body: "Ses çözme, açık kaynaklı Basic Pitch yapay zekâ modeli ve .mid dosya oluşturma tamamen cihazınızın belleğinde çalışır. Hiçbir ses kaydı sunucularımıza gönderilmez.",
      },
      {
        question: "MIDI dönüştürme için en ideal ses süresi ne kadardır?",
        lead: "En temiz sonuç için 15–120 saniyelik bölümler önerilir.",
        body: "Dahili dalga formu kırpıcıyla şarkının yalnızca nakarat, solo veya piyano bölümünü seçerek daha hızlı ve daha isabetli nota çıkarabilirsiniz.",
      },
      {
        question: "İndirdiğim .mid dosyası FL Studio, Ableton ve Logic Pro ile uyumlu mu?",
        lead: "Evet, standart SMF (.mid) formatında dışa aktarılır.",
        body: "FL Studio, Ableton Live, Logic Pro, GarageBand, Cubase, Reaper, Studio One ve MuseScore içine sürükleyip doğrudan düzenleyebilirsiniz.",
      },
      {
        question: "Bu aracı MP3'ten piyano notasına (Sheet Music) çevirmek için kullanabilir miyim?",
        lead: "Evet, 2 ücretsiz adımda tamamlayabilirsiniz.",
        body: "Önce bu sayfada MP3 dosyanızı .mid formatına çevirin, ardından üst menüdeki \"Nota\" (MIDI'den Notaya) aracını açıp PDF yazdırın veya MusicXML indirin.",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "Ücretsiz Online WAV'dan MIDI'ye Dönüştürücü — Kayıpsız PCM'den .mid'e",
      metaDescription:
        "Sıkıştırılmamış WAV (PCM 16/24-bit) kayıtlarını tarayıcınızda yüksek hassasiyetle standart MIDI (.mid) notalarına dönüştürün. Ücretsiz, kayıt gerektirmez.",
      h1: "Ücretsiz Online WAV'dan MIDI'ye Dönüştürücü",
      subtitle:
        "Sıkıştırılmamış WAV stüdyo kayıtlarını ve stem dosyalarını doğrudan tarayıcınızda temiz MIDI notalarına dönüştürün — sunucuya yükleme yok.",
      stepsKicker: "01 / Nasıl Çalışır",
      stepsHeading: "WAV kayıtlarından temiz .mid notalarına 3 adımda",
      steps: [
        {
          title: "WAV (PCM) dosyanızı seçin",
          desc: "16-bit veya 24-bit stüdyo WAV dosyalarını, piyano veya vokal stem kayıtlarını doğrudan bırakın.",
        },
        {
          title: "İlgili bölümü kırpın ve hassasiyeti seçin",
          desc: "Solo veya riff kısmını dalga formunda işaretleyin, \"Detaylı\" ya da \"Dengeli\" modunu seçin.",
        },
        {
          title: "Piano Roll'da kontrol edin ve .mid indirin",
          desc: "Çıkan notaları yerleşik sentezleyiciyle dinleyin ve DAW projenize aktarın.",
        },
      ],
      table: {
        kicker: "02 / Format Karşılaştırması",
        heading: "Nota çıkarımında WAV neden MP3'ten daha temiz sonuç verir?",
        columns: ["Kriter", "WAV (Sıkıştırılmamış PCM)", "MP3 (Kayıplı sıkıştırma)"],
        rows: [
          ["Üst frekans harmonikleri", "Tamamen korunur, nota başlangıçları (transient) nettir", "Yüksek frekanslar kırpılabilir"],
          ["Çok sesli (polifonik) ayrım", "Akorlarda ve piyano pedalında daha temiz algılama", "Düşük bit hızında hayalet notalar oluşabilir"],
          ["Stüdyo / DAW iş akışı", "Doğrudan DAW dışa aktarımı ve stem'ler için ideal", "Günlük dinleme ve hızlı demo paylaşımı için pratik"],
        ],
      },
      faqs: [
        {
          question: "24-bit veya 96 kHz WAV dosyaları destekleniyor mu?",
          lead: "Evet, Web Audio API yaygın tüm PCM WAV formatlarını tarayıcıda çözer.",
          body: "Dosyanız cihazınızda analiz için uygun örnekleme hızına otomatik olarak ölçeklenir ve hiçbir yere yüklenmez.",
        },
        {
          question: "Bu sayfada MP3 veya M4A dosyası da dönüştürebilir miyim?",
          lead: "Evet, dönüştürme motorumuz WAV yanında MP3, M4A, FLAC ve OGG de kabul eder.",
          body: "Farklı bir formattaki dosyanızı bırakmanız yeterlidir; sayfa değiştirmeden dönüştürebilirsiniz.",
        },
        {
          question: "Dönüştürme sonrası MIDI tuş şiddeti (velocity) ve nota uzunluğu korunuyor mu?",
          lead: "Evet, her notanın başlangıç zamanı, süresi ve tuş şiddeti (velocity) .mid dosyasına yazılır.",
          body: "DAW içinde isterseniz tek tıkla 1/8 veya 1/16 ızgaraya quantize edebilirsiniz.",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "Ücretsiz Online Sesten MIDI'ye Dönüştürücü — MP3, WAV, M4A, FLAC ve Mikrofon",
      metaDescription:
        "MP3, WAV, M4A, FLAC, OGG dosyalarını veya canlı mikrofon kaydını tarayıcınızda anında MIDI (.mid) notalarına dönüştürün. %100 ücretsiz ve gizli.",
      h1: "Ücretsiz Online Sesten MIDI'ye Dönüştürücü",
      subtitle:
        "MP3, WAV, M4A, FLAC, OGG ses dosyalarını veya mikrofonunuzla mırıldandığınız melodileri doğrudan tarayıcınızda .mid notalarına çevirin.",
      stepsKicker: "01 / Çoklu Format Desteği",
      stepsHeading: "Herhangi bir ses kaydını 3 adımda MIDI'ye çevirin",
      steps: [
        {
          title: "Ses dosyası bırakın veya mikrofonu açın",
          desc: "Telefon sesli notlarını (M4A), stüdyo WAV/FLAC dosyalarını veya canlı mikrofon kaydınızı kullanın.",
        },
        {
          title: "Kırpın ve nota hassasiyetini ayarlayın",
          desc: "Yalnızca dönüştürmek istediğiniz bölümü seçip Temiz, Dengeli veya Detaylı profilini belirleyin.",
        },
        {
          title: "Piano Roll'da dinleyin ve .mid indirin",
          desc: "Notaları tarayıcıda önizleyip FL Studio, Ableton veya Logic Pro'ya hazır .mid dosyasını kaydedin.",
        },
      ],
      table: {
        kicker: "02 / Desteklenen Ses Formatları",
        heading: "Sesten MIDI'ye aracında hangi formatlar çalışır?",
        columns: ["Format", "Tipik kullanım", "Tarayıcı uyumluluğu"],
        rows: [
          ["MP3 (.mp3)", "Şarkılar, altyapılar, demo kayıtlar", "Tüm tarayıcılarda yerel destek"],
          ["WAV (.wav)", "Stüdyo kayıtları ve ayrılmış stem'ler", "En yüksek nota isabeti"],
          ["M4A / AAC (.m4a)", "iPhone Sesli Notlar ve mobil kayıtlar", "Chrome, Safari, Edge tam destek"],
          ["FLAC / OGG", "Kayıpsız arşivler ve web sesleri", "Modern masaüstü tarayıcılarda yerel destek"],
          ["Mikrofon kaydı", "Mırıldanma, ıslık veya canlı enstrüman", "Tek tıkla tarayıcıdan kayıt"],
        ],
      },
      faqs: [
        {
          question: "Şarkıdaki vokal ve enstrümanları otomatik olarak ayrı MIDI kanallarına böler mi?",
          lead: "Şu anda tüm algılanan notalar tek bir çok sesli (polifonik) MIDI kanalına aktarılır.",
          body: "Vokal veya solo enstrüman için ayrı kanal istiyorsanız önce stem ayırıcı kullanıp ardından her stem'i buraya bırakmanız en temiz sonucu verir.",
        },
        {
          question: "Telefonumdan kaydettiğim M4A sesli notu doğrudan MIDI'ye çevirebilir miyim?",
          lead: "Evet, M4A dosyalarını doğrudan bırakıp mırıldandığınız melodiyi .mid yapabilirsiniz.",
          body: "Arka plan gürültüsü az olan net bir melodi kaydı, saniyeler içinde DAW'da düzenlenebilir notalara dönüşür.",
        },
        {
          question: "Günlük dönüştürme sayısı veya dosya sınırı var mı?",
          lead: "Hayır, işlem kendi bilgisayarınızda yapıldığı için günlük kota veya ödeme duvarı yoktur.",
          body: "İstediğiniz kadar ses dosyasını ücretsiz dönüştürebilirsiniz.",
        },
      ],
    },

    "midi-player": {
      metaTitle: "Ücretsiz Online MIDI Oynatıcı — Piano Roll ile Tarayıcıda .mid Dinle",
      metaDescription:
        "Herhangi bir .mid veya .midi dosyasını DAW kurmadan doğrudan tarayıcınızda yerleşik piyano sentezleyici ve interaktif Piano Roll ile dinleyin.",
      h1: "Ücretsiz Online MIDI Oynatıcı",
      subtitle:
        "DAW veya ek yazılım kurmadan herhangi bir .mid dosyasını yerleşik sentezleyici ve canlı Piano Roll ile tarayıcınızda anında dinleyin.",
      stepsKicker: "01 / Anında MIDI Çalma",
      stepsHeading: ".mid dosyalarını 3 adımda tarayıcıda dinleyin",
      steps: [
        {
          title: ".mid veya .midi dosyasını bırakın",
          desc: "Tarayıcı tüm kanalları ve nota verilerini cihazınızda anında okur.",
        },
        {
          title: "Piano Roll'da notaları takip edin",
          desc: "Oynatma çubuğu ilerlerken tüm nota aralıklarını, süresini ve yoğunluğunu görsel olarak inceleyin.",
        },
        {
          title: "İstediğiniz saniyeye atlayıp tekrar dinleyin",
          desc: "Zaman çubuğundan dilediğiniz bölüme atlayın; isterseniz .mid dosyasını MP3 veya notaya çevirin.",
        },
      ],
      table: {
        kicker: "02 / Neden Tarayıcı MIDI Oynatıcı?",
        heading: "Online MIDI oynatıcı ne zaman en pratik çözümdür?",
        columns: ["Senaryo", "MP3toMIDI.cc MIDI Oynatıcı", "Masaüstü DAW açmak"],
        rows: [
          ["İndirilen .mid dosyasını hızlıca kontrol etme", "Anında açılır ve çalar", "DAW yüklenmesini ve enstrüman eklemeyi bekler"],
          ["Nota aralığı ve yoğunluğu görme", "Otomatik sığdırılan Piano Roll", "Ayrı proje ve kanal ayarı gerekir"],
          ["Farklı cihazlarda / okul bilgisayarında", "Kurulum gerektirmez, her tarayıcıda çalışır", "Lisans ve kurulum gerektirir"],
        ],
      },
      faqs: [
        {
          question: "Çok kanallı (multi-track) MIDI dosyaları çalınabilir mi?",
          lead: "Evet, tüm kanallardaki notalar birleştirilerek anında çalınır ve Piano Roll'da gösterilir.",
          body: "Standart SMF Type 0 ve Type 1 .mid dosyalarının tamamı desteklenir.",
        },
        {
          question: "MIDI dosyamı telefonda dinlemek için MP3'e çevirebilir miyim?",
          lead: "Evet, üst menüdeki \"MIDI→MP3\" aracımızla tek tıkla 128 kbps MP3 ve WAV oluşturabilirsiniz.",
          body: "Aynı şekilde %100 tarayıcıda yerel olarak sentezlenir.",
        },
        {
          question: "Windows veya macOS neden .mid dosyalarına çift tıklayınca çalmıyor?",
          lead: "Modern işletim sistemleri varsayılan MIDI sentezleyiciyi kaldırdı; MIDI yalnızca nota verisidir.",
          body: "Online MIDI oynatıcımız tarayıcı içi Web Audio sentezleyici kullanarak bu sorunu anında çözer.",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "Ücretsiz Online BPM Bulucu — Şarkı Hızı (Tempo), Metronom ve Tap Tempo",
      metaDescription:
        "MP3 veya WAV şarkıların BPM (tempo) değerini, yarı/çift tempo referansını ve müzik tonunu tarayıcınızda anında ölçün. Dahili metronom ve Tap Tempo ile.",
      h1: "Ücretsiz Online BPM Bulucu (Tempo Ölçer)",
      subtitle:
        "Herhangi bir MP3 veya WAV parçasının BPM değerini, yarı/çift zamanlı temposunu ve tonunu tarayıcınızda anında ölçün; metronom ve Tap Tempo ile doğrulayın.",
      stepsKicker: "01 / Tempo Analizi",
      stepsHeading: "Şarkının BPM değerini 3 adımda kesinleştirin",
      steps: [
        {
          title: "MP3 veya WAV dosyasını seçin",
          desc: "Tarayıcıdaki yerel DSP motoru ritim vuruşlarını analiz ederek saniyeler içinde BPM hesaplar.",
        },
        {
          title: "Yarı / çift tempo ve metronomla kontrol edin",
          desc: "Dahili klik metronomunu açıp şarkıyla senkron olup olmadığını kulakla anında doğrulayın.",
        },
        {
          title: "Tap Tempo ile ince ayar yapın ve raporu kopyalayın",
          desc: "Serbest ritimli şarkılarda ritme dokunarak kendi BPM'inizi ölçün ve DAW/DJ setinize aktarın.",
        },
      ],
      table: {
        kicker: "02 / Türlere Göre BPM Rehberi",
        heading: "Popüler müzik türlerinde tipik BPM aralıkları",
        columns: ["Müzik türü", "Tipik BPM aralığı", "Yarı / çift tempo notu"],
        rows: [
          ["Hip-Hop / Trap / R&B", "70 – 95 BPM (veya 140 – 190)", "Trap ritimleri DAW'da genelde çift tempoda (140+) yazılır"],
          ["Pop / Türkçe Pop / Rock", "95 – 125 BPM", "Çoğu radyo ve akustik parça bu aralıktadır"],
          ["House / Techno / EDM", "120 – 135 BPM", "DJ geçişleri için en standart kulüp temposu"],
          ["Drum & Bass / Dubstep", "140 – 175 BPM", "Yarı zamanlı (70–87 BPM) olarak da algılanabilir"],
        ],
      },
      faqs: [
        {
          question: "Bazı şarkılarda BPM neden gerçek hızın yarısı veya iki katı çıkabilir?",
          lead: "Örneğin 70 BPM ve 140 BPM matematiksel olarak aynı vuruş ızgarasını paylaşır.",
          body: "Bu yüzden raporda her zaman \"Yarı / Çift tempo\" değerlerini birlikte gösteririz; dahili metronomu açarak hangisinin şarkıya daha doğal oturduğunu hemen duyabilirsiniz.",
        },
        {
          question: "BPM ölçerken şarkının tonu (Key) da bulunur mu?",
          lead: "Evet, BPM raporunun yanında tahmini müzik tonu ve Camelot kodu da gösterilir.",
          body: "Daha detaylı 12 nota Chromagram ve uyumlu DJ tonları için \"Ton Bulucu\" sayfamızı kullanabilirsiniz.",
        },
        {
          question: "Canlı davul veya değişken tempolu şarkılarda nasıl ölçüm yapmalıyım?",
          lead: "Algoritma ortalama tempoyu tahmin eder; değişken tempolu parçalarda Tap Tempo düğmesini kullanın.",
          body: "Şarkıyı dinlerken en az 3–4 vuruş boyunca dokunduğunuzda anlık BPM anında hesaplanır.",
        },
      ],
    },

    "key-finder": {
      metaTitle: "Ücretsiz Online Şarkı Tonu Bulucu (Key Finder) — Majör/Minör, Gam ve Camelot",
      metaDescription:
        "MP3 veya WAV şarkıların müzik tonunu (Majör/Minör), ilgili tonunu, DJ Camelot kodunu, 7 notalı gamını ve 12 nota Chromagram grafiğini tarayıcınızda bulun.",
      h1: "Ücretsiz Online Şarkı Tonu Bulucu (Key Finder)",
      subtitle:
        "Herhangi bir MP3 veya WAV şarkının ana tonunu, ilgili majör/minör tonunu, DJ Camelot kodunu, 7 notalı gamını ve Chromagram grafiğini tarayıcınızda analiz edin.",
      stepsKicker: "01 / Ton ve Gam Analizi",
      stepsHeading: "Şarkının tonunu ve gamını 3 adımda belirleyin",
      steps: [
        {
          title: "MP3 veya WAV dosyasını açın",
          desc: "Tarayıcı 12 yarım tonun enerji dağılımını (Chromagram) cihazınızda anında hesaplar.",
        },
        {
          title: "Ana ton, ilgili ton ve Camelot kodunu görün",
          desc: "En olası ana tonu, ilgili majör/minör tonu ve uyumlu komşu DJ tonlarını tek bakışta inceleyin.",
        },
        {
          title: "7 notalı gamı solo veya Auto-Tune için kullanın",
          desc: "Vurgulanan 7 gam notasını doğaçlama, bas hattı yazımı veya vokal düzeltme ayarlarında kullanın.",
        },
      ],
      table: {
        kicker: "02 / Camelot Çarkı Referansı",
        heading: "Harmonik DJ miksleri için yaygın tonlar ve Camelot kodları",
        columns: ["Müzik tonu (Majör / İlgili Minör)", "Camelot kodu", "Uyumlu komşu tonlar"],
        rows: [
          ["C Major / A Minor (Do Majör / La Minör)", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G Major / E Minor (Sol Majör / Mi Minör)", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D Major / B Minor (Re Majör / Si Minör)", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F Major / D Minor (Fa Majör / Re Minör)", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Eb Major / C Minor (Mi Bemol Majör / Do Minör)", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "Camelot kodu (ör. 8B veya 8A) DJ'ler için ne işe yarar?",
          lead: "İki şarkıyı ton çatışması olmadan pürüzsüzce birbirine mikslemenizi sağlar.",
          body: "Aynı numara, ±1 komşu numara (8B→9B) veya aynı numarada A↔B geçişi (8B↔8A) armonik olarak uyumludur.",
        },
        {
          question: "Neden ilgili tonlar (ör. C Major ve A Minor) birlikte gösterilir?",
          lead: "Çünkü ilgili majör ve minör tonlar birebir aynı 7 gam notasını paylaşır.",
          body: "İkisini birlikte görmek, parçanın parlak (majör) mı yoksa hüzünlü (minör) mü duyulduğunu kulakla doğrulamanızı kolaylaştırır.",
        },
        {
          question: "Bulunan tonu Auto-Tune veya Melodyne'a nasıl girerim?",
          lead: "Eklentinin Key/Scale alanına raporda çıkan kök notayı ve modu (Major veya Minor) seçin.",
          body: "Böylece vokal düzeltme işlemi şarkının 7 gam notasına tam oturur.",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "Ücretsiz Online Akor Bulucu (Chord Detector) — Canlı Piyano ve MIDI Dışa Aktarım",
      metaDescription:
        "MP3 veya WAV şarkılardaki akor yürüyüşünü zaman çizelgesinde canlı algılayın. Piyano tuş diyagramı, yavaşlatma, transpoze ve .mid akor kanalı dışa aktarımıyla.",
      h1: "Ücretsiz Online Akor Bulucu (Chord Detector)",
      subtitle:
        "MP3 ve WAV şarkıların akor yürüyüşünü tarayıcınızda anında çıkarın — canlı piyano tuş diyagramı, yavaşlatma, transpoze, bölüm döngüsü ve .mid akor dışa aktarımı.",
      stepsKicker: "01 / Akor Çıkarımı",
      stepsHeading: "Şarkı akorlarını 3 adımda çıkarın ve pratik yapın",
      steps: [
        {
          title: "MP3 veya WAV şarkınızı bırakın",
          desc: "Yerel DSP motoru zaman çizelgesi boyunca majör ve minör akor geçişlerini, tonu ve BPM'i çıkarır.",
        },
        {
          title: "Piyano diyagramıyla takip edin, yavaşlatın veya transpoze edin",
          desc: "İstediğiniz akor kartına tıklayıp o andan çalın, 0.5×–1.0× hızda çalışın veya ±6 yarım ton transpoze edin.",
        },
        {
          title: "Akor listesini kopyalayın veya .mid olarak indirin",
          desc: "Tek tıkla metin akor şemasını kopyalayın ya da BPM'e senkron .mid akor kanalını DAW'a aktarın.",
        },
      ],
      table: {
        kicker: "02 / Pratik ve Prodüksiyon Araçları",
        heading: "Dahili akor çalışma panelinde neler var?",
        columns: ["Özellik", "Ne işe yarar?", "Kimler için ideal?"],
        rows: [
          ["Canlı piyano tuş diyagramı", "O an çalan akorun 3 sesini (triad) klavyede vurgular", "Piyano ve klavye öğrenenler"],
          ["Hız (0.5×–1.0×) ve bölüm döngüsü", "Hızlı geçişleri yavaşlatıp tek bir akor bloğunu tekrar eder", "Gitarist ve klavyeciler"],
          ["Anlık transpoze (±6 yarım ton)", "Akor etiketlerini ve piyano tuşlarını sesinize göre kaydırır", "Vokalistler ve akustik cover yapanlar"],
          [".mid akor kanalı dışa aktarma", "Akorları şarkı BPM'ine uyumlu standart .mid dosyası yapar", "FL Studio / Ableton prodüktörleri"],
        ],
      },
      faqs: [
        {
          question: "Dışa aktarılan .mid akor dosyasında neler bulunur?",
          lead: "Şarkının zamanlamasına ve BPM değerine senkron standart üçlü (triad) akor kanalı bulunur.",
          body: "DAW'a sürükleyip piyano, pad veya yaylı enstrüman atayarak anında altyapı taslağı oluşturabilirsiniz.",
        },
        {
          question: "Yedili (7th) veya karmaşık caz akorlarını da algılar mı?",
          lead: "Motorumuz en kararlı sonuç için 24 temel majör ve minör üçlü akora odaklanır.",
          body: "7'li, 9'lu veya sus akorları genellikle en yakın temel majör/minör akor olarak gösterilir; temiz akustik kayıtlarda isabet en yüksektir.",
        },
        {
          question: "Transpoze ayarı yalnızca yazıları mı yoksa piyano sesini de mi değiştirir?",
          lead: "Hem akor kartlarındaki etiketler hem piyano tuş diyagramı hem de akor önizleme sesi birlikte transpoze olur.",
          body: "Böylece kapo kullanırken veya vokal tonunu değiştirirken yeni akorları anında duyup görebilirsiniz.",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "Ücretsiz Online MIDI'den MP3'e Dönüştürücü — Tarayıcıda MP3 ve WAV Sentezleme",
      metaDescription:
        "Herhangi bir .mid dosyasını doğrudan tarayıcınızda 128 kbps MP3 ve kayıpsız WAV ses dosyasına dönüştürün. Sunucuya yükleme yok, %100 ücretsiz.",
      h1: "Ücretsiz Online MIDI'den MP3'e Dönüştürücü",
      subtitle:
        "Herhangi bir .mid veya .midi dosyasını doğrudan tarayıcınızda 128 kbps MP3 ve sıkıştırılmamış WAV ses dosyasına dönüştürün — sunucuya yükleme yok.",
      stepsKicker: "01 / Yerel Sentezleme",
      stepsHeading: "MIDI'yi 3 adımda çalınabilir MP3 ve WAV'a çevirin",
      steps: [
        {
          title: ".mid dosyanızı bırakın",
          desc: "Tarayıcı tüm nota zamanlamalarını, sürelerini ve tuş şiddetini cihazınızda okur.",
        },
        {
          title: "Yerel piyano sentezleyici ve LAME MP3 kodlayıcı çalışır",
          desc: "Notalar tarayıcı içinde sese çevrilir ve aynı anda hem 128 kbps MP3 hem de kayıpsız WAV hazırlanır.",
        },
        {
          title: "Dinleyin ve .mp3 veya .wav indirin",
          desc: "Telefon, WhatsApp, araç ses sistemi veya video editörlerinde hemen kullanabileceğiniz ses dosyasını indirin.",
        },
      ],
      table: {
        kicker: "02 / Çıktı Formatı Seçimi",
        heading: "MP3 mü yoksa WAV mı indirmeliyim?",
        columns: ["Format", "Dosya boyutu ve uyumluluk", "En uygun kullanım"],
        rows: [
          ["MP3 (128 kbps)", "Küçük boyutlu, her telefon ve oynatıcıda çalışır", "WhatsApp, e-posta, hızlı demo paylaşımı"],
          ["WAV (PCM)", "Sıkıştırılmamış, kayıpsız ses", "DAW projesi, video kurgu veya ek mastering"],
        ],
      },
      faqs: [
        {
          question: "Çıkan MP3 dosyası neden piyano sesiyle render ediliyor?",
          lead: "Yüzlerce MB'lık ses bankası indirmeden saniyeler içinde dönüşüm sağlamak için hafif piyano sentezleyici kullanıyoruz.",
          body: "Orkestra, gitar veya özel synth sesleri istiyorsanız .mid dosyasını bir DAW içinde sanal enstrümanlarla açabilirsiniz.",
        },
        {
          question: "Oluşturduğum MP3 dosyasına şarkı adı, sanatçı ve kapak resmi ekleyebilir miyim?",
          lead: "Evet, \"MP3 Etiket Düzenleyici\" aracımızla sesi yeniden kodlamadan ID3v2 etiketi ve kapak ekleyebilirsiniz.",
          body: "Tamamen ücretsizdir ve aynı şekilde tarayıcıda yerel çalışır.",
        },
        {
          question: "MIDI dosyam dönüşüm sırasında sunucuya gönderiliyor mu?",
          lead: "Hayır, hem ses sentezleme hem de LAME MP3 kodlama %100 tarayıcınızda yapılır.",
          body: "Besteleriniz ve projeleriniz tamamen gizli kalır.",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "Ücretsiz Online MIDI'den Notaya Dönüştürücü — Piyano Notası PDF, SVG ve MusicXML",
      metaDescription:
        "Herhangi bir .mid dosyasını canlı takip imleçli interaktif piyano notasına (Sol ve Fa anahtarı) dönüştürün. Nota isimleri, temiz PDF yazdırma, SVG ve MusicXML.",
      h1: "Ücretsiz Online MIDI'den Notaya Dönüştürücü",
      subtitle:
        ".mid dosyalarını canlı oynatma imleçli interaktif piyano notasına çevirin — nota isimleri (C D E / Do Re Mi), yavaşlatma, transpoze, temiz PDF, SVG ve MusicXML.",
      stepsKicker: "01 / Nota Oluşturma",
      stepsHeading: "MIDI'yi 3 adımda interaktif notaya ve PDF'e çevirin",
      steps: [
        {
          title: ".mid veya .midi dosyanızı açın",
          desc: "Sistem notaları Orta Do (C4) noktasından otomatik olarak sağ el (Sol anahtarı) ve sol ele (Fa anahtarı) ayırır.",
        },
        {
          title: "Nota isimlerini açın ve canlı imleçle dinleyin",
          desc: "C D E veya Do Re Mi etiketlerini açın, tek el veya iki el görünümünü seçin, 0.5× yavaşlatarak takip edin.",
        },
        {
          title: "Temiz PDF yazdırın veya MusicXML / SVG indirin",
          desc: "Başlığı düzenleyip sayfa taşması olmadan PDF kaydedin, vektör .svg veya MuseScore için .musicxml indirin.",
        },
      ],
      table: {
        kicker: "02 / Dışa Aktarım Seçenekleri",
        heading: "PDF Yazdırma, Vektör SVG ve MusicXML farkları",
        columns: ["Dışa aktarım türü", "Düzenlenebilir mi?", "En uygun kullanım"],
        rows: [
          ["Yazdır / PDF Kaydet", "Baskıya hazır temiz sayfa düzeni", "Piyano öğrencileri, öğretmenler ve tablet/kâğıt okuma"],
          ["MusicXML (.musicxml)", "%100 düzenlenebilir (nota, parmak numarası, söz)", "MuseScore, Sibelius, Finale ve Dorico kullanıcıları"],
          ["Vektör SVG (.svg)", "Her boyutta keskin vektör çizim", "Sunumlara, bloglara veya ders notlarına yerleştirme"],
        ],
      },
      faqs: [
        {
          question: "İndirdiğim MusicXML dosyası hangi nota programlarında açılır?",
          lead: "Tüm profesyonel nota yazım yazılımlarıyla uyumludur.",
          body: "MuseScore (ücretsiz), Dorico, Sibelius, Finale ve Guitar Pro içinde açıp parmak numarası veya nüans ekleyebilirsiniz.",
        },
        {
          question: "Bir MP3 şarkıyı doğrudan piyano notasına çevirebilir miyim?",
          lead: "Evet, 2 ücretsiz adımda: önce ana sayfada MP3'ü MIDI'ye çevirin, sonra .mid dosyasını buraya bırakın.",
          body: "Her iki adım da kayıt gerektirmeden doğrudan tarayıcınızda çalışır.",
        },
        {
          question: "Yeni başlayanlar için notaların yanında Do Re Mi gösterebilir miyim?",
          lead: "Evet, üst araç çubuğundaki \"Nota adları\" ayarını \"C D E\" veya \"Do Re\" yapmanız yeterlidir.",
          body: "Nota adları hem ekranda hem de PDF çıktısında her notanın yanında görünür.",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "Ücretsiz Online MP3'ten Notaya Dönüştürücü — Piyano Notası PDF, MusicXML ve MIDI",
      metaDescription:
        "MP3, WAV, M4A veya mikrofon kayıtlarını tarayıcıda yerel yapay zekâyla doğrudan interaktif piyano notasına çevirin. %100 ücretsiz, kayıt yok, PDF, MusicXML ve MIDI.",
      h1: "Ücretsiz Online MP3'ten Notaya Dönüştürücü",
      subtitle:
        "MP3, WAV veya mikrofon kaydınızı doğrudan canlı imleçli interaktif piyano notasına (Sol ve Fa anahtarı) dönüştürün — nota adları, temiz PDF, MusicXML, SVG ve .mid.",
      stepsKicker: "01 / Sesten Notaya",
      stepsHeading: "MP3'ü 3 adımda yazdırılabilir notaya çevirin",
      steps: [
        {
          title: "MP3 / WAV seçin veya mikrofonla kaydedin",
          desc: "Yerel bir ses dosyası açın ya da melodi mırıldanın, ardından en net 15–120 saniyelik bölümü kırpın.",
        },
        {
          title: "Hassasiyet ve porte düzenini seçin",
          desc: "Temiz, Dengeli veya Detaylı modunu ve Çift El (Sol + Fa), sadece Sol veya sadece Fa anahtarını belirleyin.",
        },
        {
          title: "Canlı takip edin ve PDF / MusicXML / MIDI indirin",
          desc: "Do Re veya C D E nota adlarını açın; tek tıkla temiz PDF yazdırın veya .musicxml, .svg ve .mid indirin.",
        },
      ],
      table: {
        kicker: "02 / Enstrümana Göre Önerilen Ayarlar",
        heading: "Temiz MP3'ten notaya sonuçları için en iyi ayarlar",
        columns: ["Ses kaynağı", "Önerilen ayar", "Neden daha temiz sonuç verir?"],
        rows: [
          ["Solo piyano / klavye", "Dengeli + Çift El (Sol ve Fa)", "Orta Do (C4) noktasından sağ ve sol eli otomatik ayırır"],
          ["Vokal, flüt, keman", "Temiz + sadece Sol Anahtarı", "Bas parazitlerini filtreleyip net tek melodi çıkarır"],
          ["Bas gitar / çello", "Temiz + sadece Fa Anahtarı", "Gereksiz ek çizgiler olmadan bas bölgesine odaklanır"],
          ["Tam grup miksi (MP3)", "15–60 sn nakarat kırp + Temiz mod", "Yoğun davul girişlerini atlamak veya piyano/vokal stem kullanmak en okunaklı notayı verir"],
        ],
      },
      faqs: [
        {
          question: "MP3'ü kayıt olmadan ücretsiz olarak yazdırılabilir piyano notası PDF'e çevirebilir miyim?",
          lead: "Evet — %100 ücretsiz, hesap gerektirmez ve 15 saniye sonra dışa aktarımı kilitlemez.",
          body: "Tarayıcı içi yerel yapay zekâmız seçtiğiniz bölümü notaya çevirir ve temiz PDF yazdırma, MusicXML, SVG ve .mid indirmeyi anında açar.",
        },
        {
          question: "Notaya çevirmeden önce 15–120 saniye kırpmak neden önemlidir?",
          lead: "Odaklı kısa bölümler çok daha hızlı işlenir ve gereksiz notalar olmadan okunaklı bir sayfa oluşturur.",
          body: "Davullu girişleri atlamak portede hayalet notaları azaltır.",
        },
        {
          question: "Yeni başlayanlar için Do Re Mi nota adlarını gösterebilir miyim?",
          lead: "Evet, notanın üzerindeki araç çubuğunda \"Nota adları\" seçeneğini \"Do Re\" veya \"C D E\" yapın.",
          body: "Nota adları ekranda her notanın yanında görünür ve PDF çıktısında da korunur.",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "Ücretsiz Online Piyanodan MIDI'ye Dönüştürücü — Synthesia İçin 2 Kanal Ayrımı",
      metaDescription:
        "Solo piyano MP3, WAV, M4A veya mikrofon kayıtlarını Synthesia ve DAW için 2 kanallı (sağ/sol el) MIDI'ye (.mid) çevirin. %100 ücretsiz, tarayıcıda yerel.",
      h1: "Ücretsiz Online Piyanodan MIDI'ye Dönüştürücü",
      subtitle:
        "Piyano kayıtlarını Synthesia için 2 kanallı (Sağ El / Sol El) MIDI'ye (.mid) dönüştürün — iki renkli Piano Roll, ayarlanabilir el ayrımı (G3/C4/E4) ve tek el dinleme ile.",
      stepsKicker: "01 / Piyano 2 Kanallı Çıkarım",
      stepsHeading: "Piyano sesini 3 adımda Synthesia uyumlu 2 kanallı MIDI'ye çevirin",
      steps: [
        {
          title: "Piyano kaydı seçin veya mikrofonla kaydedin",
          desc: "Solo piyano MP3, WAV veya M4A dosyasını bırakın ve istediğiniz bölümü dalga formunda kırpın.",
        },
        {
          title: "El ayrımını ayarlayın ve tek tek dinleyin",
          desc: "Sağ el turuncu, sol el mavi: G3, C4 veya E4 ayrım noktasını anlık değiştirip 0.5×–1× hızda dinleyin.",
        },
        {
          title: "Synthesia veya DAW için 2 kanallı .mid indirin",
          desc: "Synthesia, MuseScore, FL Studio ve Logic Pro ile tam uyumlu 2 kanallı standart .mid dosyasını indirin.",
        },
      ],
      table: {
        kicker: "02 / 2 Kanallı vs Tek Kanallı MIDI",
        heading: "Piyano pratiği ve Synthesia için neden 2 kanallı MIDI?",
        columns: ["Özellik", "2 Kanallı Piyano MIDI (burada)", "Standart Tek Kanal MIDI"],
        rows: [
          ["Synthesia düşen notalar", "Sağ El (Kanal 1) ve Sol Eli (Kanal 2) otomatik ayrı renklendirir", "Tüm notalar tek renkte görünür"],
          ["El ayrım noktası", "Yapay zekâyı tekrar çalıştırmadan G3, C4 veya E4 değiştirilebilir", "El ayrımı yok"],
          ["Tek el solo dinleme", "Yalnızca sağ veya sol eli 0.5×–1× hızda dinleyin", "Sadece tüm notalar birlikte çalar"],
          ["88 tuş aralığı ve tuş şiddeti", "A0–C8 piyano aralığına filtrelenir ve velocity korunur", "Genel enstrüman aralığı"],
        ],
      },
      faqs: [
        {
          question: "İndirdiğim 2 kanallı .mid dosyası Synthesia'da sağ ve sol eli otomatik ayırır mı?",
          lead: "Evet — Piano Right Hand ve Piano Left Hand olarak iki ayrı MIDI kanalı yazılır.",
          body: "Synthesia, Flowkey ve MuseScore bu iki kanalı otomatik farklı renklerle göstererek tek el çalışmanızı kolaylaştırır.",
        },
        {
          question: "El ayrım noktasını (G3, C4 veya E4) nasıl seçmeliyim?",
          lead: "Orta Do (C4) ile başlayıp iki renkli Piano Roll'a bakarak parçaya göre anında ayarlayın.",
          body: "Seçimi değiştirmek renkleri ve dışa aktarım kanallarını yeniden analiz etmeden anında günceller.",
        },
        {
          question: "Piyano tuş şiddeti (velocity) korunuyor mu?",
          lead: "Evet, algılanan her notanın tuş şiddeti ve süresi korunur.",
          body: "Yumuşak eşlikler ve vurgulu melodiler Synthesia veya DAW'da doğal dinamiklerini korur.",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "Ücretsiz Online Vokal ve Mırıldanmadan MIDI'ye — Monofonik Temizleme",
      metaDescription:
        "Şarkı söyleme, mırıldanma, akapella veya M4A sesli notlarını tarayıcıda temiz monofonik MIDI'ye (.mid) çevirin. Nefes filtresi, vokal aralığı ve ±12 transpoze.",
      h1: "Ücretsiz Online Vokalden MIDI'ye Dönüştürücü",
      subtitle:
        "Mikrofona mırıldanın veya M4A sesli not bırakın — monofonik kilitleme, nefes filtresi, vokal aralığı ve ±12 transpoze ile temiz .mid melodisi çıkarın.",
      stepsKicker: "01 / Vokalden MIDI'ye",
      stepsHeading: "Vokal veya mırıldanmayı 3 adımda temiz MIDI'ye çevirin",
      steps: [
        {
          title: "Sesinizi kaydedin veya M4A sesli not seçin",
          desc: "Tarayıcı mikrofonuna mırıldanın ya da MP3, WAV, M4A vokal dosyasını bırakıp istediğiniz bölümü kırpın.",
        },
        {
          title: "Monofonik kilidi, nefes filtresini ve transpozeyi ayarlayın",
          desc: "80/140ms nefes parazitlerini ve armonik hayalet notaları anında temizleyin, ±12 yarım ton transpoze edin.",
        },
        {
          title: "Dinleyin ve DAW için .mid indirin",
          desc: "Temiz melodi .mid dosyasını FL Studio, Ableton Live, Logic Pro veya GarageBand içine sürükleyin.",
        },
      ],
      table: {
        kicker: "02 / Monofonik Vokal MIDI vs Standart Dönüştürme",
        heading: "Vokal ve mırıldanmada monofonik temizleme neden daha iyi sonuç verir?",
        columns: ["Özellik", "Vokalden MIDI'ye (burada)", "Standart polifonik dönüştürücü"],
        rows: [
          ["Monofonik kilit", "Her anda yalnızca en güçlü ana melodi notasını tutar", "Vokal armoniklerinden yanlış akorlar üretebilir"],
          ["Nefes filtresi (80/140ms)", "Nefes ve ünsüzlerden kaynaklı kısa parazitleri siler", "Cümle başlarında gereksiz noktalar bırakır"],
          ["Erkek / Kadın aralığı", "E2–G4, F3–C6 veya E2–C6 aralığına filtreler", "Oda uğultusunu da nota sanabilir"],
          ["Anlık transpoze (±12)", "İndirmeden önce tonu veya oktavı kaydırın", "DAW içinde elle düzeltme gerekir"],
        ],
      },
      faqs: [
        {
          question: "Enstrüman çalmadan sadece mikrofona mırıldanarak MIDI üretebilir miyim?",
          lead: "Evet — Kaydı Başlat'a tıklayıp melodinizi mırıldanmanız saniyeler içinde standart .mid üretir.",
          body: "MIDI klavyesi olmayan besteciler ve prodüktörler için idealdir.",
        },
        {
          question: "Monofonik kilit ve nefes filtresi ne işe yarar?",
          lead: "Nefes seslerinden ve vokal armoniklerinden doğan hayalet notaları yeniden analiz etmeden anında temizler.",
          body: "Piano Roll üzerinde temizliği canlı görüp hemen indirebilirsiniz.",
        },
        {
          question: "iPhone Sesli Notlar (.m4a) dosyaları destekleniyor mu?",
          lead: "Evet — .m4a, .mp3 ve .wav dosyaları %100 tarayıcınızda yerel olarak işlenir.",
          body: "Yayınlanmamış vokal demolarınız asla sunucuya yüklenmez.",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "Ücretsiz Online M4A'dan MIDI'ye Dönüştürücü — iPhone Sesli Notlar .mid'e",
      metaDescription:
        "M4A (AAC) dosyalarını ve iPhone Sesli Notlar kayıtlarını MP3'e çevirmeden doğrudan tarayıcınızda MIDI (.mid) notalarına dönüştürün. %100 ücretsiz.",
      h1: "Ücretsiz Online M4A'dan MIDI'ye Dönüştürücü",
      subtitle:
        "iPhone Sesli Notlar ve M4A (AAC) kayıtlarınızı MP3'e çevirmeden doğrudan tarayıcınızda .mid notalarına dönüştürün — dalga formu kırpıcı ve Piano Roll ile.",
      ctaLabel: "M4A / Sesli Not Seç",
      stepsKicker: "01 / Sesli Nottan MIDI'ye",
      stepsHeading: "M4A ve iPhone Sesli Notlarını 3 adımda MIDI'ye çevirin",
      steps: [
        {
          title: "M4A veya iPhone Sesli Notunuzu açın",
          desc: "iPhone Sesli Notlar'da Paylaş → Dosyalara Kaydet (veya AirDrop) ile .m4a dosyasını doğrudan buraya bırakın.",
        },
        {
          title: "Başlangıç gürültüsünü kırpın ve hassasiyeti seçin",
          desc: "Telefon tutma seslerini dalga formundan kırpın; Temiz, Dengeli veya Detaylı modunu seçin.",
        },
        {
          title: "Piano Roll'da dinleyin ve .mid indirin",
          desc: "Standart .mid dosyasını doğrudan GarageBand, Logic Pro, Ableton Live veya FL Studio'ya aktarın.",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "M4A'yı doğrudan MIDI'ye çevirmek neden önce MP3 yapmaktan daha iyidir?",
        columns: ["Format", "Tipik kaynaklar", "MIDI çıkarımı notu"],
        rows: [
          ["M4A / AAC (.m4a)", "iPhone Sesli Notlar, Android kayıtları, Apple dışa aktarımları", "Tarayıcıda yerel çözülür; ikinci kez kayıplı sıkıştırma oluşmaz"],
          ["MP3 (.mp3)", "Şarkılar, altyapılar, demolar", "Yaygın destekli, aynı bit hızında AAC'den biraz daha az verimli"],
          ["WAV (.wav)", "Stüdyo stem'leri ve sıkıştırılmamış PCM", "Karmaşık çok sesli piyano için en yüksek nota netliği"],
        ],
      },
      faqs: [
        {
          question: "iPhone Sesli Notlar (.m4a) kaydımı nasıl MIDI yapabilirim?",
          lead: "iPhone'da Paylaş → Dosyalara Kaydet (veya AirDrop) yapıp .m4a dosyasını bu sayfaya bırakın.",
          body: "İstediğiniz bölümü kırpıp saniyeler içinde standart .mid dosyanızı indirin.",
        },
        {
          question: "M4A dosyasını önce MP3 veya WAV'a çevirmem gerekir mi?",
          lead: "Hayır — tarayıcınız M4A (AAC) sesini doğrudan cihazınızda yerel olarak çözer.",
          body: "Ara MP3 dönüşümünü atlamak hem hız kazandırır hem de nota kalitesini korur.",
        },
        {
          question: "İndirdiğim .mid dosyası GarageBand ve Logic Pro'da açılır mı?",
          lead: "Evet, Mac, iPad ve Windows'taki tüm DAW'larla uyumlu standart SMF (.mid) dosyası üretilir.",
          body: "Herhangi bir sanal enstrüman kanalına sürükleyip düzenleyebilirsiniz.",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "Ücretsiz Online MP3 Etiket Düzenleyici — Kayıpsız ID3v2 ve Albüm Kapağı",
      metaDescription:
        "MP3 dosyalarının şarkı adı, sanatçı, albüm, yıl, tür, yorum ve albüm kapağını tarayıcınızda ücretsiz düzenleyin. Sesi yeniden kodlamadan kayıpsız ID3v2.3 kaydı.",
      h1: "Ücretsiz Online MP3 Etiket Düzenleyici",
      subtitle:
        "MP3 şarkı adı, sanatçı, albüm, tür ve albüm kapağını doğrudan tarayıcınızda düzenleyin — %100 kayıpsız ses kalitesi, sunucuya yükleme yok.",
      stepsKicker: "01 / Etiket Düzenleme",
      stepsHeading: "MP3 bilgilerini ve kapağını 3 adımda kayıpsız düzenleyin",
      steps: [
        {
          title: "MP3 dosyanızı bırakın",
          desc: "Mevcut ID3v2.3, ID3v2.4 veya ID3v1 etiketleri ve gömülü albüm kapağı cihazınızda anında okunur.",
        },
        {
          title: "Bilgileri ve albüm kapağını güncelleyin",
          desc: "Başlık, sanatçı, albüm, yıl, parça no, tür, yorum girin ve JPG, PNG veya WebP kapak resmi seçin.",
        },
        {
          title: "Kaydedin ve orijinal kalitede .mp3 indirin",
          desc: "Yalnızca ID3v2.3 başlığı güncellenir; orijinal MP3 ses kareleri tek bir bit kaybı olmadan kopyalanır.",
        },
      ],
      table: {
        kicker: "02 / Desteklenen ID3v2.3 Alanları",
        heading: "Düzenlenebilir MP3 meta verileri ve ID3v2 kareleri",
        columns: ["Alan", "ID3v2 karesi", "Oynatıcılarda görünüm"],
        rows: [
          ["Şarkı adı", "TIT2", "Apple Music, Windows, Android, iOS ve araç multimedya"],
          ["Sanatçı / Albüm sanatçısı", "TPE1 / TPE2", "Sanatçı listeleme ve derleme albüm gruplama"],
          ["Albüm / Yıl / Parça no", "TALB / TYER / TRCK", "Albüm sırası (ör. 1/12) ve yayın yılı"],
          ["Tür / Yorum", "TCON / COMM", "Müzik türü veya BPM, ton ve yapım notları"],
          ["Albüm kapağı", "APIC", "MP3 başlığına gömülü kare JPG/PNG kapak görseli"],
        ],
      },
      faqs: [
        {
          question: "MP3 etiketini değiştirmek ses kalitesini düşürür mü?",
          lead: "Hayır, ID3v2 düzenleme işlemi sesi yeniden sıkıştırmaz (%100 kayıpsız).",
          body: "Yalnızca dosyanın başındaki meta veri bloğu güncellenir; orijinal MP3 ses verisi aynen korunur.",
        },
        {
          question: "Türkçe karakterler (ğ, ü, ş, ı, ö, ç) Windows ve araç ses sisteminde düzgün görünür mü?",
          lead: "Evet, en geniş uyumluluğa sahip ID3v2.3 + Unicode UTF-16 standardıyla kaydediyoruz.",
          body: "Türkçe harfler Windows, macOS, Android, iOS, VLC ve araç ekranlarında bozulmadan görünür.",
        },
        {
          question: "Albüm kapağı için en ideal görsel boyutu nedir?",
          lead: "500×500 ile 1000×1000 piksel arası kare JPG veya PNG görseller önerilir.",
          body: "WebP görsel seçerseniz tarayıcı otomatik olarak uyumlu JPEG formatına çevirip MP3'e gömer.",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "MP3toMIDI.cc Hakkında — Ücretsiz Yerel Ses ve MIDI Araçları",
      metaDescription:
        "Tarayıcıda %100 yerel çalışan 10 ücretsiz ses ve MIDI aracı sunan MP3toMIDI.cc ve açık kaynak katkıları hakkında bilgi edinin.",
      kicker: "Hakkımızda",
      h1: "MP3toMIDI.cc Hakkında",
      intro:
        "MP3toMIDI.cc, müzisyenler, bağımsız prodüktörler, müzik öğretmenleri ve öğrenciler için geliştirilmiş, gizlilik odaklı %100 ücretsiz bir tarayıcı ses ve MIDI araç setidir.",
      sections: [
        {
          heading: "Neden %100 tarayıcı içi işleme?",
          body: "Bekleme kuyruklarını, gizli ücretleri ve ses dosyalarının harici sunuculara yüklenmesini ortadan kaldırmak için 10 aracın tamamı doğrudan tarayıcınızda çalışacak şekilde tasarlanmıştır.",
        },
        {
          heading: "Açık kaynak teşekkürleri",
          body: "Sesten MIDI'ye dönüştürmede @spotify/basic-pitch (Apache-2.0), MIDI okuma ve sentezlemede @tonejs/midi ve Tone.js (MIT), yerel MP3 kodlamada @breezystack/lamejs (LGPL-3.0) kullanılmaktadır.",
        },
      ],
      contactPrompt: "Geri bildirim, hata bildirimi veya iş birliği için:",
    },
    privacy: {
      metaTitle: "Gizlilik Politikası — MP3toMIDI.cc",
      metaDescription:
        "MP3toMIDI.cc gizlilik politikası: tüm ses, MIDI ve görsel dosyaları sunucuya yüklenmeden doğrudan tarayıcınızda işlenir.",
      kicker: "Gizlilik",
      h1: "Gizlilik Politikası",
      updatedLabel: "Son güncelleme: 2026",
      sections: [
        {
          heading: "1. Sunucuya dosya yüklenmez",
          body: "Tüm dönüştürme ve analiz araçları yalnızca tarayıcınızın belleğinde çalışır. MP3, WAV, MIDI, mikrofon kayıtları veya kapak görselleri sunucularımıza gönderilmez ve saklanmaz.",
        },
        {
          heading: "2. İsteğe bağlı analiz çerezleri",
          body: "Google Analytics 4, Microsoft Clarity ve Ahrefs Analytics yalnızca çerez bildiriminde \"Kabul Et\" seçeneğini onaylarsanız yüklenir. \"Yalnızca Gerekli\" seçilirse hiçbir analiz betiği çalışmaz.",
        },
      ],
      contactPrompt: "Gizlilikle ilgili sorularınız için:",
    },
    "cookie-policy": {
      metaTitle: "Çerez Politikası — MP3toMIDI.cc",
      metaDescription:
        "MP3toMIDI.cc üzerinde kullanılan zorunlu yerel depolama ve isteğe bağlı analiz çerezleri hakkında bilgilendirme.",
      kicker: "Çerezler",
      h1: "Çerez Politikası",
      sections: [
        {
          heading: "1. Zorunlu yerel depolama",
          body: "Çerez tercihinizi hatırlamak ve bildirimi tekrar tekrar göstermemek için tarayıcının localStorage alanı kullanılır. Kullanıcı hesabı bulunmadığından oturum çerezi kullanılmaz.",
        },
        {
          heading: "2. İsteğe bağlı istatistik çerezleri",
          body: "Yalnızca \"Kabul Et\" onayı verdiğinizde araçların performansını ve kararlılığını iyileştirmek amacıyla etkinleştirilir.",
        },
      ],
      contactPrompt: "Çerezlerle ilgili sorularınız için:",
    },
    terms: {
      metaTitle: "Kullanım Koşulları — MP3toMIDI.cc",
      metaDescription:
        "MP3toMIDI.cc kullanım koşulları: yerel işleme, telif hakkı sorumluluğu ve otomatik analiz doğruluğu sınırları.",
      kicker: "Koşullar",
      h1: "Kullanım Koşulları",
      sections: [
        {
          heading: "1. Telif hakkı ve yasal kullanım",
          body: "MP3toMIDI.cc araçlarında işlediğiniz ses, MIDI veya görsel dosyalar üzerinde gerekli haklara veya izne sahip olduğunuzu beyan edersiniz. Ticari bir eseri MIDI'ye çevirmek, orijinal eserin telif haklarını devretmez.",
        },
        {
          heading: "2. \"Olduğu gibi\" hizmet",
          body: "Tüm araçlar ücretsiz ve olduğu gibi sunulur. Otomatik çıkarım sonuçları (nota, BPM, ton ve akor) karmaşık mikslerde yaklaşık değerler verebilir ve yaratıcı çalışma/pratik desteği amaçlıdır.",
        },
      ],
      contactPrompt: "Hukuki veya telif hakkı bildirimleri için:",
    },
    contact: {
      metaTitle: "İletişim ve Telif Hakkı — MP3toMIDI.cc",
      metaDescription:
        "Hata bildirimi, özellik önerisi veya telif hakkı bildirimleri için MP3toMIDI.cc ekibiyle iletişime geçin.",
      kicker: "İletişim ve Destek",
      h1: "İletişim ve Telif Hakkı",
      intro:
        "Tarayıcı uyumluluk sorunu bildirmek, yeni özellik önermek veya telif hakkı bildirimi iletmek için aşağıdaki resmi e-posta adresinden bize ulaşabilirsiniz.",
      sections: [
        {
          heading: "Dosya barındırmama bildirimi",
          body: "MP3toMIDI.cc yalnızca istemci tarafında çalışan ses ve MIDI araçları sunar; kullanıcı dosyalarını veya dijital yayın platformlarına ait telifli içerikleri barındırmaz, depolamaz veya dağıtmaz.",
        },
      ],
      contactPrompt: "Resmi iletişim e-postası:",
    },
  },
};
