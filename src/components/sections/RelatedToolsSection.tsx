import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { getUiCopy } from "@/i18n/ui";

interface ToolItem {
  slug: string;
  href: string;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
  cta: Record<Locale, string>;
}

const ALL_TOOLS: ToolItem[] = [
  {
    slug: "mp3-to-midi",
    href: "/",
    title: { en: "MP3 to MIDI", zh: "MP3 转 MIDI", "zh-TW": "MP3 轉 MIDI", fr: "MP3 en MIDI", de: "MP3 zu MIDI", es: "MP3 a MIDI", ja: "MP3→MIDI 変換", ko: "MP3→MIDI 변환", pt: "MP3 para MIDI", ru: "MP3 в MIDI", it: "MP3 in MIDI", id: "MP3 ke MIDI", vi: "MP3 sang MIDI", th: "MP3 เป็น MIDI", tr: "MP3'ten MIDI'ye" },
    desc: {
      en: "Convert MP3 recordings into playable MIDI notes with trimming and Piano Roll preview.",
      zh: "浏览器本地将 MP3 音频转为标准 MIDI 音符，支持裁剪与钢琴卷帘预览。",
      "zh-TW": "瀏覽器本機將 MP3 音訊轉為標準 MIDI 音符，支援裁切與鋼琴捲簾預覽。",
      fr: "Convertissez vos MP3 en notes MIDI jouables avec découpe et aperçu Piano Roll.",
      de: "MP3 lokal in MIDI-Noten umwandeln mit Trimmer und Piano-Roll-Vorschau.",
      es: "Convierte MP3 a notas MIDI con recorte y vista previa en Piano Roll.",
      ja: "MP3 をブラウザ内で標準 MIDI 音符へ変換。トリミング＆ピアノロール対応。",
      ko: "MP3 오디오를 브라우저에서 표준 MIDI 음표로 변환하며 자르기 및 피아노 롤을 지원합니다.",
      pt: "Converta MP3 em notas MIDI com cortador de trecho e prévia no Piano Roll.",
      ru: "Конвертируйте MP3 в ноты MIDI локально с обрезкой и просмотром в Piano Roll.",
      it: "Converti MP3 in note MIDI localmente con ritaglio e anteprima sul Piano Roll.",
      id: "Ubah MP3 menjadi not MIDI secara lokal dengan pemotong audio dan Piano Roll.",
      vi: "Chuyển MP3 thành nốt MIDI cục bộ, hỗ trợ cắt đoạn và xem trước Piano Roll.",
      th: "แปลงไฟล์ MP3 เป็นโน้ต MIDI บนเบราว์เซอร์ พร้อมตัดช่วงและพรีวิวเปียโนโรล",
      tr: "MP3 kayıtlarını kırpma ve Piano Roll önizlemesiyle tarayıcıda yerel olarak MIDI'ye çevirin.",
    },
    cta: { en: "Open MP3 to MIDI →", zh: "打开 MP3 转 MIDI →", "zh-TW": "開啟 MP3 轉 MIDI →", fr: "Ouvrir MP3 en MIDI →", de: "MP3 zu MIDI öffnen →", es: "Abrir MP3 a MIDI →", ja: "MP3→MIDI を開く →", ko: "MP3→MIDI 열기 →", pt: "Abrir MP3 para MIDI →", ru: "Открыть MP3 в MIDI →", it: "Apri MP3 in MIDI →", id: "Buka MP3 ke MIDI →", vi: "Mở MP3 sang MIDI →", th: "เปิด MP3 เป็น MIDI →", tr: "MP3'ten MIDI'ye Aç →" },
  },
  {
    slug: "wav-to-midi",
    href: "/wav-to-midi",
    title: { en: "WAV to MIDI", zh: "WAV 转 MIDI", "zh-TW": "WAV 轉 MIDI", fr: "WAV en MIDI", de: "WAV zu MIDI", es: "WAV a MIDI", ja: "WAV→MIDI 変換", ko: "WAV→MIDI 변환", pt: "WAV para MIDI", ru: "WAV в MIDI", it: "WAV in MIDI", id: "WAV ke MIDI", vi: "WAV sang MIDI", th: "WAV เป็น MIDI", tr: "WAV'dan MIDI'ye" },
    desc: {
      en: "Convert uncompressed WAV (PCM) recordings to playable .mid notes directly in your browser.",
      zh: "将无损 PCM WAV 录音直接在本地转为可编辑的 .mid 音符文件。",
      "zh-TW": "將無損 PCM WAV 錄音直接在本機轉為可編輯的 .mid 音符檔案。",
      fr: "Convertissez vos WAV PCM sans perte en notes .mid directement dans votre navigateur.",
      de: "Unkomprimierte PCM-WAV-Dateien direkt im Browser in .mid umwandeln.",
      es: "Convierte grabaciones WAV PCM sin pérdida a .mid en tu navegador.",
      ja: "非圧縮 PCM WAV 録音をブラウザ内でローカルに .mid へ変換します。",
      ko: "비압축 PCM WAV 녹음 파일을 브라우저에서 바로 편집 가능한 .mid 음표로 변환합니다.",
      pt: "Converta gravações WAV PCM sem perda em notas .mid direto no navegador.",
      ru: "Переводите несжатый PCM WAV в редактируемые ноты .mid прямо в браузере.",
      it: "Converti registrazioni WAV PCM senza perdita in note .mid nel browser.",
      id: "Ubah rekaman WAV PCM tanpa kompresi ke not .mid langsung di browser.",
      vi: "Chuyển bản thu WAV PCM không nén sang nốt .mid ngay trên trình duyệt.",
      th: "แปลงไฟล์ WAV PCM ไม่บีบอัดเป็นโน้ต .mid บนเบราว์เซอร์ได้ทันที",
      tr: "Sıkıştırılmamış PCM WAV kayıtlarını doğrudan tarayıcınızda .mid notalarına dönüştürün.",
    },
    cta: { en: "Open WAV to MIDI →", zh: "打开 WAV 转 MIDI →", "zh-TW": "開啟 WAV 轉 MIDI →", fr: "Ouvrir WAV en MIDI →", de: "WAV zu MIDI öffnen →", es: "Abrir WAV a MIDI →", ja: "WAV→MIDI を開く →", ko: "WAV→MIDI 열기 →", pt: "Abrir WAV para MIDI →", ru: "Открыть WAV в MIDI →", it: "Apri WAV in MIDI →", id: "Buka WAV ke MIDI →", vi: "Mở WAV sang MIDI →", th: "เปิด WAV เป็น MIDI →", tr: "WAV'dan MIDI'ye Aç →" },
  },
  {
    slug: "m4a-to-midi",
    href: "/m4a-to-midi",
    title: { en: "M4A to MIDI", zh: "M4A 转 MIDI", "zh-TW": "M4A 轉 MIDI", fr: "M4A en MIDI", de: "M4A zu MIDI", es: "M4A a MIDI", ja: "M4A→MIDI 変換", ko: "M4A→MIDI 변환", pt: "M4A para MIDI", ru: "M4A в MIDI", it: "M4A in MIDI", id: "M4A ke MIDI", vi: "M4A sang MIDI", th: "M4A เป็น MIDI", tr: "M4A'dan MIDI'ye" },
    desc: {
      en: "Convert iPhone Voice Memos and M4A (AAC) recordings directly into playable .mid notes in your browser.",
      zh: "免先转 MP3，直接在浏览器本地将 iPhone 语音备忘录与 M4A (AAC) 录音转为 .mid 音符。",
      "zh-TW": "免先轉 MP3，直接在瀏覽器本機將 iPhone 語音備忘錄與 M4A (AAC) 錄音轉為 .mid 音符。",
      fr: "Convertissez vos mémos vocaux iPhone et fichiers M4A (AAC) directement en notes .mid dans le navigateur.",
      de: "iPhone-Sprachmemos und M4A-(AAC-)Aufnahmen direkt im Browser ohne MP3-Umweg in .mid umwandeln.",
      es: "Convierte notas de voz del iPhone y audios M4A (AAC) directamente a notas .mid en tu navegador.",
      ja: "iPhone のボイスメモや M4A (AAC) を MP3 変換なしでブラウザから直接 .mid に変換します。",
      ko: "아이폰 음성 메모와 M4A(AAC) 녹음을 MP3 변환 없이 브라우저에서 바로 .mid 음표로 바꿉니다.",
      pt: "Converta gravações de voz do iPhone e arquivos M4A (AAC) direto em notas .mid no navegador.",
      ru: "Конвертируйте диктофонные записи iPhone и M4A (AAC) напрямую в ноты .mid прямо в браузере.",
      it: "Converti memo vocali iPhone e registrazioni M4A (AAC) direttamente in note .mid nel browser.",
      id: "Ubah memo suara iPhone dan rekaman M4A (AAC) langsung menjadi not .mid di browser.",
      vi: "Chuyển ghi âm iPhone và tệp M4A (AAC) trực tiếp sang nốt .mid ngay trên trình duyệt.",
      th: "แปลงไฟล์บันทึกเสียง iPhone และ M4A (AAC) เป็นโน้ต .mid บนเบราว์เซอร์โดยตรง",
      tr: "iPhone Sesli Notlar ve M4A (AAC) kayıtlarını MP3'e çevirmeden tarayıcıda doğrudan .mid'e dönüştürün.",
    },
    cta: { en: "Open M4A to MIDI →", zh: "打开 M4A 转 MIDI →", "zh-TW": "開啟 M4A 轉 MIDI →", fr: "Ouvrir M4A en MIDI →", de: "M4A zu MIDI öffnen →", es: "Abrir M4A a MIDI →", ja: "M4A→MIDI を開く →", ko: "M4A→MIDI 열기 →", pt: "Abrir M4A para MIDI →", ru: "Открыть M4A в MIDI →", it: "Apri M4A in MIDI →", id: "Buka M4A ke MIDI →", vi: "Mở M4A sang MIDI →", th: "เปิด M4A เป็น MIDI →", tr: "M4A'dan MIDI'ye Aç →" },
  },
  {
    slug: "audio-to-midi",
    href: "/audio-to-midi",
    title: { en: "Audio to MIDI", zh: "音频转 MIDI", "zh-TW": "音訊轉 MIDI", fr: "Audio en MIDI", de: "Audio zu MIDI", es: "Audio a MIDI", ja: "音声→MIDI 変換", ko: "오디오→MIDI 변환", pt: "Áudio para MIDI", ru: "Аудио в MIDI", it: "Audio in MIDI", id: "Audio ke MIDI", vi: "Âm thanh sang MIDI", th: "ไฟล์เสียงเป็น MIDI", tr: "Sesten MIDI'ye" },
    desc: {
      en: "Transcribe supported audio clips into MIDI with built-in trimming and Piano Roll preview.",
      zh: "支持多种常见音频格式本地扒谱转 MIDI，附带波形裁剪与即时试听。",
      "zh-TW": "支援多種常見音訊格式本機轉 MIDI，附帶波形裁切與即時試聽。",
      fr: "Transcrivez vos fichiers MP3, WAV, M4A ou FLAC en MIDI localement.",
      de: "MP3, WAV, M4A, FLAC oder Mikrofonaufnahmen lokal in MIDI transkribieren.",
      es: "Transcribe MP3, WAV, M4A, FLAC o voz de micrófono a MIDI en local.",
      ja: "MP3・WAV・M4A・FLAC やマイク録音をローカルで MIDI へ文字起こし。",
      ko: "MP3, WAV, M4A, FLAC 및 마이크 녹음을 브라우저 로컬에서 MIDI로 채보합니다.",
      pt: "Transcreva MP3, WAV, M4A, FLAC ou gravação de microfone para MIDI localmente.",
      ru: "Распознавайте MP3, WAV, M4A, FLAC и запись с микрофона в MIDI локально.",
      it: "Trascrivi MP3, WAV, M4A, FLAC o registrazioni dal microfono in MIDI localmente.",
      id: "Transkripsikan MP3, WAV, M4A, FLAC, atau rekaman mikrofon ke MIDI lokal.",
      vi: "Ký âm MP3, WAV, M4A, FLAC hoặc thu âm micro sang MIDI cục bộ.",
      th: "แกะโน้ตจาก MP3, WAV, M4A, FLAC หรืออัดไมค์เป็น MIDI บนเบราว์เซอร์",
      tr: "MP3, WAV, M4A, FLAC veya mikrofon kayıtlarını tarayıcıda yerel olarak MIDI'ye çıkarın.",
    },
    cta: { en: "Open Audio to MIDI →", zh: "打开音频转 MIDI →", "zh-TW": "開啟音訊轉 MIDI →", fr: "Ouvrir Audio en MIDI →", de: "Audio zu MIDI öffnen →", es: "Abrir Audio a MIDI →", ja: "音声→MIDI を開く →", ko: "오디오→MIDI 열기 →", pt: "Abrir Áudio para MIDI →", ru: "Открыть Аудио в MIDI →", it: "Apri Audio in MIDI →", id: "Buka Audio ke MIDI →", vi: "Mở Âm thanh sang MIDI →", th: "เปิดไฟล์เสียงเป็น MIDI →", tr: "Sesten MIDI'ye Aç →" },
  },
  {
    slug: "midi-player",
    href: "/midi-player",
    title: { en: "Online MIDI Player", zh: "在线 MIDI 播放器", "zh-TW": "線上 MIDI 播放器", fr: "Lecteur MIDI", de: "Online MIDI Player", es: "Reproductor MIDI", ja: "オンライン MIDI 再生", ko: "온라인 MIDI 플레이어", pt: "Player MIDI Online", ru: "Онлайн MIDI-плеер", it: "Lettore MIDI Online", id: "Pemutar MIDI Online", vi: "Trình phát MIDI Online", th: "ตัวเล่น MIDI ออนไลน์", tr: "Online MIDI Oynatıcı" },
    desc: {
      en: "Play any .mid file in your browser with a built-in synthesizer and Piano Roll—no DAW required.",
      zh: "无需安装宿主软件，直接在浏览器播放任意 .mid 并查看钢琴卷帘音符。",
      "zh-TW": "免安裝 DAW 軟體，直接在瀏覽器播放任意 .mid 並檢視鋼琴捲簾音符。",
      fr: "Écoutez tout fichier .mid avec synthétiseur intégré et Piano Roll sans DAW.",
      de: "Beliebige .mid-Dateien im Browser mit Synthesizer & Piano Roll abspielen.",
      es: "Reproduce cualquier .mid con sintetizador y Piano Roll sin instalar DAW.",
      ja: "DAW 不要で任意の .mid をブラウザ再生＆ピアノロール確認。",
      ko: "DAW 없이 내장 신시사이저와 피아노 롤로 모든 .mid 파일을 브라우저에서 바로 재생합니다.",
      pt: "Reproduza qualquer .mid com sintetizador embutido e Piano Roll sem precisar de DAW.",
      ru: "Воспроизводите любой .mid со встроенным синтезатором и Piano Roll без DAW.",
      it: "Riproduci qualsiasi .mid con sintetizzatore integrato e Piano Roll senza DAW.",
      id: "Putar file .mid apa saja dengan sintesizer bawaan dan Piano Roll tanpa DAW.",
      vi: "Phát mọi tệp .mid kèm tiếng đàn tích hợp và Piano Roll không cần cài DAW.",
      th: "เปิดฟังไฟล์ .mid พร้อมซินธิไซเซอร์ในตัวและเปียโนโรลโดยไม่ต้องใช้ DAW",
      tr: "DAW kurmadan yerleşik sentezleyici ve Piano Roll ile herhangi bir .mid dosyasını tarayıcıda dinleyin.",
    },
    cta: { en: "Open MIDI Player →", zh: "打开 MIDI 播放器 →", "zh-TW": "開啟 MIDI 播放器 →", fr: "Ouvrir le lecteur →", de: "MIDI Player öffnen →", es: "Abrir reproductor →", ja: "MIDI 再生を開く →", ko: "MIDI 플레이어 열기 →", pt: "Abrir Player MIDI →", ru: "Открыть MIDI-плеер →", it: "Apri Lettore MIDI →", id: "Buka Pemutar MIDI →", vi: "Mở Trình phát MIDI →", th: "เปิดตัวเล่น MIDI →", tr: "MIDI Oynatıcıyı Aç →" },
  },
  {
    slug: "bpm-finder",
    href: "/bpm-finder",
    title: { en: "BPM Finder", zh: "BPM 测速工具", "zh-TW": "BPM 測速工具", fr: "Détecteur de BPM", de: "BPM Finder", es: "Detector de BPM", ja: "BPM 測定ツール", ko: "BPM 측정기", pt: "Detector de BPM", ru: "Определитель BPM", it: "Rilevatore BPM", id: "Cek BPM Lagu", vi: "Đo BPM bài hát", th: "วัด BPM เพลง", tr: "BPM Bulucu" },
    desc: {
      en: "Estimate the tempo (beats per minute) of any MP3 or WAV track with half/double-time references.",
      zh: "本地测算歌曲 BPM 速度、半速/倍速参考，附带节拍器与手动打拍。",
      "zh-TW": "本機測算歌曲 BPM 速度、半速/倍速參考，附帶節拍器與手動打拍。",
      fr: "Mesurez le BPM, le demi/double-tempo et vérifiez au métronome ou Tap Tempo.",
      de: "Song-Tempo (BPM) mit Halb-/Doppeltempo, Metronom & Tap Tempo bestimmen.",
      es: "Mide el tempo (BPM) con mitad/doble tempo, metrónomo y Tap Tempo.",
      ja: "楽曲の BPM・ハーフ/ダブルテンポを測定。メトロノーム＆タップ対応。",
      ko: "곡의 BPM과 하프/더블 템포를 로컬 측정하고 메트로놈 및 탭 템포로 확인합니다.",
      pt: "Descubra o andamento (BPM) com meio/dobro de tempo, metrônomo e Tap Tempo.",
      ru: "Определяйте темп (BPM), половинный/двойной ритм, проверяйте метрономом и Tap Tempo.",
      it: "Misura i BPM con metà/doppio tempo, metronomo integrato e Tap Tempo.",
      id: "Ukur BPM dengan referensi tempo setengah/ganda, metronom, dan Tap Tempo.",
      vi: "Đo BPM kèm mốc nhịp nửa/gấp đôi, máy đếm nhịp và Tap Tempo thủ công.",
      th: "วัด BPM พร้อมค่าจังหวะครึ่ง/สองเท่า เมโทรนอม และ Tap Tempo ในเครื่อง",
      tr: "Yarı/çift tempo referansı, metronom ve Tap Tempo ile şarkı BPM değerini yerel ölçün.",
    },
    cta: { en: "Open BPM Finder →", zh: "打开 BPM 测速 →", "zh-TW": "開啟 BPM 測速 →", fr: "Ouvrir BPM →", de: "BPM Finder öffnen →", es: "Abrir BPM →", ja: "BPM 測定を開く →", ko: "BPM 측정기 열기 →", pt: "Abrir BPM →", ru: "Открыть BPM →", it: "Apri BPM →", id: "Buka Cek BPM →", vi: "Mở Đo BPM →", th: "เปิดวัด BPM →", tr: "BPM Bulucuyu Aç →" },
  },
  {
    slug: "key-finder",
    href: "/key-finder",
    title: { en: "Key Finder", zh: "调性检测工具", "zh-TW": "調性偵測工具", fr: "Détecteur de tonalité", de: "Tonart-Finder", es: "Detector de tonalidad", ja: "キー判定ツール", ko: "조성(키) 찾기", pt: "Detector de Tom", ru: "Определитель тональности", it: "Rilevatore di tonalità", id: "Deteksi Kunci Nada", vi: "Tìm tông nhạc", th: "หาคีย์เพลง", tr: "Şarkı Tonu Bulucu" },
    desc: {
      en: "Estimate the musical key, relative major/minor scale, and 12-note pitch profile locally.",
      zh: "本地分析歌曲大小调、音阶音符、Camelot 混音码与 12 音高能量图。",
      "zh-TW": "本機分析歌曲大小調、音階音符、Camelot 混音碼與 12 音高能量圖。",
      fr: "Identifiez tonalité, gamme, code Camelot et chromagramme en local.",
      de: "Tonart, Tonleiter, Camelot-Code und 12-Ton-Chromagramm lokal erkennen.",
      es: "Detecta tonalidad, escala, código Camelot y cromagrama en local.",
      ja: "曲のキー・平行調・Camelot コード・12音クロマグラムをローカル解析。",
      ko: "곡의 조성, 나란한조, Camelot 코드 및 12음 크로마그램을 브라우저에서 분석합니다.",
      pt: "Detecte tonalidade, escala, código Camelot e cromagrama de 12 notas localmente.",
      ru: "Определяйте тональность, гамму, код Camelot и 12-нотную хромаграмму локально.",
      it: "Rileva tonalità, scala, codice Camelot e cromagramma a 12 note localmente.",
      id: "Deteksi kunci nada, tangga nada, kode Camelot, dan kromagram 12 nada lokal.",
      vi: "Tìm tông nhạc, âm giai, mã Camelot và biểu đồ 12 cao độ cục bộ.",
      th: "หาคีย์เพลง สเกล รหัส Camelot และกราฟ 12 ระดับเสียงบนเบราว์เซอร์",
      tr: "Şarkı tonunu, gam notalarını, Camelot kodunu ve 12 nota Chromagram grafiğini yerel analiz edin.",
    },
    cta: { en: "Open Key Finder →", zh: "打开调性检测 →", "zh-TW": "開啟調性偵測 →", fr: "Ouvrir Tonalité →", de: "Tonart-Finder öffnen →", es: "Abrir Tonalidad →", ja: "キー判定を開く →", ko: "키 찾기 열기 →", pt: "Abrir Detector de Tom →", ru: "Открыть Тональность →", it: "Apri Tonalità →", id: "Buka Kunci Nada →", vi: "Mở Tìm tông nhạc →", th: "เปิดหาคีย์เพลง →", tr: "Ton Bulucuyu Aç →" },
  },
  {
    slug: "chord-detector",
    href: "/chord-detector",
    title: { en: "Chord Detector", zh: "和弦检测工具", "zh-TW": "和弦偵測工具", fr: "Détecteur d'accords", de: "Akkord-Finder", es: "Detector de acordes", ja: "コード検出ツール", ko: "코드 감지기", pt: "Detector de Acordes", ru: "Определитель аккордов", it: "Rilevatore di accordi", id: "Deteksi Chord Lagu", vi: "Tìm hợp âm bài hát", th: "แกะคอร์ดเพลง", tr: "Akor Bulucu" },
    desc: {
      en: "Detect major and minor chord changes over time with piano diagrams, transpose, and MIDI export.",
      zh: "实时检测歌曲和弦走向，配钢琴键位图、慢放移调与一键导出 .mid 和弦轨。",
      "zh-TW": "即時偵測歌曲和弦走向，附鋼琴鍵位圖、慢放移調與一鍵匯出 .mid 和弦軌。",
      fr: "Relevez les accords en temps réel avec diagramme piano, transposition et export .mid.",
      de: "Akkordfolgen live erkennen mit Klavierdiagramm, Transponieren & .mid-Export.",
      es: "Detecta acordes en vivo con diagrama de piano, transposición y .mid.",
      ja: "コード進行をリアルタイム解析。鍵盤図・移調・コード .mid 出力対応。",
      ko: "시간대별 코드 진행을 실시간 분석하며 피아노 건반, 조옮김, 코드 .mid 내보내기를 지원합니다.",
      pt: "Detecte cifras ao vivo com teclado de piano, transposição e exportação .mid.",
      ru: "Определяйте аккорды в реальном времени с клавиатурой пианино, транспонированием и .mid.",
      it: "Rileva gli accordi dal vivo con tastiera piano, trasposizione ed export .mid.",
      id: "Deteksi chord langsung dengan tuts piano, transpos, dan ekspor track .mid.",
      vi: "Bắt hợp âm trực tiếp kèm phím piano, dịch tông và xuất track .mid.",
      th: "แกะคอร์ดสดพร้อมลิ่มเปียโน เปลี่ยนคีย์ และส่งออกแทร็กคอร์ด .mid",
      tr: "Canlı piyano diyagramı, transpoze ve .mid akor dışa aktarımıyla akorları anında bulun.",
    },
    cta: { en: "Open Chord Detector →", zh: "打开和弦检测 →", "zh-TW": "開啟和弦偵測 →", fr: "Ouvrir Accords →", de: "Akkord-Finder öffnen →", es: "Abrir Acordes →", ja: "コード検出を開く →", ko: "코드 감지기 열기 →", pt: "Abrir Acordes →", ru: "Открыть Аккорды →", it: "Apri Accordi →", id: "Buka Cek Chord →", vi: "Mở Tìm hợp âm →", th: "เปิดแกะคอร์ด →", tr: "Akor Bulucuyu Aç →" },
  },
  {
    slug: "midi-to-mp3",
    href: "/midi-to-mp3",
    title: { en: "MIDI to MP3", zh: "MIDI 转 MP3", "zh-TW": "MIDI 轉 MP3", fr: "MIDI en MP3", de: "MIDI zu MP3", es: "MIDI a MP3", ja: "MIDI→MP3 変換", ko: "MIDI→MP3 변환", pt: "MIDI para MP3", ru: "MIDI в MP3", it: "MIDI in MP3", id: "MIDI ke MP3", vi: "MIDI sang MP3", th: "MIDI เป็น MP3", tr: "MIDI'den MP3'e" },
    desc: {
      en: "Synthesize any .mid file into playable 128 kbps MP3 and lossless WAV audio locally.",
      zh: "内置钢琴音色本地将 .mid 合成导出为 128 kbps MP3 或无损 WAV 音频。",
      "zh-TW": "內建鋼琴音色本機將 .mid 合成匯出為 128 kbps MP3 或無損 WAV 音訊。",
      fr: "Synthétisez tout fichier .mid en MP3 128 kbps et WAV sans perte en local.",
      de: ".mid-Dateien lokal in abspielbare 128-kbps-MP3 und verlustfreie WAV rendern.",
      es: "Sintetiza cualquier .mid a MP3 de 128 kbps y WAV sin pérdida en local.",
      ja: ".mid をブラウザ内蔵ピアノ音源で 128 kbps MP3・無劣化 WAV へ変換。",
      ko: "브라우저 내장 피아노 음원으로 .mid 파일을 128 kbps MP3 및 무손실 WAV로 합성합니다.",
      pt: "Sintetize qualquer .mid em MP3 de 128 kbps e WAV sem perda no navegador.",
      ru: "Синтезируйте любой .mid в MP3 128 kbps и WAV без потерь локально в браузере.",
      it: "Sintetizza qualsiasi .mid in MP3 a 128 kbps e WAV senza perdita nel browser.",
      id: "Sintesis file .mid ke MP3 128 kbps dan WAV tanpa kompresi lokal di browser.",
      vi: "Tổng hợp tệp .mid thành MP3 128 kbps và WAV không nén cục bộ.",
      th: "สังเคราะห์ไฟล์ .mid เป็น MP3 128 kbps และ WAV ไม่บีบอัดบนเบราว์เซอร์",
      tr: ".mid dosyalarını tarayıcıda yerel olarak 128 kbps MP3 ve kayıpsız WAV sesine çevirin.",
    },
    cta: { en: "Open MIDI to MP3 →", zh: "打开 MIDI 转 MP3 →", "zh-TW": "開啟 MIDI 轉 MP3 →", fr: "Ouvrir MIDI en MP3 →", de: "MIDI zu MP3 öffnen →", es: "Abrir MIDI a MP3 →", ja: "MIDI→MP3 を開く →", ko: "MIDI→MP3 열기 →", pt: "Abrir MIDI para MP3 →", ru: "Открыть MIDI в MP3 →", it: "Apri MIDI in MP3 →", id: "Buka MIDI ke MP3 →", vi: "Mở MIDI sang MP3 →", th: "เปิด MIDI เป็น MP3 →", tr: "MIDI'den MP3'e Aç →" },
  },
  {
    slug: "midi-to-sheet-music",
    href: "/midi-to-sheet-music",
    title: { en: "MIDI to Sheet Music", zh: "MIDI 转五线谱", "zh-TW": "MIDI 轉五線譜", fr: "MIDI en partition", de: "MIDI zu Noten", es: "MIDI a partitura", ja: "MIDI→五線譜変換", ko: "MIDI→악보 변환", pt: "MIDI para Partitura", ru: "MIDI в ноты", it: "MIDI in Spartito", id: "MIDI ke Partitur", vi: "MIDI sang bản nhạc", th: "MIDI เป็นโน้ตเพลง", tr: "MIDI'den Notaya" },
    desc: {
      en: "Preview MIDI notes as treble & bass staff notation, print to PDF, or export MusicXML.",
      zh: "将 MIDI 音符渲染为高/低音大谱表五线谱，支持打印 PDF 或导出 MusicXML。",
      "zh-TW": "將 MIDI 音符轉為互動式高/低音大譜表，支援即時跟譜、PDF 列印、SVG 與 MusicXML。",
      fr: "Affichez vos notes MIDI en partition clés de sol/fa, PDF ou MusicXML.",
      de: "MIDI als Klaviernoten (Violin-/Bassschlüssel) anzeigen, drucken oder MusicXML laden.",
      es: "Convierte MIDI en partitura de piano (sol/fa), PDF o MusicXML.",
      ja: "MIDI をト音・ヘ音大譜表で表示。PDF 印刷や MusicXML 出力に対応。",
      ko: "MIDI 음표를 높은음·낮은음자리표 대보표 악보로 렌더링하고 PDF 인쇄 및 MusicXML을 내보냅니다.",
      pt: "Visualize MIDI em partitura de piano (Sol e Fá), imprima em PDF ou exporte MusicXML.",
      ru: "Живые фортепианные ноты из MIDI с курсором, подписями нот, PDF, SVG и MusicXML.",
      it: "Spartito interattivo da MIDI con cursore live, nomi note, PDF, SVG e MusicXML.",
      id: "Partitur piano interaktif dari MIDI dengan kursor live, nama not, PDF, SVG & MusicXML.",
      vi: "Bản nhạc piano tương tác từ MIDI với con trỏ chạy trực tiếp, tên nốt, PDF, SVG & MusicXML.",
      th: "โน้ตเปียโนโต้ตอบจาก MIDI พร้อมเส้นนำสายตา ชื่อโน้ต พิมพ์ PDF, SVG & MusicXML",
      tr: "Canlı imleçli interaktif piyano notası, nota adları, temiz PDF, SVG ve MusicXML.",
    },
    cta: { en: "Open Sheet Music →", zh: "打开五线谱预览 →", "zh-TW": "開啟五線譜預覽 →", fr: "Ouvrir Partitions →", de: "Noten öffnen →", es: "Abrir Partituras →", ja: "五線譜を開く →", ko: "악보 변환 열기 →", pt: "Abrir Partituras →", ru: "Открыть Ноты →", it: "Apri Spartiti →", id: "Buka Partitur →", vi: "Mở Bản nhạc →", th: "เปิดโน้ตเพลง →", tr: "Notayı Aç →" },
  },
  {
    slug: "mp3-to-sheet-music",
    href: "/mp3-to-sheet-music",
    title: { en: "MP3 to Sheet Music", zh: "MP3 转五线谱", "zh-TW": "MP3 轉五線譜", fr: "MP3 en partition", de: "MP3 zu Noten", es: "MP3 a partitura", ja: "MP3→楽譜変換", ko: "MP3→악보 변환", pt: "MP3 para Partitura", ru: "MP3 в ноты", it: "MP3 in Spartito", id: "MP3 ke Partitur", vi: "MP3 sang bản nhạc", th: "MP3 เป็นโน้ตเพลง", tr: "MP3'ten Notaya" },
    desc: {
      en: "Transcribe MP3, WAV, or mic recordings directly into printable piano sheet music, PDF, MusicXML, and MIDI.",
      zh: "本地 AI 一键将 MP3、WAV 或麦克风录音直接转为互动五线谱、PDF、MusicXML 与 MIDI。",
      "zh-TW": "本機 AI 一鍵將 MP3、WAV 或麥克風錄音直接轉為互動五線譜、PDF、MusicXML 與 MIDI。",
      fr: "Transcrivez vos MP3, WAV ou enregistrements micro en partition piano interactive, PDF, MusicXML et MIDI.",
      de: "MP3, WAV oder Mikrofonaufnahmen lokal per KI in druckbare Klaviernoten, PDF, MusicXML & MIDI umwandeln.",
      es: "Transcribe MP3, WAV o voz en partitura de piano interactiva con PDF, MusicXML, SVG y MIDI.",
      ja: "MP3・WAV やマイク録音をブラウザ AI で直接ピアノ五線譜・PDF・MusicXML・MIDI に変換。",
      ko: "MP3, WAV 또는 마이크 녹음을 로컬 AI로 인터랙티브 피아노 악보, PDF, MusicXML, MIDI로 바로 변환합니다.",
      pt: "Transcreva MP3, WAV ou microfone direto em partitura de piano interativa com PDF, MusicXML e MIDI.",
      ru: "Преобразуйте MP3, WAV или запись с микрофона в живые ноты для пианино, PDF, MusicXML и MIDI.",
      it: "Trascrivi MP3, WAV o microfono direttamente in spartito piano interattivo, PDF, MusicXML e MIDI.",
      id: "Ubah MP3, WAV, atau rekaman mikrofon langsung jadi partitur piano interaktif, PDF, MusicXML & MIDI.",
      vi: "Chuyển MP3, WAV hoặc thu âm micro trực tiếp thành bản nhạc piano tương tác, PDF, MusicXML & MIDI.",
      th: "แปลงไฟล์ MP3, WAV หรือเสียงไมค์ด้วย AI ในเครื่องเป็นโน้ตเปียโน PDF, MusicXML และ MIDI",
      tr: "MP3, WAV veya mikrofon kaydını yerel yapay zekâyla doğrudan piyano notası, PDF, MusicXML ve MIDI'ye çevirin.",
    },
    cta: { en: "Open MP3 to Sheet →", zh: "打开 MP3 转五线谱 →", "zh-TW": "開啟 MP3 轉五線譜 →", fr: "Ouvrir MP3 en partition →", de: "MP3 zu Noten öffnen →", es: "Abrir MP3 a partitura →", ja: "MP3→楽譜を開く →", ko: "MP3→악보 열기 →", pt: "Abrir MP3 para Partitura →", ru: "Открыть MP3 в ноты →", it: "Apri MP3 in Spartito →", id: "Buka MP3 ke Partitur →", vi: "Mở MP3 sang bản nhạc →", th: "เปิด MP3 เป็นโน้ตเพลง →", tr: "MP3'ten Notaya Aç →" },
  },
  {
    slug: "piano-to-midi",
    href: "/piano-to-midi",
    title: { en: "Piano to MIDI", zh: "钢琴转 MIDI", "zh-TW": "鋼琴轉 MIDI", fr: "Piano en MIDI", de: "Klavier zu MIDI", es: "Piano a MIDI", ja: "ピアノ→MIDI 変換", ko: "피아노→MIDI 변환", pt: "Piano para MIDI", ru: "Пианино в MIDI", it: "Piano in MIDI", id: "Piano ke MIDI", vi: "Piano sang MIDI", th: "เปียโนเป็น MIDI", tr: "Piyanodan MIDI'ye" },
    desc: {
      en: "Transcribe solo piano recordings into 2-track Left/Right Hand MIDI (.mid) ready for Synthesia and DAWs.",
      zh: "专攻钢琴录音扒谱：双色钢琴卷帘、可调分界点、单手试听与 Synthesia 双轨 .mid 导出。",
      "zh-TW": "專為鋼琴錄音設計：雙色鋼琴捲簾、可調分界點、單手試聽與 Synthesia 雙軌 .mid 匯出。",
      fr: "Transcrivez vos enregistrements piano en MIDI 2 pistes main droite/gauche prêt pour Synthesia.",
      de: "Klavieraufnahmen lokal in 2-Spur-MIDI (Rechte/Linke Hand) für Synthesia und DAWs umwandeln.",
      es: "Transcribe grabaciones de piano en MIDI de 2 pistas (mano derecha/izquierda) listo para Synthesia.",
      ja: "ピアノ録音を右手・左手 2トラック MIDI に変換。Synthesia や片手練習に最適。",
      ko: "피아노 녹음을 Synthesia 및 DAW용 오른손·왼손 2트랙 MIDI(.mid)로 브라우저에서 변환합니다.",
      pt: "Transcreva gravações de piano em MIDI de 2 faixas (mão direita/esquerda) pronto para Synthesia.",
      ru: "Преобразуйте записи пианино в 2-дорожечный MIDI (правая/левая рука) для Synthesia и DAW.",
      it: "Trascrivi registrazioni di pianoforte in MIDI a 2 tracce (mano destra/sinistra) per Synthesia.",
      id: "Ubah rekaman piano jadi MIDI 2 track (tangan kanan/kiri) siap pakai untuk Synthesia dan DAW.",
      vi: "Chuyển bản thu piano thành MIDI 2 track tách tay phải/tay trái chuẩn cho Synthesia và DAW.",
      th: "แปลงไฟล์เสียงเปียโนเป็น MIDI 2 แทร็กแยกมือขวา/ซ้าย พร้อมใช้กับ Synthesia และ DAW",
      tr: "Piyano kayıtlarını Synthesia ve DAW için sağ/sol el ayrılmış 2 kanallı MIDI'ye (.mid) dönüştürün.",
    },
    cta: { en: "Open Piano to MIDI →", zh: "打开钢琴转 MIDI →", "zh-TW": "開啟鋼琴轉 MIDI →", fr: "Ouvrir Piano en MIDI →", de: "Klavier zu MIDI öffnen →", es: "Abrir Piano a MIDI →", ja: "ピアノ→MIDI を開く →", ko: "피아노→MIDI 열기 →", pt: "Abrir Piano para MIDI →", ru: "Открыть Пианино в MIDI →", it: "Apri Piano in MIDI →", id: "Buka Piano ke MIDI →", vi: "Mở Piano sang MIDI →", th: "เปิดเปียโนเป็น MIDI →", tr: "Piyanodan MIDI'ye Aç →" },
  },
  {
    slug: "vocal-to-midi",
    href: "/vocal-to-midi",
    title: { en: "Vocal to MIDI", zh: "人声/哼唱转 MIDI", "zh-TW": "人聲/哼唱轉 MIDI", fr: "Voix en MIDI", de: "Gesang zu MIDI", es: "Voz a MIDI", ja: "ボーカル→MIDI 変換", ko: "보컬→MIDI 변환", pt: "Voz para MIDI", ru: "Вокал в MIDI", it: "Voce in MIDI", id: "Vokal ke MIDI", vi: "Giọng hát sang MIDI", th: "เสียงร้องเป็น MIDI", tr: "Vokalden MIDI'ye" },
    desc: {
      en: "Sing or hum into your mic—or drop M4A Voice Memos—to extract clean monophonic MIDI melodies.",
      zh: "麦克风哼唱或上传 M4A 语音备忘录，一键单音锁定、气息过滤并导出纯净旋律 .mid。",
      "zh-TW": "麥克風哼唱或上傳 M4A 語音備忘錄，一鍵單音鎖定、氣息過濾並匯出純淨旋律 .mid。",
      fr: "Chantez, fredonnez ou importez un mémo vocal M4A pour obtenir un .mid monophonique propre.",
      de: "Singen, Summen oder M4A-Sprachmemos mit Monophon-Sperre & Atemfilter in sauberes MIDI wandeln.",
      es: "Canta, tararea o sube notas de voz M4A para extraer melodías .mid monofónicas limpias.",
      ja: "鼻歌やアカペラ・M4A ボイスメモを単音ロック＆息ノイズ除去できれいな .mid へ変換。",
      ko: "노래·흥얼거림·M4A 음성 메모를 단음 고정과 숨소리 제거로 깔끔한 .mid 멜로디로 변환합니다.",
      pt: "Cante, cantarole ou carregue áudios M4A para extrair melodias .mid monofônicas limpas.",
      ru: "Превращайте вокал, напев или записи M4A в чистую монофоническую мелодию .mid.",
      it: "Canta, canticchia o carica memo vocali M4A per estrarre melodie .mid monofoniche pulite.",
      id: "Nyanyi, senandung, atau unggah memo suara M4A untuk membuat melodi .mid monofonik bersih.",
      vi: "Hát, ngân nga hoặc tải ghi âm M4A để trích xuất giai điệu .mid đơn âm sạch nhiễu.",
      th: "ร้องหรือฮัมผ่านไมค์ หรือวางไฟล์เสียง M4A เพื่อแปลงเป็นเมโลดี้ .mid โน้ตเดี่ยวที่สะอาด",
      tr: "Şarkı söyleme, mırıldanma veya M4A sesli notlarını monofonik temiz .mid melodisine çevirin.",
    },
    cta: { en: "Open Vocal to MIDI →", zh: "打开人声转 MIDI →", "zh-TW": "開啟人聲轉 MIDI →", fr: "Ouvrir Voix en MIDI →", de: "Gesang zu MIDI öffnen →", es: "Abrir Voz a MIDI →", ja: "ボーカル→MIDI を開く →", ko: "보컬→MIDI 열기 →", pt: "Abrir Voz para MIDI →", ru: "Открыть Вокал в MIDI →", it: "Apri Voce in MIDI →", id: "Buka Vokal ke MIDI →", vi: "Mở Giọng hát sang MIDI →", th: "เปิดเสียงร้องเป็น MIDI →", tr: "Vokalden MIDI'ye Aç →" },
  },
  {
    slug: "mp3-tag-editor",
    href: "/mp3-tag-editor",
    title: { en: "MP3 Tag Editor", zh: "MP3 标签编辑器", "zh-TW": "MP3 標籤編輯器", fr: "Éditeur de tags MP3", de: "MP3 Tag Editor", es: "Editor de etiquetas MP3", ja: "MP3 タグ編集", ko: "MP3 태그 편집기", pt: "Editor de Tags MP3", ru: "Редактор MP3-тегов", it: "Editor di tag MP3", id: "Editor Tag MP3", vi: "Sửa thẻ MP3", th: "แก้ไขแท็ก MP3", tr: "MP3 Etiket Düzenleyici" },
    desc: {
      en: "Edit ID3v2 title, artist, album, year, genre, and album cover art locally with zero audio re-encoding.",
      zh: "浏览器无损编辑 MP3 的歌名、歌手、专辑、年份、流派与专辑封面图。",
      "zh-TW": "瀏覽器無損編輯 MP3 的歌名、演出者、專輯、年份、曲風與專輯封面圖。",
      fr: "Modifiez titre, artiste, album, genre et pochette ID3v2 sans réencodage.",
      de: "ID3v2-Titel, Künstler, Album, Genre & Cover verlustfrei lokal bearbeiten.",
      es: "Edita título, artista, álbum, género y portada ID3v2 sin recodificar.",
      ja: "曲名・アーティスト・ジャケット画像を音質無劣化でローカル編集。",
      ko: "오디오 재인코딩 없이 곡명, 아티스트, 앨범, 장르 및 커버 이미지를 로컬에서 무손실 편집합니다.",
      pt: "Edite título, artista, álbum, gênero e capa ID3v2 localmente sem recodificar o áudio.",
      ru: "Редактируйте название, артиста, альбом, жанр и обложку ID3v2 без потери качества.",
      it: "Modifica titolo, artista, album, genere e copertina ID3v2 senza ricodificare l'audio.",
      id: "Edit judul, artis, album, genre, dan sampul ID3v2 lokal tanpa kompresi ulang.",
      vi: "Sửa tên bài, ca sĩ, album, thể loại và ảnh bìa ID3v2 cục bộ không nén lại.",
      th: "แก้ชื่อเพลง ศิลปิน อัลบั้ม แนวเพลง และปกอัลบั้ม ID3v2 ในเครื่องไม่ลดคุณภาพเสียง",
      tr: "Ses kalitesini düşürmeden ID3v2 şarkı adı, sanatçı, albüm, tür ve kapağını yerel düzenleyin.",
    },
    cta: { en: "Open Tag Editor →", zh: "打开标签编辑器 →", "zh-TW": "開啟標籤編輯器 →", fr: "Ouvrir Tags MP3 →", de: "Tag Editor öffnen →", es: "Abrir Etiquetas MP3 →", ja: "タグ編集を開く →", ko: "태그 편집기 열기 →", pt: "Abrir Editor de Tags →", ru: "Открыть Редактор тегов →", it: "Apri Editor Tag →", id: "Buka Editor Tag →", vi: "Mở Sửa thẻ MP3 →", th: "เปิดแก้แท็ก MP3 →", tr: "Etiket Düzenleyiciyi Aç →" },
  },
];

export function RelatedToolsSection({
  excludeSlug = "mp3-to-midi",
  locale = "en",
}: {
  excludeSlug?: string;
  locale?: Locale;
}) {
  const visibleTools = ALL_TOOLS.filter((t) => t.slug !== excludeSlug);
  const ui = getUiCopy(locale).relatedTools;

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="overflow-hidden border-b border-hairline bg-subtle py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <span className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-accent-hover">
          {ui.kicker}
        </span>
        <h2
          id="tools-heading"
          className="mb-3 max-w-[26ch] font-display text-3xl font-bold text-ink sm:text-4xl"
        >
          {ui.heading}
        </h2>
        <p className="mb-10 max-w-[58ch] text-base text-ink-secondary">
          {ui.subtitle}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTools.map((tool) => (
            <Link
              key={tool.slug}
              href={localePath(locale, tool.href)}
              className="flex flex-col justify-between gap-4 rounded-[14px] border border-hairline bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-ink"
            >
              <div>
                <h3 className="mb-2 font-display text-lg font-bold text-ink">
                  {tool.title[locale]}
                </h3>
                <p className="text-sm text-ink-secondary">{tool.desc[locale]}</p>
              </div>
              <span className="font-mono text-xs font-semibold text-accent-hover">
                {tool.cta[locale]}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
