import type { LocalePagesDictionary } from "@/i18n/types";

export const ZH_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "步骤",
  home: {
    metaTitle: "免费在线 MP3 转 MIDI 转换器 — 不限次数、本地处理、无需注册",
    metaDescription:
      "在浏览器本地免费将 MP3、WAV 音频转为标准 MIDI（.mid）文件。支持波形裁剪、麦克风录制、钢琴卷帘预览与在线试听，无需注册、零文件上传。",
    h1: "免费在线 MP3 转 MIDI 转换器",
    subtitle:
      "上传 MP3/WAV 或麦克风录制，裁剪片段，在钢琴卷帘预览音符并一键导出标准 .mid 文件。",
    howKicker: "01 / 3 步快速上手",
    howHeading: "如何在浏览器本地把 MP3 转成 MIDI",
    steps: [
      {
        title: "上传音频或直接录音",
        desc: "拖入 MP3、WAV、M4A、FLAC 或 OGG 文件，也可以点击“麦克风录制”直接哼唱旋律，全程本地处理不上传云端。",
      },
      {
        title: "裁剪片段并选择精度",
        desc: "拖动波形裁剪条截取最清晰的副歌或独奏乐句（建议 15–120 秒），并按需选择简洁、均衡或精细识别模式。",
      },
      {
        title: "钢琴卷帘试听并下载 .mid",
        desc: "转换完成后立即在右侧钢琴卷帘检查每个音高与节奏，点击试听确认无误后一键下载标准 .mid 文件。",
      },
    ],
    casesKicker: "02 / 适用场景与识别边界",
    casesHeading: "哪些音频转 MIDI 效果最好？",
    bestTitle: "推荐输入（识别准确度高）",
    bestPoints: [
      "独奏钢琴、电钢、木吉他分解和弦与单音主旋律",
      "手机清唱/哼唱灵感备忘录（快速记录旋律草稿）",
      "已做人声/伴奏分离（Stem Splitter）后的单乐器音轨",
      "无损 WAV 或 192 kbps 以上清晰 MP3 片段",
    ],
    limitsTitle: "真实边界（透明说明）",
    limitsPoints: [
      "完整乐队混音（鼓 + 贝斯 + 人声 + 失真吉他叠加）容易产生杂音符",
      "重混响、低码率录音或强噪音环境会降低起音（Onset）检测精度",
      "本工具仅支持本地音频文件，不支持粘贴 YouTube / Spotify 链接扒音",
      "请仅转换你拥有合法版权或已获授权的音频素材",
    ],
    faqs: [
      {
        question: "MP3toMIDI.cc 真的完全免费吗？有没有隐藏付费墙？",
        lead: "是的，核心 MP3 转 MIDI 及全站 10 款音频工具 100% 免费使用。",
        body: "无需注册账号、无需绑定银行卡，也无下载水印。你可以直接上传音频、裁剪片段、在钢琴卷帘检查音符并导出标准 .mid 文件。",
      },
      {
        question: "我的音频文件会上传到服务器吗？",
        lead: "不会，你的音频文件永远不会离开你的设备。",
        body: "音频解码、裁剪、AI 音符识别与 MIDI 生成全部在你的浏览器本地运行。刷新或关闭标签页后，临时数据会立即从内存中释放。",
      },
      {
        question: "MP3 转 MIDI 对完整歌曲的识别准确度怎么样？",
        lead: "对独奏乐器（钢琴、原声吉他、清唱人声）效果最好，复杂多轨混音会存在误差。",
        body: "如果音频包含架子鼓、贝斯与厚重混响，自动扒谱可能会出现多音或漏音。建议先使用内置波形裁剪器截取 15–120 秒清晰的旋律片段，效果会显著提升。",
      },
      {
        question: "转换后的 .mid 文件可以用来干什么？",
        lead: "标准 .mid 文件可以直接导入所有主流编曲软件与练琴软件。",
        body: "你可以把下载的 .mid 拖入 FL Studio、Logic Pro、Ableton Live、GarageBand 更换真实乐器音色，或导入 MuseScore / Synthesia 生成五线谱与瀑布流练琴。",
      },
      {
        question: "为什么 MIDI 试听的声音和原 MP3 不一样？",
        lead: "MIDI 保存的是“音符乐谱指令”，而不是原始录音波形。",
        body: "MP3 记录了真实乐器音色与混响，而 MIDI 仅记录音高、时值与力度。网页内建的轻量合成器方便你快速听音纠错，真正编曲时可在 DAW 中自由替换任意音色插件。",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "免费在线 WAV 转 MIDI 转换器 — 不限次数、无损本地、无需注册",
      metaDescription:
        "直接在浏览器本地将无损 PCM WAV（也兼容 MP3）录音转换为标准 MIDI（.mid）文件，附带波形裁剪、钢琴卷帘预览与在线试听，零服务器上传。",
      h1: "免费在线 WAV 转 MIDI 转换器",
      subtitle:
        "将无损 PCM WAV（也兼容 MP3）录音直接在浏览器本地转为标准 .mid 音符，支持裁剪与钢琴卷帘预览。",
      ctaLabel: "选择 WAV / 音频文件",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步完成无损 WAV 转 MIDI",
      steps: [
        {
          title: "拖入 WAV 无损录音",
          desc: "选择 16-bit 或 24-bit PCM WAV 文件（同时兼容 MP3），无需等待漫长上传。",
        },
        {
          title: "裁剪关键旋律乐句",
          desc: "用内置波形裁剪器框选 15–120 秒最干净的独奏片段，转换更快、音高更稳。",
        },
        {
          title: "试听校对并下载 .mid",
          desc: "在钢琴卷帘检查识别出的音符与时值，试听满意后一键导出标准 .mid。",
        },
      ],
      table: {
        kicker: "02 / 格式对比",
        heading: "WAV 与 MP3 转 MIDI 识别效果对比",
        columns: ["对比维度", "WAV（无损 PCM）", "MP3（有损压缩）"],
        rows: [
          ["高频瞬态保留", "完整保留钢琴/吉他起音细节", "低码率易出现高频模糊"],
          ["典型 1 分钟体积", "约 10 MB（44.1kHz 16-bit）", "约 1 – 1.5 MB（128–192 kbps）"],
          ["浏览器处理方式", "100% 本地解码，零上传延迟", "100% 本地解码，零上传延迟"],
          ["推荐场景", "DAW 导出分轨、录音笔原声、高品质扒谱", "日常歌曲片段、手机语音备忘录"],
        ],
      },
      faqs: [
        {
          question: "为什么 WAV 转 MIDI 通常比低码率 MP3 更准？",
          lead: "WAV 是无损 PCM 波形，保留了完整的起音（Attack）与泛音细节。",
          body: "音高检测模型依赖清晰的高频瞬态来判断音符起止时间，无损 WAV 避免了 MP3 压缩伪影，尤其适合钢琴和木吉他独奏。",
        },
        {
          question: "WAV 文件体积较大，在浏览器里转换会不会很慢？",
          lead: "因为无需上传到服务器，反而省去了上传大文件的等待时间。",
          body: "只要先用波形裁剪器截取 15–120 秒片段，大多数桌面浏览器几秒内就能完成本地重采样与 AI 推理。",
        },
        {
          question: "这个页面支持直接上传 MP3 吗？",
          lead: "支持，WAV 转 MIDI 页面同样兼容 MP3、FLAC、M4A 与 OGG。",
          body: "即使你手头只有 MP3 文件，也可以直接拖入转换，无需来回切换页面。",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "免费在线音频转 MIDI 转换器 — 不限次数、多格式本地、无需注册",
      metaDescription:
        "在浏览器本地将常见音频格式（MP3、WAV、M4A、FLAC、OGG）及麦克风录音转为可编辑的标准 .mid MIDI 文件，免费且零上传。",
      h1: "免费在线音频转 MIDI 转换器",
      subtitle:
        "支持 MP3、WAV、M4A、FLAC、OGG 及麦克风实时录音，全程浏览器本地扒谱并导出标准 .mid。",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步将任意音频转为 MIDI",
      steps: [
        {
          title: "选择音频文件或麦克风录音",
          desc: "支持拖入手机语音备忘录（M4A）、无损 FLAC/WAV 或常见 MP3，也可直接现场哼唱录制。",
        },
        {
          title: "框选片段并调节精度",
          desc: "截取最干净的旋律段落，根据乐器复杂度在简洁、均衡、精细三档识别灵敏度间切换。",
        },
        {
          title: "导出 .mid 导入编曲软件",
          desc: "在线试听钢琴卷帘效果，一键下载标准 MIDI 导入 FL Studio、Logic、Ableton 或 GarageBand。",
        },
      ],
      table: {
        kicker: "02 / 支持格式清单",
        heading: "音频转 MIDI 支持的输入格式",
        columns: ["音频格式", "典型来源", "浏览器本地支持"],
        rows: [
          ["MP3 (.mp3)", "歌曲下载、播客、伴奏素材", "全平台浏览器原生解码"],
          ["WAV (.wav)", "DAW 导出分轨、专业录音设备", "全平台无损 PCM 解码"],
          ["M4A / AAC", "iPhone 语音备忘录、手机录音", "Chrome / Edge / Safari 支持"],
          ["FLAC / OGG", "无损音乐库、游戏与开源音频素材", "现代桌面浏览器直接支持"],
        ],
      },
      faqs: [
        {
          question: "手机录的哼唱（M4A）可以直接转成 MIDI 吗？",
          lead: "可以，只需把 M4A 录音拖入工作台或直接用“麦克风录制”功能。",
          body: "单人清唱旋律识别率很高，非常适合记录脑海里的副歌灵感并快速转成编曲软件里的 MIDI 音符。",
        },
        {
          question: "音频转 MIDI 会把人声和乐器分成不同轨道吗？",
          lead: "目前单次转换输出单一复音 MIDI 轨道。",
          body: "如果你的音频是完整乐队混音，建议先用人声/乐器分轨工具分离出钢琴或人声单轨，再丢进来转 MIDI 效果会干净很多。",
        },
        {
          question: "是否有限制每日转换次数？",
          lead: "完全不限次数，也无需注册登录。",
          body: "因为全部计算运行在你自己的浏览器中，不消耗服务器 GPU，因此可以无限次免费使用。",
        },
      ],
    },

    "midi-player": {
      metaTitle: "免费在线 MIDI 播放器 — 钢琴卷帘预览、本地试听、无需注册",
      metaDescription:
        "无需安装编曲软件，直接在浏览器本地打开并播放任意 .mid / .midi 文件，实时同步钢琴卷帘音符网格与音量调节，100% 免费私密。",
      h1: "免费在线 MIDI 播放器",
      subtitle:
        "无需安装 DAW 或播放器，直接在浏览器打开任意 .mid 文件，内置合成器即时试听并查看完整钢琴卷帘。",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步在线播放与检查 MIDI 文件",
      steps: [
        {
          title: "拖入 .mid 或 .midi 文件",
          desc: "从电脑或手机选择任意标准 MIDI 文件，毫秒级解析全部音轨与音符事件。",
        },
        {
          title: "在钢琴卷帘查看音高分布",
          desc: "自动适配音域范围，无需上下翻滚即可一眼看清所有高低音走向与和弦密度。",
        },
        {
          title: "点击播放即时试听",
          desc: "内置浏览器合成器实时发声，支持随时暂停/停止与音量微调。",
        },
      ],
      table: {
        kicker: "02 / 实用场景",
        heading: "什么时候需要用在线 MIDI 播放器？",
        columns: ["使用场景", "传统痛点", "在线 MIDI 播放器优势"],
        rows: [
          ["下载 MIDI 曲谱验货", "Windows / macOS 双击 .mid 经常无法直接播放", "拖进网页 1 秒试听，确认音符对不对"],
          ["编曲素材快速筛选", "开 FL Studio / Logic 加载工程太耗时", "浏览器直接预览钢琴卷帘与旋律走向"],
          ["练琴与教学演示", "手机或教室电脑没装专业音乐软件", "打开网页即可发声并直观看到音符高低"],
        ],
      },
      faqs: [
        {
          question: "为什么电脑自带播放器经常打不开 .mid 文件？",
          lead: "因为 MIDI 不包含音频波形，必须依靠合成器或音色库才能发声。",
          body: "现代系统默认移除了内置 MIDI 合成器。本工具内置了浏览器 Web Audio 合成器，拖入即可立刻听到声音。",
        },
        {
          question: "支持多轨道的 MIDI 文件吗？",
          lead: "支持，会自动合并解析所有音符轨道并在钢琴卷帘中展示。",
          body: "适合快速预览钢琴曲、流行旋律或和弦 MIDI 素材；如需分轨编辑音色，建议导入专业 DAW。",
        },
        {
          question: "播放完如果想转成 MP3 或五线谱怎么办？",
          lead: "可以直接使用顶部的“MIDI 转 MP3”或“五线谱”工具。",
          body: "全站工具共享同一套本地引擎，无需上传即可完成 MP3 导出、大谱表打印和 MusicXML 导出。",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "免费在线 BPM 测速工具 — 不限次数、精准节拍器、无需注册",
      metaDescription:
        "在浏览器本地测算任意 MP3 或 WAV 音频的 BPM（每分钟节拍数）、精准小数 BPM、半速/倍速参考，附带实时节拍器与手动打拍（Tap Tempo）。",
      h1: "免费在线 BPM 测速工具",
      subtitle:
        "拖入 MP3 或 WAV 歌曲，在浏览器本地即时测算 BPM 速度、半速/倍速与音乐调性，内置节拍器与手动打拍验证。",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步测算歌曲准确 BPM",
      steps: [
        {
          title: "拖入 MP3 或 WAV 音频",
          desc: "选择需要测速的歌曲或伴奏片段，所有计算在浏览器本地完成，无需等待上传。",
        },
        {
          title: "查看速度、半速与倍速报告",
          desc: "同时展示整数 BPM、1 位小数精准 BPM、速度术语（如 Moderato）及半速/倍速参考。",
        },
        {
          title: "用节拍器或手动打拍校对",
          desc: "开启内置节拍器跟随原曲核对拍点，或点击 Tap Tempo 手动打拍二次确认。",
        },
      ],
      table: {
        kicker: "02 / 常见曲风速度参考",
        heading: "主流音乐风格 BPM 速度对照表",
        columns: ["音乐风格", "常见 BPM 范围", "典型应用场景"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "说唱伴奏、放松学习 BGM、慢板流行"],
          ["Pop / 华语流行 / Reggaeton", "95 – 120 BPM", "流行情歌、短视频配乐、轻快弹唱"],
          ["House / EDM / Techno", "120 – 135 BPM", "电子舞曲、DJ 混音对拍、健身歌单"],
          ["Drum & Bass / 双倍速 Trap", "140 – 175 BPM", "高能电音、跑酷剪辑、高速说唱"],
        ],
      },
      faqs: [
        {
          question: "为什么有些歌测出来的 BPM 是实际的一半或两倍？",
          lead: "节奏型音乐（如 Trap 或摇滚）天然存在半速（Half-Time）与倍速（Double-Time）两种拍感。",
          body: "例如 140 BPM 的 Trap 也可以按 70 BPM 打拍。我们在报告中直接同时给出半速与倍速参考，并内置节拍器让你一听就确定哪档最贴合。",
        },
        {
          question: "测出来的 BPM 怎么在编曲软件里用？",
          lead: "把测得的 BPM 填进 DAW（如 FL Studio / Logic / Ableton）工程顶部速度栏即可对齐网格。",
          body: "这样你再拖入原曲或自己录制的乐器、切片采样时，小节线就能精准对齐。",
        },
        {
          question: "速度滑块（0.5× – 1.5×）有什么用？",
          lead: "可以实时试听变速后的效果并自动换算新的目标 BPM。",
          body: "非常方便 DJ 混音、翻唱调速或练琴慢放参考。",
        },
      ],
    },

    "key-finder": {
      metaTitle: "免费在线调性检测工具 — 大小调与 Camelot 码、本地免费、无需注册",
      metaDescription:
        "在浏览器本地检测任意 MP3 或 WAV 音频的音乐调性（Key）、关系大小调、7 个音阶组成音、Camelot 和声混音兼容调与 12 音高能量谱。",
      h1: "免费在线调性检测工具",
      subtitle:
        "拖入 MP3 或 WAV，在浏览器本地分析歌曲大小调、Camelot 混音码、音阶音符与 12 音高能量图。",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步识别歌曲调性与可用音阶",
      steps: [
        {
          title: "载入 MP3 或 WAV 歌曲",
          desc: "文件直接在浏览器本地解码并提取 12 个半音的频谱能量分布（Chromagram）。",
        },
        {
          title: "获取主调性、关系调与 Camelot 码",
          desc: "自动匹配 Krumhansl-Schmuckler 调性轮廓，输出最可能调性、关系大小调与 DJ 混音兼容调。",
        },
        {
          title: "查看 7 个音阶音符或移调",
          desc: "直接对照标出的 7 个音阶音符即兴独奏，或拖动半音移调滑块换算变调后的新调性。",
        },
      ],
      table: {
        kicker: "02 / Camelot 混音速查",
        heading: "常用大小调与 Camelot 和声混音对照表",
        columns: ["音乐调性（大调 / 关系小调）", "Camelot 编号", "和声混音相邻兼容调"],
        rows: [
          ["C Major / A Minor", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G Major / E Minor", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D Major / B Minor", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F Major / D Minor", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Eb Major / C Minor", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "什么是 Camelot 编号（如 8B、8A）？",
          lead: "Camelot 轮盘是 DJ 和编曲人用来快速判断两首歌能否和谐混音的编号系统。",
          body: "只要两首歌的编号相同、相差 ±1（如 8B 配 9B）或同数字大小调互换（8B 配 8A），直接衔接混音就不会跑调打架。",
        },
        {
          question: "为什么结果里经常同时提示大调和关系小调（如 C 大调与 A 小调）？",
          lead: "因为关系大小调共用完全相同的 7 个音阶音符。",
          body: "系统会根据主音重心给出最高置信度调性，同时列出关系调作为参考，方便你根据歌曲明暗情绪做最终确认。",
        },
        {
          question: "检测出来的音阶音符怎么用于人声修音（Auto-Tune）？",
          lead: "把检测出的根音与大小调（如 C Major）填入 Auto-Tune / Melodyne 的 Scale 设置即可。",
          body: "这样修音插件就会把跑偏的音高自动吸附到正确的 7 个调内音上。",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "免费在线和弦检测工具 — 钢琴键位、移调导出 MIDI、无需注册",
      metaDescription:
        "在浏览器本地识别 MP3、WAV 歌曲的和弦走向，支持播放实时高亮、钢琴键位指法图、0.5× 慢放练琴、一键移调（变调夹）与导出和弦 .mid 文件。",
      h1: "免费在线和弦检测工具",
      subtitle:
        "本地识别 MP3 / WAV 歌曲和弦走向，实时同步钢琴键位图、慢放移调跟弹，并支持一键复制和弦谱与导出 .mid 和弦轨。",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步完成歌曲扒和弦与跟弹练习",
      steps: [
        {
          title: "拖入 MP3 或 WAV 歌曲",
          desc: "文件 100% 在本地浏览器分析，秒级拆出整首歌的大/小三和弦时间轴、调性与 BPM。",
        },
        {
          title: "边放歌边看实时和弦与钢琴键位",
          desc: "播放时自动高亮当前和弦并预告下一小节，配钢琴键位图与三和弦试听，支持 0.5× 慢放与 ±6 半音移调。",
        },
        {
          title: "复制和弦谱或导出 .mid 伴奏轨",
          desc: "一键复制带时间戳的和弦进行发给乐队，或直接导出标准 .mid 和弦轨拖进 DAW 编曲。",
        },
      ],
      table: {
        kicker: "02 / 经典流行和弦进行",
        heading: "常见流行歌曲万能和弦走向速查",
        columns: ["和弦进行（C 大调示例）", "级数标记", "听感与常见曲风"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "流行金曲万能公式，温暖大气"],
          ["Am – F – C – G", "vi – IV – I – V", "抒情热血流行、吉他弹唱高频走向"],
          ["F – G – Em – Am", "IV – V – iii – vi", "华语流行与日系动漫经典“4536”走向"],
          ["Dm – G – C – Am", "ii – V – I – vi", "爵士流行、轻快 R&B 常用进行"],
        ],
      },
      faqs: [
        {
          question: "移调（Transpose）功能适合什么场景？",
          lead: "吉他夹变调夹（Capo）或翻唱升降调时，点一下就能换算出新调的对应和弦。",
          body: "例如原曲出现大量带大横按的升号和弦，降半音或升半音移调后，所有时间轴卡片、钢琴键位图和导出的 .mid 都会实时变成更好按的和弦。",
        },
        {
          question: "导出的和弦 .mid 文件里包含什么？",
          lead: "包含按原曲时间轴排列好的标准三和弦 MIDI 音符，并自动写入检测到的歌曲 BPM。",
          body: "你可以直接把它拖进 FL Studio、Logic、Ableton 或 GarageBand，换上钢琴、弦乐或 Pad 音色立刻当伴奏底轨使用。",
        },
        {
          question: "为什么重鼓点或失真吉他歌曲的和弦识别会有波动？",
          lead: "密集打击乐与高频失真泛音会干扰频谱里的和声判断。",
          body: "钢琴、木吉他、人声伴奏等清晰和声录音识别最准；复杂混音建议开启“单段循环”慢放复核关键段落。",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "免费在线 MIDI 转 MP3 转换器 — 不限次数、本地合成、无需注册",
      metaDescription:
        "无需安装音源插件，直接在浏览器本地将标准 MIDI（.mid）文件合成并编码为可播放的 128 kbps MP3 与无损 WAV 音频，免费且零上传。",
      h1: "免费在线 MIDI 转 MP3 转换器",
      subtitle:
        "内置干净钢琴合成器与 MP3 编码器，在浏览器本地将任意 .mid 文件一键渲染为可播放的 MP3 或无损 WAV。",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步在线将 MIDI 转为 MP3 音频",
      steps: [
        {
          title: "选择你的 .mid 文件",
          desc: "拖入任意标准 MIDI 文件，无需排队上传，无文件大小付费门槛。",
        },
        {
          title: "浏览器本地合成与编码",
          desc: "内置钢琴合成器自动将每个音符渲染为波形，并在本地完成 128 kbps MP3 与无损 WAV 编码。",
        },
        {
          title: "在线试听并一键下载",
          desc: "直接试听成品音频、查看钢琴卷帘，并按需保存为 .mp3 或无损 .wav 文件。",
        },
      ],
      table: {
        kicker: "02 / 导出格式选择",
        heading: "MIDI 转 MP3 与 MIDI 转 WAV 怎么选？",
        columns: ["导出格式", "约 1 分钟体积", "最佳用途"],
        rows: [
          ["MIDI (.mid)", "约 1 – 50 KB", "导入编曲软件换音色、Synthesia 练琴或打五线谱"],
          ["MP3 (128 kbps)", "约 1 MB / 分钟", "微信/邮件分享小样、手机随时播放、剪辑背景音"],
          ["WAV (16-bit PCM)", "约 5 MB / 分钟", "无损导入视频剪辑软件或二次音频混音"],
        ],
      },
      faqs: [
        {
          question: "为什么转出来的 MP3 是钢琴音色？",
          lead: "我们使用轻量内置钢琴合成器，确保无需下载几百 MB 音色库即可秒级出音频。",
          body: "MIDI 本身不携带真实乐器录音。如果你需要管弦乐、电吉他或特定 VST 音色，可以将 .mid 文件导入 GarageBand、FL Studio、Logic 或 Ableton 渲染。",
        },
        {
          question: "导出的 MP3 可以直接发到微信或手机播放吗？",
          lead: "可以，导出的标准 128 kbps MP3 兼容所有手机、车载和社交软件。",
          body: "如果需要给导出的 MP3 加上歌名、歌手和专辑封面，还可以直接去“MP3 标签编辑器”无损补全信息。",
        },
        {
          question: "转换过程需要把 MIDI 上传到服务器吗？",
          lead: "不需要，合成与 MP3 编码 100% 在你的浏览器本地运行。",
          body: "关闭标签页后所有内存数据立即销毁，充分保护你的原创旋律隐私。",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "免费在线 MIDI 转五线谱 — 大谱表打印 PDF 与 MusicXML、无需注册",
      metaDescription:
        "在浏览器本地将 .mid / .midi 文件实时渲染为高音+低音大谱表五线谱，支持同步试听、缩放、一键打印导出 PDF 以及导出 MusicXML 导入 MuseScore。",
      h1: "免费在线 MIDI 转五线谱查看器",
      subtitle:
        "在浏览器本地把任意 .mid 文件渲染为高音与低音大谱表五线谱，支持听音对照、打印 PDF 与导出 MusicXML。",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步将 MIDI 转为可打印五线谱",
      steps: [
        {
          title: "拖入 .mid 或 .midi 文件",
          desc: "选择本地 MIDI 文件，系统自动按中央 C（C4）分派右手高音谱号与左手低音谱号。",
        },
        {
          title: "大谱表预览与听音核对",
          desc: "自由缩放乐谱视图，点击播放按钮边听钢琴合成声边对照五线谱小节。",
        },
        {
          title: "打印 PDF 或导出 MusicXML",
          desc: "直接调用浏览器打印另存为 PDF 乐谱，或导出标准 .musicxml 文件在 MuseScore 中精修排版。",
        },
      ],
      table: {
        kicker: "02 / 导出方式对比",
        heading: "PDF 打印与 MusicXML 导出有什么区别？",
        columns: ["导出方式", "是否可二次编辑", "适用人群"],
        rows: [
          ["浏览器打印 / 另存 PDF", "固定排版，适合直接阅读打印", "钢琴练习者、快速出谱核对旋律"],
          ["MusicXML (.musicxml)", "完全可编辑（音符/指法/歌词/力度）", "使用 MuseScore、Sibelius、Finale、Dorico 精修排版的用户"],
          ["在线大谱表视图", "即时缩放、实时试听", "临时查谱、无打谱软件的手机或平板环境"],
        ],
      },
      faqs: [
        {
          question: "导出的 MusicXML 文件可以用什么软件打开？",
          lead: "支持几乎所有主流专业打谱软件。",
          body: "包括免费开源的 MuseScore，以及 Finale、Sibelius、Dorico、Guitar Pro 等，导入后可继续添加表情记号、踏板、指法和歌词。",
        },
        {
          question: "可以把 MP3 歌曲转成五线谱吗？",
          lead: "可以，分两步免费完成：先用首页“MP3 转 MIDI”得到 .mid，再拖到本页生成五线谱。",
          body: "全程均在浏览器本地运行，无需注册、零上传费用。",
        },
        {
          question: "为什么复杂钢琴曲转出的五线谱需要去 MuseScore 微调？",
          lead: "MIDI 记录的是毫秒级真实演奏时值，转乐谱时需要对节奏进行量化对齐。",
          body: "我们的网页视图提供清晰可读的大谱表草稿，若需出版级连音线与精确声部分离，导出 MusicXML 到 MuseScore 微调最省心。",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "免费在线 MP3 转五线谱工具 — 互动钢琴谱、PDF 打印、MusicXML 与 MIDI",
      metaDescription:
        "在浏览器本地用 AI 将 MP3、WAV、M4A 或麦克风录音直接转为可打印钢琴五线谱。100% 免费、无需注册、实时跟谱光标、C D E / Do Re 音名、PDF 打印、MusicXML 与 MIDI。",
      h1: "免费在线 MP3 转五线谱工具",
      subtitle:
        "上传 MP3/WAV 或麦克风录音，裁剪片段后在浏览器本地一键生成互动钢琴五线谱，支持实时播放光标、音名标注、干净 PDF 打印、MusicXML、SVG 与 .mid 下载。",
      stepsKicker: "01 / 音频直出五线谱",
      stepsHeading: "3 步将 MP3 音频转为可打印五线谱",
      steps: [
        {
          title: "拖入 MP3 / WAV 或麦克风录制",
          desc: "在浏览器本地打开音频或直接哼唱旋律，用波形裁剪器框选最清晰的 15–120 秒片段。",
        },
        {
          title: "选择识别精度与目标谱表",
          desc: "挑选「简洁 / 均衡 / 精细」模式，并指定双手大谱表、仅高音谱或仅低音谱。",
        },
        {
          title: "跟谱试听并导出 PDF / MusicXML / MIDI",
          desc: "跟随实时光标听音核对，开启 C D E 或 Do Re 音名，一键打印干净 PDF 或下载 .musicxml、.svg、.mid。",
        },
      ],
      table: {
        kicker: "02 / 不同音源推荐设置",
        heading: "各类音频转五线谱的最佳参数搭配",
        columns: ["音频来源", "推荐设置", "为什么效果更好"],
        rows: [
          ["独奏钢琴 / 电钢琴", "均衡模式 + 双手大谱表", "在中央 C（C4）自动分派高音右手与低音左手"],
          ["人声清唱 / 长笛 / 小提琴", "简洁模式 + 仅高音谱", "过滤低频杂音，输出干净的单旋律高音五线谱"],
          ["贝斯 / 大提琴 / 低音片段", "简洁模式 + 仅低音谱", "专注低音区谱表，避免多余的加线"],
          ["多乐器完整流行歌曲", "裁剪 15–60 秒副歌 + 简洁模式", "避开重鼓点段落或先提取人声/钢琴分轨，出谱最整洁"],
        ],
      },
      faqs: [
        {
          question: "真的可以免费把 MP3 转成可打印的钢琴五线谱 PDF 吗？",
          lead: "是的，100% 免费、无需注册、无预览截断，转换完成即可直接打印或另存干净 PDF。",
          body: "与只给试看 15 秒就弹窗收费的云端扒谱网站不同，我们的本地 AI 在浏览器内完成识谱，并同步开放 PDF、MusicXML、SVG 与 .mid 全部导出。",
        },
        {
          question: "为什么建议先裁剪 15–120 秒再转五线谱？",
          lead: "裁剪聚焦主旋律或副歌片段不仅速度更快，生成的五线谱也更干净易读。",
          body: "跳过鼓点前奏或复杂间奏能有效减少零碎杂音符，更适合直接打印练琴。",
        },
        {
          question: "新手可以在生成的五线谱上显示 Do Re Mi 音名吗？",
          lead: "可以，在乐谱上方工具栏将「音名」切换为「C D E」或「Do Re」即可。",
          body: "音名会显示在每个音符旁，并在打印/另存 PDF 时完整保留。",
        },
        {
          question: "转五线谱的同时可以顺手下载 .mid 和 MusicXML 吗？",
          lead: "可以，底部导出栏一键提供 PDF、.musicxml、.svg 和标准 .mid 四种格式。",
          body: "你可以打印 PDF 练琴，把 .musicxml 放进 MuseScore 精修指法，或把 .mid 拖入 FL Studio / Logic Pro 编曲。",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "免费在线钢琴转 MIDI 工具 — 左右手双轨分色，Synthesia 瀑布流就绪",
      metaDescription:
        "在浏览器本地将独奏钢琴 MP3、WAV、M4A 或麦克风录音转为左右手双轨 MIDI（.mid），支持双色钢琴卷帘、可调分界点、单手试听与 Synthesia 瀑布流导入。",
      h1: "免费在线钢琴转 MIDI 工具",
      subtitle:
        "专攻钢琴录音扒谱：自动按中央 C 分离左右手为双轨 .mid（Synthesia 就绪），配双色钢琴卷帘、实时分界点调整与单手慢放试听。",
      stepsKicker: "01 / 钢琴双轨扒谱流程",
      stepsHeading: "3 步将钢琴录音转为 Synthesia 双轨 MIDI",
      steps: [
        {
          title: "拖入钢琴音频或麦克风实时录制",
          desc: "打开 MP3、WAV、M4A 钢琴曲或直接录制电钢/真钢演奏，并用波形条裁剪核心片段。",
        },
        {
          title: "调整左右手分界点并单手试听",
          desc: "橙色代表右手、蓝色代表左手，支持实时切换 G3 / C4 / E4 分界点与 0.5× 慢放单手听音。",
        },
        {
          title: "一键导出双轨 .mid（Synthesia / DAW）",
          desc: "生成包含独立右手轨与左手轨的标准 .mid，导入 Synthesia 自动分色练琴。",
        },
      ],
      table: {
        kicker: "02 / 钢琴双轨 vs 普通单轨",
        heading: "为什么钢琴曲推荐使用双轨 MIDI（左手/右手分离）？",
        columns: ["特性", "钢琴双轨 MIDI（本页专属）", "普通单轨 MIDI"],
        rows: [
          ["Synthesia 瀑布流分色", "自动将 Track 1（右手）与 Track 2（左手）分色显示", "全部音符混为同一种颜色，无法分手练习"],
          ["左右手分界点", "支持实时切换 G3 / C4 / E4，无需重新跑 AI", "不支持分界调整"],
          ["分手练琴试听", "支持仅听右手、仅听左手及 0.5×–1× 变速", "只能合并播放全部音符"],
          ["88 键音域与力度", "限定标准钢琴 A0–C8 音域，完整保留触键力度", "通用多乐器音域"],
        ],
      },
      faqs: [
        {
          question: "导出的双轨 .mid 导入 Synthesia 后会自动区分左手和右手颜色吗？",
          lead: "会的，双轨 .mid 内置独立的「Piano Right Hand」与「Piano Left Hand」两条音轨。",
          body: "导入 Synthesia、Flowkey 或 MuseScore 后即可自动识别为右手和左手，方便分别设置颜色与单手练习。",
        },
        {
          question: "左右手分界点应该选 G3、C4 还是 E4？",
          lead: "建议先用默认的中央 C（C4），再看双色钢琴卷帘效果实时微调。",
          body: "若左手伴奏偏低可选 G3，若左手伴奏跨越到中音区可选 E4；切换分界点后卷帘颜色和导出音轨立即更新，无需重新识别。",
        },
        {
          question: "会保留钢琴演奏的按键力度（Velocity）吗？",
          lead: "会，每个检测到的音符都会保留真实的力度强弱与时值。",
          body: "导入 Synthesia、Pianoteq 或 DAW 后仍能保留原曲的强弱层次感。",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "免费在线人声/哼唱转 MIDI 工具 — 单音净化、气息过滤与移调",
      metaDescription:
        "在浏览器本地将清唱、哼唱或手机 M4A 语音备忘录转为干净的单音旋律 MIDI（.mid），支持单音锁定、气息碎音过滤、男/女声音域预设与 ±12 半音移调。",
      h1: "免费在线人声 / 哼唱转 MIDI 工具",
      subtitle:
        "对着麦克风哼唱旋律，或拖入人声干声 / iPhone M4A 语音备忘录，一键单音锁定、过滤气息碎音并导出干净的旋律 .mid 文件。",
      stepsKicker: "01 / 哼唱与人声转 MIDI",
      stepsHeading: "3 步将人声或哼唱转为纯净 MIDI 旋律",
      steps: [
        {
          title: "麦克风哼唱录制或上传语音备忘录",
          desc: "直接在浏览器哼唱灵感，或拖入 MP3、WAV、M4A 人声干声并裁剪清晰乐句。",
        },
        {
          title: "实时开启单音锁定、气息过滤与移调",
          desc: "默认开启单音锁定消除泛音杂音，可选 80ms / 140ms 气息过滤与 ±12 半音移调，无需重跑引擎。",
        },
        {
          title: "试听核对并导出 .mid 拖入 DAW",
          desc: "下载纯净单音旋律 .mid，直接拖进 FL Studio、Ableton 或 Logic Pro 换上任意合成器或钢琴音色。",
        },
      ],
      table: {
        kicker: "02 / 人声净化 vs 普通转换",
        heading: "为什么人声/哼唱推荐使用单音净化 MIDI 模式？",
        columns: ["特性", "人声转 MIDI（本页专属）", "普通多声部音频转 MIDI"],
        rows: [
          ["单音旋律锁定", "同一时间只保留最强主旋律音符，消除泛音杂音", "容易把人声泛音误判成重叠和弦"],
          ["气息与唇齿碎音过滤", "支持 80ms / 140ms 实时过滤呼吸短碎点", "句子前后容易残留极短杂音点"],
          ["男/女声音域预设", "一键按全人声 / 男声 (E2–G4) / 女声 (F3–C6) 过滤", "容易收录房间低频嗡嗡声或高频噪声"],
          ["一键移调 (±12 半音)", "导出前直接升/降半音或八度对齐歌曲调性", "需导入 DAW 后再手动移调"],
        ],
      },
      faqs: [
        {
          question: "不会弹钢琴，直接对着麦克风哼唱或吹口哨也能转 MIDI 吗？",
          lead: "完全可以，点击「开始录制」哼出单音旋律，几秒就能得到标准 .mid。",
          body: "无需乐理基础或 MIDI 键盘，安静环境下清晰哼唱即可导出到 DAW 换成任何乐器音色。",
        },
        {
          question: "为什么人声转 MIDI 需要开启「单音锁定」和「气息过滤」？",
          lead: "人声一次只唱一个音，但换气声、气音和泛音容易产生多余的碎音符。",
          body: "开启单音锁定与 80ms/140ms 气息过滤后，钢琴卷帘会实时清理杂音，无需重新分析音频。",
        },
        {
          question: "手机 iPhone 录制的 .m4a 语音备忘录可以直接转换吗？",
          lead: "可以，直接拖入 .m4a、.mp3 或 .wav 文件，全部在浏览器本地免费处理。",
          body: "文件绝不上传服务器，非常适合未发表的原创旋律 Demo。",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "免费在线 M4A 转 MIDI 转换器 — iPhone 语音备忘录直转 .mid",
      metaDescription:
        "免先转 MP3，直接在浏览器本地将 M4A (AAC) 与 iPhone 语音备忘录转为标准 MIDI (.mid) 音符。100% 免费、无需注册、支持波形裁剪与钢琴卷帘试听。",
      h1: "免费在线 M4A 转 MIDI 转换器",
      subtitle:
        "直接将 iPhone 语音备忘录和 M4A (AAC) 录音在浏览器本地转为可编辑的 .mid 音符，支持裁剪杂音、钢琴卷帘试听，零服务器上传。",
      ctaLabel: "选择 M4A / 语音备忘录",
      stepsKicker: "01 / 语音备忘录转 MIDI",
      stepsHeading: "3 步将 M4A 与 iPhone 语音备忘录转为 MIDI",
      steps: [
        {
          title: "拖入 M4A 文件或 iPhone 语音备忘录",
          desc: "从 iPhone「语音备忘录」点分享 → 存储到「文件」或隔空投送后直接打开，无需先转 MP3。",
        },
        {
          title: "裁剪前后杂音并选择识别精度",
          desc: "用波形条裁掉拿手机的碰撞声与停顿，选择简洁、均衡或精细模式。",
        },
        {
          title: "钢琴卷帘试听并下载标准 .mid",
          desc: "核对音符后一键下载 .mid，直接导入 GarageBand、Logic Pro 或 FL Studio。",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "为什么直接 M4A 转 MIDI 比先转 MP3 更好？",
        columns: ["音频格式", "常见来源", "转 MIDI 说明"],
        rows: [
          ["M4A / AAC (.m4a)", "iPhone 语音备忘录、安卓录音机、Apple Music", "浏览器原生直解，避免二次有损压缩，音符更干净"],
          ["MP3 (.mp3)", "流行歌曲、伴奏、Demo", "通用性广，但同等码率下压缩效率略低于 AAC"],
          ["WAV (.wav)", "录音室无损分轨（Stem）", "无压缩 PCM，复杂钢琴复音识别精度最高"],
        ],
      },
      faqs: [
        {
          question: "如何把 iPhone「语音备忘录」里的 .m4a 录音转成 MIDI？",
          lead: "在语音备忘录中点「共享 → 存储到文件」或隔空投送到电脑，再直接拖入本页面即可。",
          body: "裁剪掉首尾杂音后即可在浏览器本地一键生成标准 .mid 文件。",
        },
        {
          question: "需要先用格式工厂把 M4A 转成 MP3 或 WAV 再转 MIDI 吗？",
          lead: "完全不需要，浏览器会直接原生解码 M4A (AAC) 音频。",
          body: "跳过中间转 MP3 步骤不仅更快，还能避免二次压缩带来的音质损失。",
        },
        {
          question: "导出的 .mid 可以直接导入 Mac / iPad 的 GarageBand 或 Logic Pro 吗？",
          lead: "可以，导出的是国际标准 SMF (.mid) 文件，全平台 DAW 通用。",
          body: "拖进 GarageBand、Logic Pro、FL Studio 或 Ableton Live 即可自由更换音色。",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "免费在线 MP3 标签编辑器 — 不限次数、无损改封面、无需注册",
      metaDescription:
        "直接在浏览器本地编辑 MP3 的歌曲标题、艺术家、专辑、年份、音轨号、流派、备注与专辑封面图。无损重写 ID3v2.3 标签，不重新编码音频、零上传。",
      h1: "免费在线 MP3 标签编辑器",
      subtitle:
        "浏览器本地修改 MP3 歌名、歌手、专辑、年份、流派与专辑封面图——100% 无损保留原音质，零服务器上传。",
      stepsKicker: "01 / 使用步骤",
      stepsHeading: "3 步无损修改 MP3 标签与专辑封面",
      steps: [
        {
          title: "拖入你的 MP3 文件",
          desc: "自动解析并回填已有的 ID3v2.3 / ID3v2.4 / ID3v1 标签与原专辑封面，同时支持在线试听。",
        },
        {
          title: "编辑元数据与上传新封面",
          desc: "按需修改歌名、歌手、专辑、年份、音轨号、流派和备注，并可上传 JPG / PNG / WebP 封面图。",
        },
        {
          title: "无损保存并下载 .mp3",
          desc: "点击保存直接重写 ID3v2.3 文件头，不触碰音频波形数据，毫秒级导出无损新 MP3。",
        },
      ],
      table: {
        kicker: "02 / 支持的 ID3v2 标签字段",
        heading: "MP3 元数据字段与 ID3v2 帧对照说明",
        columns: ["标签字段", "ID3v2 帧名", "播放器显示用途"],
        rows: [
          ["歌曲标题", "TIT2", "Apple Music、网易云本地音乐、Windows 资源管理器与车载屏幕显示歌名"],
          ["艺术家 / 专辑艺术家", "TPE1 / TPE2", "标注演唱者与合辑归类，避免精选集被拆散成多张专辑"],
          ["专辑 / 年份 / 音轨号", "TALB / TYER / TRCK", "按 1/12 顺序正确排列整张专辑曲目"],
          ["流派 / 备注", "TCON / COMM", "方便按曲风筛选，或写入歌曲 BPM、调性与制作说明"],
          ["专辑封面图", "APIC", "将方形 JPG/PNG 封面直接嵌入 MP3 头部，锁屏与列表美观展示"],
        ],
      },
      faqs: [
        {
          question: "在线修改 MP3 标签会降低音质吗？",
          lead: "完全不会，修改 ID3v2 标签是 100% 无损操作。",
          body: "标签信息只存放在 MP3 文件最开头的元数据区，本工具只重写头部字节并原封不动复制原始音频帧，音质与原文件逐字节一致。",
        },
        {
          question: "写入中文歌名或歌手名在 Windows / 车载上会乱码吗？",
          lead: "不会，我们默认保存为通用性最强的 ID3v2.3 + UTF-16 Unicode 编码。",
          body: "相比部分老设备不兼容的 UTF-8 ID3v2.4，ID3v2.3 + UTF-16 在 Windows 资源管理器、macOS、iOS、Android、VLC 和绝大多数车载系统上都能清晰显示中文。",
        },
        {
          question: "专辑封面建议用什么尺寸和格式？",
          lead: "推荐使用 500×500 至 1000×1000 的正方形 JPG 或 PNG 图片。",
          body: "你也可以直接上传 WebP 图片，工具会在本地浏览器自动转成标准 JPEG 嵌入，避免老播放器无法识别封面。",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "关于 MP3toMIDI.cc — 免费、隐私优先的浏览器音频与 MIDI 工具箱",
      metaDescription:
        "了解 MP3toMIDI.cc 如何通过浏览器本地 AI 与音频 DSP 技术实现 100% 免费、零文件上传的 MP3 转 MIDI、和弦检测、BPM/调性分析与标签编辑。",
      kicker: "关于我们",
      h1: "关于 MP3toMIDI.cc",
      intro:
        "MP3toMIDI.cc 是一个 100% 免费、隐私优先的浏览器本地音频与 MIDI 工具箱，专为音乐学习者、独立编曲人、吉他/钢琴弹唱爱好者和教育工作者打造。",
      sections: [
        {
          heading: "为什么选择浏览器本地运行？",
          body: "与传统需要上传云端、排队等待或隐藏订阅付费墙的网站不同，我们的全部 10 款核心工具（MP3/WAV 转 MIDI、MIDI 播放、MIDI 转 MP3、五线谱预览、BPM/调性/和弦分析与 MP3 标签编辑）均直接在你的浏览器本地运行。你的音频永远不会离开你的设备。",
        },
        {
          heading: "开源致谢",
          body: "音频转 MIDI 推理基于 Apache-2.0 协议的开源模型（@spotify/basic-pitch），MIDI 读写与播放基于 MIT 协议的 @tonejs/midi 与 Tone.js，本地 MP3 编码基于 LGPL-3.0 的 @breezystack/lamejs。",
        },
      ],
      contactPrompt: "有任何建议、问题或合作意向，欢迎发送邮件至：",
    },
    privacy: {
      metaTitle: "隐私政策 — MP3toMIDI.cc",
      metaDescription:
        "MP3toMIDI.cc 隐私政策：你的音频、MIDI 和封面图片全部在浏览器本地处理，绝不上传至我们的服务器。",
      kicker: "隐私保护",
      h1: "隐私政策",
      updatedLabel: "最近更新：2026 年",
      sections: [
        {
          heading: "1. 零音频与文件上传",
          body: "MP3toMIDI.cc 的所有核心转换与分析功能均 100% 在你的浏览器本地内存中执行。你的音频、MIDI 文件、麦克风录音与专辑封面图片从不上传到我们的服务器，关闭或刷新页面后即自动销毁。",
        },
        {
          heading: "2. 网站访问统计与 Cookie",
          body: "仅在你通过底部弹窗选择“接受”后，我们才会加载 Google Analytics 4、Microsoft Clarity 与 Ahrefs Analytics 以收集匿名页面访问与稳定性数据。若你选择“仅必要”，这些统计脚本不会加载。",
        },
      ],
      contactPrompt: "如对隐私政策有任何疑问，请联系：",
    },
    "cookie-policy": {
      metaTitle: "Cookie 政策 — MP3toMIDI.cc",
      metaDescription: "了解 MP3toMIDI.cc 如何使用本地偏好存储以及可选的匿名网站统计 Cookie。",
      kicker: "Cookie 说明",
      h1: "Cookie 政策",
      sections: [
        {
          heading: "1. 必要存储",
          body: "我们在浏览器 localStorage 中保存你的 Cookie 同意偏好，避免重复弹出提示条。我们的工具不需要登录，因此不使用账号会话 Cookie。",
        },
        {
          heading: "2. 可选统计 Cookie",
          body: "仅当你点击“接受”时，网站才会启用 Google Analytics 4、Microsoft Clarity 与 Ahrefs Analytics 来了解工具页面性能与出错情况。你随时可以清除本站浏览器存储来重置选择。",
        },
      ],
      contactPrompt: "如有疑问请联系：",
    },
    terms: {
      metaTitle: "服务条款 — MP3toMIDI.cc",
      metaDescription: "MP3toMIDI.cc 服务条款：本地处理说明、知识产权责任与合法使用规范。",
      kicker: "使用条款",
      h1: "服务条款",
      sections: [
        {
          heading: "1. 合法使用与版权责任",
          body: "使用 MP3toMIDI.cc 时，你确认并保证你对所处理的音频、MIDI 与图片文件拥有合法版权或已获得权利人授权。将受版权保护的商业歌曲转为 MIDI 或提取和弦并不赋予你原作品的版权。",
        },
        {
          heading: "2. 准确度与按现状提供",
          body: "本站工具按“现状（AS IS）”免费提供。自动音高检测、BPM 测算、调性与和弦识别在复杂混音下可能存在误差，输出结果仅供创作参考与练习辅助，不构成任何商业担保。",
        },
      ],
      contactPrompt: "法律或版权相关事宜请联系：",
    },
    contact: {
      metaTitle: "联系我们与版权说明 — MP3toMIDI.cc",
      metaDescription: "联系 MP3toMIDI.cc 团队反馈 Bug、提出功能建议或处理版权与合规相关事宜。",
      kicker: "联系与支持",
      h1: "联系我们与版权说明",
      intro:
        "如果你在使用过程中遇到浏览器兼容问题、功能建议、翻译勘误，或涉及版权与法律合规通知，欢迎直接通过电子邮件联系我们。",
      sections: [
        {
          heading: "版权与本地处理声明",
          body: "MP3toMIDI.cc 仅提供浏览器本地音频与 MIDI 处理工具，不托管、不存储、也不分发任何用户音频或第三方流媒体受版权保护的内容。",
        },
      ],
      contactPrompt: "官方联系与版权邮箱：",
    },
  },
};
