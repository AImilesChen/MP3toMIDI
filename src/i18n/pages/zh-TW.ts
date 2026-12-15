import type { LocalePagesDictionary } from "@/i18n/types";

export const ZH_TW_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "步驟",
  home: {
    metaTitle: "免費線上 MP3 轉 MIDI 轉檔工具 — 零上傳瀏覽器本機處理 | MP3toMIDI.cc",
    metaDescription:
      "在瀏覽器本機將 MP3、WAV、M4A、FLAC 或麥克風錄音免費轉為標準 .mid 音符檔案。100% 免費、免註冊、內建波形剪輯與鋼琴捲簾試聽。",
    h1: "免費線上 MP3 轉 MIDI 轉檔工具",
    subtitle:
      "開啟 MP3/WAV 或使用麥克風錄音，裁切所需片段，在鋼琴捲簾即時預覽音符並一鍵下載標準 .mid 檔案。",
    howKicker: "01 / 使用方式",
    howHeading: "3 步驟將 MP3 轉為可編輯的 .mid 音符檔",
    steps: [
      {
        title: "開啟音訊檔或直接麥克風錄音",
        desc: "拖曳 MP3、WAV、M4A、FLAC 或 OGG 音訊檔，或直接對著麥克風哼唱、演奏旋律。",
      },
      {
        title: "裁切片段並透過本機 AI 辨識音符",
        desc: "在波形圖上選取想轉檔的段落，挑選「簡潔 / 均衡 / 精細」模式，立即在瀏覽器端辨識音高。",
      },
      {
        title: "鋼琴捲簾試聽並下載標準 .mid",
        desc: "使用內建鋼琴合成器即時確認音符準確度，滿意後一鍵下載可直接匯入 DAW 的 .mid 檔。",
      },
    ],
    casesKicker: "02 / 最佳音訊與已知限制",
    casesHeading: "哪些音訊轉出的 MIDI 最乾淨準確？",
    bestTitle: "效果最佳的音訊",
    bestPoints: [
      "獨奏鋼琴、木吉他、小提琴、長笛或清唱人聲錄音",
      "已分離的單軌音訊（Stem），如純鋼琴軌、貝斯軌或主唱軌",
      "殘響較少、節奏清楚的旋律動機與主歌/副歌片段",
      "無損 WAV 或高音質 MP3 錄音檔",
    ],
    limitsTitle: "目前已知的限制",
    limitsPoints: [
      "包含鼓組、濃重貝斯與多樂器疊加的完整混音，可能產生少量雜訊音符",
      "重破音電吉他或超長殘響容易讓音符邊界變得模糊",
      "MIDI 儲存的是音符指令而非真實聲音，匯入 DAW 後需掛載音源發聲",
      "僅支援處理您本機裝置上的音檔（不支援貼上 YouTube 或 Spotify 連結）",
    ],
    faqs: [
      {
        question: "我的 MP3 檔案真的不會上傳到伺服器嗎？",
        lead: "是的，100% 在您的瀏覽器本機完成處理。",
        body: "音訊解碼、開源 Basic Pitch AI 模型推論與 .mid 檔案封裝全部在您的裝置記憶體中執行，不會傳送任何音訊資料至外部伺服器。",
      },
      {
        question: "一次轉換多長的音訊效果最好？",
        lead: "建議裁切 15 至 120 秒的重點段落，辨識最快也最乾淨。",
        body: "透過內建波形裁切工具，只需框選副歌、前奏或獨奏段即可快速產出高品質 MIDI。",
      },
      {
        question: "下載的 .mid 檔可以在 FL Studio、Logic Pro 和 Ableton Live 開啟嗎？",
        lead: "可以，匯出的是國際標準 SMF（.mid）格式。",
        body: "可直接拖進 FL Studio、Ableton Live、Logic Pro、GarageBand、Cubase、Studio One 與 MuseScore 編輯與換音色。",
      },
      {
        question: "可以把 MP3 歌曲轉成鋼琴五線譜嗎？",
        lead: "可以，只需兩個免費步驟即可完成。",
        body: "先在本頁將 MP3 轉為 .mid 檔，再點選頂部選單的「五線譜」工具載入 .mid，即可瀏覽互動樂譜、列印 PDF 或匯出 MusicXML。",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "免費線上 WAV 轉 MIDI 轉檔工具 — 無損 PCM 轉標準 .mid",
      metaDescription:
        "在瀏覽器本機將無損 WAV（16/24-bit PCM）錄音高精準度轉為可編輯 MIDI（.mid）音符。100% 免費、免註冊、零伺服器上傳。",
      h1: "免費線上 WAV 轉 MIDI 轉檔工具",
      subtitle:
        "將無損 WAV 錄音與分軌（Stem）在瀏覽器本機轉為乾淨的 MIDI 音符，零上傳、免安裝軟體。",
      stepsKicker: "01 / 使用步驟",
      stepsHeading: "3 步驟將無損 WAV 轉成標準 .mid",
      steps: [
        {
          title: "開啟 WAV（PCM）音訊檔",
          desc: "拖曳 16-bit 或 24-bit 錄音室 WAV 檔、鋼琴或人聲分軌，瀏覽器即刻在本機解碼。",
        },
        {
          title: "框選目標段落並挑選精細度",
          desc: "裁切需要的樂句或獨奏段，依需求切換「簡潔」、「均衡」或「精細」模式。",
        },
        {
          title: "鋼琴捲簾試聽並下載 .mid",
          desc: "確認音符節奏無誤後，一鍵下載標準 .mid 匯入您的 DAW 編曲軟體。",
        },
      ],
      table: {
        kicker: "02 / 格式比較",
        heading: "為什麼用 WAV 轉 MIDI 通常比 MP3 更精準？",
        columns: ["比較項目", "WAV（無損 PCM）", "MP3（有損壓縮）"],
        rows: [
          ["高頻泛音與起音", "完整保留音頭（Transient）與泛音細節", "壓縮過程可能裁減高頻泛音"],
          ["複音與和弦辨識", "多聲部和弦與踏板音分離更乾淨", "低位元率容易出現零碎雜音符"],
          ["適用場景", "DAW 匯出分軌、錄音室檔案與精細採譜", "日常歌曲、網路音訊與快速草稿"],
        ],
      },
      faqs: [
        {
          question: "支援 24-bit 或 96 kHz 的高解析 WAV 嗎？",
          lead: "支援，瀏覽器內建 Web Audio API 可直接解碼常見 PCM WAV 格式。",
          body: "系統會在您的裝置端自動重取樣至最適合 AI 辨識的規格，全程不上傳。",
        },
        {
          question: "在 WAV 轉 MIDI 頁面也可以放入 MP3 或 M4A 嗎？",
          lead: "可以，底層引擎同時相容 WAV、MP3、M4A、FLAC 與 OGG。",
          body: "直接拖曳任何支援格式即可轉換，無需重新切換頁面。",
        },
        {
          question: "轉出的 MIDI 會保留音符力度（Velocity）與時值嗎？",
          lead: "會，每個音符的起止時間與敲擊力度都會寫入 .mid 檔。",
          body: "匯入 DAW 後可依需求再進行八分或十六分音符量化（Quantize）。",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "免費線上音訊轉 MIDI 工具 — 支援 MP3、WAV、M4A、FLAC 與麥克風",
      metaDescription:
        "在瀏覽器本機將 MP3、WAV、M4A、FLAC、OGG 或麥克風即時錄音轉為標準 MIDI（.mid）音符，附波形剪輯與鋼琴捲簾預覽。",
      h1: "免費線上音訊轉 MIDI 工具",
      subtitle:
        "無論是 MP3、WAV、M4A、FLAC、OGG 還是手機語音備忘錄與麥克風清唱，都能在瀏覽器本機快速轉成 .mid 音符。",
      stepsKicker: "01 / 全格式支援",
      stepsHeading: "3 步驟將各類音訊轉為 MIDI 音符",
      steps: [
        {
          title: "選擇音訊檔或開啟麥克風錄音",
          desc: "支援手機 M4A 語音備忘錄、無損 WAV/FLAC 或直接對著麥克風哼出靈感。",
        },
        {
          title: "裁切片段並調整辨識精細度",
          desc: "框選要轉換的旋律區段，自由切換簡潔、均衡或精細模式。",
        },
        {
          title: "預覽音符並下載標準 .mid",
          desc: "立即在鋼琴捲簾聽音核對，下載後直接匯入任意 DAW 編曲軟體。",
        },
      ],
      table: {
        kicker: "02 / 支援音訊格式一覽",
        heading: "音訊轉 MIDI 支援哪些常見格式？",
        columns: ["檔案格式", "常見來源", "瀏覽器相容性"],
        rows: [
          ["MP3 (.mp3)", "流行歌曲、伴奏檔、Demo", "全平台瀏覽器原生支援"],
          ["WAV (.wav)", "錄音室成品與分軌 Stem", "辨識準確度最高"],
          ["M4A / AAC (.m4a)", "iPhone 語音備忘錄、行動錄音", "Chrome、Safari、Edge 完整支援"],
          ["FLAC / OGG", "無損音樂典藏與網路音訊", "現代電腦版瀏覽器本機解碼"],
          ["麥克風即時錄音", "哼唱靈感、吹口哨或現場樂器", "免外掛一鍵錄製"],
        ],
      },
      faqs: [
        {
          question: "工具會自動把人聲和伴奏拆成多條 MIDI 音軌嗎？",
          lead: "目前會將辨識到的所有音符匯出為單一複音（Polyphonic）MIDI 音軌。",
          body: "若需要獨立人聲或單樂器 MIDI，建議先用分軌工具拆出單軌後再匯入轉換，效果最乾淨。",
        },
        {
          question: "可以直接用 iPhone 錄下的 M4A 檔轉 MIDI 嗎？",
          lead: "可以，直接選擇 M4A 語音檔就能把哼唱旋律轉成可編輯的 .mid。",
          body: "在安靜環境下錄製的單旋律人聲，只需數秒即可轉為編曲草稿。",
        },
        {
          question: "每天有轉換次數或檔案長度限制嗎？",
          lead: "沒有付費牆與每日次數上限，所有運算都在您的裝置上進行。",
          body: "較長音訊建議使用波形裁切功能分段處理，速度最快且最穩定。",
        },
      ],
    },

    "midi-player": {
      metaTitle: "免費線上 MIDI 播放器 — 免裝軟體瀏覽器試聽 .mid 與鋼琴捲簾",
      metaDescription:
        "免安裝 DAW，直接在瀏覽器播放任意 .mid / .midi 檔案，內建鋼琴合成器與自動適配鋼琴捲簾，100% 本機執行。",
      h1: "免費線上 MIDI 播放器",
      subtitle:
        "無需開啟龐大的編曲軟體，直接把 .mid 檔拖進瀏覽器，透過內建合成器與鋼琴捲簾即時試聽與檢視音符。",
      stepsKicker: "01 / 即時播放",
      stepsHeading: "3 步驟在瀏覽器試聽 .mid 檔案",
      steps: [
        {
          title: "放入 .mid 或 .midi 檔案",
          desc: "瀏覽器會在幾毫秒內於本機解析所有音軌與音符事件。",
        },
        {
          title: "同步檢視鋼琴捲簾音符",
          desc: "自動縮放全音域高度，無需上下捲動即可一覽所有音符分佈與播放進度。",
        },
        {
          title: "自由拖曳進度條反覆試聽",
          desc: "快速檢查旋律與節奏；若需分享給他人，也可順手轉成 MP3 或五線譜。",
        },
      ],
      table: {
        kicker: "02 / 為什麼用線上 MIDI 播放器",
        heading: "什麼時候用瀏覽器 MIDI 播放器最省時？",
        columns: ["使用情境", "MP3toMIDI.cc 線上播放器", "開啟電腦版 DAW 軟體"],
        rows: [
          ["快速篩選下載的 MIDI 素材", "拖進去立刻發聲", "需等待軟體啟動並掛載虛擬音源"],
          ["檢查音域與音符疏密", "鋼琴捲簾自動完整呈現", "需手動建立專案與音軌"],
          ["跨裝置或教室電腦使用", "免安裝、隨開即用", "受限於軟體授權與硬體環境"],
        ],
      },
      faqs: [
        {
          question: "支援多音軌（Multi-track）的 MIDI 檔嗎？",
          lead: "支援，系統會合併所有音軌的音符即時發聲並繪製於鋼琴捲簾。",
          body: "相容標準 SMF Type 0 與 Type 1 格式的 .mid 檔。",
        },
        {
          question: "可以把播放中的 MIDI 存成手機可聽的 MP3 嗎？",
          lead: "可以，點選頂部「MIDI 轉 MP3」工具即可一鍵合成 128 kbps MP3 與無損 WAV。",
          body: "同樣在瀏覽器本機完成，無需上傳檔案。",
        },
        {
          question: "為什麼電腦直接點兩下 .mid 檔常常沒聲音？",
          lead: "MIDI 只記錄音符與時值而不含真實音訊，現代系統多已移除預設 MIDI 合成器。",
          body: "本播放器內建 Web Audio 合成引擎，免任何設定即可在瀏覽器直接發聲。",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "免費線上 BPM 測速工具 — 偵測歌曲速度、節拍器與手動 Tap Tempo",
      metaDescription:
        "在瀏覽器本機快速測出 MP3 或 WAV 歌曲的精準 BPM 速度、半速/倍速參考與歌曲調性，附同步節拍器與手動打拍（Tap Tempo）。",
      h1: "免費線上 BPM 測速工具",
      subtitle:
        "在瀏覽器本機分析任意 MP3 或 WAV 的精準 BPM 速度、半速/倍速參考與調性，搭配同步節拍器與手動打拍（Tap Tempo）一鍵確認。",
      stepsKicker: "01 / 速度偵測",
      stepsHeading: "3 步驟精準測出歌曲 BPM",
      steps: [
        {
          title: "選擇 MP3 或 WAV 音訊檔",
          desc: "本機 DSP 引擎自動偵測鼓點與節拍起音，數秒內產出精準 BPM 報告。",
        },
        {
          title: "開啟節拍器與半速/倍速對照",
          desc: "點擊「開啟節拍器」跟著歌曲聽拍點，一秒確認是標準速、半速還是倍速。",
        },
        {
          title: "手動打拍（Tap Tempo）微調並複製報告",
          desc: "遇上自由節奏歌曲可手動點擊測速，一鍵複製完整 BPM 與調性資料貼到 DAW。",
        },
      ],
      table: {
        kicker: "02 / 常見曲風 BPM 參考表",
        heading: "各類主流音樂風格的常見 BPM 範圍",
        columns: ["音樂風格", "常見 BPM 範圍", "半速 / 倍速備註"],
        rows: [
          ["Hip-Hop / Trap / R&B", "70 – 95 BPM（或 140 – 190）", "Trap 編曲常在 DAW 以倍速（140+）繪製 Hi-Hat"],
          ["華語流行 / Pop / Rock", "95 – 125 BPM", "多數流行抒情與搖滾歌曲落在此區間"],
          ["House / Techno / EDM", "120 – 135 BPM", "DJ 舞曲混音最常見的標準速度"],
          ["Drum & Bass / Dubstep", "140 – 175 BPM", "依律動感有時也會以半速（70–87 BPM）計拍"],
        ],
      },
      faqs: [
        {
          question: "為什麼有時測出的 BPM 會是實際速度的一半或兩倍？",
          lead: "例如 70 BPM 與 140 BPM 在數學上完全共用同一組拍點網格。",
          body: "因此報告會同時提供「半速 / 倍速」參考值，您只需開啟內建節拍器對拍即可立刻確認。",
        },
        {
          question: "測 BPM 時也會一併偵測歌曲調性嗎？",
          lead: "會，除了詳細 BPM 數據，系統也會同步顯示預估調性與 Camelot 混音碼。",
          body: "如需檢視完整 12 音高能量圖與相容調性，可前往「調性偵測」專屬頁面。",
        },
        {
          question: "沒有鼓點或速度會微幅波動的現場錄音也能測嗎？",
          lead: "引擎會估算整首平均 BPM；若速度浮動較大，建議使用內建的 Tap Tempo 手動打拍功能。",
          body: "跟著音樂連續點擊 3 次以上即可取得即時準確的 BPM。",
        },
      ],
    },

    "key-finder": {
      metaTitle: "免費線上歌曲調性偵測（Key Finder）— 大小調、音階與 Camelot 混音碼",
      metaDescription:
        "在瀏覽器本機偵測 MP3 或 WAV 歌曲的大小調、關係大小調、DJ Camelot 混音碼、7 個音階音符與 12 音高 Chromagram 圖表。",
      h1: "免費線上歌曲調性偵測（Key Finder）",
      subtitle:
        "在瀏覽器本機分析任意 MP3 或 WAV 歌曲的調性、關係大小調、Camelot 混音碼、音階組成音與 12 音高 Chromagram。",
      stepsKicker: "01 / 調性分析",
      stepsHeading: "3 步驟找出歌曲調性與音階音符",
      steps: [
        {
          title: "開啟 MP3 或 WAV 音訊檔",
          desc: "瀏覽器端即時計算 12 個半音的能量分佈（Chromagram），全程零上傳。",
        },
        {
          title: "查看主調、關係調與 Camelot 混音碼",
          desc: "一眼掌握最可能的調性、關係大小調以及適合 DJ 順暢接歌的相鄰調性。",
        },
        {
          title: "套用 7 個音階音符或設定 Auto-Tune",
          desc: "直接參考高亮的 7 個調內音進行即興獨奏、寫貝斯線或設定人聲修音。",
        },
      ],
      table: {
        kicker: "02 / Camelot 混音輪對照表",
        heading: "常見調性與 DJ 和諧混音 Camelot 代碼",
        columns: ["歌曲調性（大調 / 關係小調）", "Camelot 代碼", "相容相鄰調性"],
        rows: [
          ["C Major / A Minor（C 大調 / A 小調）", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G Major / E Minor（G 大調 / E 小調）", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D Major / B Minor（D 大調 / B 小調）", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F Major / D Minor（F 大調 / D 小調）", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Eb Major / C Minor（降 E 大調 / C 小調）", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "Camelot 代碼（例如 8B 或 8A）對 DJ 有什麼幫助？",
          lead: "它能幫您快速配對兩首音高和諧、接歌不走音的曲目。",
          body: "相同數字、相鄰 ±1（如 8B→9B）或同數字 A↔B 切換（8B↔8A）都能實現自然和諧的過渡。",
        },
        {
          question: "為什麼會同時顯示關係大小調（例如 C Major 與 A Minor）？",
          lead: "因為關係大調與關係小調共用完全相同的 7 個音階音符。",
          body: "並列顯示能幫助您依歌曲情緒（明亮或抒情憂鬱）快速確認真正的中心調。",
        },
        {
          question: "如何把結果填入 Auto-Tune 或 Melodyne？",
          lead: "在修音外掛的 Key 與 Scale 欄位中，選擇報告顯示的主音與模式（Major 或 Minor）即可。",
          body: "人聲就會自然貼合歌曲的 7 個調內音符。",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "免費線上和弦偵測工具（Chord Detector）— 即時鋼琴鍵位與 MIDI 匯出",
      metaDescription:
        "在瀏覽器本機即時偵測 MP3 或 WAV 歌曲和弦走向，同步顯示鋼琴鍵位圖，支援慢放、移調、單段循環與一鍵匯出 .mid 和弦音軌。",
      h1: "免費線上和弦偵測工具（Chord Detector）",
      subtitle:
        "在瀏覽器本機即時抓出 MP3 / WAV 歌曲的和弦進行，同步亮起鋼琴鍵位圖，支援慢放移調跟彈與匯出 .mid 和弦音軌。",
      stepsKicker: "01 / 和弦辨識",
      stepsHeading: "3 步驟抓出歌曲和弦並同步跟彈",
      steps: [
        {
          title: "放入 MP3 或 WAV 歌曲",
          desc: "本機 DSP 引擎沿時間軸即時辨識大小三和弦轉換，並附上調性與 BPM。",
        },
        {
          title: "看鋼琴鍵位圖、慢放或移調練習",
          desc: "點擊任一和弦卡片即可從該秒起播，支援 0.5×–1.0× 慢速練習、單段循環與 ±6 半音移調。",
        },
        {
          title: "複製和弦譜或匯出 .mid 和弦軌",
          desc: "一鍵複製文字和弦進行，或匯出與原曲 BPM 同步的標準 .mid 和弦檔直接編曲。",
        },
      ],
      table: {
        kicker: "02 / 練琴與編曲整合功能",
        heading: "和弦偵測工作台內建哪些實用工具？",
        columns: ["功能", "實際用途", "適用對象"],
        rows: [
          ["即時鋼琴鍵位圖", "同步標示當前和弦的組成三音，並可單獨試聽和弦音色", "鋼琴與鍵盤自學者"],
          ["慢速播放與單段循環", "將快速換和弦段落放慢至 0.5× 反覆跟彈", "吉他與木吉他彈唱玩家"],
          ["一鍵升降移調（±6 半音）", "同步轉換和弦代號、鋼琴鍵位與試聽音高", "翻唱歌手與移調夾使用者"],
          ["匯出 .mid 和弦音軌", "生成對齊歌曲 BPM 的標準三和弦 .mid 檔案", "FL Studio / Ableton 編曲人"],
        ],
      },
      faqs: [
        {
          question: "匯出的 .mid 和弦檔包含哪些內容？",
          lead: "包含對齊原曲時間軸與 BPM 的標準三和弦 MIDI 音軌。",
          body: "直接拖進 DAW 掛上鋼琴、電鋼琴或 Pad 音色，就能立刻作為伴奏基底。",
        },
        {
          question: "可以偵測七和弦（7th）或複雜爵士和弦嗎？",
          lead: "引擎優先聚焦 24 個最穩定的大小三和弦，以減少混音雜訊造成的誤判。",
          body: "七和弦或延伸和弦通常會歸類至最接近的基礎大小三和弦，乾淨的原聲伴奏辨識度最高。",
        },
        {
          question: "移調功能只會改文字，還是連鋼琴鍵位與試聽音高都會改？",
          lead: "文字和弦標籤、鋼琴鍵位高亮與單獨試聽和弦的音高會全部同步移調。",
          body: "非常適合搭配吉他移調夾（Capo）或尋找最適合自己音域的調性。",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "免費線上 MIDI 轉 MP3 轉檔工具 — 瀏覽器本機合成 MP3 與無損 WAV",
      metaDescription:
        "在瀏覽器本機將任意 .mid 檔案免費合成為 128 kbps MP3 與無損 WAV 音訊檔。免安裝軟體、免註冊、零伺服器上傳。",
      h1: "免費線上 MIDI 轉 MP3 轉檔工具",
      subtitle:
        "在瀏覽器本機將 .mid 或 .midi 檔案直接合成為可播放的 128 kbps MP3 與無損 WAV 音訊檔，零上傳、秒級完成。",
      stepsKicker: "01 / 本機音訊合成",
      stepsHeading: "3 步驟將 MIDI 合成為 MP3 與 WAV",
      steps: [
        {
          title: "放入 .mid 或 .midi 檔案",
          desc: "瀏覽器端即時讀取所有音符時間、時值與敲擊力度資訊。",
        },
        {
          title: "本機鋼琴合成與 LAME MP3 編碼",
          desc: "在瀏覽器內完成鋼琴音色合成，同時生成 128 kbps MP3 與無損 WAV。",
        },
        {
          title: "即時試聽並下載音訊檔",
          desc: "下載後即可直接在手機、LINE、社群平台或剪輯軟體中播放使用。",
        },
      ],
      table: {
        kicker: "02 / 匯出格式選擇",
        heading: "該下載 MP3 還是無損 WAV？",
        columns: ["輸出格式", "檔案特性", "推薦用途"],
        rows: [
          ["MP3（128 kbps）", "體積輕巧、所有手機與播放器皆相容", "即時分享 Demo、LINE 傳檔、日常聆聽"],
          ["WAV（無壓縮 PCM）", "無損音質、檔案較大", "匯入 DAW 混音、影片後製與母帶處理"],
        ],
      },
      faqs: [
        {
          question: "為什麼轉出來的 MP3 是鋼琴音色？",
          lead: "我們採用輕量級瀏覽器鋼琴合成器，讓您無需下載數百 MB 音色庫即可在幾秒內完成轉檔。",
          body: "若需管弦樂、吉他或合成器音色，可將 .mid 匯入 DAW 掛載專業音源。",
        },
        {
          question: "可以替剛轉好的 MP3 加上歌名、歌手和專輯封面嗎？",
          lead: "可以，點選「MP3 標籤編輯器」即可在不重新壓縮音質的前提下補齊 ID3v2 資訊與封面。",
          body: "同樣 100% 免費且於瀏覽器本機完成。",
        },
        {
          question: "我的 MIDI 檔在轉檔時會被上傳嗎？",
          lead: "不會，鋼琴合成與 LAME MP3 編碼全程在您的瀏覽器端執行。",
          body: "您的原創旋律與編曲檔案完全保密。",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "免費線上 MIDI 轉五線譜工具 — 互動鋼琴譜、PDF 列印、SVG 與 MusicXML",
      metaDescription:
        "在瀏覽器本機將 .mid 檔轉為互動式鋼琴大譜表（高音與低音譜號），支援即時播放游標、音名標註、乾淨 PDF 列印、SVG 與 MusicXML 匯出。",
      h1: "免費線上 MIDI 轉五線譜工具",
      subtitle:
        "將任意 .mid 檔轉成互動式鋼琴雙手五線譜，支援即時跟譜游標、C D E / Do Re Mi 音名、慢放移調、乾淨 PDF 列印、SVG 與 MusicXML。",
      stepsKicker: "01 / 生成五線譜",
      stepsHeading: "3 步驟將 MIDI 轉為互動五線譜與 PDF",
      steps: [
        {
          title: "開啟 .mid 或 .midi 檔案",
          desc: "系統依中央 C（C4）自動分派右手（高音譜號）與左手（低音譜號）大譜表。",
        },
        {
          title: "開啟音名標註並跟隨即時游標聽譜",
          desc: "自由切換雙手或單手譜、開啟 C D E / Do Re Mi 音名，放慢至 0.5× 邊聽邊練。",
        },
        {
          title: "列印乾淨 PDF 或匯出 MusicXML / SVG",
          desc: "可先修改譜面標題再列印/另存乾淨 PDF，或下載向量 .svg 與 MuseScore 專用 .musicxml。",
        },
      ],
      table: {
        kicker: "02 / 匯出格式對照",
        heading: "PDF 列印、向量 SVG 與 MusicXML 該選哪一種？",
        columns: ["匯出格式", "是否可再編輯？", "最適合情境"],
        rows: [
          ["列印 / 另存 PDF", "純淨樂譜排版、不含網頁雜訊", "鋼琴初學者、音樂老師、平板看譜或紙本列印"],
          ["MusicXML (.musicxml)", "100% 可編輯（音符、指法、歌詞）", "MuseScore、Sibelius、Finale 與 Dorico 使用者"],
          ["向量 SVG (.svg)", "無限放大不失真", "製作音樂簡報、教學講義或部落格插圖"],
        ],
      },
      faqs: [
        {
          question: "匯出的 MusicXML 可以用哪些打譜軟體開啟？",
          lead: "相容市面上幾乎所有主流專業打譜軟體。",
          body: "可直接在 MuseScore（免費）、Dorico、Sibelius、Finale 與 Guitar Pro 中開啟並細部排版。",
        },
        {
          question: "可以把 MP3 歌曲轉成五線譜嗎？",
          lead: "可以，2 個免費步驟搞定：先在首頁將 MP3 轉成 MIDI，再將 .mid 匯入本頁即可看譜與列印 PDF。",
          body: "全程在瀏覽器本機運作，免註冊。",
        },
        {
          question: "初學者可以在音符旁邊顯示 Do Re Mi 音名嗎？",
          lead: "可以，在上方工具列將「音名」切換為「C D E」或「Do Re」即可。",
          body: "音名會即時顯示在每個音符旁，且列印或另存 PDF 時也會完整保留。",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "免費線上 MP3 轉五線譜工具 — 互動鋼琴譜、PDF 列印、MusicXML 與 MIDI",
      metaDescription:
        "在瀏覽器本機以 AI 將 MP3、WAV、M4A 或麥克風錄音直接轉為可列印鋼琴五線譜。100% 免費、免註冊、即時播放游標、C D E / Do Re 音名、PDF、MusicXML 與 MIDI。",
      h1: "免費線上 MP3 轉五線譜工具",
      subtitle:
        "開啟 MP3/WAV 或使用麥克風錄音，裁切片段後在瀏覽器本機一鍵生成互動鋼琴五線譜，支援即時跟譜游標、音名標註、乾淨 PDF 列印、MusicXML、SVG 與 .mid。",
      stepsKicker: "01 / 音訊直出五線譜",
      stepsHeading: "3 步驟將 MP3 音訊轉成可列印五線譜",
      steps: [
        {
          title: "拖曳 MP3 / WAV 或麥克風錄音",
          desc: "在瀏覽器本機載入音訊或直接哼唱旋律，用波形裁切器框選最清晰的 15–120 秒段落。",
        },
        {
          title: "選擇辨識精細度與目標譜表",
          desc: "挑選「簡潔 / 均衡 / 精細」模式，並指定雙手大譜表、僅高音譜或僅低音譜。",
        },
        {
          title: "即時跟譜並匯出 PDF / MusicXML / MIDI",
          desc: "跟著即時游標試聽核對，開啟 C D E 或 Do Re 音名，一鍵列印乾淨 PDF 或下載 .musicxml、.svg、.mid。",
        },
      ],
      table: {
        kicker: "02 / 各類音源建議設定",
        heading: "不同音訊來源轉五線譜的最佳參數搭配",
        columns: ["音訊來源", "建議設定", "為什麼效果更佳"],
        rows: [
          ["獨奏鋼琴 / 電鋼琴", "均衡模式 + 雙手大譜表", "依中央 C（C4）自動分派高音右手與低音左手"],
          ["人聲清唱 / 長笛 / 小提琴", "簡潔模式 + 僅高音譜", "過濾低頻雜訊，產出乾淨的單旋律高音五線譜"],
          ["貝斯 / 大提琴 / 左手低音", "簡潔模式 + 僅低音譜", "專注低音譜表，減少多餘的加線"],
          ["多樂器完整流行歌曲", "裁切 15–60 秒副歌 + 簡潔模式", "避開重鼓點段落或先分離人聲/鋼琴分軌，譜面最整潔"],
        ],
      },
      faqs: [
        {
          question: "真的可以免費把 MP3 轉成可列印的鋼琴五線譜 PDF 嗎？",
          lead: "是的，100% 免費、免註冊、無預覽秒數截斷，轉換後可直接列印或另存乾淨 PDF。",
          body: "不同於只開放試看 15 秒就要求付費訂閱的雲端採譜網站，我們的本機 AI 在瀏覽器內完成辨識，並同步開放 PDF、MusicXML、SVG 與 .mid 全格式匯出。",
        },
        {
          question: "為什麼建議先裁切 15–120 秒再轉五線譜？",
          lead: "聚焦主旋律或副歌段落不僅轉檔更快，生成的五線譜也更乾淨好讀。",
          body: "跳過鼓組前奏或複雜間奏能大幅減少零碎雜音符，更適合直接列印練琴。",
        },
        {
          question: "初學者可以在五線譜上顯示 Do Re Mi 音名嗎？",
          lead: "可以，在譜面上方工具列將「音名」切換為「C D E」或「Do Re」即可。",
          body: "音名會顯示在每個音符旁，且列印或另存 PDF 時會完整保留。",
        },
        {
          question: "轉五線譜的同時也能下載 .mid 與 MusicXML 嗎？",
          lead: "可以，底部匯出列一鍵提供 PDF、.musicxml、.svg 與標準 .mid 四種格式。",
          body: "您可以列印 PDF 練琴、用 MuseScore 編輯 .musicxml 指法，或把 .mid 匯入 FL Studio / Logic Pro 編曲。",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "免費線上鋼琴轉 MIDI 工具 — 左右手雙軌分色，Synthesia 瀑布流就緒",
      metaDescription:
        "在瀏覽器本機將獨奏鋼琴 MP3、WAV、M4A 或麥克風錄音轉為左右手雙軌 MIDI（.mid），支援雙色鋼琴捲簾、可調分界點、單手試聽與 Synthesia 匯入。",
      h1: "免費線上鋼琴轉 MIDI 工具",
      subtitle:
        "專為鋼琴錄音設計：依中央 C 自動分離左右手為雙軌 .mid（Synthesia 就緒），搭配雙色鋼琴捲簾、即時分界點調整與單手慢放試聽。",
      stepsKicker: "01 / 鋼琴雙軌採譜流程",
      stepsHeading: "3 步驟將鋼琴錄音轉為 Synthesia 雙軌 MIDI",
      steps: [
        {
          title: "拖曳鋼琴音訊或麥克風即時錄音",
          desc: "載入 MP3、WAV、M4A 鋼琴檔或直接錄製電鋼/原聲鋼琴演奏，並裁切需要的段落。",
        },
        {
          title: "調整左右手分界點並單手試聽",
          desc: "橘色為右手、藍色為左手，可即時切換 G3 / C4 / E4 分界點並以 0.5× 慢速單手試聽。",
        },
        {
          title: "一鍵下載雙軌 .mid（Synthesia / DAW）",
          desc: "匯出含獨立右手軌與左手軌的標準 .mid，匯入 Synthesia 即自動分色練琴。",
        },
      ],
      table: {
        kicker: "02 / 鋼琴雙軌 vs 一般單軌",
        heading: "為什麼鋼琴曲更適合使用雙軌 MIDI（左右手分離）？",
        columns: ["功能特色", "鋼琴雙軌 MIDI（本頁專屬）", "一般單軌 MIDI"],
        rows: [
          ["Synthesia 瀑布流分色", "自動將 Track 1（右手）與 Track 2（左手）分色顯示", "所有音符同一顏色，難以分手練習"],
          ["左右手分界點", "即時切換 G3 / C4 / E4，免重新執行 AI", "無法調整分界點"],
          ["分手練習試聽", "支援僅聽右手、僅聽左手與 0.5×–1× 變速", "僅能合併播放全部音符"],
          ["88 鍵音域與力度", "限定標準鋼琴 A0–C8 音域，完整保留觸鍵力度", "一般多樂器音域"],
        ],
      },
      faqs: [
        {
          question: "匯出的雙軌 .mid 匯入 Synthesia 後會自動區分左手與右手顏色嗎？",
          lead: "會，雙軌 .mid 內含獨立的「Piano Right Hand」與「Piano Left Hand」兩條音軌。",
          body: "匯入 Synthesia、Flowkey 或 MuseScore 後會自動分派左右手顏色，方便單手練習。",
        },
        {
          question: "左右手分界點該選 G3、C4 還是 E4？",
          lead: "建議先從預設中央 C（C4）開始，再依雙色鋼琴捲簾分佈即時微調。",
          body: "左手伴奏偏低可選 G3，伴奏跨至中音區可選 E4；切換後顏色與匯出音軌立即更新。",
        },
        {
          question: "會保留鋼琴演奏的按鍵力度（Velocity）嗎？",
          lead: "會，每個偵測到的音符皆保留真實力度與時值。",
          body: "在 Synthesia、Pianoteq 或 DAW 中播放都能維持原本的強弱表情。",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "免費線上人聲/哼唱轉 MIDI 工具 — 單音淨化、氣息過濾與移調",
      metaDescription:
        "在瀏覽器本機將清唱、哼唱或手機 M4A 語音備忘錄轉為乾淨的單音旋律 MIDI（.mid），支援單音鎖定、氣息過濾、男/女聲音域預設與 ±12 半音移調。",
      h1: "免費線上人聲 / 哼唱轉 MIDI 工具",
      subtitle:
        "對著麥克風哼唱旋律，或拖曳人聲乾聲 / iPhone M4A 語音備忘錄，一鍵單音鎖定、過濾氣息雜音並匯出純淨的旋律 .mid 檔案。",
      stepsKicker: "01 / 哼唱與人聲轉 MIDI",
      stepsHeading: "3 步驟將人聲或哼唱轉為純淨 MIDI 旋律",
      steps: [
        {
          title: "麥克風哼唱錄音或開啟語音備忘錄",
          desc: "直接在瀏覽器哼出靈感，或拖曳 MP3、WAV、M4A 人聲檔並裁切清晰樂句。",
        },
        {
          title: "即時開啟單音鎖定、氣息過濾與移調",
          desc: "預設開啟單音鎖定消除泛音雜訊，可切換 80ms / 140ms 氣息過濾與 ±12 半音移調，免重跑引擎。",
        },
        {
          title: "試聽核對並下載 .mid 匯入 DAW",
          desc: "下載純淨單音旋律 .mid，直接拖進 FL Studio、Ableton 或 Logic Pro 換上任意樂器音色。",
        },
      ],
      table: {
        kicker: "02 / 人聲淨化 vs 一般轉檔",
        heading: "為什麼人聲/哼唱更適合使用單音淨化 MIDI 模式？",
        columns: ["功能特色", "人聲轉 MIDI（本頁專屬）", "一般複音音訊轉 MIDI"],
        rows: [
          ["單音旋律鎖定", "同一時間僅保留最強主旋律音符，消除泛音雜訊", "容易將人聲泛音誤判為重疊和弦"],
          ["氣息與唇齒音過濾", "支援 80ms / 140ms 即時濾除呼吸短碎點", "句首與句尾容易殘留零碎雜音點"],
          ["男/女聲音域預設", "一鍵依全人聲 / 男聲 (E2–G4) / 女聲 (F3–C6) 篩選", "容易收錄環境低頻嗡鳴或高頻雜訊"],
          ["一鍵移調 (±12 半音)", "匯出前直接升/降半音或八度對齊歌曲調性", "需匯入 DAW 後再手動移調"],
        ],
      },
      faqs: [
        {
          question: "不會彈鋼琴，直接對著麥克風哼唱或吹口哨也能轉 MIDI 嗎？",
          lead: "完全可以，點擊「開始錄音」哼出單音旋律，幾秒就能產出標準 .mid。",
          body: "無需樂理基礎或 MIDI 鍵盤，在安靜環境清晰哼唱即可匯入 DAW 換成任何樂器音色。",
        },
        {
          question: "為什麼人聲轉 MIDI 需要開啟「單音鎖定」與「氣息過濾」？",
          lead: "人聲一次只唱一個音，但換氣聲、氣音與泛音容易觸發多餘碎音符。",
          body: "開啟單音鎖定與 80ms/140ms 氣息過濾後，鋼琴捲簾會即時淨化音符，無需重新分析。",
        },
        {
          question: "手機 iPhone 錄製的 .m4a 語音備忘錄可以直接轉換嗎？",
          lead: "可以，直接拖曳 .m4a、.mp3 或 .wav 檔案，全部於瀏覽器本機免費處理。",
          body: "檔案絕不上傳伺服器，保護您尚未發表的原創旋律 Demo。",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "免費線上 M4A 轉 MIDI 轉檔工具 — iPhone 語音備忘錄直轉 .mid",
      metaDescription:
        "免先轉 MP3，直接在瀏覽器本機將 M4A (AAC) 與 iPhone 語音備忘錄轉為標準 MIDI (.mid) 音符。100% 免費、免註冊、內建波形裁切與鋼琴捲簾試聽。",
      h1: "免費線上 M4A 轉 MIDI 轉檔工具",
      subtitle:
        "直接將 iPhone 語音備忘錄與 M4A (AAC) 錄音在瀏覽器本機轉為可編輯的 .mid 音符，支援裁切雜音、鋼琴捲簾試聽，零伺服器上傳。",
      ctaLabel: "選擇 M4A / 語音備忘錄",
      stepsKicker: "01 / 語音備忘錄轉 MIDI",
      stepsHeading: "3 步驟將 M4A 與 iPhone 語音備忘錄轉為 MIDI",
      steps: [
        {
          title: "拖曳 M4A 檔案或 iPhone 語音備忘錄",
          desc: "在 iPhone「語音備忘錄」點分享 → 儲存到「檔案」或 AirDrop 後直接開啟，無需先轉 MP3。",
        },
        {
          title: "裁切前後雜音並選擇精細度",
          desc: "用波形條裁掉開頭拿手機的聲響與空白，挑選簡潔、均衡或精細模式。",
        },
        {
          title: "鋼琴捲簾試聽並下載標準 .mid",
          desc: "聽音核對後一鍵下載 .mid，直接匯入 GarageBand、Logic Pro 或 FL Studio。",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "為什麼直接 M4A 轉 MIDI 比先轉成 MP3 更乾淨？",
        columns: ["音訊格式", "常見來源", "轉 MIDI 說明"],
        rows: [
          ["M4A / AAC (.m4a)", "iPhone 語音備忘錄、手機錄音、Apple 音訊", "瀏覽器原生直解，避免二次有損壓縮，音符更乾淨"],
          ["MP3 (.mp3)", "流行歌曲、伴奏、Demo", "相容性廣，但同位元率下壓縮效率略低於 AAC"],
          ["WAV (.wav)", "錄音室無損分軌（Stem）", "無壓縮 PCM，複雜鋼琴複音辨識準度最高"],
        ],
      },
      faqs: [
        {
          question: "如何把 iPhone「語音備忘錄」的 .m4a 檔案轉成 MIDI？",
          lead: "在語音備忘錄點「分享 → 儲存到檔案」或 AirDrop 到電腦，再直接拖進本頁即可。",
          body: "裁切前後雜音後就能在瀏覽器本機一鍵產出標準 .mid 檔。",
        },
        {
          question: "需要先將 M4A 轉成 MP3 或 WAV 再轉 MIDI 嗎？",
          lead: "完全不需要，瀏覽器會原生直接解碼 M4A (AAC) 音訊。",
          body: "省去中間轉 MP3 的步驟不只更快，也能避免二次壓縮造成音質劣化。",
        },
        {
          question: "匯出的 .mid 可以直接匯入 Mac / iPad 的 GarageBand 或 Logic Pro 嗎？",
          lead: "可以，匯出的是標準 SMF (.mid) 檔案，所有主流 DAW 皆完整支援。",
          body: "拖進 GarageBand、Logic Pro、FL Studio 或 Ableton Live 即可自由替換樂器音色。",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "免費線上 MP3 標籤編輯器 — 無損修改 ID3v2 資訊與專輯封面",
      metaDescription:
        "在瀏覽器本機免費編輯 MP3 歌名、歌手、專輯、年份、曲風、備註與專輯封面圖。標準 ID3v2.3 寫入，不重新壓縮音質、零上傳。",
      h1: "免費線上 MP3 標籤編輯器",
      subtitle:
        "在瀏覽器本機修改 MP3 的歌名、演出者、專輯、曲風與專輯封面圖 — 100% 無損保留原始音質、零伺服器上傳。",
      stepsKicker: "01 / 標籤編輯流程",
      stepsHeading: "3 步驟無損修改 MP3 中繼資料與封面",
      steps: [
        {
          title: "拖曳 MP3 檔案至工具區",
          desc: "立即在本機讀取既有 ID3v2.3 / ID3v2.4 / ID3v1 標籤與內嵌專輯封面。",
        },
        {
          title: "編輯歌曲資訊並更換封面圖",
          desc: "填寫歌名、演出者、專輯、年份、曲目編號、曲風與備註，支援 JPG、PNG 或 WebP 封面。",
        },
        {
          title: "儲存並下載原音質 .mp3",
          desc: "僅重寫檔案開頭的 ID3v2.3 標頭，原始 MP3 音訊資料逐位元完整保留。",
        },
      ],
      table: {
        kicker: "02 / 支援的 ID3v2.3 欄位",
        heading: "可編輯的 MP3 中繼資料與 ID3v2 框架",
        columns: ["欄位名稱", "ID3v2 框架", "播放器顯示效果"],
        rows: [
          ["歌曲名稱", "TIT2", "Apple Music、Windows、Android、iOS 與車機螢幕"],
          ["演出者 / 專輯演出者", "TPE1 / TPE2", "歌手分類與合輯專輯歸檔"],
          ["專輯 / 年份 / 曲目編號", "TALB / TYER / TRCK", "正確排序專輯曲目（例如 1/12）"],
          ["曲風 / 備註", "TCON / COMM", "曲風分類，或記錄 BPM、調性與製作名單"],
          ["專輯封面圖", "APIC", "內嵌於 MP3 標頭的方形 JPG/PNG 封面"],
        ],
      },
      faqs: [
        {
          question: "編輯 MP3 標籤會降低音質嗎？",
          lead: "不會，編輯 ID3v2 標籤完全不會重新編碼音訊（100% 無損）。",
          body: "工具僅替換檔案前端的中繼資料區段，原始 MP3 音訊內容分毫不變。",
        },
        {
          question: "繁體中文歌名在 Windows 和車用音響上會變亂碼嗎？",
          lead: "不會，我們採用相容性最廣的 ID3v2.3 搭配 Unicode UTF-16 編碼寫入。",
          body: "繁體中文在 Windows、macOS、iOS、Android、VLC 與多數車機上都能正確顯示。",
        },
        {
          question: "專輯封面建議使用多大尺寸的圖片？",
          lead: "建議使用 500×500 至 1000×1000 像素的方形 JPG 或 PNG 圖片。",
          body: "若您選取 WebP 圖片，瀏覽器會在本機自動轉成相容性最高的 JPEG 後內嵌。",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "關於 MP3toMIDI.cc — 免費瀏覽器本機音訊與 MIDI 工具集",
      metaDescription:
        "認識 MP3toMIDI.cc：10 款 100% 在瀏覽器本機運作的免費音訊與 MIDI 工具及開源致謝。",
      kicker: "關於我們",
      h1: "關於 MP3toMIDI.cc",
      intro:
        "MP3toMIDI.cc 是一套注重隱私、100% 免費且完全在瀏覽器本機運作的音訊與 MIDI 工具集，為音樂人、獨立編曲者、音樂老師與自學者打造。",
      sections: [
        {
          heading: "為什麼堅持 100% 瀏覽器本機處理？",
          body: "為了免除排隊等待、隱藏收費以及把私人錄音上傳到外部伺服器的風險，全站 10 款工具皆設計為在您的裝置瀏覽器內完成運算。",
        },
        {
          heading: "開源專案致謝",
          body: "音訊轉 MIDI 採用 @spotify/basic-pitch（Apache-2.0），MIDI 解析與合成採用 @tonejs/midi 與 Tone.js（MIT），本機 MP3 編碼採用 @breezystack/lamejs（LGPL-3.0）。",
        },
      ],
      contactPrompt: "意見回饋、問題回報或合作洽詢：",
    },
    privacy: {
      metaTitle: "隱私權政策 — MP3toMIDI.cc",
      metaDescription:
        "MP3toMIDI.cc 隱私權政策：所有音訊、MIDI 與圖片檔皆在瀏覽器本機處理，絕不上傳伺服器。",
      kicker: "隱私權",
      h1: "隱私權政策",
      updatedLabel: "最後更新：2026",
      sections: [
        {
          heading: "1. 絕不上傳音訊或個人檔案至伺服器",
          body: "所有轉檔與分析工具僅於您的瀏覽器記憶體中執行。任何 MP3、WAV、MIDI、麥克風錄音或專輯封面圖片都不會傳送或儲存至我們的伺服器。",
        },
        {
          heading: "2. 選擇性流量分析 Cookie",
          body: "Google Analytics 4、Microsoft Clarity 與 Ahrefs Analytics 僅在您於 Cookie 橫幅點選「接受」後載入；若選擇「僅必要項目」，則不會執行任何分析腳本。",
        },
      ],
      contactPrompt: "隱私權相關疑問請聯絡：",
    },
    "cookie-policy": {
      metaTitle: "Cookie 政策 — MP3toMIDI.cc",
      metaDescription:
        "說明 MP3toMIDI.cc 如何使用必要的本機儲存與選擇性分析 Cookie。",
      kicker: "Cookie",
      h1: "Cookie 政策",
      sections: [
        {
          heading: "1. 必要本機儲存",
          body: "我們透過瀏覽器 localStorage 記錄您的 Cookie 偏好設定，以避免重複跳出提示。由於全站無帳號登入機制，因此不使用登入工作階段 Cookie。",
        },
        {
          heading: "2. 選擇性統計 Cookie",
          body: "僅於您點選「接受」時啟用，用來協助我們改善工具效能與瀏覽器相容性。",
        },
      ],
      contactPrompt: "Cookie 相關疑問請聯絡：",
    },
    terms: {
      metaTitle: "服務條款 — MP3toMIDI.cc",
      metaDescription:
        "MP3toMIDI.cc 服務條款：本機處理說明、著作權責任與自動辨識精準度聲明。",
      kicker: "服務條款",
      h1: "服務條款",
      sections: [
        {
          heading: "1. 著作權與合法使用",
          body: "您聲明並保證對在 MP3toMIDI.cc 上處理的音訊、MIDI 或圖片檔案擁有合法權利或授權。將商業音樂轉為 MIDI 並不代表取得原曲的著作權授權。",
        },
        {
          heading: "2. 依「現狀」提供服務",
          body: "全站工具免費依現狀提供。自動辨識結果（音符、BPM、調性與和弦）在複雜混音中可能存有誤差，僅供創作參考與練習輔助。",
        },
      ],
      contactPrompt: "法務或著作權相關通知：",
    },
    contact: {
      metaTitle: "聯絡我們與著作權聲明 — MP3toMIDI.cc",
      metaDescription:
        "聯絡 MP3toMIDI.cc 團隊回報錯誤、提出功能建議或提交著作權通知。",
      kicker: "聯絡與支援",
      h1: "聯絡我們與著作權聲明",
      intro:
        "若您遇到瀏覽器使用問題、希望建議新功能，或需提交著作權通知，歡迎隨時透過下方官方電子郵件與我們聯繫。",
      sections: [
        {
          heading: "不託管檔案聲明",
          body: "MP3toMIDI.cc 僅提供在瀏覽器端執行的音訊與 MIDI 工具，不託管、儲存或散佈任何使用者檔案或來自串流平台的受著作權保護內容。",
        },
      ],
      contactPrompt: "官方聯絡信箱：",
    },
  },
};
