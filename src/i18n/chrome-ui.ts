import type { Locale } from "@/i18n/config";
import type { UiCopy } from "@/i18n/ui";

export type ChromeUiCopy = Pick<UiCopy, "header" | "footer" | "cookie">;

const CHROME_UI: Record<Locale, ChromeUiCopy> = {
  "en": {
    "header": {
      "moreTools": "More Tools",
      "allFreeTools": "All Free Tools",
      "languageLabel": "Language",
      "about": "About",
      "contact": "Contact",
      "toggleMenuAria": "Toggle navigation menu",
      "selectLanguageAria": "Select language",
      "moreToolsAria": "More Audio & MIDI Tools",
      "languagesAria": "Available languages"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Free, browser-based MP3 to MIDI converter. Local processing, no signup.",
      "toolsHeading": "Tools",
      "legalHeading": "Legal & Support",
      "rightsPrefix": "All rights reserved. Contact:",
      "trademarkNotice": "All product names and trademarks (including Spotify, GarageBand, FL Studio, Logic, and Ableton) are the property of their respective owners. Use does not imply affiliation or endorsement."
    },
    "cookie": {
      "message": "Your audio always stays local in your browser. We use analytics cookies (Google Analytics 4 & Microsoft Clarity) to improve tool reliability.",
      "policyLink": "Cookie Policy",
      "essentialOnly": "Essential Only",
      "accept": "Accept"
    }
  },
  "zh": {
    "header": {
      "moreTools": "更多工具",
      "allFreeTools": "全部免费工具",
      "languageLabel": "切换语言",
      "about": "关于我们",
      "contact": "联系与版权",
      "toggleMenuAria": "切换导航菜单",
      "selectLanguageAria": "选择语言",
      "moreToolsAria": "更多音频与 MIDI 工具",
      "languagesAria": "可选语言列表"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — 免费、隐私优先的浏览器本地 MP3 转 MIDI 与音频分析工具箱。无需注册、零文件上传。",
      "toolsHeading": "免费工具",
      "legalHeading": "法律与支持",
      "rightsPrefix": "保留所有权利。联系邮箱：",
      "trademarkNotice": "文中提及的所有产品名称与商标（包括 Spotify、GarageBand、FL Studio、Logic、Ableton 等）均归各自所有者所有，提及不代表任何从属或背书关系。"
    },
    "cookie": {
      "message": "你的音频始终保留在本地浏览器中，不会上传到服务器。我们使用统计 Cookie（Google Analytics 4 与 Microsoft Clarity）来改进工具稳定性。",
      "policyLink": "Cookie 政策",
      "essentialOnly": "仅必要",
      "accept": "接受"
    }
  },
  "zh-TW": {
    "header": {
      "moreTools": "更多工具",
      "allFreeTools": "全部免費工具",
      "languageLabel": "語言",
      "about": "關於我們",
      "contact": "聯絡我們",
      "toggleMenuAria": "開啟導覽選單",
      "selectLanguageAria": "選擇語言",
      "moreToolsAria": "更多音訊與 MIDI 工具",
      "languagesAria": "支援語言列表"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — 免費、注重隱私的瀏覽器本機 MP3 轉 MIDI 與音訊工具集。100% 本機處理，絕不上傳檔案至伺服器。",
      "toolsHeading": "免費工具",
      "legalHeading": "資訊與條款",
      "rightsPrefix": "保留所有權利。聯絡信箱：",
      "trademarkNotice": "文中提及之產品名稱與商標（如 Spotify、GarageBand、FL Studio、Logic、Ableton 等）均屬其各自所有者，並不代表任何合作關係。"
    },
    "cookie": {
      "message": "您的音訊檔案僅在瀏覽器本機處理。我們使用分析 Cookie（Google Analytics 4、Microsoft Clarity）來持續改善工具體驗。",
      "policyLink": "Cookie 政策",
      "essentialOnly": "僅必要項目",
      "accept": "接受"
    }
  },
  "fr": {
    "header": {
      "moreTools": "Plus d'outils",
      "allFreeTools": "Tous les outils gratuits",
      "languageLabel": "Langue",
      "about": "À propos",
      "contact": "Contact",
      "toggleMenuAria": "Ouvrir le menu de navigation",
      "selectLanguageAria": "Choisir la langue",
      "moreToolsAria": "Autres outils audio et MIDI",
      "languagesAria": "Langues disponibles"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Convertisseur MP3 en MIDI gratuit et privé directement dans votre navigateur. Traitement local, sans inscription.",
      "toolsHeading": "Outils gratuits",
      "legalHeading": "Mentions légales",
      "rightsPrefix": "Tous droits réservés. Contact :",
      "trademarkNotice": "Tous les noms de produits et marques cités (Spotify, GarageBand, FL Studio, Logic, Ableton, etc.) appartiennent à leurs propriétaires respectifs. Leur mention n'implique aucune affiliation."
    },
    "cookie": {
      "message": "Vos fichiers audio restent toujours en local dans votre navigateur. Nous utilisons des cookies d'analyse (Google Analytics 4 et Microsoft Clarity) pour améliorer la fiabilité des outils.",
      "policyLink": "Politique de cookies",
      "essentialOnly": "Essentiels uniquement",
      "accept": "Accepter"
    }
  },
  "de": {
    "header": {
      "moreTools": "Mehr Tools",
      "allFreeTools": "Alle kostenlosen Tools",
      "languageLabel": "Sprache",
      "about": "Über uns",
      "contact": "Kontakt",
      "toggleMenuAria": "Navigationsmenü umschalten",
      "selectLanguageAria": "Sprache wählen",
      "moreToolsAria": "Weitere Audio- und MIDI-Tools",
      "languagesAria": "Verfügbare Sprachen"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Kostenloser, privater MP3-zu-MIDI-Konverter direkt im Browser. Lokale Verarbeitung, ohne Anmeldung.",
      "toolsHeading": "Kostenlose Tools",
      "legalHeading": "Rechtliches & Support",
      "rightsPrefix": "Alle Rechte vorbehalten. Kontakt:",
      "trademarkNotice": "Alle genannten Produktnamen und Marken (einschließlich Spotify, GarageBand, FL Studio, Logic und Ableton) gehören ihren jeweiligen Eigentümern und begründen keine Partnerschaft."
    },
    "cookie": {
      "message": "Deine Audiodateien bleiben immer lokal in deinem Browser. Wir nutzen Analyse-Cookies (Google Analytics 4 & Microsoft Clarity) zur Verbesserung der Zuverlässigkeit.",
      "policyLink": "Cookie-Richtlinie",
      "essentialOnly": "Nur notwendige",
      "accept": "Akzeptieren"
    }
  },
  "es": {
    "header": {
      "moreTools": "Más herramientas",
      "allFreeTools": "Todas las herramientas gratis",
      "languageLabel": "Idioma",
      "about": "Acerca de",
      "contact": "Contacto",
      "toggleMenuAria": "Abrir menú de navegación",
      "selectLanguageAria": "Seleccionar idioma",
      "moreToolsAria": "Más herramientas de audio y MIDI",
      "languagesAria": "Idiomas disponibles"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Conversor gratuito y privado de MP3 a MIDI en tu navegador. Procesamiento local, sin registro.",
      "toolsHeading": "Herramientas gratis",
      "legalHeading": "Legal y soporte",
      "rightsPrefix": "Todos los derechos reservados. Contacto:",
      "trademarkNotice": "Todos los nombres de productos y marcas citados (Spotify, GarageBand, FL Studio, Logic, Ableton, etc.) pertenecen a sus respectivos propietarios y no implican afiliación."
    },
    "cookie": {
      "message": "Tus archivos de audio siempre permanecen en local en tu navegador. Usamos cookies de análisis (Google Analytics 4 y Microsoft Clarity) para mejorar la fiabilidad.",
      "policyLink": "Política de cookies",
      "essentialOnly": "Solo esenciales",
      "accept": "Aceptar"
    }
  },
  "ja": {
    "header": {
      "moreTools": "その他ツール",
      "allFreeTools": "すべての無料ツール",
      "languageLabel": "言語",
      "about": "サイトについて",
      "contact": "お問い合わせ",
      "toggleMenuAria": "ナビゲーションメニューを開く",
      "selectLanguageAria": "言語を選択",
      "moreToolsAria": "その他のオーディオ・MIDIツール",
      "languagesAria": "対応言語一覧"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — 登録不要・完全無料のブラウザ完結型 MP3→MIDI 変換＆音楽解析ツール。音声は端末外へ送信されません。",
      "toolsHeading": "無料ツール",
      "legalHeading": "規約・サポート",
      "rightsPrefix": "All rights reserved. お問い合わせ：",
      "trademarkNotice": "記載されているすべての製品名・商標（Spotify、GarageBand、FL Studio、Logic、Ableton等）は各権利者に帰属し、提携や推奨を示すものではありません。"
    },
    "cookie": {
      "message": "音声ファイルは常にブラウザ内のみで処理されます。ツール改善のためアクセス解析 Cookie（Google Analytics 4・Microsoft Clarity）を使用しています。",
      "policyLink": "Cookie ポリシー",
      "essentialOnly": "必須のみ",
      "accept": "同意する"
    }
  },
  "ko": {
    "header": {
      "moreTools": "더 많은 도구",
      "allFreeTools": "모든 무료 도구",
      "languageLabel": "언어",
      "about": "소개",
      "contact": "문의하기",
      "toggleMenuAria": "탐색 메뉴 열기",
      "selectLanguageAria": "언어 선택",
      "moreToolsAria": "추가 오디오 및 MIDI 도구",
      "languagesAria": "지원 언어 목록"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — 회원가입 없이 무료로 쓰는 브라우저 로컬 MP3→MIDI 변환 및 오디오 분석 도구. 서버 업로드 제로.",
      "toolsHeading": "무료 도구",
      "legalHeading": "약관 및 지원",
      "rightsPrefix": "All rights reserved. 문의:",
      "trademarkNotice": "언급된 모든 제품명과 상표(Spotify, GarageBand, FL Studio, Logic, Ableton 등)는 각 소유자에게 있으며 제휴나 보증을 의미하지 않습니다."
    },
    "cookie": {
      "message": "오디오 파일은 항상 브라우저 내부에서만 처리됩니다. 도구 품질 개선을 위해 분석 쿠키(Google Analytics 4, Microsoft Clarity)를 사용합니다.",
      "policyLink": "쿠키 정책",
      "essentialOnly": "필수만 허용",
      "accept": "동의"
    }
  },
  "pt": {
    "header": {
      "moreTools": "Mais ferramentas",
      "allFreeTools": "Todas as ferramentas",
      "languageLabel": "Idioma",
      "about": "Sobre",
      "contact": "Contato",
      "toggleMenuAria": "Abrir menu de navegação",
      "selectLanguageAria": "Selecionar idioma",
      "moreToolsAria": "Mais ferramentas de áudio e MIDI",
      "languagesAria": "Idiomas disponíveis"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Conversor de MP3 para MIDI e ferramentas de áudio grátis direto no navegador. Zero envios ao servidor.",
      "toolsHeading": "Ferramentas grátis",
      "legalHeading": "Informações e suporte",
      "rightsPrefix": "Todos os direitos reservados. Contato:",
      "trademarkNotice": "Todos os nomes de produtos e marcas citados (Spotify, GarageBand, FL Studio, Logic, Ableton etc.) pertencem aos seus respectivos proprietários e não implicam afiliação."
    },
    "cookie": {
      "message": "Seus arquivos de áudio são sempre processados localmente no navegador. Usamos cookies de análise (Google Analytics 4, Microsoft Clarity) para melhorar as ferramentas.",
      "policyLink": "Política de Cookies",
      "essentialOnly": "Apenas essenciais",
      "accept": "Aceitar"
    }
  },
  "ru": {
    "header": {
      "moreTools": "Ещё инструменты",
      "allFreeTools": "Все бесплатные инструменты",
      "languageLabel": "Язык",
      "about": "О сайте",
      "contact": "Контакты",
      "toggleMenuAria": "Открыть меню навигации",
      "selectLanguageAria": "Выбрать язык",
      "moreToolsAria": "Дополнительные аудио- и MIDI-инструменты",
      "languagesAria": "Доступные языки"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — бесплатный онлайн-конвертер MP3 в MIDI и набор аудиоинструментов прямо в браузере. Без загрузки файлов на сервер.",
      "toolsHeading": "Бесплатные инструменты",
      "legalHeading": "Информация и поддержка",
      "rightsPrefix": "Все права защищены. Контакты:",
      "trademarkNotice": "Все упомянутые названия продуктов и торговые марки (Spotify, GarageBand, FL Studio, Logic, Ableton и др.) принадлежат их правообладателям и не означают аффилированность."
    },
    "cookie": {
      "message": "Ваши аудиофайлы всегда обрабатываются локально в браузере. Мы используем аналитические cookie (Google Analytics 4, Microsoft Clarity) для улучшения работы инструментов.",
      "policyLink": "Политика cookie",
      "essentialOnly": "Только необходимые",
      "accept": "Принять"
    }
  },
  "it": {
    "header": {
      "moreTools": "Altri strumenti",
      "allFreeTools": "Tutti gli strumenti gratis",
      "languageLabel": "Lingua",
      "about": "Chi siamo",
      "contact": "Contatti",
      "toggleMenuAria": "Apri il menu di navigazione",
      "selectLanguageAria": "Seleziona lingua",
      "moreToolsAria": "Altri strumenti audio e MIDI",
      "languagesAria": "Lingue disponibili"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Convertitore gratuito da MP3 a MIDI e strumenti audio direttamente nel browser. Zero caricamenti su server.",
      "toolsHeading": "Strumenti gratuiti",
      "legalHeading": "Informazioni e supporto",
      "rightsPrefix": "Tutti i diritti riservati. Contatti:",
      "trademarkNotice": "Tutti i nomi di prodotti e marchi citati (Spotify, GarageBand, FL Studio, Logic, Ableton ecc.) appartengono ai rispettivi proprietari e non implicano alcuna affiliazione."
    },
    "cookie": {
      "message": "I tuoi file audio vengono sempre elaborati localmente nel browser. Utilizziamo cookie analitici (Google Analytics 4, Microsoft Clarity) per migliorare gli strumenti.",
      "policyLink": "Cookie Policy",
      "essentialOnly": "Solo essenziali",
      "accept": "Accetta"
    }
  },
  "id": {
    "header": {
      "moreTools": "Alat lainnya",
      "allFreeTools": "Semua alat gratis",
      "languageLabel": "Bahasa",
      "about": "Tentang",
      "contact": "Kontak",
      "toggleMenuAria": "Buka menu navigasi",
      "selectLanguageAria": "Pilih bahasa",
      "moreToolsAria": "Alat audio dan MIDI lainnya",
      "languagesAria": "Bahasa yang tersedia"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Konverter MP3 ke MIDI dan alat audio gratis langsung di browser. Tanpa unggah file ke server.",
      "toolsHeading": "Alat gratis",
      "legalHeading": "Informasi & dukungan",
      "rightsPrefix": "Hak cipta dilindungi. Kontak:",
      "trademarkNotice": "Semua nama produk dan merek dagang yang disebutkan (Spotify, GarageBand, FL Studio, Logic, Ableton, dll.) adalah milik pemiliknya masing-masing dan tidak menyiratkan afiliasi."
    },
    "cookie": {
      "message": "File audio Anda selalu diproses secara lokal di browser. Kami menggunakan cookie analitik (Google Analytics 4, Microsoft Clarity) untuk meningkatkan kualitas alat.",
      "policyLink": "Kebijakan Cookie",
      "essentialOnly": "Esensial saja",
      "accept": "Terima"
    }
  },
  "vi": {
    "header": {
      "moreTools": "Thêm công cụ",
      "allFreeTools": "Tất cả công cụ miễn phí",
      "languageLabel": "Ngôn ngữ",
      "about": "Giới thiệu",
      "contact": "Liên hệ",
      "toggleMenuAria": "Mở menu điều hướng",
      "selectLanguageAria": "Chọn ngôn ngữ",
      "moreToolsAria": "Các công cụ âm thanh và MIDI khác",
      "languagesAria": "Danh sách ngôn ngữ hỗ trợ"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Bộ công cụ chuyển MP3 sang MIDI và xử lý âm thanh miễn phí ngay trên trình duyệt. Không tải tệp lên máy chủ.",
      "toolsHeading": "Công cụ miễn phí",
      "legalHeading": "Thông tin & hỗ trợ",
      "rightsPrefix": "Bảo lưu mọi quyền. Liên hệ:",
      "trademarkNotice": "Mọi tên sản phẩm và nhãn hiệu được đề cập (Spotify, GarageBand, FL Studio, Logic, Ableton, v.v.) thuộc về chủ sở hữu tương ứng và không hàm ý liên kết."
    },
    "cookie": {
      "message": "Tệp âm thanh của bạn luôn được xử lý cục bộ trên trình duyệt. Chúng tôi sử dụng cookie phân tích (Google Analytics 4, Microsoft Clarity) để cải thiện chất lượng công cụ.",
      "policyLink": "Chính sách Cookie",
      "essentialOnly": "Chỉ thiết yếu",
      "accept": "Chấp nhận"
    }
  },
  "th": {
    "header": {
      "moreTools": "เครื่องมือเพิ่มเติม",
      "allFreeTools": "เครื่องมือฟรีทั้งหมด",
      "languageLabel": "ภาษา",
      "about": "เกี่ยวกับเรา",
      "contact": "ติดต่อ",
      "toggleMenuAria": "เปิดเมนูนำทาง",
      "selectLanguageAria": "เลือกภาษา",
      "moreToolsAria": "เครื่องมือเสียงและ MIDI เพิ่มเติม",
      "languagesAria": "ภาษาที่รองรับ"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — แปลง MP3 เป็น MIDI และชุดเครื่องมือเสียงฟรีบนเบราว์เซอร์ ประมวลผลในเครื่อง 100% ไม่อัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์",
      "toolsHeading": "เครื่องมือฟรี",
      "legalHeading": "ข้อมูลและข้อกำหนด",
      "rightsPrefix": "สงวนลิขสิทธิ์ ติดต่อ:",
      "trademarkNotice": "ชื่อผลิตภัณฑ์และเครื่องหมายการค้าที่กล่าวถึง (Spotify, GarageBand, FL Studio, Logic, Ableton ฯลฯ) เป็นทรัพย์สินของเจ้าของแต่ละรายและไม่ได้หมายถึงการเป็นพันธมิตร"
    },
    "cookie": {
      "message": "ไฟล์เสียงของคุณจะประมวลผลบนเบราว์เซอร์ของคุณเท่านั้น เราใช้คุกกี้วิเคราะห์ (Google Analytics 4, Microsoft Clarity) เพื่อพัฒนาคุณภาพเครื่องมือ",
      "policyLink": "นโยบายคุกกี้",
      "essentialOnly": "เฉพาะที่จำเป็น",
      "accept": "ยอมรับ"
    }
  },
  "tr": {
    "header": {
      "moreTools": "Diğer Araçlar",
      "allFreeTools": "Tüm Ücretsiz Araçlar",
      "languageLabel": "Dil",
      "about": "Hakkında",
      "contact": "İletişim",
      "toggleMenuAria": "Menüyü aç/kapat",
      "selectLanguageAria": "Dil seçin",
      "moreToolsAria": "Diğer ses ve MIDI araçları",
      "languagesAria": "Desteklenen diller"
    },
    "footer": {
      "tagline": "MP3toMIDI.cc — Ücretsiz, gizlilik odaklı tarayıcı içi MP3'ten MIDI'ye ve ses araçları. %100 yerel işleme, sunucuya yükleme yok.",
      "toolsHeading": "Ücretsiz Araçlar",
      "legalHeading": "Bilgi ve Yasal",
      "rightsPrefix": "Tüm hakları saklıdır. İletişim:",
      "trademarkNotice": "Anılan ürün adları ve ticari markalar (Spotify, GarageBand, FL Studio, Logic, Ableton vb.) ilgili sahiplerine aittir ve herhangi bir ortaklık ima etmez."
    },
    "cookie": {
      "message": "Ses dosyalarınız yalnızca kendi tarayıcınızda işlenir. Araç kalitesini geliştirmek için analiz çerezleri (Google Analytics 4, Microsoft Clarity) kullanıyoruz.",
      "policyLink": "Çerez Politikası",
      "essentialOnly": "Yalnızca Gerekli",
      "accept": "Kabul Et"
    }
  }
};

export function getChromeUiCopy(locale: Locale): ChromeUiCopy {
  return CHROME_UI[locale];
}
