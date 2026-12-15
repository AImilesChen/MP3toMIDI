import type { Locale } from "@/i18n/config";
import type { ConversionPhase, TranscriptionQuality } from "@/lib/audio-to-midi";

export interface UiCopy {
  trustStrip: [string, string, string, string];
  header: {
    moreTools: string;
    allFreeTools: string;
    languageLabel: string;
    about: string;
    contact: string;
    toggleMenuAria: string;
    selectLanguageAria: string;
    moreToolsAria: string;
    languagesAria: string;
  };
  footer: {
    tagline: string;
    toolsHeading: string;
    legalHeading: string;
    rightsPrefix: string;
    trademarkNotice: string;
  };
  cookie: {
    message: string;
    policyLink: string;
    essentialOnly: string;
    accept: string;
  };
  relatedTools: {
    kicker: string;
    heading: string;
    subtitle: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subtitle: string;
  };
  finalCta: {
    heading: string;
    body: string;
    button: string;
    footnote: string;
  };
  workbench: {
    uploadAudio: string;
    recordMic: string;
    recordPrompt: string;
    recordingPrefix: string;
    stopRecording: string;
    startRecording: string;
    dropPrompt: string;
    chooseAudioFile: string;
    qualityLabel: string;
    qualityNames: Record<TranscriptionQuality, string>;
    convertToMidi: string;
    phases: Record<ConversionPhase, string>;
    localFootnote: string;
    rightHeaderEmpty: string;
    notesWord: string;
    engineReady: string;
    downloadMid: string;
    noConversionsTitle: string;
    noConversionsDesc: string;
    trySampleMidi: string;
    recentLabel: string;
    tabSessionOnly: string;
    aiDisclaimer: string;
  };
  analysis: {
    analyzingStatus: string;
    reAnalyze: string;
    startNewFile: string;
    dspSubtitle: string;
    dspBadge: string;
    localNotice: string;
    copyChords: string;
    copied: string;
    exportChordsMid: string;
    trackAnalysisHeading: string;
    copyReport: string;
    speedLabel: string;
    semitonesLabel: string;
    tapBeatHere: string;
    resetLabel: string;
    notesInScalePrefix: string;
    scaleNotesHint: string;
    compatibleKeysHeading: string;
    chromagramHeading: string;
    confidence: Record<"high" | "medium" | "low", string>;
    chordsCountSuffix: string;
    nowPlaying: string;
    selectedChord: string;
    minorTriad: string;
    majorTriad: string;
    hearChordPrefix: string;
    hearChordSuffix: string;
    pianoKeysLabel: string;
    nextChordLabel: string;
    endOfTrack: string;
    transposeLabel: string;
    loopSegmentLabel: string;
    uniqueChordsLabel: string;
    clickChordHint: string;
    keyShortLabel: string;
    onLabel: string;
    offLabel: string;
    specRelativeKey: string;
    specCamelotCode: string;
    specSecondKey: string;
    specRefPitch: string;
    specPreciseTempo: string;
    specHalfDouble: string;
    metronomeCheck: string;
    stopMetronome: string;
    playClickPrefix: string;
    playClickSuffix: string;
    manualTapTempo: string;
    tapThreeTimes: string;
    durationLabel: string;
    tempoCardHeading: string;
    keyCardHeading: string;
    modes: Record<
      "bpm" | "key" | "chord",
      {
        statusReady: string;
        dropTitle: string;
        ctaLabel: string;
        sampleLabel: string;
        notice: string;
      }
    >;
  };
  midiPlayer: {
    statusReady: string;
    loadAnother: string;
    dropTitle: string;
    dropSub: string;
    pianoRollBadge: string;
    synthBadge: string;
    selectMidi: string;
    loadSample: string;
    localNotice: string;
  };
  midiToMp3: {
    statusWorking: string;
    statusReady: string;
    convertAnother: string;
    dropTitle: string;
    dropSub: string;
    wavBadge: string;
    selectMidi: string;
    loadSample: string;
    localNotice: string;
    renderingMsg: string;
    downloadMp3: string;
    downloadWav: string;
    resultFootnote: string;
  };
  midiToSheet: {
    statusReady: string;
    loadAnother: string;
    dropTitle: string;
    dropSub: string;
    pdfBadge: string;
    selectMidi: string;
    loadSample: string;
    localNotice: string;
    listenWhileReading: string;
    downloadMusicXml: string;
    downloadSvg: string;
    printPdf: string;
    resultFootnote: string;
    sheetPreviewLabel: string;
    measuresUnit: string;
    notesUnit: string;
    clickMeasureHint: string;
    titlePlaceholder: string;
    staffLabel: string;
    staffGrand: string;
    staffTreble: string;
    staffBass: string;
    noteNamesLabel: string;
    noteNamesOff: string;
    transposeLabel: string;
    speedLabel: string;
  };
  tagEditor: {
    dropTitle: string;
    dropSub: string;
    chooseMp3: string;
    replaceBtn: string;
    coverHeading: string;
    noCover: string;
    coverHint: string;
    changeCover: string;
    uploadCover: string;
    removeCover: string;
    metadataHeading: string;
    resetBtn: string;
    clearAllBtn: string;
    loadToUnlock: string;
    fieldTitle: string;
    fieldArtist: string;
    fieldAlbum: string;
    fieldAlbumArtist: string;
    fieldYear: string;
    fieldTrack: string;
    fieldGenre: string;
    genrePlaceholder: string;
    fieldComment: string;
    commentPlaceholder: string;
    fieldOutputName: string;
    losslessFooter: string;
    saving: string;
    saveDownload: string;
    statusLoadedV2Prefix: string;
    statusLoadedV1: string;
    statusNoTags: string;
    statusCoverUpdated: string;
    statusSavedPrefix: string;
    statusSavedSuffix: string;
    statusCleared: string;
    statusRestored: string;
  };
}

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    trustStrip: ["100% Free", "Unlimited", "No Signup", "Local in Browser"],
    header: {
      moreTools: "More Tools",
      allFreeTools: "All Free Tools",
      languageLabel: "Language",
      about: "About",
      contact: "Contact",
      toggleMenuAria: "Toggle navigation menu",
      selectLanguageAria: "Select language",
      moreToolsAria: "More Audio & MIDI Tools",
      languagesAria: "Available languages",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — Free, browser-based MP3 to MIDI converter. Local processing, no signup.",
      toolsHeading: "Tools",
      legalHeading: "Legal & Support",
      rightsPrefix: "All rights reserved. Contact:",
      trademarkNotice:
        "All product names and trademarks (including Spotify, GarageBand, FL Studio, Logic, and Ableton) are the property of their respective owners. Use does not imply affiliation or endorsement.",
    },
    cookie: {
      message:
        "Your audio always stays local in your browser. We use analytics cookies (Google Analytics 4 & Microsoft Clarity) to improve tool reliability.",
      policyLink: "Cookie Policy",
      essentialOnly: "Essential Only",
      accept: "Accept",
    },
    relatedTools: {
      kicker: "05 / Free Browser Suite",
      heading: "Free Browser Tools for Your Audio & MIDI Workflow",
      subtitle: "Explore companion tools—all 100% free, private, and browser-based.",
    },
    faq: {
      kicker: "06 / FAQ",
      heading: "Frequently Asked Questions",
      subtitle:
        "Straight answers about privacy, accuracy, supported audio formats, and copyright.",
    },
    finalCta: {
      heading: "Stop Guessing Notes by Ear",
      body: "You already have the audio clip sitting on your device. Instead of replaying the same five seconds over and over—or risking sketchy upload sites—drop your file into MP3toMIDI.cc, check the notes on the Piano Roll, and grab your .mid file in one tab.",
      button: "Convert My MP3 to MIDI — Free",
      footnote: "Runs locally in your browser · No signup · Standard .mid export",
    },
    workbench: {
      uploadAudio: "Upload Audio",
      recordMic: "Record Mic",
      recordPrompt: "Record vocals or instrument",
      recordingPrefix: "Recording",
      stopRecording: "Stop Recording",
      startRecording: "Start Mic Recording",
      dropPrompt: "Drop audio here or browse",
      chooseAudioFile: "Choose Audio File",
      qualityLabel: "Quality",
      qualityNames: { clean: "Clean", balanced: "Balanced", detailed: "Detailed" },
      convertToMidi: "Convert to MIDI",
      phases: {
        idle: "Ready",
        processing_audio: "Decoding audio...",
        loading_model: "Loading model...",
        converting_notes: "Detecting notes...",
        generating_midi: "Building .mid...",
        completed: "Done",
        failed: "Stopped",
      },
      localFootnote: "100% local in browser · Zero server uploads",
      rightHeaderEmpty: "MIDI Preview & Recent History",
      notesWord: "notes",
      engineReady: "Local Engine Ready",
      downloadMid: "Download .mid",
      noConversionsTitle: "No conversions yet",
      noConversionsDesc:
        "Your Piano Roll preview, MIDI player, and recent conversions appear right here.",
      trySampleMidi: "Try Sample Piano MIDI",
      recentLabel: "RECENT",
      tabSessionOnly: "Tab session only",
      aiDisclaimer:
        "Open-source browser AI · Accuracy varies on complex mixes · Ensure you have rights to the source audio.",
    },
    analysis: {
      analyzingStatus: "ANALYZING AUDIO LOCALLY...",
      reAnalyze: "Re-Analyze",
      startNewFile: "Start New File",
      dspSubtitle:
        "Runs 100% locally in your browser · Instant DSP analysis · Zero uploads",
      dspBadge: "Browser DSP",
      localNotice:
        "Processed locally in your browser. Your audio never leaves your device.",
      copyChords: "Copy Chords",
      copied: "Copied!",
      exportChordsMid: "Export Chords .mid",
      trackAnalysisHeading: "Track Analysis",
      copyReport: "Copy Report",
      speedLabel: "Speed",
      semitonesLabel: "Semitones",
      tapBeatHere: "Tap Beat Here",
      resetLabel: "Reset",
      notesInScalePrefix: "Notes in",
      scaleNotesHint:
        "Root note highlighted in orange. Use these 7 notes for melodies, solos, or basslines.",
      compatibleKeysHeading: "Harmonic Mixing Compatible Keys",
      chromagramHeading: "12-PITCH-CLASS ENERGY PROFILE (CHROMAGRAM)",
      confidence: {
        high: "Estimated · Strong Signal",
        medium: "Estimated · Moderate Signal",
        low: "Estimated · Low Confidence",
      },
      chordsCountSuffix: "Chords",
      nowPlaying: "Now Playing",
      selectedChord: "Selected Chord",
      minorTriad: "Minor triad",
      majorTriad: "Major triad",
      hearChordPrefix: "Hear",
      hearChordSuffix: "Piano Chord",
      pianoKeysLabel: "Piano Keys",
      nextChordLabel: "Next Chord",
      endOfTrack: "End of track",
      transposeLabel: "Transpose",
      loopSegmentLabel: "Loop Segment",
      uniqueChordsLabel: "Unique chords:",
      clickChordHint: "Click any chord block to jump & play along",
      keyShortLabel: "Key",
      onLabel: "ON",
      offLabel: "OFF",
      specRelativeKey: "Relative key",
      specCamelotCode: "Camelot code",
      specSecondKey: "Second most likely key",
      specRefPitch: "Reference pitch",
      specPreciseTempo: "Precise tempo",
      specHalfDouble: "Half-time / double-time",
      metronomeCheck: "Metronome Check",
      stopMetronome: "Stop Metronome Click",
      playClickPrefix: "Play",
      playClickSuffix: "BPM Click",
      manualTapTempo: "Manual Tap Tempo",
      tapThreeTimes: "Tap 3+ times",
      durationLabel: "Duration",
      tempoCardHeading: "TEMPO",
      keyCardHeading: "KEY",
      modes: {
        bpm: {
          statusReady: "LOCAL BPM & KEY ENGINE · READY",
          dropTitle:
            "Drop an MP3 or WAV file to get a full Tempo & Key track report",
          ctaLabel: "Select Audio to Find BPM",
          sampleLabel: "Load 100 BPM Sample",
          notice:
            "Estimated locally in your browser · Tracks with free tempo (rubato), tempo changes, or weak percussion may return approximate or half/double-time values.",
        },
        key: {
          statusReady: "LOCAL KEY & BPM ENGINE · READY",
          dropTitle:
            "Drop an MP3 or WAV file to get a full Key, Camelot & Tempo report",
          ctaLabel: "Select Audio to Find Key",
          sampleLabel: "Load C Major Sample",
          notice:
            "Estimated locally via chromagram profile matching · Modulating songs, heavy distortion, or non-standard tuning may produce multiple plausible key candidates.",
        },
        chord: {
          statusReady: "LOCAL CHORD ENGINE · READY",
          dropTitle:
            "Drop an MP3 or WAV file to detect chord changes over time",
          ctaLabel: "Select Audio to Detect Chords",
          sampleLabel: "Load C–Am–F–G Sample",
          notice:
            "Estimated locally in your browser (major & minor triads) · Dense multi-instrument mixes, seventh/extended chords, or heavy reverb may produce approximate chord labels.",
        },
      },
    },
    midiPlayer: {
      statusReady: "BROWSER SYNTHESIZER · READY",
      loadAnother: "Load Another MIDI",
      dropTitle: "Drop any .mid or .midi file to play & inspect on Piano Roll",
      dropSub: "Instant browser synthesizer · Visual note grid · No DAW required",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Built-in Synth",
      selectMidi: "Select MIDI File",
      loadSample: "Load Sample MIDI",
      localNotice:
        "Played locally in your browser. Your MIDI files are never uploaded to our servers.",
    },
    midiToMp3: {
      statusWorking: "SYNTHESIZING & ENCODING MP3 LOCALLY...",
      statusReady: "LOCAL MIDI SYNTH & MP3 ENCODER · READY",
      convertAnother: "Convert Another MIDI",
      dropTitle: "Drop your .mid or .midi file to render playable MP3 & WAV",
      dropSub:
        "Synthesized & encoded 100% locally in your browser · Zero uploads",
      wavBadge: "→ Lossless WAV",
      selectMidi: "Select MIDI File to Convert",
      loadSample: "Load Sample MIDI",
      localNotice:
        "Synthesized locally in your browser using a clean piano synth and LAME MP3 encoder. Your files are never uploaded.",
      renderingMsg:
        "Synthesizing notes and encoding 128 kbps MP3 locally in your browser...",
      downloadMp3: "Download .mp3",
      downloadWav: "Download .wav (Lossless)",
      resultFootnote:
        "Rendered locally using a lightweight piano synthesizer. For studio instrument libraries or multi-track mixing, open your .mid file in a DAW.",
    },
    midiToSheet: {
      statusReady: "LOCAL GRAND-STAFF NOTATION RENDERER · READY",
      loadAnother: "Load Another MIDI",
      dropTitle: "Drop your .mid or .midi file to preview grand-staff sheet music",
      dropSub: "Treble & Bass clefs · Print to PDF · Export MusicXML for MuseScore",
      pdfBadge: "PDF Print",
      selectMidi: "Select MIDI File",
      loadSample: "Load Sample Sheet Music",
      localNotice:
        "Rendered locally in your browser. Your MIDI files are never uploaded to our servers.",
      listenWhileReading: "Listen While Reading",
      downloadMusicXml: "Download .musicxml",
      downloadSvg: "Download .svg",
      printPdf: "Print / Save PDF",
      resultFootnote:
        "Automated notation splits notes at Middle C (C4) and quantizes to an eighth-note grid for learning previews. Complex polyrhythms or multi-voice scores may need cleanup in MuseScore using the exported .musicxml file.",
      sheetPreviewLabel: "SHEET PREVIEW",
      measuresUnit: "measures",
      notesUnit: "notes",
      clickMeasureHint: "Click any measure to play from there",
      titlePlaceholder: "Edit score title",
      staffLabel: "Staff",
      staffGrand: "Grand",
      staffTreble: "Treble",
      staffBass: "Bass",
      noteNamesLabel: "Note Names",
      noteNamesOff: "Off",
      transposeLabel: "Transpose",
      speedLabel: "Speed",
    },
    tagEditor: {
      dropTitle: "Drop an MP3 file here",
      dropSub: "Reads ID3v2.3, ID3v2.4 & ID3v1 tags locally · Zero uploads",
      chooseMp3: "Choose MP3 File",
      replaceBtn: "Replace",
      coverHeading: "Album Cover Art (APIC)",
      noCover: "No Cover Art",
      coverHint:
        "Square JPG or PNG (e.g. 500×500 or 1000×1000) embedded directly into the MP3 header.",
      changeCover: "Change Cover",
      uploadCover: "Upload Cover",
      removeCover: "Remove",
      metadataHeading: "ID3v2.3 Metadata Fields",
      resetBtn: "Reset",
      clearAllBtn: "Clear All",
      loadToUnlock: "Load an MP3 to unlock",
      fieldTitle: "Track Title (TIT2)",
      fieldArtist: "Artist (TPE1)",
      fieldAlbum: "Album (TALB)",
      fieldAlbumArtist: "Album Artist (TPE2)",
      fieldYear: "Year (TYER)",
      fieldTrack: "Track # (TRCK)",
      fieldGenre: "Genre (TCON)",
      genrePlaceholder: "Select or type genre",
      fieldComment: "Comment (COMM)",
      commentPlaceholder: "Optional notes, BPM, key, or credits",
      fieldOutputName: "Output Filename",
      losslessFooter: "Lossless ID3v2.3 · No audio re-encoding · 100% local",
      saving: "Saving...",
      saveDownload: "Save & Download .mp3",
      statusLoadedV2Prefix: "Loaded existing tags:",
      statusLoadedV1: "Loaded legacy ID3v1 tags (will upgrade to ID3v2.3 on save).",
      statusNoTags: "No existing ID3 tags found — ready to add metadata.",
      statusCoverUpdated: "Album cover updated — click Save & Download .mp3 to export.",
      statusSavedPrefix: "Saved",
      statusSavedSuffix: "— 100% lossless audio preserved.",
      statusCleared: "All tag fields cleared — click Save & Download .mp3 to export.",
      statusRestored: "Restored original tags from the loaded MP3.",
    },
  },

  zh: {
    trustStrip: ["100% 免费", "不限次数", "无需注册", "浏览器本地处理"],
    header: {
      moreTools: "更多工具",
      allFreeTools: "全部免费工具",
      languageLabel: "切换语言",
      about: "关于我们",
      contact: "联系与版权",
      toggleMenuAria: "切换导航菜单",
      selectLanguageAria: "选择语言",
      moreToolsAria: "更多音频与 MIDI 工具",
      languagesAria: "可选语言列表",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — 免费、隐私优先的浏览器本地 MP3 转 MIDI 与音频分析工具箱。无需注册、零文件上传。",
      toolsHeading: "免费工具",
      legalHeading: "法律与支持",
      rightsPrefix: "保留所有权利。联系邮箱：",
      trademarkNotice:
        "文中提及的所有产品名称与商标（包括 Spotify、GarageBand、FL Studio、Logic、Ableton 等）均归各自所有者所有，提及不代表任何从属或背书关系。",
    },
    cookie: {
      message:
        "你的音频始终保留在本地浏览器中，不会上传到服务器。我们使用统计 Cookie（Google Analytics 4 与 Microsoft Clarity）来改进工具稳定性。",
      policyLink: "Cookie 政策",
      essentialOnly: "仅必要",
      accept: "接受",
    },
    relatedTools: {
      kicker: "05 / 免费浏览器音频工具箱",
      heading: "一站式音频与 MIDI 免费工具",
      subtitle: "探索更多配套工具——全部 100% 免费、隐私优先、浏览器本地运行。",
    },
    faq: {
      kicker: "06 / 常见问题",
      heading: "常见问题解答",
      subtitle: "关于隐私安全、转换准确度、支持格式与版权使用的透明解答。",
    },
    finalCta: {
      heading: "别再靠耳朵反复听音扒谱了",
      body: "把你电脑或手机里的 MP3、WAV 直接拖进 MP3toMIDI.cc，无需上传服务器，在线预览钢琴卷帘并一键导出标准 .mid 文件。",
      button: "免费开始 MP3 转 MIDI",
      footnote: "浏览器本地运行 · 无需注册 · 导出标准 .mid",
    },
    workbench: {
      uploadAudio: "上传音频",
      recordMic: "麦克风录制",
      recordPrompt: "直接录制人声哼唱或乐器演奏",
      recordingPrefix: "正在录音",
      stopRecording: "停止录音",
      startRecording: "开始麦克风录音",
      dropPrompt: "拖拽音频到这里，或点击浏览选择",
      chooseAudioFile: "选择音频文件",
      qualityLabel: "识别精度",
      qualityNames: { clean: "简洁", balanced: "均衡", detailed: "精细" },
      convertToMidi: "开始转换为 MIDI",
      phases: {
        idle: "就绪",
        processing_audio: "正在解码音频...",
        loading_model: "正在加载本地模型...",
        converting_notes: "正在识别音符...",
        generating_midi: "正在生成 .mid...",
        completed: "转换完成",
        failed: "已中止",
      },
      localFootnote: "100% 浏览器本地处理 · 零服务器上传",
      rightHeaderEmpty: "MIDI 预览与最近转换记录",
      notesWord: "个音符",
      engineReady: "本地引擎已就绪",
      downloadMid: "下载 .mid",
      noConversionsTitle: "暂无转换记录",
      noConversionsDesc:
        "转换完成后，钢琴卷帘预览、在线试听与历史记录会显示在这里。",
      trySampleMidi: "加载示例钢琴 MIDI",
      recentLabel: "最近记录",
      tabSessionOnly: "仅保存在当前标签页",
      aiDisclaimer:
        "开源浏览器本地 AI · 复杂多轨混音识别精度会有波动 · 请确保你对源音频拥有合法使用权。",
    },
    analysis: {
      analyzingStatus: "正在浏览器本地分析音频...",
      reAnalyze: "重新分析",
      startNewFile: "更换文件",
      dspSubtitle: "100% 浏览器本地 DSP 分析 · 毫秒级出结果 · 零文件上传",
      dspBadge: "浏览器本地分析",
      localNotice: "100% 浏览器本地处理，你的音频不会离开你的设备。",
      copyChords: "复制和弦谱",
      copied: "已复制!",
      exportChordsMid: "导出和弦 .mid",
      trackAnalysisHeading: "音频分析报告",
      copyReport: "复制报告",
      speedLabel: "播放倍速",
      semitonesLabel: "半音移调",
      tapBeatHere: "点击此处手动打拍",
      resetLabel: "重置",
      notesInScalePrefix: "调内音阶：",
      scaleNotesHint: "橙色为主音（根音），以下 7 个音符可用于即兴旋律、Solo 与贝斯编配。",
      compatibleKeysHeading: "和声混音兼容调性（Camelot）",
      chromagramHeading: "12 音高能量分布图（CHROMAGRAM）",
      confidence: {
        high: "本地估算 · 信号清晰",
        medium: "本地估算 · 信号适中",
        low: "本地估算 · 置信度偏低",
      },
      chordsCountSuffix: "个和弦段",
      nowPlaying: "正在播放",
      selectedChord: "当前选中和弦",
      minorTriad: "小三和弦",
      majorTriad: "大三和弦",
      hearChordPrefix: "试听",
      hearChordSuffix: "钢琴和弦",
      pianoKeysLabel: "钢琴键位",
      nextChordLabel: "下一个和弦",
      endOfTrack: "已到曲尾",
      transposeLabel: "移调",
      loopSegmentLabel: "单段循环",
      uniqueChordsLabel: "本曲出现和弦：",
      clickChordHint: "点击任意和弦卡片即可跳转播放跟弹",
      keyShortLabel: "调性",
      onLabel: "开",
      offLabel: "关",
      specRelativeKey: "关系大小调",
      specCamelotCode: "Camelot 混音码",
      specSecondKey: "次选候选调性",
      specRefPitch: "标准参考音高",
      specPreciseTempo: "精准速度",
      specHalfDouble: "半速 / 倍速参考",
      metronomeCheck: "节拍器核对",
      stopMetronome: "停止节拍器",
      playClickPrefix: "播放",
      playClickSuffix: "BPM 节拍器",
      manualTapTempo: "手动打拍测速",
      tapThreeTimes: "连续点击 3 次以上",
      durationLabel: "时长",
      tempoCardHeading: "速度 (BPM)",
      keyCardHeading: "调性",
      modes: {
        bpm: {
          statusReady: "本地 BPM 与调性引擎 · 已就绪",
          dropTitle: "拖入 MP3 或 WAV 音频，获取完整速度（BPM）与调性分析报告",
          ctaLabel: "选择音频测算 BPM",
          sampleLabel: "加载 100 BPM 示例",
          notice:
            "全程在浏览器本地估算 · 自由速度（Rubato）、中途变速或无鼓点弱节奏曲目可能返回近似值或半速/倍速参考。",
        },
        key: {
          statusReady: "本地调性与 BPM 引擎 · 已就绪",
          dropTitle: "拖入 MP3 或 WAV 音频，获取大小调、Camelot 混音码与速度报告",
          ctaLabel: "选择音频检测调性",
          sampleLabel: "加载 C 大调示例",
          notice:
            "通过 12 音高能量谱（Chromagram）本地估算 · 中途转调、重失真或非标准定音歌曲可能出现多个候选调性。",
        },
        chord: {
          statusReady: "本地和弦检测引擎 · 已就绪",
          dropTitle: "拖入 MP3 或 WAV 音频，按时间轴检测和弦走向并同步钢琴键位",
          ctaLabel: "选择音频检测和弦",
          sampleLabel: "加载 C–Am–F–G 示例",
          notice:
            "浏览器本地估算（大/小三和弦）· 多乐器密集混音、七和弦/延伸和弦或重混响曲目可能返回近似和弦标记。",
        },
      },
    },
    midiPlayer: {
      statusReady: "浏览器本地合成器 · 已就绪",
      loadAnother: "加载其他 MIDI",
      dropTitle: "拖入任意 .mid 或 .midi 文件，在线播放并查看钢琴卷帘",
      dropSub: "浏览器内置合成器 · 可视化音符网格 · 无需安装 DAW",
      pianoRollBadge: "钢琴卷帘",
      synthBadge: "内置合成器",
      selectMidi: "选择 MIDI 文件",
      loadSample: "加载示例 MIDI",
      localNotice: "100% 浏览器本地播放，你的 MIDI 文件不会上传到服务器。",
    },
    midiToMp3: {
      statusWorking: "正在本地合成音频并编码 MP3...",
      statusReady: "本地 MIDI 合成与 MP3 编码引擎 · 已就绪",
      convertAnother: "转换其他 MIDI",
      dropTitle: "拖入 .mid 或 .midi 文件，合成导出可播放的 MP3 与 WAV",
      dropSub: "100% 浏览器本地合成与编码 · 零文件上传",
      wavBadge: "→ 无损 WAV",
      selectMidi: "选择 MIDI 文件转换",
      loadSample: "加载示例 MIDI",
      localNotice:
        "内置钢琴音色与 LAME MP3 编码器全程在浏览器本地运行，文件不上传服务器。",
      renderingMsg: "正在浏览器本地合成音符并编码 128 kbps MP3...",
      downloadMp3: "下载 .mp3",
      downloadWav: "下载 .wav（无损）",
      resultFootnote:
        "采用轻量钢琴合成器本地渲染。如需真实管弦乐或分轨混音，可将 .mid 导入专业 DAW 处理。",
    },
    midiToSheet: {
      statusReady: "本地大谱表渲染引擎 · 已就绪",
      loadAnother: "切换其他 MIDI",
      dropTitle: "拖入 .mid 或 .midi 文件，即时生成高低音大谱表五线谱",
      dropSub: "高音 + 低音双谱表 · 打印导出 PDF · 导出 MusicXML 导入 MuseScore",
      pdfBadge: "PDF 打印",
      selectMidi: "选择 MIDI 文件",
      loadSample: "加载示例五线谱",
      localNotice: "100% 浏览器本地渲染，你的 MIDI 文件不会上传到服务器。",
      listenWhileReading: "边听边看谱",
      downloadMusicXml: "下载 .musicxml",
      downloadSvg: "下载 .svg",
      printPdf: "打印 / 另存 PDF",
      resultFootnote:
        "系统默认按中央 C（C4）自动分派高低音谱号并量化为八分音符网格。复杂复调或精细排版可导出 .musicxml 在 MuseScore 中微调。",
      sheetPreviewLabel: "五线谱预览",
      measuresUnit: "小节",
      notesUnit: "个音符",
      clickMeasureHint: "点击任意小节从该处起播",
      titlePlaceholder: "自定义乐谱标题",
      staffLabel: "谱表",
      staffGrand: "双手",
      staffTreble: "高音",
      staffBass: "低音",
      noteNamesLabel: "音名",
      noteNamesOff: "关",
      transposeLabel: "移调",
      speedLabel: "倍速",
    },
    tagEditor: {
      dropTitle: "拖入 MP3 文件到这里",
      dropSub: "本地读取 ID3v2.3 / ID3v2.4 / ID3v1 标签 · 零服务器上传",
      chooseMp3: "选择 MP3 文件",
      replaceBtn: "更换文件",
      coverHeading: "专辑封面图 (APIC)",
      noCover: "暂无封面",
      coverHint: "推荐 500×500 至 1000×1000 正方形 JPG/PNG，直接无损嵌入 MP3 文件头。",
      changeCover: "更换封面",
      uploadCover: "上传封面",
      removeCover: "移除",
      metadataHeading: "ID3v2.3 标签元数据",
      resetBtn: "还原",
      clearAllBtn: "清空全部",
      loadToUnlock: "载入 MP3 后解锁编辑",
      fieldTitle: "歌曲标题 (TIT2)",
      fieldArtist: "艺术家 (TPE1)",
      fieldAlbum: "专辑名称 (TALB)",
      fieldAlbumArtist: "专辑艺术家 (TPE2)",
      fieldYear: "发行年份 (TYER)",
      fieldTrack: "音轨号 (TRCK)",
      fieldGenre: "流派 (TCON)",
      genrePlaceholder: "选择或输入流派",
      fieldComment: "备注说明 (COMM)",
      commentPlaceholder: "可选填写 BPM、调性或制作备注",
      fieldOutputName: "导出文件名",
      losslessFooter: "无损 ID3v2.3 · 不重新编码音频 · 100% 本地处理",
      saving: "正在保存...",
      saveDownload: "无损保存并下载 .mp3",
      statusLoadedV2Prefix: "已载入现有标签：",
      statusLoadedV1: "已载入旧版 ID3v1 标签（保存时将自动升级为 ID3v2.3）。",
      statusNoTags: "未检测到现有 ID3 标签 — 可直接填写新元数据。",
      statusCoverUpdated: "专辑封面已更新 — 点击“无损保存并下载 .mp3”导出。",
      statusSavedPrefix: "已保存",
      statusSavedSuffix: "— 100% 无损保留原音质。",
      statusCleared: "已清空全部标签字段 — 点击保存即可导出无标签 MP3。",
      statusRestored: "已还原当前 MP3 的原始标签信息。",
    },
  },

  fr: {
    trustStrip: ["100 % gratuit", "Illimité", "Sans inscription", "Traitement local"],
    header: {
      moreTools: "Plus d'outils",
      allFreeTools: "Tous les outils gratuits",
      languageLabel: "Langue",
      about: "À propos",
      contact: "Contact",
      toggleMenuAria: "Ouvrir le menu de navigation",
      selectLanguageAria: "Choisir la langue",
      moreToolsAria: "Autres outils audio et MIDI",
      languagesAria: "Langues disponibles",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — Convertisseur MP3 en MIDI gratuit et privé directement dans votre navigateur. Traitement local, sans inscription.",
      toolsHeading: "Outils gratuits",
      legalHeading: "Mentions légales",
      rightsPrefix: "Tous droits réservés. Contact :",
      trademarkNotice:
        "Tous les noms de produits et marques cités (Spotify, GarageBand, FL Studio, Logic, Ableton, etc.) appartiennent à leurs propriétaires respectifs. Leur mention n'implique aucune affiliation.",
    },
    cookie: {
      message:
        "Vos fichiers audio restent toujours en local dans votre navigateur. Nous utilisons des cookies d'analyse (Google Analytics 4 et Microsoft Clarity) pour améliorer la fiabilité des outils.",
      policyLink: "Politique de cookies",
      essentialOnly: "Essentiels uniquement",
      accept: "Accepter",
    },
    relatedTools: {
      kicker: "05 / Suite audio gratuite",
      heading: "Outils gratuits pour votre flux audio et MIDI",
      subtitle:
        "Découvrez nos outils complémentaires — 100 % gratuits, privés et exécutés localement.",
    },
    faq: {
      kicker: "06 / FAQ",
      heading: "Questions fréquentes",
      subtitle:
        "Réponses claires sur la confidentialité, la précision, les formats pris en charge et les droits d'auteur.",
    },
    finalCta: {
      heading: "Ne devinez plus les notes à l'oreille",
      body: "Déposez votre fichier MP3 ou WAV dans MP3toMIDI.cc sans rien envoyer sur un serveur, vérifiez les notes sur le Piano Roll et téléchargez votre fichier .mid standard en un clic.",
      button: "Convertir mon MP3 en MIDI — Gratuit",
      footnote: "Traitement local dans le navigateur · Sans inscription · Export .mid standard",
    },
    workbench: {
      uploadAudio: "Importer un audio",
      recordMic: "Enregistrer au micro",
      recordPrompt: "Enregistrez votre voix ou un instrument",
      recordingPrefix: "Enregistrement",
      stopRecording: "Arrêter l'enregistrement",
      startRecording: "Démarrer le micro",
      dropPrompt: "Déposez un fichier audio ici ou parcourez",
      chooseAudioFile: "Choisir un fichier audio",
      qualityLabel: "Précision",
      qualityNames: { clean: "Épuré", balanced: "Équilibré", detailed: "Détaillé" },
      convertToMidi: "Convertir en MIDI",
      phases: {
        idle: "Prêt",
        processing_audio: "Décodage audio...",
        loading_model: "Chargement du modèle...",
        converting_notes: "Détection des notes...",
        generating_midi: "Création du .mid...",
        completed: "Terminé",
        failed: "Interrompu",
      },
      localFootnote: "100 % local dans le navigateur · Zéro envoi serveur",
      rightHeaderEmpty: "Aperçu MIDI et historique récent",
      notesWord: "notes",
      engineReady: "Moteur local prêt",
      downloadMid: "Télécharger .mid",
      noConversionsTitle: "Aucune conversion pour l'instant",
      noConversionsDesc:
        "L'aperçu Piano Roll, le lecteur MIDI et vos conversions récentes apparaîtront ici.",
      trySampleMidi: "Essayer un exemple piano MIDI",
      recentLabel: "RÉCENTS",
      tabSessionOnly: "Session de l'onglet uniquement",
      aiDisclaimer:
        "IA open source dans le navigateur · La précision varie sur les mix complexes · Assurez-vous de détenir les droits sur l'audio.",
    },
    analysis: {
      analyzingStatus: "ANALYSE AUDIO LOCALE EN COURS...",
      reAnalyze: "Réanalyser",
      startNewFile: "Nouveau fichier",
      dspSubtitle:
        "Analyse DSP 100 % locale dans votre navigateur · Instantané · Zéro envoi",
      dspBadge: "DSP local",
      localNotice:
        "Traité localement dans votre navigateur. Votre fichier audio ne quitte jamais votre appareil.",
      copyChords: "Copier les accords",
      copied: "Copié !",
      exportChordsMid: "Exporter accords .mid",
      trackAnalysisHeading: "Analyse du morceau",
      copyReport: "Copier le rapport",
      speedLabel: "Vitesse",
      semitonesLabel: "Demi-tons",
      tapBeatHere: "Tapez le tempo ici",
      resetLabel: "Réinitialiser",
      notesInScalePrefix: "Notes de la gamme :",
      scaleNotesHint:
        "Tonique en orange. Utilisez ces 7 notes pour vos mélodies, solos et lignes de basse.",
      compatibleKeysHeading: "Tonalités compatibles (mixage harmonique)",
      chromagramHeading: "PROFIL D'ÉNERGIE 12 TONS (CHROMAGRAMME)",
      confidence: {
        high: "Estimation locale · Signal fort",
        medium: "Estimation locale · Signal modéré",
        low: "Estimation locale · Confiance faible",
      },
      chordsCountSuffix: "accords",
      nowPlaying: "En cours",
      selectedChord: "Accord sélectionné",
      minorTriad: "Triade mineure",
      majorTriad: "Triade majeure",
      hearChordPrefix: "Écouter l'accord",
      hearChordSuffix: "au piano",
      pianoKeysLabel: "Touches piano",
      nextChordLabel: "Accord suivant",
      endOfTrack: "Fin du morceau",
      transposeLabel: "Transposer",
      loopSegmentLabel: "Boucle",
      uniqueChordsLabel: "Accords uniques :",
      clickChordHint: "Cliquez sur un accord pour lancer la lecture à ce moment",
      keyShortLabel: "Tonalité",
      onLabel: "OUI",
      offLabel: "NON",
      specRelativeKey: "Tonalité relative",
      specCamelotCode: "Code Camelot",
      specSecondKey: "2e tonalité probable",
      specRefPitch: "Diapason de référence",
      specPreciseTempo: "Tempo précis",
      specHalfDouble: "Demi-tempo / double-tempo",
      metronomeCheck: "Vérification métronome",
      stopMetronome: "Arrêter le métronome",
      playClickPrefix: "Lancer le clic",
      playClickSuffix: "BPM",
      manualTapTempo: "Tap Tempo manuel",
      tapThreeTimes: "Tapez 3 fois ou plus",
      durationLabel: "Durée",
      tempoCardHeading: "TEMPO",
      keyCardHeading: "TONALITÉ",
      modes: {
        bpm: {
          statusReady: "MOTEUR BPM & TONALITÉ · PRÊT",
          dropTitle:
            "Déposez un MP3 ou WAV pour obtenir le rapport complet BPM et tonalité",
          ctaLabel: "Choisir un audio (BPM)",
          sampleLabel: "Charger l'exemple 100 BPM",
          notice:
            "Estimation locale · Les morceaux en tempo libre (rubato), avec changements de tempo ou sans percussions peuvent donner un demi-tempo ou double-tempo.",
        },
        key: {
          statusReady: "MOTEUR TONALITÉ & BPM · PRÊT",
          dropTitle:
            "Déposez un MP3 ou WAV pour détecter la tonalité, le code Camelot et le tempo",
          ctaLabel: "Choisir un audio (Tonalité)",
          sampleLabel: "Charger l'exemple Do majeur",
          notice:
            "Estimation locale par chromagramme · Les modulations, la saturation ou un accordage atypique peuvent proposer plusieurs tonalités proches.",
        },
        chord: {
          statusReady: "MOTEUR D'ACCORDS LOCAL · PRÊT",
          dropTitle:
            "Déposez un MP3 ou WAV pour détecter la grille d'accords et les touches au piano",
          ctaLabel: "Choisir un audio (Accords)",
          sampleLabel: "Charger l'exemple C–Am–F–G",
          notice:
            "Estimation locale (triades majeures et mineures) · Les mixages denses, accords de 7e ou fortes réverbérations peuvent produire des libellés approximatifs.",
        },
      },
    },
    midiPlayer: {
      statusReady: "SYNTHÉTISEUR NAVIGATEUR · PRÊT",
      loadAnother: "Charger un autre MIDI",
      dropTitle: "Déposez un fichier .mid ou .midi pour l'écouter et voir le Piano Roll",
      dropSub: "Synthétiseur intégré · Grille de notes visuelle · Aucun DAW requis",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Synthé intégré",
      selectMidi: "Choisir un fichier MIDI",
      loadSample: "Charger un exemple MIDI",
      localNotice:
        "Lecture 100 % locale dans votre navigateur. Vos fichiers MIDI ne sont jamais envoyés sur nos serveurs.",
    },
    midiToMp3: {
      statusWorking: "SYNTHÈSE ET ENCODAGE MP3 EN LOCAL...",
      statusReady: "SYNTHÉ MIDI & ENCODEUR MP3 LOCAL · PRÊT",
      convertAnother: "Convertir un autre MIDI",
      dropTitle: "Déposez un fichier .mid ou .midi pour générer un MP3 et un WAV",
      dropSub: "Synthèse et encodage 100 % locaux dans votre navigateur · Zéro envoi",
      wavBadge: "→ WAV sans perte",
      selectMidi: "Choisir un fichier MIDI",
      loadSample: "Charger un exemple MIDI",
      localNotice:
        "Synthétisé localement dans votre navigateur avec un piano propre et l'encodeur MP3 LAME. Aucun fichier n'est téléversé.",
      renderingMsg:
        "Synthèse des notes et encodage MP3 128 kbps en local dans votre navigateur...",
      downloadMp3: "Télécharger .mp3",
      downloadWav: "Télécharger .wav (sans perte)",
      resultFootnote:
        "Rendu local avec un synthétiseur piano léger. Pour des banques d'instruments studio ou un mixage multipiste, ouvrez le .mid dans un DAW.",
    },
    midiToSheet: {
      statusReady: "MOTEUR DE PARTITION LOCAL · PRÊT",
      loadAnother: "Charger un autre MIDI",
      dropTitle: "Déposez un fichier .mid ou .midi pour afficher la partition piano",
      dropSub: "Clés de sol et fa · Imprimer en PDF · Exporter MusicXML pour MuseScore",
      pdfBadge: "Export PDF",
      selectMidi: "Choisir un fichier MIDI",
      loadSample: "Charger une partition exemple",
      localNotice:
        "Rendu 100 % local dans votre navigateur. Vos fichiers MIDI ne sont jamais envoyés sur nos serveurs.",
      listenWhileReading: "Écouter en lisant",
      downloadMusicXml: "Télécharger .musicxml",
      downloadSvg: "Télécharger .svg",
      printPdf: "Imprimer / Enregistrer PDF",
      resultFootnote:
        "La notation sépare automatiquement les notes au Do central (C4) sur une grille à la croche. Pour les partitions complexes, peaufinez le .musicxml dans MuseScore.",
      sheetPreviewLabel: "APERÇU PARTITION",
      measuresUnit: "mesures",
      notesUnit: "notes",
      clickMeasureHint: "Cliquez sur une mesure pour lire dès ce point",
      titlePlaceholder: "Titre de la partition",
      staffLabel: "Portée",
      staffGrand: "Piano",
      staffTreble: "Sol",
      staffBass: "Fa",
      noteNamesLabel: "Noms",
      noteNamesOff: "Non",
      transposeLabel: "Transposer",
      speedLabel: "Vitesse",
    },
    tagEditor: {
      dropTitle: "Déposez un fichier MP3 ici",
      dropSub: "Lit les tags ID3v2.3, ID3v2.4 et ID3v1 en local · Zéro envoi",
      chooseMp3: "Choisir un fichier MP3",
      replaceBtn: "Remplacer",
      coverHeading: "Pochette d'album (APIC)",
      noCover: "Aucune pochette",
      coverHint:
        "Image carrée JPG ou PNG (ex. 500×500 ou 1000×1000) intégrée directement dans l'en-tête MP3.",
      changeCover: "Changer la pochette",
      uploadCover: "Ajouter une pochette",
      removeCover: "Supprimer",
      metadataHeading: "Métadonnées ID3v2.3",
      resetBtn: "Rétablir",
      clearAllBtn: "Tout effacer",
      loadToUnlock: "Chargez un MP3 pour déverrouiller",
      fieldTitle: "Titre (TIT2)",
      fieldArtist: "Artiste (TPE1)",
      fieldAlbum: "Album (TALB)",
      fieldAlbumArtist: "Artiste de l'album (TPE2)",
      fieldYear: "Année (TYER)",
      fieldTrack: "N° de piste (TRCK)",
      fieldGenre: "Genre (TCON)",
      genrePlaceholder: "Choisir ou saisir un genre",
      fieldComment: "Commentaire (COMM)",
      commentPlaceholder: "Notes optionnelles, BPM, tonalité ou crédits",
      fieldOutputName: "Nom du fichier de sortie",
      losslessFooter: "ID3v2.3 sans perte · Sans réencodage · 100 % local",
      saving: "Enregistrement...",
      saveDownload: "Enregistrer et télécharger .mp3",
      statusLoadedV2Prefix: "Tags existants chargés :",
      statusLoadedV1: "Anciens tags ID3v1 chargés (convertis en ID3v2.3 à l'enregistrement).",
      statusNoTags: "Aucun tag ID3 détecté — prêt à ajouter vos métadonnées.",
      statusCoverUpdated: "Pochette mise à jour — cliquez sur Enregistrer et télécharger .mp3.",
      statusSavedPrefix: "Enregistré :",
      statusSavedSuffix: "— audio 100 % sans perte préservé.",
      statusCleared: "Tous les champs ont été effacés — cliquez sur Enregistrer pour exporter.",
      statusRestored: "Tags d'origine restaurés depuis le MP3 chargé.",
    },
  },

  de: {
    trustStrip: ["100 % kostenlos", "Unbegrenzt", "Ohne Anmeldung", "Lokal im Browser"],
    header: {
      moreTools: "Mehr Tools",
      allFreeTools: "Alle kostenlosen Tools",
      languageLabel: "Sprache",
      about: "Über uns",
      contact: "Kontakt",
      toggleMenuAria: "Navigationsmenü umschalten",
      selectLanguageAria: "Sprache wählen",
      moreToolsAria: "Weitere Audio- und MIDI-Tools",
      languagesAria: "Verfügbare Sprachen",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — Kostenloser, privater MP3-zu-MIDI-Konverter direkt im Browser. Lokale Verarbeitung, ohne Anmeldung.",
      toolsHeading: "Kostenlose Tools",
      legalHeading: "Rechtliches & Support",
      rightsPrefix: "Alle Rechte vorbehalten. Kontakt:",
      trademarkNotice:
        "Alle genannten Produktnamen und Marken (einschließlich Spotify, GarageBand, FL Studio, Logic und Ableton) gehören ihren jeweiligen Eigentümern und begründen keine Partnerschaft.",
    },
    cookie: {
      message:
        "Deine Audiodateien bleiben immer lokal in deinem Browser. Wir nutzen Analyse-Cookies (Google Analytics 4 & Microsoft Clarity) zur Verbesserung der Zuverlässigkeit.",
      policyLink: "Cookie-Richtlinie",
      essentialOnly: "Nur notwendige",
      accept: "Akzeptieren",
    },
    relatedTools: {
      kicker: "05 / Kostenlose Browser-Suite",
      heading: "Kostenlose Browser-Tools für Audio & MIDI",
      subtitle:
        "Entdecke weitere Tools — alle 100 % kostenlos, privat und direkt im Browser ausführbar.",
    },
    faq: {
      kicker: "06 / FAQ",
      heading: "Häufig gestellte Fragen",
      subtitle:
        "Klare Antworten zu Datenschutz, Genauigkeit, unterstützten Formaten und Urheberrecht.",
    },
    finalCta: {
      heading: "Schluss mit dem Notenraten nach Gehör",
      body: "Ziehe deine MP3- oder WAV-Datei einfach in MP3toMIDI.cc — ohne Server-Upload. Prüfe jede Note in der Piano Roll und lade deine Standard-.mid-Datei mit einem Klick herunter.",
      button: "MP3 kostenlos in MIDI umwandeln",
      footnote: "Lokal im Browser · Ohne Anmeldung · Standard-.mid-Export",
    },
    workbench: {
      uploadAudio: "Audio hochladen",
      recordMic: "Mikrofon aufnehmen",
      recordPrompt: "Gesang oder Instrument direkt aufnehmen",
      recordingPrefix: "Aufnahme",
      stopRecording: "Aufnahme stoppen",
      startRecording: "Mikrofon starten",
      dropPrompt: "Audiodatei hier ablegen oder auswählen",
      chooseAudioFile: "Audiodatei wählen",
      qualityLabel: "Genauigkeit",
      qualityNames: { clean: "Klar", balanced: "Ausgewogen", detailed: "Detailliert" },
      convertToMidi: "In MIDI umwandeln",
      phases: {
        idle: "Bereit",
        processing_audio: "Audio wird dekodiert...",
        loading_model: "Modell wird geladen...",
        converting_notes: "Noten werden erkannt...",
        generating_midi: ".mid wird erstellt...",
        completed: "Fertig",
        failed: "Gestoppt",
      },
      localFootnote: "100 % lokal im Browser · Kein Server-Upload",
      rightHeaderEmpty: "MIDI-Vorschau & Verlauf",
      notesWord: "Noten",
      engineReady: "Lokale Engine bereit",
      downloadMid: ".mid herunterladen",
      noConversionsTitle: "Noch keine Umwandlungen",
      noConversionsDesc:
        "Deine Piano-Roll-Vorschau, der MIDI-Player und letzte Ergebnisse erscheinen hier.",
      trySampleMidi: "Beispiel-Klavier-MIDI laden",
      recentLabel: "VERLAUF",
      tabSessionOnly: "Nur in diesem Tab gespeichert",
      aiDisclaimer:
        "Open-Source-Browser-KI · Genauigkeit variiert bei komplexen Mixes · Bitte nur Audio mit Nutzungsrechten verarbeiten.",
    },
    analysis: {
      analyzingStatus: "AUDIO WIRD LOKAL ANALYSIERT...",
      reAnalyze: "Neu analysieren",
      startNewFile: "Neue Datei",
      dspSubtitle:
        "100 % lokale DSP-Analyse im Browser · Sofortiges Ergebnis · Kein Upload",
      dspBadge: "Browser-DSP",
      localNotice:
        "Lokal in deinem Browser verarbeitet. Deine Audiodatei verlässt niemals dein Gerät.",
      copyChords: "Akkorde kopieren",
      copied: "Kopiert!",
      exportChordsMid: "Akkorde als .mid",
      trackAnalysisHeading: "Track-Analyse",
      copyReport: "Bericht kopieren",
      speedLabel: "Tempo",
      semitonesLabel: "Halbtöne",
      tapBeatHere: "Hier Takt tippen",
      resetLabel: "Zurücksetzen",
      notesInScalePrefix: "Töne der Tonleiter:",
      scaleNotesHint:
        "Grundton in Orange markiert. Nutze diese 7 Töne für Melodien, Soli oder Basslinien.",
      compatibleKeysHeading: "Harmonisch kompatible Tonarten (Camelot)",
      chromagramHeading: "12-TON-ENERGIEPROFIL (CHROMAGRAMM)",
      confidence: {
        high: "Lokal geschätzt · Starkes Signal",
        medium: "Lokal geschätzt · Mittleres Signal",
        low: "Lokal geschätzt · Geringe Sicherheit",
      },
      chordsCountSuffix: "Akkorde",
      nowPlaying: "Läuft gerade",
      selectedChord: "Gewählter Akkord",
      minorTriad: "Moll-Dreiklang",
      majorTriad: "Dur-Dreiklang",
      hearChordPrefix: "Akkord",
      hearChordSuffix: "anhören",
      pianoKeysLabel: "Klaviertasten",
      nextChordLabel: "Nächster Akkord",
      endOfTrack: "Ende des Tracks",
      transposeLabel: "Transponieren",
      loopSegmentLabel: "Schleife",
      uniqueChordsLabel: "Erkannte Akkorde:",
      clickChordHint: "Klicke auf einen Akkord, um direkt dorthin zu springen",
      keyShortLabel: "Tonart",
      onLabel: "AN",
      offLabel: "AUS",
      specRelativeKey: "Paralleltonart",
      specCamelotCode: "Camelot-Code",
      specSecondKey: "Zweitwahrscheinlichste Tonart",
      specRefPitch: "Kammerton-Referenz",
      specPreciseTempo: "Genaues Tempo",
      specHalfDouble: "Halb- / Doppeltempo",
      metronomeCheck: "Metronom-Check",
      stopMetronome: "Metronom stoppen",
      playClickPrefix: "Klick abspielen:",
      playClickSuffix: "BPM",
      manualTapTempo: "Manuelles Tap Tempo",
      tapThreeTimes: "Mind. 3× tippen",
      durationLabel: "Dauer",
      tempoCardHeading: "TEMPO",
      keyCardHeading: "TONART",
      modes: {
        bpm: {
          statusReady: "LOKALE BPM- & TONART-ENGINE · BEREIT",
          dropTitle:
            "MP3 oder WAV ablegen für einen vollständigen BPM- & Tonart-Bericht",
          ctaLabel: "Audio für BPM wählen",
          sampleLabel: "100-BPM-Beispiel laden",
          notice:
            "Lokal im Browser geschätzt · Stücke mit freiem Tempo (Rubato), Tempowechseln oder schwacher Percussion können Halb- oder Doppeltempo liefern.",
        },
        key: {
          statusReady: "LOKALE TONART- & BPM-ENGINE · BEREIT",
          dropTitle:
            "MP3 oder WAV ablegen für Tonart, Camelot-Code und Tempo",
          ctaLabel: "Audio für Tonart wählen",
          sampleLabel: "C-Dur-Beispiel laden",
          notice:
            "Lokal per Chromagramm geschätzt · Modulationen, starke Verzerrung oder abweichende Stimmung können mehrere mögliche Tonarten ergeben.",
        },
        chord: {
          statusReady: "LOKALE AKKORD-ENGINE · BEREIT",
          dropTitle:
            "MP3 oder WAV ablegen, um Akkordfolgen und Klaviertasten live zu erkennen",
          ctaLabel: "Audio für Akkorde wählen",
          sampleLabel: "C–Am–F–G-Beispiel laden",
          notice:
            "Lokal geschätzt (Dur- & Moll-Dreiklänge) · Dichte Band-Mixes, Septakkorde oder starker Hall können ungefähre Akkordnamen liefern.",
        },
      },
    },
    midiPlayer: {
      statusReady: "BROWSER-SYNTHESIZER · BEREIT",
      loadAnother: "Andere MIDI laden",
      dropTitle: ".mid- oder .midi-Datei ablegen zum Abspielen & Piano-Roll-Check",
      dropSub: "Sofortiger Browser-Synth · Visuelles Notenraster · Keine DAW nötig",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Integrierter Synth",
      selectMidi: "MIDI-Datei wählen",
      loadSample: "Beispiel-MIDI laden",
      localNotice:
        "100 % lokal im Browser abgespielt. Deine MIDI-Dateien werden niemals hochgeladen.",
    },
    midiToMp3: {
      statusWorking: "SYNTHETISIERE & KODIERE MP3 LOKAL...",
      statusReady: "LOKALER MIDI-SYNTH & MP3-ENCODER · BEREIT",
      convertAnother: "Weitere MIDI umwandeln",
      dropTitle: ".mid- oder .midi-Datei ablegen für spielbare MP3 & WAV",
      dropSub: "100 % lokal im Browser synthetisiert & kodiert · Kein Upload",
      wavBadge: "→ Verlustfreies WAV",
      selectMidi: "MIDI-Datei zum Umwandeln wählen",
      loadSample: "Beispiel-MIDI laden",
      localNotice:
        "Lokal im Browser mit Klavier-Synth und LAME-MP3-Encoder erzeugt. Keine Server-Uploads.",
      renderingMsg:
        "Noten werden synthetisiert und als 128-kbps-MP3 lokal im Browser kodiert...",
      downloadMp3: ".mp3 herunterladen",
      downloadWav: ".wav herunterladen (verlustfrei)",
      resultFootnote:
        "Lokal mit leichtem Klavier-Synthesizer gerendert. Für Studio-Bibliotheken oder Mehrspur-Mixing öffne die .mid-Datei in deiner DAW.",
    },
    midiToSheet: {
      statusReady: "LOKALE NOTEN-ENGINE · BEREIT",
      loadAnother: "Andere MIDI laden",
      dropTitle: ".mid- oder .midi-Datei ablegen für Klaviernoten-Vorschau",
      dropSub: "Violin- & Bassschlüssel · Als PDF drucken · MusicXML für MuseScore",
      pdfBadge: "PDF-Druck",
      selectMidi: "MIDI-Datei wählen",
      loadSample: "Beispiel-Noten laden",
      localNotice:
        "100 % lokal im Browser gerendert. Deine MIDI-Dateien werden niemals hochgeladen.",
      listenWhileReading: "Beim Lesen anhören",
      downloadMusicXml: ".musicxml herunterladen",
      downloadSvg: ".svg herunterladen",
      printPdf: "Drucken / Als PDF speichern",
      resultFootnote:
        "Die automatische Notation teilt am mittleren C (C4) und quantisiert auf Achtelnoten. Für komplexe Partituren kannst du die .musicxml-Datei in MuseScore nachbearbeiten.",
      sheetPreviewLabel: "NOTENVORSCHAU",
      measuresUnit: "Takte",
      notesUnit: "Noten",
      clickMeasureHint: "Klicke auf einen Takt, um dort zu starten",
      titlePlaceholder: "Partiturtitel bearbeiten",
      staffLabel: "System",
      staffGrand: "Klavier",
      staffTreble: "Violin",
      staffBass: "Bass",
      noteNamesLabel: "Notennamen",
      noteNamesOff: "Aus",
      transposeLabel: "Transpon.",
      speedLabel: "Tempo",
    },
    tagEditor: {
      dropTitle: "MP3-Datei hier ablegen",
      dropSub: "Liest ID3v2.3-, ID3v2.4- & ID3v1-Tags lokal · Kein Upload",
      chooseMp3: "MP3-Datei wählen",
      replaceBtn: "Ersetzen",
      coverHeading: "Albumcover (APIC)",
      noCover: "Kein Cover",
      coverHint:
        "Quadratisches JPG oder PNG (z. B. 500×500 oder 1000×1000) direkt im MP3-Header eingebettet.",
      changeCover: "Cover ändern",
      uploadCover: "Cover hochladen",
      removeCover: "Entfernen",
      metadataHeading: "ID3v2.3-Metadaten",
      resetBtn: "Zurücksetzen",
      clearAllBtn: "Alles leeren",
      loadToUnlock: "MP3 laden zum Bearbeiten",
      fieldTitle: "Titel (TIT2)",
      fieldArtist: "Künstler (TPE1)",
      fieldAlbum: "Album (TALB)",
      fieldAlbumArtist: "Album-Künstler (TPE2)",
      fieldYear: "Jahr (TYER)",
      fieldTrack: "Titel-Nr. (TRCK)",
      fieldGenre: "Genre (TCON)",
      genrePlaceholder: "Genre wählen oder eingeben",
      fieldComment: "Kommentar (COMM)",
      commentPlaceholder: "Optionale Notizen, BPM, Tonart oder Credits",
      fieldOutputName: "Ausgabedateiname",
      losslessFooter: "Verlustfreies ID3v2.3 · Keine Neukodierung · 100 % lokal",
      saving: "Speichert...",
      saveDownload: "Speichern & .mp3 laden",
      statusLoadedV2Prefix: "Vorhandene Tags geladen:",
      statusLoadedV1: "Alte ID3v1-Tags geladen (werden beim Speichern auf ID3v2.3 aktualisiert).",
      statusNoTags: "Keine vorhandenen ID3-Tags gefunden — bereit für neue Metadaten.",
      statusCoverUpdated: "Albumcover aktualisiert — klicke auf Speichern & .mp3 laden.",
      statusSavedPrefix: "Gespeichert:",
      statusSavedSuffix: "— 100 % verlustfreies Audio erhalten.",
      statusCleared: "Alle Felder geleert — klicke auf Speichern zum Exportieren.",
      statusRestored: "Ursprüngliche Tags der geladenen MP3 wiederhergestellt.",
    },
  },

  es: {
    trustStrip: ["100 % gratis", "Sin límites", "Sin registro", "Local en tu navegador"],
    header: {
      moreTools: "Más herramientas",
      allFreeTools: "Todas las herramientas gratis",
      languageLabel: "Idioma",
      about: "Acerca de",
      contact: "Contacto",
      toggleMenuAria: "Abrir menú de navegación",
      selectLanguageAria: "Seleccionar idioma",
      moreToolsAria: "Más herramientas de audio y MIDI",
      languagesAria: "Idiomas disponibles",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — Conversor gratuito y privado de MP3 a MIDI en tu navegador. Procesamiento local, sin registro.",
      toolsHeading: "Herramientas gratis",
      legalHeading: "Legal y soporte",
      rightsPrefix: "Todos los derechos reservados. Contacto:",
      trademarkNotice:
        "Todos los nombres de productos y marcas citados (Spotify, GarageBand, FL Studio, Logic, Ableton, etc.) pertenecen a sus respectivos propietarios y no implican afiliación.",
    },
    cookie: {
      message:
        "Tus archivos de audio siempre permanecen en local en tu navegador. Usamos cookies de análisis (Google Analytics 4 y Microsoft Clarity) para mejorar la fiabilidad.",
      policyLink: "Política de cookies",
      essentialOnly: "Solo esenciales",
      accept: "Aceptar",
    },
    relatedTools: {
      kicker: "05 / Suite gratuita en el navegador",
      heading: "Herramientas gratis para tu flujo de audio y MIDI",
      subtitle:
        "Explora nuestras herramientas complementarias — 100 % gratis, privadas y locales.",
    },
    faq: {
      kicker: "06 / Preguntas frecuentes",
      heading: "Preguntas frecuentes",
      subtitle:
        "Respuestas claras sobre privacidad, precisión, formatos compatibles y derechos de autor.",
    },
    finalCta: {
      heading: "Deja de adivinar las notas de oído",
      body: "Arrastra tu archivo MP3 o WAV a MP3toMIDI.cc sin subir nada a servidores externos. Revisa las notas en el Piano Roll y descarga tu archivo .mid estándar en una sola pestaña.",
      button: "Convertir mi MP3 a MIDI — Gratis",
      footnote: "Ejecución local en el navegador · Sin registro · Exportación .mid estándar",
    },
    workbench: {
      uploadAudio: "Subir audio",
      recordMic: "Grabar micrófono",
      recordPrompt: "Graba tu voz o un instrumento directamente",
      recordingPrefix: "Grabando",
      stopRecording: "Detener grabación",
      startRecording: "Iniciar micrófono",
      dropPrompt: "Arrastra un audio aquí o examina",
      chooseAudioFile: "Elegir archivo de audio",
      qualityLabel: "Precisión",
      qualityNames: { clean: "Limpio", balanced: "Equilibrado", detailed: "Detallado" },
      convertToMidi: "Convertir a MIDI",
      phases: {
        idle: "Listo",
        processing_audio: "Decodificando audio...",
        loading_model: "Cargando modelo...",
        converting_notes: "Detectando notas...",
        generating_midi: "Generando .mid...",
        completed: "Listo",
        failed: "Detenido",
      },
      localFootnote: "100 % local en tu navegador · Cero subidas al servidor",
      rightHeaderEmpty: "Vista previa MIDI e historial reciente",
      notesWord: "notas",
      engineReady: "Motor local listo",
      downloadMid: "Descargar .mid",
      noConversionsTitle: "Aún no hay conversiones",
      noConversionsDesc:
        "La vista previa del Piano Roll, el reproductor MIDI y tus conversiones recientes aparecerán aquí.",
      trySampleMidi: "Probar ejemplo de piano MIDI",
      recentLabel: "RECIENTES",
      tabSessionOnly: "Solo en esta pestaña",
      aiDisclaimer:
        "IA open source en el navegador · La precisión varía en mezclas complejas · Asegúrate de tener derechos sobre el audio.",
    },
    analysis: {
      analyzingStatus: "ANALIZANDO AUDIO EN LOCAL...",
      reAnalyze: "Reanalizar",
      startNewFile: "Nuevo archivo",
      dspSubtitle:
        "Análisis DSP 100 % local en tu navegador · Instantáneo · Cero subidas",
      dspBadge: "DSP local",
      localNotice:
        "Procesado localmente en tu navegador. Tu audio nunca sale de tu dispositivo.",
      copyChords: "Copiar acordes",
      copied: "¡Copiado!",
      exportChordsMid: "Exportar acordes .mid",
      trackAnalysisHeading: "Análisis de la pista",
      copyReport: "Copiar informe",
      speedLabel: "Velocidad",
      semitonesLabel: "Semitonos",
      tapBeatHere: "Pulsa el ritmo aquí",
      resetLabel: "Restablecer",
      notesInScalePrefix: "Notas de la escala:",
      scaleNotesHint:
        "Tónica resaltada en naranja. Usa estas 7 notas para melodías, solos o líneas de bajo.",
      compatibleKeysHeading: "Tonalidades compatibles (mezcla armónica)",
      chromagramHeading: "PERFIL DE ENERGÍA DE 12 TONOS (CROMAGRAMA)",
      confidence: {
        high: "Estimación local · Señal fuerte",
        medium: "Estimación local · Señal moderada",
        low: "Estimación local · Confianza baja",
      },
      chordsCountSuffix: "acordes",
      nowPlaying: "Reproduciendo",
      selectedChord: "Acorde seleccionado",
      minorTriad: "Tríada menor",
      majorTriad: "Tríada mayor",
      hearChordPrefix: "Escuchar acorde",
      hearChordSuffix: "en piano",
      pianoKeysLabel: "Teclas de piano",
      nextChordLabel: "Siguiente acorde",
      endOfTrack: "Fin de la pista",
      transposeLabel: "Transponer",
      loopSegmentLabel: "Bucle",
      uniqueChordsLabel: "Acordes únicos:",
      clickChordHint: "Haz clic en cualquier acorde para saltar y tocar encima",
      keyShortLabel: "Tonalidad",
      onLabel: "SÍ",
      offLabel: "NO",
      specRelativeKey: "Tonalidad relativa",
      specCamelotCode: "Código Camelot",
      specSecondKey: "2.ª tonalidad más probable",
      specRefPitch: "Afinación de referencia",
      specPreciseTempo: "Tempo preciso",
      specHalfDouble: "Mitad / doble tempo",
      metronomeCheck: "Comprobar metrónomo",
      stopMetronome: "Detener metrónomo",
      playClickPrefix: "Reproducir clic",
      playClickSuffix: "BPM",
      manualTapTempo: "Tap Tempo manual",
      tapThreeTimes: "Pulsa 3+ veces",
      durationLabel: "Duración",
      tempoCardHeading: "TEMPO",
      keyCardHeading: "TONALIDAD",
      modes: {
        bpm: {
          statusReady: "MOTOR LOCAL DE BPM Y TONALIDAD · LISTO",
          dropTitle:
            "Arrastra un MP3 o WAV para obtener un informe completo de BPM y tonalidad",
          ctaLabel: "Elegir audio para BPM",
          sampleLabel: "Cargar ejemplo de 100 BPM",
          notice:
            "Estimado en local · Canciones con tempo libre (rubato), cambios de tempo o poca percusión pueden devolver mitad o doble tempo.",
        },
        key: {
          statusReady: "MOTOR LOCAL DE TONALIDAD Y BPM · LISTO",
          dropTitle:
            "Arrastra un MP3 o WAV para detectar tonalidad, código Camelot y tempo",
          ctaLabel: "Elegir audio para tonalidad",
          sampleLabel: "Cargar ejemplo Do mayor",
          notice:
            "Estimado mediante cromagrama local · Modulaciones, mucha distorsión o afinación alternativa pueden ofrecer varias tonalidades candidatas.",
        },
        chord: {
          statusReady: "MOTOR LOCAL DE ACORDES · LISTO",
          dropTitle:
            "Arrastra un MP3 o WAV para detectar la progresión de acordes y teclas en vivo",
          ctaLabel: "Elegir audio para acordes",
          sampleLabel: "Cargar ejemplo C–Am–F–G",
          notice:
            "Estimado en local (tríadas mayores y menores) · Mezclas densas, acordes de séptima o mucha reverberación pueden producir etiquetas aproximadas.",
        },
      },
    },
    midiPlayer: {
      statusReady: "SINTETIZADOR DEL NAVEGADOR · LISTO",
      loadAnother: "Cargar otro MIDI",
      dropTitle: "Arrastra cualquier .mid o .midi para escuchar y ver el Piano Roll",
      dropSub: "Sintetizador instantáneo · Cuadrícula de notas · Sin instalar DAW",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Sinte integrado",
      selectMidi: "Elegir archivo MIDI",
      loadSample: "Cargar MIDI de ejemplo",
      localNotice:
        "Reproducido 100 % en local en tu navegador. Tus archivos MIDI nunca se suben a servidores.",
    },
    midiToMp3: {
      statusWorking: "SINTETIZANDO Y CODIFICANDO MP3 EN LOCAL...",
      statusReady: "SINTE MIDI Y CODIFICADOR MP3 LOCAL · LISTO",
      convertAnother: "Convertir otro MIDI",
      dropTitle: "Arrastra tu archivo .mid o .midi para generar MP3 y WAV reproducibles",
      dropSub: "Sintetizado y codificado 100 % en local en tu navegador · Cero subidas",
      wavBadge: "→ WAV sin pérdida",
      selectMidi: "Elegir MIDI para convertir",
      loadSample: "Cargar MIDI de ejemplo",
      localNotice:
        "Sintetizado en local con piano limpio y codificador MP3 LAME. Tus archivos nunca se suben.",
      renderingMsg:
        "Sintetizando notas y codificando MP3 de 128 kbps en local en tu navegador...",
      downloadMp3: "Descargar .mp3",
      downloadWav: "Descargar .wav (sin pérdida)",
      resultFootnote:
        "Renderizado en local con un sintetizador de piano ligero. Para librerías de estudio o mezcla multipista, abre el .mid en tu DAW.",
    },
    midiToSheet: {
      statusReady: "MOTOR LOCAL DE PARTITURAS · LISTO",
      loadAnother: "Cargar otro MIDI",
      dropTitle: "Arrastra tu archivo .mid o .midi para ver la partitura de piano",
      dropSub: "Claves de sol y fa · Imprimir en PDF · Exportar MusicXML para MuseScore",
      pdfBadge: "Imprimir PDF",
      selectMidi: "Elegir archivo MIDI",
      loadSample: "Cargar partitura de ejemplo",
      localNotice:
        "Renderizado 100 % en local en tu navegador. Tus archivos MIDI nunca se suben a servidores.",
      listenWhileReading: "Escuchar mientras lees",
      downloadMusicXml: "Descargar .musicxml",
      downloadSvg: "Descargar .svg",
      printPdf: "Imprimir / Guardar PDF",
      resultFootnote:
        "La notación divide automáticamente en Do central (C4) sobre una rejilla de corcheas. Para partituras complejas, afina el .musicxml en MuseScore.",
      sheetPreviewLabel: "VISTA PREVIA",
      measuresUnit: "compases",
      notesUnit: "notas",
      clickMeasureHint: "Haz clic en un compás para reproducir desde ahí",
      titlePlaceholder: "Título de la partitura",
      staffLabel: "Pentagrama",
      staffGrand: "Piano",
      staffTreble: "Sol",
      staffBass: "Fa",
      noteNamesLabel: "Notas",
      noteNamesOff: "No",
      transposeLabel: "Transponer",
      speedLabel: "Velocidad",
    },
    tagEditor: {
      dropTitle: "Arrastra un archivo MP3 aquí",
      dropSub: "Lee etiquetas ID3v2.3, ID3v2.4 e ID3v1 en local · Cero subidas",
      chooseMp3: "Elegir archivo MP3",
      replaceBtn: "Reemplazar",
      coverHeading: "Portada del álbum (APIC)",
      noCover: "Sin portada",
      coverHint:
        "Imagen cuadrada JPG o PNG (ej. 500×500 o 1000×1000) incrustada directamente en la cabecera MP3.",
      changeCover: "Cambiar portada",
      uploadCover: "Subir portada",
      removeCover: "Quitar",
      metadataHeading: "Metadatos ID3v2.3",
      resetBtn: "Restablecer",
      clearAllBtn: "Limpiar todo",
      loadToUnlock: "Carga un MP3 para desbloquear",
      fieldTitle: "Título (TIT2)",
      fieldArtist: "Artista (TPE1)",
      fieldAlbum: "Álbum (TALB)",
      fieldAlbumArtist: "Artista del álbum (TPE2)",
      fieldYear: "Año (TYER)",
      fieldTrack: "N.º de pista (TRCK)",
      fieldGenre: "Género (TCON)",
      genrePlaceholder: "Elige o escribe un género",
      fieldComment: "Comentario (COMM)",
      commentPlaceholder: "Notas opcionales, BPM, tonalidad o créditos",
      fieldOutputName: "Nombre del archivo de salida",
      losslessFooter: "ID3v2.3 sin pérdida · Sin recodificar audio · 100 % local",
      saving: "Guardando...",
      saveDownload: "Guardar y descargar .mp3",
      statusLoadedV2Prefix: "Etiquetas existentes cargadas:",
      statusLoadedV1: "Etiquetas ID3v1 antiguas cargadas (se actualizarán a ID3v2.3 al guardar).",
      statusNoTags: "No se encontraron etiquetas ID3 — listo para añadir metadatos.",
      statusCoverUpdated: "Portada actualizada — haz clic en Guardar y descargar .mp3.",
      statusSavedPrefix: "Guardado:",
      statusSavedSuffix: "— audio 100 % sin pérdida preservado.",
      statusCleared: "Todos los campos limpiados — haz clic en Guardar para exportar.",
      statusRestored: "Etiquetas originales restauradas desde el MP3 cargado.",
    },
  },

  ja: {
    trustStrip: ["完全無料", "回数無制限", "登録不要", "ブラウザ内ローカル処理"],
    header: {
      moreTools: "その他ツール",
      allFreeTools: "すべての無料ツール",
      languageLabel: "言語",
      about: "サイトについて",
      contact: "お問い合わせ",
      toggleMenuAria: "ナビゲーションメニューを開く",
      selectLanguageAria: "言語を選択",
      moreToolsAria: "その他のオーディオ・MIDIツール",
      languagesAria: "対応言語一覧",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — 登録不要・完全無料のブラウザ完結型 MP3→MIDI 変換＆音楽解析ツール。音声は端末外へ送信されません。",
      toolsHeading: "無料ツール",
      legalHeading: "規約・サポート",
      rightsPrefix: "All rights reserved. お問い合わせ：",
      trademarkNotice:
        "記載されているすべての製品名・商標（Spotify、GarageBand、FL Studio、Logic、Ableton等）は各権利者に帰属し、提携や推奨を示すものではありません。",
    },
    cookie: {
      message:
        "音声ファイルは常にブラウザ内のみで処理されます。ツール改善のためアクセス解析 Cookie（Google Analytics 4・Microsoft Clarity）を使用しています。",
      policyLink: "Cookie ポリシー",
      essentialOnly: "必須のみ",
      accept: "同意する",
    },
    relatedTools: {
      kicker: "05 / 無料ブラウザツール集",
      heading: "DTM・耳コピに役立つ無料オーディオ＆MIDIツール",
      subtitle:
        "すべて完全無料・登録不要・ブラウザ内ローカル処理で安全に使えます。",
    },
    faq: {
      kicker: "06 / よくある質問",
      heading: "よくある質問（FAQ）",
      subtitle:
        "プライバシー、変換精度、対応フォーマット、著作権に関する明確な回答です。",
    },
    finalCta: {
      heading: "耳コピで音を何度も聴き返す手間を減らしましょう",
      body: "手元の MP3・WAV ファイルを MP3toMIDI.cc にドロップするだけ。サーバーへ一切アップロードせず、ピアノロールで音を確認して標準 .mid ファイルをすぐ保存できます。",
      button: "無料で MP3 を MIDI に変換する",
      footnote: "ブラウザ内ローカル処理 · 登録不要 · 標準 .mid 出力",
    },
    workbench: {
      uploadAudio: "音声をアップロード",
      recordMic: "マイク録音",
      recordPrompt: "鼻歌や楽器の演奏をそのまま録音",
      recordingPrefix: "録音中",
      stopRecording: "録音を停止",
      startRecording: "マイク録音を開始",
      dropPrompt: "音声ファイルをここにドロップ、または選択",
      chooseAudioFile: "音声ファイルを選択",
      qualityLabel: "検出精度",
      qualityNames: { clean: "すっきり", balanced: "標準", detailed: "詳細" },
      convertToMidi: "MIDI に変換する",
      phases: {
        idle: "準備完了",
        processing_audio: "音声をデコード中...",
        loading_model: "ローカルモデルを読み込み中...",
        converting_notes: "音符を解析中...",
        generating_midi: ".mid を生成中...",
        completed: "完了",
        failed: "中断されました",
      },
      localFootnote: "100% ブラウザ内ローカル処理 · サーバー送信なし",
      rightHeaderEmpty: "MIDI プレビューと変換履歴",
      notesWord: "音符",
      engineReady: "ローカルエンジン準備完了",
      downloadMid: ".mid をダウンロード",
      noConversionsTitle: "まだ変換履歴がありません",
      noConversionsDesc:
        "変換が完了すると、ピアノロール・試聴プレイヤー・履歴がここに表示されます。",
      trySampleMidi: "サンプルピアノ MIDI を試す",
      recentLabel: "最近の履歴",
      tabSessionOnly: "このタブ内のみ一時保持",
      aiDisclaimer:
        "オープンソースのブラウザ AI を使用 · 複雑なミックスでは精度が変動します · 権利を有する音源のみご利用ください。",
    },
    analysis: {
      analyzingStatus: "ブラウザ内で音声を解析中...",
      reAnalyze: "再解析",
      startNewFile: "別のファイル",
      dspSubtitle:
        "100% ブラウザ内ローカル DSP 解析 · 即時結果表示 · アップロード不要",
      dspBadge: "ローカル解析",
      localNotice:
        "すべてブラウザ内でローカル処理されます。音声ファイルが外部サーバーへ送信されることはありません。",
      copyChords: "コード進行をコピー",
      copied: "コピーしました！",
      exportChordsMid: "コードを .mid 出力",
      trackAnalysisHeading: "トラック解析レポート",
      copyReport: "レポートをコピー",
      speedLabel: "再生速度",
      semitonesLabel: "移調（半音）",
      tapBeatHere: "ここをタップして計測",
      resetLabel: "リセット",
      notesInScalePrefix: "構成音（スケール）：",
      scaleNotesHint:
        "オレンジ色が主音（ルート）です。メロディ・ソロ・ベースライン作成の目安になります。",
      compatibleKeysHeading: "ハーモニックミックス対応キー（Camelot）",
      chromagramHeading: "12音高エネルギー分布（クロマグラム）",
      confidence: {
        high: "ローカル推定 · 信号明瞭",
        medium: "ローカル推定 · 信号標準",
        low: "ローカル推定 · 信頼度低め",
      },
      chordsCountSuffix: "コード区間",
      nowPlaying: "再生中",
      selectedChord: "選択中のコード",
      minorTriad: "マイナー三和音",
      majorTriad: "メジャー三和音",
      hearChordPrefix: "コード",
      hearChordSuffix: "をピアノ試聴",
      pianoKeysLabel: "ピアノ鍵盤",
      nextChordLabel: "次のコード",
      endOfTrack: "曲の終了",
      transposeLabel: "移調",
      loopSegmentLabel: "区間ループ",
      uniqueChordsLabel: "検出されたコード：",
      clickChordHint: "コードカードをクリックするとその位置から再生します",
      keyShortLabel: "キー",
      onLabel: "オン",
      offLabel: "オフ",
      specRelativeKey: "平行調",
      specCamelotCode: "Camelot コード",
      specSecondKey: "第2候補キー",
      specRefPitch: "基準ピッチ",
      specPreciseTempo: "詳細テンポ",
      specHalfDouble: "ハーフ / ダブルテンポ",
      metronomeCheck: "メトロノーム確認",
      stopMetronome: "メトロノーム停止",
      playClickPrefix: "クリック再生",
      playClickSuffix: "BPM",
      manualTapTempo: "手動タップテンポ",
      tapThreeTimes: "3回以上タップ",
      durationLabel: "長さ",
      tempoCardHeading: "テンポ (BPM)",
      keyCardHeading: "キー（調）",
      modes: {
        bpm: {
          statusReady: "ローカル BPM・キー解析エンジン · 準備完了",
          dropTitle:
            "MP3 または WAV をドロップして BPM とキーの詳細レポートを取得",
          ctaLabel: "音声を選んで BPM を測定",
          sampleLabel: "100 BPM サンプルを試す",
          notice:
            "ブラウザ内でローカル推定 · ルバート（自由テンポ）、テンポ変化、打楽器が少ない曲ではハーフ/ダブルテンポになる場合があります。",
        },
        key: {
          statusReady: "ローカル キー・BPM 解析エンジン · 準備完了",
          dropTitle:
            "MP3 または WAV をドロップしてキー・Camelot・スケールを解析",
          ctaLabel: "音声を選んでキーを判定",
          sampleLabel: "C メジャーサンプルを試す",
          notice:
            "12音クロマグラムでローカル推定 · 転調を含む曲、強い歪み、基準ピッチが異なる音源では複数候補が表示される場合があります。",
        },
        chord: {
          statusReady: "ローカル コード検出エンジン · 準備完了",
          dropTitle:
            "MP3 または WAV をドロップしてコード進行とピアノ鍵盤をリアルタイム解析",
          ctaLabel: "音声を選んでコードを検出",
          sampleLabel: "C–Am–F–G サンプルを試す",
          notice:
            "ブラウザ内でローカル推定（メジャー/マイナー三和音）· 楽器が密集したミックスやセブンス/テンションコード、深いリバーブでは近似結果になる場合があります。",
        },
      },
    },
    midiPlayer: {
      statusReady: "ブラウザ内蔵シンセサイザー · 準備完了",
      loadAnother: "別の MIDI を開く",
      dropTitle: ".mid / .midi をドロップして即再生＆ピアノロール確認",
      dropSub: "内蔵シンセで即時試聴 · 音符グリッド表示 · DAW 不要",
      pianoRollBadge: "ピアノロール",
      synthBadge: "内蔵シンセ",
      selectMidi: "MIDI ファイルを選択",
      loadSample: "サンプル MIDI を読み込む",
      localNotice:
        "100% ブラウザ内でローカル再生されます。MIDI ファイルがサーバーに送信されることはありません。",
    },
    midiToMp3: {
      statusWorking: "ローカルで音声合成＆MP3 エンコード中...",
      statusReady: "ローカル MIDI 合成＆MP3 エンコーダー · 準備完了",
      convertAnother: "別の MIDI を変換",
      dropTitle: ".mid / .midi をドロップして MP3・WAV 音声に変換",
      dropSub: "100% ブラウザ内でローカル合成＆変換 · サーバー送信なし",
      wavBadge: "→ 無劣化 WAV",
      selectMidi: "変換する MIDI を選択",
      loadSample: "サンプル MIDI を読み込む",
      localNotice:
        "内蔵ピアノ音源と LAME MP3 エンコーダーでブラウザ内処理します。ファイルは外部送信されません。",
      renderingMsg:
        "ブラウザ内で音符を合成し 128 kbps MP3 にエンコードしています...",
      downloadMp3: ".mp3 をダウンロード",
      downloadWav: ".wav をダウンロード（無劣化）",
      resultFootnote:
        "軽量ピアノシンセでローカル生成しています。オーケストラ音源やマルチトラック編集には .mid を DAW で開いてご利用ください。",
    },
    midiToSheet: {
      statusReady: "ローカル五線譜レンダラー · 準備完了",
      loadAnother: "別の MIDI を開く",
      dropTitle: ".mid / .midi をドロップしてピアノ大譜表（楽譜）を表示",
      dropSub: "ト音・ヘ音記号 · PDF 印刷 · MuseScore 用 MusicXML 出力",
      pdfBadge: "PDF 印刷",
      selectMidi: "MIDI ファイルを選択",
      loadSample: "サンプル楽譜を読み込む",
      localNotice:
        "100% ブラウザ内でローカル描画されます。MIDI ファイルがサーバーに送信されることはありません。",
      listenWhileReading: "楽譜を見ながら試聴",
      downloadMusicXml: ".musicxml をダウンロード",
      downloadSvg: ".svg をダウンロード",
      printPdf: "印刷 / PDF 保存",
      resultFootnote:
        "中央ド（C4）で自動的に右手・左手に振り分け、8分音符グリッドで表示します。細かい浄書は .musicxml を MuseScore で編集できます。",
      sheetPreviewLabel: "楽譜プレビュー",
      measuresUnit: "小節",
      notesUnit: "音符",
      clickMeasureHint: "小節をクリックするとその位置から再生します",
      titlePlaceholder: "楽譜タイトルを編集",
      staffLabel: "譜表",
      staffGrand: "両手",
      staffTreble: "ト音",
      staffBass: "ヘ音",
      noteNamesLabel: "音名",
      noteNamesOff: "オフ",
      transposeLabel: "移調",
      speedLabel: "速度",
    },
    tagEditor: {
      dropTitle: "MP3 ファイルをここにドロップ",
      dropSub: "ID3v2.3 / ID3v2.4 / ID3v1 タグをローカル読み込み · 送信なし",
      chooseMp3: "MP3 ファイルを選択",
      replaceBtn: "変更",
      coverHeading: "アルバムアートワーク (APIC)",
      noCover: "ジャケットなし",
      coverHint:
        "正方形の JPG または PNG（500×500〜1000×1000 推奨）を MP3 ヘッダーに直接埋め込みます。",
      changeCover: "画像を変更",
      uploadCover: "画像をアップロード",
      removeCover: "削除",
      metadataHeading: "ID3v2.3 メタデータ編集",
      resetBtn: "元に戻す",
      clearAllBtn: "すべてクリア",
      loadToUnlock: "MP3 を読み込むと編集できます",
      fieldTitle: "曲名 (TIT2)",
      fieldArtist: "アーティスト (TPE1)",
      fieldAlbum: "アルバム (TALB)",
      fieldAlbumArtist: "アルバムアーティスト (TPE2)",
      fieldYear: "リリース年 (TYER)",
      fieldTrack: "トラック番号 (TRCK)",
      fieldGenre: "ジャンル (TCON)",
      genrePlaceholder: "ジャンルを選択または入力",
      fieldComment: "コメント (COMM)",
      commentPlaceholder: "メモ、BPM、キー、クレジットなど（任意）",
      fieldOutputName: "出力ファイル名",
      losslessFooter: "無劣化 ID3v2.3 · 音声再エンコードなし · 100% ローカル",
      saving: "保存中...",
      saveDownload: "保存して .mp3 をダウンロード",
      statusLoadedV2Prefix: "既存タグを読み込みました：",
      statusLoadedV1: "旧形式 ID3v1 タグを読み込みました（保存時に ID3v2.3 へ変換されます）。",
      statusNoTags: "既存 ID3 タグはありません — 新しく入力できます。",
      statusCoverUpdated: "ジャケット画像を更新しました — 「保存して .mp3 をダウンロード」で書き出せます。",
      statusSavedPrefix: "保存完了：",
      statusSavedSuffix: "— 音質劣化ゼロで書き出しました。",
      statusCleared: "すべてのタグをクリアしました — 保存ボタンでタグ無し MP3 を書き出せます。",
      statusRestored: "読み込んだ MP3 の元のタグ情報に復元しました。",
    },
  },

  ko: {
    trustStrip: ["100% 무료", "횟수 무제한", "회원가입 불필요", "브라우저 로컬 처리"],
    header: {
      moreTools: "더 많은 도구",
      allFreeTools: "모든 무료 도구",
      languageLabel: "언어",
      about: "소개",
      contact: "문의하기",
      toggleMenuAria: "탐색 메뉴 열기",
      selectLanguageAria: "언어 선택",
      moreToolsAria: "추가 오디오 및 MIDI 도구",
      languagesAria: "지원 언어 목록",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — 회원가입 없이 무료로 쓰는 브라우저 로컬 MP3→MIDI 변환 및 오디오 분석 도구. 서버 업로드 제로.",
      toolsHeading: "무료 도구",
      legalHeading: "약관 및 지원",
      rightsPrefix: "All rights reserved. 문의:",
      trademarkNotice:
        "언급된 모든 제품명과 상표(Spotify, GarageBand, FL Studio, Logic, Ableton 등)는 각 소유자에게 있으며 제휴나 보증을 의미하지 않습니다.",
    },
    cookie: {
      message:
        "오디오 파일은 항상 브라우저 내부에서만 처리됩니다. 도구 품질 개선을 위해 분석 쿠키(Google Analytics 4, Microsoft Clarity)를 사용합니다.",
      policyLink: "쿠키 정책",
      essentialOnly: "필수만 허용",
      accept: "동의",
    },
    relatedTools: {
      kicker: "05 / 무료 브라우저 오디오 도구",
      heading: "음악 작업과 카피를 돕는 무료 오디오·MIDI 도구",
      subtitle:
        "모든 도구가 100% 무료, 회원가입 불필요, 브라우저 로컬 처리로 안전하게 작동합니다.",
    },
    faq: {
      kicker: "06 / 자주 묻는 질문",
      heading: "자주 묻는 질문 (FAQ)",
      subtitle:
        "개인정보 보호, 변환 정확도, 지원 형식 및 저작권에 대한 명확한 안내입니다.",
    },
    finalCta: {
      heading: "이제 귀카피로 음을 일일이 추측하지 마세요",
      body: "기기에 있는 MP3 또는 WAV 파일을 MP3toMIDI.cc에 올려보세요. 서버 업로드 없이 피아노 롤에서 음표를 확인하고 표준 .mid 파일을 바로 다운로드할 수 있습니다.",
      button: "무료로 MP3를 MIDI로 변환하기",
      footnote: "브라우저 로컬 실행 · 회원가입 없음 · 표준 .mid 내보내기",
    },
    workbench: {
      uploadAudio: "오디오 업로드",
      recordMic: "마이크 녹음",
      recordPrompt: "허밍이나 악기 연주를 바로 녹음하세요",
      recordingPrefix: "녹음 중",
      stopRecording: "녹음 중지",
      startRecording: "마이크 녹음 시작",
      dropPrompt: "오디오 파일을 여기에 끌어다 놓거나 선택하세요",
      chooseAudioFile: "오디오 파일 선택",
      qualityLabel: "인식 정밀도",
      qualityNames: { clean: "깔끔", balanced: "균형", detailed: "정밀" },
      convertToMidi: "MIDI로 변환",
      phases: {
        idle: "준비됨",
        processing_audio: "오디오 디코딩 중...",
        loading_model: "로컬 모델 불러오는 중...",
        converting_notes: "음표 분석 중...",
        generating_midi: ".mid 생성 중...",
        completed: "완료",
        failed: "중단됨",
      },
      localFootnote: "100% 브라우저 로컬 처리 · 서버 업로드 없음",
      rightHeaderEmpty: "MIDI 미리보기 및 최근 기록",
      notesWord: "음표",
      engineReady: "로컬 엔진 준비됨",
      downloadMid: ".mid 다운로드",
      noConversionsTitle: "아직 변환 기록이 없습니다",
      noConversionsDesc:
        "변환이 완료되면 피아노 롤 미리보기, MIDI 플레이어, 최근 기록이 여기에 표시됩니다.",
      trySampleMidi: "샘플 피아노 MIDI 체험",
      recentLabel: "최근 기록",
      tabSessionOnly: "현재 탭 세션에만 임시 저장",
      aiDisclaimer:
        "오픈소스 브라우저 AI 사용 · 복잡한 믹스에서는 정확도가 달라질 수 있습니다 · 정당한 권리가 있는 음원만 사용하세요.",
    },
    analysis: {
      analyzingStatus: "브라우저에서 로컬 오디오 분석 중...",
      reAnalyze: "다시 분석",
      startNewFile: "새 파일",
      dspSubtitle: "100% 브라우저 로컬 DSP 분석 · 즉시 결과 확인 · 업로드 없음",
      dspBadge: "로컬 분석",
      localNotice:
        "모든 분석이 브라우저 내에서 처리되며 오디오 파일은 기기 밖으로 전송되지 않습니다.",
      copyChords: "코드 진행 복사",
      copied: "복사됨!",
      exportChordsMid: "코드 .mid 내보내기",
      trackAnalysisHeading: "트랙 분석 리포트",
      copyReport: "리포트 복사",
      speedLabel: "재생 속도",
      semitonesLabel: "조옮김 (반음)",
      tapBeatHere: "여기를 탭해서 박자 측정",
      resetLabel: "초기화",
      notesInScalePrefix: "스케일 구성음:",
      scaleNotesHint:
        "주황색이 으뜸음(루트)입니다. 이 7개 음으로 멜로디, 솔로, 베이스라인을 구성할 수 있습니다.",
      compatibleKeysHeading: "하모닉 믹싱 호환 키 (Camelot)",
      chromagramHeading: "12음 에너지 분포 (크로마그램)",
      confidence: {
        high: "로컬 추정 · 신호 뚜렷함",
        medium: "로컬 추정 · 신호 보통",
        low: "로컬 추정 · 신뢰도 낮음",
      },
      chordsCountSuffix: "코드 구간",
      nowPlaying: "재생 중",
      selectedChord: "선택된 코드",
      minorTriad: "마이너 3화음",
      majorTriad: "메이저 3화음",
      hearChordPrefix: "코드",
      hearChordSuffix: "피아노 미리듣기",
      pianoKeysLabel: "피아노 건반",
      nextChordLabel: "다음 코드",
      endOfTrack: "곡의 끝",
      transposeLabel: "조옮김",
      loopSegmentLabel: "구간 반복",
      uniqueChordsLabel: "감지된 코드:",
      clickChordHint: "원하는 코드 카드를 클릭하면 해당 지점부터 바로 재생됩니다",
      keyShortLabel: "키",
      onLabel: "켜짐",
      offLabel: "꺼짐",
      specRelativeKey: "나란한조",
      specCamelotCode: "Camelot 코드",
      specSecondKey: "2순위 후보 키",
      specRefPitch: "기준 음고",
      specPreciseTempo: "정밀 템포",
      specHalfDouble: "하프 / 더블 템포",
      metronomeCheck: "메트로놈 확인",
      stopMetronome: "메트로놈 정지",
      playClickPrefix: "클릭 재생",
      playClickSuffix: "BPM",
      manualTapTempo: "수동 탭 템포",
      tapThreeTimes: "3회 이상 탭",
      durationLabel: "길이",
      tempoCardHeading: "템포 (BPM)",
      keyCardHeading: "키 (조성)",
      modes: {
        bpm: {
          statusReady: "로컬 BPM·키 분석 엔진 · 준비됨",
          dropTitle: "MP3 또는 WAV를 올려 정확한 BPM과 키 분석 리포트를 확인하세요",
          ctaLabel: "BPM 측정할 오디오 선택",
          sampleLabel: "100 BPM 샘플 불러오기",
          notice:
            "브라우저 내 로컬 추정 · 자유 템포(루바토), 변박, 타악기가 약한 곡은 하프/더블 템포가 나올 수 있습니다.",
        },
        key: {
          statusReady: "로컬 키·BPM 분석 엔진 · 준비됨",
          dropTitle: "MP3 또는 WAV를 올려 조성(키), Camelot 코드, 스케일을 확인하세요",
          ctaLabel: "키 분석할 오디오 선택",
          sampleLabel: "C 메이저 샘플 불러오기",
          notice:
            "12음 크로마그램 로컬 추정 · 전조가 있는 곡, 강한 디스토션, 비표준 튜닝 곡은 여러 후보 키가 나올 수 있습니다.",
        },
        chord: {
          statusReady: "로컬 코드 감지 엔진 · 준비됨",
          dropTitle: "MP3 또는 WAV를 올려 실시간 코드 진행과 피아노 건반을 확인하세요",
          ctaLabel: "코드 분석할 오디오 선택",
          sampleLabel: "C–Am–F–G 샘플 불러오기",
          notice:
            "브라우저 로컬 추정(메이저/마이너 3화음) · 복잡한 밴드 믹스, 세븐스/텐션 코드, 강한 리버브에서는 근사치로 표시될 수 있습니다.",
        },
      },
    },
    midiPlayer: {
      statusReady: "브라우저 내장 신시사이저 · 준비됨",
      loadAnother: "다른 MIDI 불러오기",
      dropTitle: ".mid / .midi 파일을 올려 바로 재생하고 피아노 롤을 확인하세요",
      dropSub: "즉시 재생 신시사이저 · 시각적 음표 그리드 · DAW 불필요",
      pianoRollBadge: "피아노 롤",
      synthBadge: "내장 신스",
      selectMidi: "MIDI 파일 선택",
      loadSample: "샘플 MIDI 불러오기",
      localNotice:
        "100% 브라우저 로컬에서 재생됩니다. MIDI 파일은 서버로 전송되지 않습니다.",
    },
    midiToMp3: {
      statusWorking: "로컬에서 오디오 합성 및 MP3 인코딩 중...",
      statusReady: "로컬 MIDI 신스 & MP3 인코더 · 준비됨",
      convertAnother: "다른 MIDI 변환",
      dropTitle: ".mid / .midi 파일을 올려 재생 가능한 MP3·WAV로 변환하세요",
      dropSub: "100% 브라우저 로컬 합성 및 인코딩 · 서버 업로드 없음",
      wavBadge: "→ 무손실 WAV",
      selectMidi: "변환할 MIDI 선택",
      loadSample: "샘플 MIDI 불러오기",
      localNotice:
        "내장 피아노 신스와 LAME MP3 인코더로 브라우저에서 로컬 처리됩니다. 파일은 업로드되지 않습니다.",
      renderingMsg:
        "브라우저에서 음표를 합성하고 128 kbps MP3로 인코딩하고 있습니다...",
      downloadMp3: ".mp3 다운로드",
      downloadWav: ".wav 다운로드 (무손실)",
      resultFootnote:
        "경량 피아노 신시사이저로 로컬 렌더링됩니다. 오케스트라 음원이나 멀티트랙 믹싱은 .mid를 DAW에서 열어 작업하세요.",
    },
    midiToSheet: {
      statusReady: "로컬 대보표 악보 엔진 · 준비됨",
      loadAnother: "다른 MIDI 불러오기",
      dropTitle: ".mid / .midi 파일을 올려 피아노 대보표(악보)로 확인하세요",
      dropSub: "높은/낮은음자리표 · PDF 인쇄 · MuseScore용 MusicXML 내보내기",
      pdfBadge: "PDF 인쇄",
      selectMidi: "MIDI 파일 선택",
      loadSample: "샘플 악보 불러오기",
      localNotice:
        "100% 브라우저 로컬에서 렌더링됩니다. MIDI 파일은 서버로 전송되지 않습니다.",
      listenWhileReading: "악보 보며 듣기",
      downloadMusicXml: ".musicxml 다운로드",
      downloadSvg: ".svg 다운로드",
      printPdf: "인쇄 / PDF 저장",
      resultFootnote:
        "가온 다(C4) 기준으로 오른손·왼손을 자동 분할하여 8분음표 그리드로 표시합니다. 정교한 편집은 .musicxml을 MuseScore에서 다듬으세요.",
      sheetPreviewLabel: "악보 미리보기",
      measuresUnit: "마디",
      notesUnit: "음표",
      clickMeasureHint: "원하는 마디를 클릭하면 그 지점부터 재생됩니다",
      titlePlaceholder: "악보 제목 편집",
      staffLabel: "보표",
      staffGrand: "양손",
      staffTreble: "높은음",
      staffBass: "낮은음",
      noteNamesLabel: "계이름",
      noteNamesOff: "끄기",
      transposeLabel: "조옮김",
      speedLabel: "속도",
    },
    tagEditor: {
      dropTitle: "MP3 파일을 여기에 끌어다 놓으세요",
      dropSub: "ID3v2.3 / ID3v2.4 / ID3v1 태그 로컬 읽기 · 서버 업로드 없음",
      chooseMp3: "MP3 파일 선택",
      replaceBtn: "변경",
      coverHeading: "앨범 커버 아트 (APIC)",
      noCover: "커버 없음",
      coverHint:
        "정사각형 JPG 또는 PNG(500×500~1000×1000 권장)를 MP3 헤더에 무손실로 삽입합니다.",
      changeCover: "커버 변경",
      uploadCover: "커버 업로드",
      removeCover: "제거",
      metadataHeading: "ID3v2.3 메타데이터 편집",
      resetBtn: "되돌리기",
      clearAllBtn: "모두 지우기",
      loadToUnlock: "MP3를 불러오면 편집할 수 있습니다",
      fieldTitle: "곡 제목 (TIT2)",
      fieldArtist: "아티스트 (TPE1)",
      fieldAlbum: "앨범 (TALB)",
      fieldAlbumArtist: "앨범 아티스트 (TPE2)",
      fieldYear: "발매 연도 (TYER)",
      fieldTrack: "트랙 번호 (TRCK)",
      fieldGenre: "장르 (TCON)",
      genrePlaceholder: "장르 선택 또는 직접 입력",
      fieldComment: "메모 / 코멘트 (COMM)",
      commentPlaceholder: "BPM, 키, 크레딧 등 선택 메모",
      fieldOutputName: "저장할 파일 이름",
      losslessFooter: "무손실 ID3v2.3 · 오디오 재인코딩 없음 · 100% 로컬",
      saving: "저장 중...",
      saveDownload: "저장 및 .mp3 다운로드",
      statusLoadedV2Prefix: "기존 태그를 불러왔습니다:",
      statusLoadedV1: "구버전 ID3v1 태그를 불러왔습니다 (저장 시 ID3v2.3으로 업그레이드됩니다).",
      statusNoTags: "기존 ID3 태그가 없습니다 — 새 메타데이터를 입력하세요.",
      statusCoverUpdated: "앨범 커버가 업데이트되었습니다 — 저장 버튼을 눌러 .mp3를 내보내세요.",
      statusSavedPrefix: "저장 완료:",
      statusSavedSuffix: "— 100% 무손실 음질 유지.",
      statusCleared: "모든 태그 필드를 지웠습니다 — 저장을 누르면 태그 없는 MP3가 다운로드됩니다.",
      statusRestored: "불러온 MP3의 원본 태그로 복원했습니다.",
    },
  },

  pt: {
    trustStrip: ["100% Grátis", "Uso ilimitado", "Sem cadastro", "Local no navegador"],
    header: {
      moreTools: "Mais ferramentas",
      allFreeTools: "Todas as ferramentas",
      languageLabel: "Idioma",
      about: "Sobre",
      contact: "Contato",
      toggleMenuAria: "Abrir menu de navegação",
      selectLanguageAria: "Selecionar idioma",
      moreToolsAria: "Mais ferramentas de áudio e MIDI",
      languagesAria: "Idiomas disponíveis",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — Conversor de MP3 para MIDI e ferramentas de áudio grátis direto no navegador. Zero envios ao servidor.",
      toolsHeading: "Ferramentas grátis",
      legalHeading: "Informações e suporte",
      rightsPrefix: "Todos os direitos reservados. Contato:",
      trademarkNotice:
        "Todos os nomes de produtos e marcas citados (Spotify, GarageBand, FL Studio, Logic, Ableton etc.) pertencem aos seus respectivos proprietários e não implicam afiliação.",
    },
    cookie: {
      message:
        "Seus arquivos de áudio são sempre processados localmente no navegador. Usamos cookies de análise (Google Analytics 4, Microsoft Clarity) para melhorar as ferramentas.",
      policyLink: "Política de Cookies",
      essentialOnly: "Apenas essenciais",
      accept: "Aceitar",
    },
    relatedTools: {
      kicker: "05 / FERRAMENTAS DE ÁUDIO GRÁTIS",
      heading: "Ferramentas grátis de áudio e MIDI no navegador",
      subtitle:
        "Todas as ferramentas são 100% grátis, sem cadastro e funcionam localmente no seu dispositivo.",
    },
    faq: {
      kicker: "06 / PERGUNTAS FREQUENTES",
      heading: "Perguntas frequentes",
      subtitle:
        "Respostas diretas sobre privacidade, precisão da transcrição, formatos compatíveis e direitos autorais.",
    },
    finalCta: {
      heading: "Pare de tirar notas de ouvido no chute",
      body: "Solte seu arquivo MP3 ou WAV no MP3toMIDI.cc. Confira as notas no Piano Roll e baixe um arquivo .mid padrão sem enviar nada para servidores.",
      button: "Converter MP3 para MIDI grátis",
      footnote: "100% local no navegador · Sem cadastro · Arquivo .mid padrão",
    },
    workbench: {
      uploadAudio: "Carregar áudio",
      recordMic: "Gravar microfone",
      recordPrompt: "Cantarole uma melodia ou toque um instrumento",
      recordingPrefix: "Gravando",
      stopRecording: "Parar gravação",
      startRecording: "Iniciar gravação",
      dropPrompt: "Arraste seu áudio para cá ou clique para escolher",
      chooseAudioFile: "Escolher arquivo de áudio",
      qualityLabel: "Precisão",
      qualityNames: { clean: "Limpo", balanced: "Equilibrado", detailed: "Detalhado" },
      convertToMidi: "Converter para MIDI",
      phases: {
        idle: "Pronto",
        processing_audio: "Decodificando áudio...",
        loading_model: "Carregando modelo local...",
        converting_notes: "Detectando notas...",
        generating_midi: "Gerando arquivo .mid...",
        completed: "Concluído",
        failed: "Interrompido",
      },
      localFootnote: "100% local no navegador · Sem envio ao servidor",
      rightHeaderEmpty: "Prévia MIDI e histórico recente",
      notesWord: "notas",
      engineReady: "Motor local pronto",
      downloadMid: "Baixar .mid",
      noConversionsTitle: "Nenhuma conversão ainda",
      noConversionsDesc:
        "Sua prévia no Piano Roll, player MIDI e histórico recente aparecerão aqui.",
      trySampleMidi: "Testar MIDI de piano de exemplo",
      recentLabel: "RECENTES",
      tabSessionOnly: "Salvo apenas nesta aba",
      aiDisclaimer:
        "IA open-source no navegador · A precisão varia em mixagens complexas · Use apenas áudios sobre os quais você tenha direitos.",
    },
    analysis: {
      analyzingStatus: "Analisando áudio localmente no navegador...",
      reAnalyze: "Analisar novamente",
      startNewFile: "Novo arquivo",
      dspSubtitle: "Análise DSP 100% local no navegador · Resultado instantâneo · Zero envios",
      dspBadge: "DSP local",
      localNotice:
        "Toda a análise ocorre localmente no navegador. Seus arquivos de áudio nunca saem do dispositivo.",
      copyChords: "Copiar cifras",
      copied: "Copiado!",
      exportChordsMid: "Exportar acordes .mid",
      trackAnalysisHeading: "Relatório de análise da faixa",
      copyReport: "Copiar relatório",
      speedLabel: "Velocidade",
      semitonesLabel: "Transpor (semitons)",
      tapBeatHere: "Toque aqui no ritmo",
      resetLabel: "Redefinir",
      notesInScalePrefix: "Notas da escala:",
      scaleNotesHint:
        "A nota em laranja é a tônica (fundamental). Use essas 7 notas para solos, melodias e linhas de baixo.",
      compatibleKeysHeading: "Tons compatíveis para mixagem harmônica (Camelot)",
      chromagramHeading: "Distribuição de energia das 12 notas (Cromagrama)",
      confidence: {
        high: "Estimativa local · Sinal forte",
        medium: "Estimativa local · Sinal moderado",
        low: "Estimativa local · Baixa confiança",
      },
      chordsCountSuffix: "blocos de acordes",
      nowPlaying: "Tocando agora",
      selectedChord: "Acorde selecionado",
      minorTriad: "Tríade menor",
      majorTriad: "Tríade maior",
      hearChordPrefix: "Ouvir acorde",
      hearChordSuffix: "no piano",
      pianoKeysLabel: "Teclado de piano",
      nextChordLabel: "Próximo acorde",
      endOfTrack: "Fim da faixa",
      transposeLabel: "Transpor",
      loopSegmentLabel: "Repetir trecho",
      uniqueChordsLabel: "Acordes detectados:",
      clickChordHint: "Clique em qualquer acorde para tocar exatamente a partir daquele ponto",
      keyShortLabel: "Tom",
      onLabel: "Ativado",
      offLabel: "Desativado",
      specRelativeKey: "Tom relativo",
      specCamelotCode: "Código Camelot",
      specSecondKey: "2º tom candidato",
      specRefPitch: "Afinação de ref.",
      specPreciseTempo: "Tempo preciso",
      specHalfDouble: "Meio / Dobro de tempo",
      metronomeCheck: "Conferir com metrônomo",
      stopMetronome: "Parar metrônomo",
      playClickPrefix: "Tocar clique em",
      playClickSuffix: "BPM",
      manualTapTempo: "Tap Tempo manual",
      tapThreeTimes: "Toque 3+ vezes",
      durationLabel: "Duração",
      tempoCardHeading: "TEMPO (BPM)",
      keyCardHeading: "TOM (TONALIDADE)",
      modes: {
        bpm: {
          statusReady: "MOTOR LOCAL DE BPM E TOM · PRONTO",
          dropTitle: "Solte seu MP3 ou WAV para obter o relatório de BPM e tonalidade",
          ctaLabel: "Escolher áudio para medir BPM",
          sampleLabel: "Carregar amostra de 100 BPM",
          notice:
            "Estimativa local no navegador · Músicas sem percussão marcante ou com variação de tempo podem indicar metade ou o dobro do BPM.",
        },
        key: {
          statusReady: "MOTOR LOCAL DE TOM E BPM · PRONTO",
          dropTitle: "Solte seu MP3 ou WAV para detectar o tom, código Camelot e escala",
          ctaLabel: "Escolher áudio para detectar tom",
          sampleLabel: "Carregar amostra em Dó Maior",
          notice:
            "Estimativa local via cromagrama de 12 notas · Músicas com modulação, distorção forte ou afinação fora de 440 Hz podem apresentar mais de um tom candidato.",
        },
        chord: {
          statusReady: "MOTOR LOCAL DE ACORDES · PRONTO",
          dropTitle: "Solte seu MP3 ou WAV para detectar acordes ao vivo com teclado",
          ctaLabel: "Escolher áudio para detectar acordes",
          sampleLabel: "Carregar amostra C–Am–F–G",
          notice:
            "Estimativa local (tríades maiores e menores) · Mixagens densas, acordes com sétima/extensões ou muito reverb podem gerar cifras aproximadas.",
        },
      },
    },
    midiPlayer: {
      statusReady: "SINTETIZADOR LOCAL NO NAVEGADOR · PRONTO",
      loadAnother: "Carregar outro MIDI",
      dropTitle: "Solte seu arquivo .mid / .midi para tocar e ver no Piano Roll",
      dropSub: "Sintetizador instantâneo · Grade visual de notas · Sem precisar de DAW",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Sintetizador local",
      selectMidi: "Selecionar arquivo MIDI",
      loadSample: "Carregar MIDI de exemplo",
      localNotice:
        "Reproduzido 100% localmente no navegador. Seus arquivos MIDI nunca são enviados ao servidor.",
    },
    midiToMp3: {
      statusWorking: "SINTETIZANDO ÁUDIO E CODIFICANDO MP3 LOCALMENTE...",
      statusReady: "SINTETIZADOR MIDI E CODIFICADOR MP3 LOCAL · PRONTO",
      convertAnother: "Converter outro MIDI",
      dropTitle: "Solte seu arquivo .mid / .midi para gerar MP3 e WAV reproduzíveis",
      dropSub: "Síntese e codificação 100% locais no navegador · Zero envios",
      wavBadge: "→ WAV sem perda",
      selectMidi: "Selecionar arquivo MIDI",
      loadSample: "Carregar MIDI de exemplo",
      localNotice:
        "Sintetizado e codificado localmente com piano embutido e LAME MP3. Nenhum arquivo sai do dispositivo.",
      renderingMsg:
        "Sintetizando notas no navegador e codificando em MP3 de 128 kbps...",
      downloadMp3: "Baixar .mp3",
      downloadWav: "Baixar .wav (sem perda)",
      resultFootnote:
        "Renderizado localmente com sintetizador de piano leve. Para timbres orquestrais ou mixagem multipista, abra o .mid na sua DAW.",
    },
    midiToSheet: {
      statusReady: "MOTOR LOCAL DE PARTITURA (CLAVES DE SOL E FÁ) · PRONTO",
      loadAnother: "Carregar outro MIDI",
      dropTitle: "Solte seu arquivo .mid / .midi para visualizar a partitura de piano",
      dropSub: "Claves de Sol e Fá · Impressão em PDF · Exportação MusicXML para MuseScore",
      pdfBadge: "Imprimir PDF",
      selectMidi: "Selecionar arquivo MIDI",
      loadSample: "Carregar partitura de exemplo",
      localNotice:
        "Renderizado 100% localmente no navegador. Seus arquivos MIDI nunca são enviados ao servidor.",
      listenWhileReading: "Ouvir acompanhando a partitura",
      downloadMusicXml: "Baixar .musicxml",
      downloadSvg: "Baixar .svg",
      printPdf: "Imprimir / Salvar PDF",
      resultFootnote:
        "Divisão automática entre mão direita e esquerda no Dó central (C4) em grade de colcheias. Para edição editorial avançada, abra o .musicxml no MuseScore.",
      sheetPreviewLabel: "PRÉVIA DA PARTITURA",
      measuresUnit: "compassos",
      notesUnit: "notas",
      clickMeasureHint: "Clique em qualquer compasso para tocar dali",
      titlePlaceholder: "Editar título da partitura",
      staffLabel: "Pauta",
      staffGrand: "Piano",
      staffTreble: "Sol",
      staffBass: "Fá",
      noteNamesLabel: "Nomes",
      noteNamesOff: "Não",
      transposeLabel: "Transpor",
      speedLabel: "Velocidade",
    },
    tagEditor: {
      dropTitle: "Arraste seu arquivo MP3 para cá",
      dropSub: "Leitura local de tags ID3v2.3 / ID3v2.4 / ID3v1 · Sem envio ao servidor",
      chooseMp3: "Escolher arquivo MP3",
      replaceBtn: "Trocar",
      coverHeading: "Capa do álbum (APIC)",
      noCover: "Sem capa",
      coverHint:
        "Insira uma capa quadrada JPG ou PNG (recomendado: 500×500 a 1000×1000 px) no cabeçalho MP3 sem perda de áudio.",
      changeCover: "Trocar capa",
      uploadCover: "Carregar capa",
      removeCover: "Remover",
      metadataHeading: "Editar metadados ID3v2.3",
      resetBtn: "Restaurar",
      clearAllBtn: "Limpar tudo",
      loadToUnlock: "Carregue um MP3 para editar",
      fieldTitle: "Título (TIT2)",
      fieldArtist: "Artista (TPE1)",
      fieldAlbum: "Álbum (TALB)",
      fieldAlbumArtist: "Artista do álbum (TPE2)",
      fieldYear: "Ano (TYER)",
      fieldTrack: "Faixa (TRCK)",
      fieldGenre: "Gênero (TCON)",
      genrePlaceholder: "Escolha ou digite o gênero",
      fieldComment: "Comentário (COMM)",
      commentPlaceholder: "Notas opcionais, BPM, tom ou créditos",
      fieldOutputName: "Nome do arquivo de saída",
      losslessFooter: "ID3v2.3 sem perda · Sem recodificar o áudio · 100% local",
      saving: "Salvando...",
      saveDownload: "Salvar e baixar .mp3",
      statusLoadedV2Prefix: "Tags existentes carregadas:",
      statusLoadedV1: "Tags ID3v1 antigas carregadas (serão atualizadas para ID3v2.3 ao salvar).",
      statusNoTags: "Nenhuma tag ID3 encontrada — preencha os novos metadados abaixo.",
      statusCoverUpdated: "Capa do álbum atualizada — clique em Salvar para exportar o .mp3.",
      statusSavedPrefix: "Salvo:",
      statusSavedSuffix: "— áudio mantido 100% sem perdas.",
      statusCleared: "Todos os campos foram limpos — salve para baixar um MP3 sem tags.",
      statusRestored: "Tags originais do MP3 restauradas.",
    },
  },

  ru: {
    trustStrip: ["100% Бесплатно", "Без лимитов", "Без регистрации", "Локально в браузере"],
    header: {
      moreTools: "Ещё инструменты",
      allFreeTools: "Все бесплатные инструменты",
      languageLabel: "Язык",
      about: "О сайте",
      contact: "Контакты",
      toggleMenuAria: "Открыть меню навигации",
      selectLanguageAria: "Выбрать язык",
      moreToolsAria: "Дополнительные аудио- и MIDI-инструменты",
      languagesAria: "Доступные языки",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — бесплатный онлайн-конвертер MP3 в MIDI и набор аудиоинструментов прямо в браузере. Без загрузки файлов на сервер.",
      toolsHeading: "Бесплатные инструменты",
      legalHeading: "Информация и поддержка",
      rightsPrefix: "Все права защищены. Контакты:",
      trademarkNotice:
        "Все упомянутые названия продуктов и торговые марки (Spotify, GarageBand, FL Studio, Logic, Ableton и др.) принадлежат их правообладателям и не означают аффилированность.",
    },
    cookie: {
      message:
        "Ваши аудиофайлы всегда обрабатываются локально в браузере. Мы используем аналитические cookie (Google Analytics 4, Microsoft Clarity) для улучшения работы инструментов.",
      policyLink: "Политика cookie",
      essentialOnly: "Только необходимые",
      accept: "Принять",
    },
    relatedTools: {
      kicker: "05 / БЕСПЛАТНЫЕ АУДИОИНСТРУМЕНТЫ",
      heading: "Бесплатные аудио- и MIDI-инструменты в браузере",
      subtitle:
        "Все 10 инструментов полностью бесплатны, не требуют регистрации и работают локально на вашем устройстве.",
    },
    faq: {
      kicker: "06 / ЧАСТЫЕ ВОПРОСЫ",
      heading: "Часто задаваемые вопросы (FAQ)",
      subtitle:
        "Честные ответы о конфиденциальности, точности распознавания, поддерживаемых форматах и авторских правах.",
    },
    finalCta: {
      heading: "Перестаньте подбирать ноты на слух наугад",
      body: "Откройте свой MP3 или WAV в MP3toMIDI.cc. Проверьте ноты в Piano Roll и скачайте стандартный файл .mid без отправки на сервер.",
      button: "Конвертировать MP3 в MIDI бесплатно",
      footnote: "100% локально в браузере · Без регистрации · Стандартный .mid",
    },
    workbench: {
      uploadAudio: "Выбрать аудио",
      recordMic: "Запись с микрофона",
      recordPrompt: "Напойте мелодию или сыграйте на инструменте",
      recordingPrefix: "Запись",
      stopRecording: "Остановить запись",
      startRecording: "Начать запись",
      dropPrompt: "Перетащите аудиофайл сюда или выберите на устройстве",
      chooseAudioFile: "Выбрать аудиофайл",
      qualityLabel: "Точность",
      qualityNames: { clean: "Чисто", balanced: "Баланс", detailed: "Детально" },
      convertToMidi: "Конвертировать в MIDI",
      phases: {
        idle: "Готово",
        processing_audio: "Декодирование аудио...",
        loading_model: "Загрузка локальной модели...",
        converting_notes: "Распознавание нот...",
        generating_midi: "Создание файла .mid...",
        completed: "Готово",
        failed: "Остановлено",
      },
      localFootnote: "100% локально в браузере · Без загрузки на сервер",
      rightHeaderEmpty: "Предпросмотр MIDI и история",
      notesWord: "нот",
      engineReady: "Локальный движок готов",
      downloadMid: "Скачать .mid",
      noConversionsTitle: "Конвертаций пока нет",
      noConversionsDesc:
        "Здесь появятся предпросмотр в Piano Roll, MIDI-плеер и список недавних конвертаций.",
      trySampleMidi: "Попробовать пример пианино MIDI",
      recentLabel: "НЕДАВНИЕ",
      tabSessionOnly: "Хранится только в этой вкладке",
      aiDisclaimer:
        "Открытый ИИ в браузере · Точность зависит от сложности микса · Используйте только аудио с правом обработки.",
    },
    analysis: {
      analyzingStatus: "Локальный анализ аудио в браузере...",
      reAnalyze: "Повторить анализ",
      startNewFile: "Новый файл",
      dspSubtitle: "100% локальный DSP-анализ в браузере · Мгновенный результат · Без загрузки",
      dspBadge: "Локальный DSP",
      localNotice:
        "Весь анализ выполняется локально в браузере. Ваши аудиофайлы не покидают устройство.",
      copyChords: "Скопировать аккорды",
      copied: "Скопировано!",
      exportChordsMid: "Экспорт аккордов .mid",
      trackAnalysisHeading: "Отчёт об анализе трека",
      copyReport: "Скопировать отчёт",
      speedLabel: "Скорость",
      semitonesLabel: "Транспонирование (полутоны)",
      tapBeatHere: "Нажимайте здесь в такт",
      resetLabel: "Сброс",
      notesInScalePrefix: "Ноты гаммы:",
      scaleNotesHint:
        "Оранжевым выделена тоника. Используйте эти 7 нот для мелодии, соло и басовой партии.",
      compatibleKeysHeading: "Совместимые тональности для сведения (Camelot)",
      chromagramHeading: "Распределение энергии по 12 нотам (Хромаграмма)",
      confidence: {
        high: "Локальная оценка · Чёткий сигнал",
        medium: "Локальная оценка · Средний сигнал",
        low: "Локальная оценка · Низкая уверенность",
      },
      chordsCountSuffix: "аккордовых блоков",
      nowPlaying: "Сейчас звучит",
      selectedChord: "Выбранный аккорд",
      minorTriad: "Минорное трезвучие",
      majorTriad: "Мажорное трезвучие",
      hearChordPrefix: "Послушать аккорд",
      hearChordSuffix: "на пианино",
      pianoKeysLabel: "Клавиатура пианино",
      nextChordLabel: "Следующий аккорд",
      endOfTrack: "Конец трека",
      transposeLabel: "Транспон.",
      loopSegmentLabel: "Повтор отрезка",
      uniqueChordsLabel: "Найденные аккорды:",
      clickChordHint: "Нажмите на любой аккорд, чтобы воспроизвести трек с этого момента",
      keyShortLabel: "Тональность",
      onLabel: "Вкл",
      offLabel: "Выкл",
      specRelativeKey: "Параллельная тональность",
      specCamelotCode: "Код Camelot",
      specSecondKey: "2-й кандидат",
      specRefPitch: "Эталон строя",
      specPreciseTempo: "Точный темп",
      specHalfDouble: "Половинный / Двойной темп",
      metronomeCheck: "Проверка метрономом",
      stopMetronome: "Остановить метроном",
      playClickPrefix: "Включить клик",
      playClickSuffix: "BPM",
      manualTapTempo: "Ручной Tap Tempo",
      tapThreeTimes: "Нажмите 3+ раза",
      durationLabel: "Длительность",
      tempoCardHeading: "ТЕМП (BPM)",
      keyCardHeading: "ТОНАЛЬНОСТЬ (KEY)",
      modes: {
        bpm: {
          statusReady: "ЛОКАЛЬНЫЙ ДВИЖОК BPM И ТОНАЛЬНОСТИ · ГОТОВ",
          dropTitle: "Перетащите MP3 или WAV для точного отчёта по BPM и тональности",
          ctaLabel: "Выбрать аудио для BPM",
          sampleLabel: "Загрузить пример 100 BPM",
          notice:
            "Локальная оценка в браузере · Треки со свободным темпом или слабой перкуссией могут определяться в половинном или двойном BPM.",
        },
        key: {
          statusReady: "ЛОКАЛЬНЫЙ ДВИЖОК ТОНАЛЬНОСТИ И BPM · ГОТОВ",
          dropTitle: "Перетащите MP3 или WAV для определения тональности, Camelot и гаммы",
          ctaLabel: "Выбрать аудио для тональности",
          sampleLabel: "Загрузить пример До мажор",
          notice:
            "Локальная оценка по 12-нотной хромаграмме · Модуляции, сильный перегруз или нестандартный строй могут давать несколько вариантов тональности.",
        },
        chord: {
          statusReady: "ЛОКАЛЬНЫЙ ДВИЖОК АККОРДОВ · ГОТОВ",
          dropTitle: "Перетащите MP3 или WAV для определения аккордов в реальном времени",
          ctaLabel: "Выбрать аудио для аккордов",
          sampleLabel: "Загрузить пример C–Am–F–G",
          notice:
            "Локальная оценка (мажорные и минорные трезвучия) · Плотные миксы, септаккорды и сильная реверберация могут давать приблизительные обозначения.",
        },
      },
    },
    midiPlayer: {
      statusReady: "ЛОКАЛЬНЫЙ СИНТЕЗАТОР В БРАУЗЕРЕ · ГОТОВ",
      loadAnother: "Загрузить другой MIDI",
      dropTitle: "Перетащите .mid или .midi для мгновенного воспроизведения и Piano Roll",
      dropSub: "Встроенный синтезатор · Визуальная сетка нот · Без установки DAW",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Локальный синтезатор",
      selectMidi: "Выбрать MIDI-файл",
      loadSample: "Загрузить пример MIDI",
      localNotice:
        "Воспроизведение идёт 100% локально в браузере. Ваши MIDI-файлы не отправляются на сервер.",
    },
    midiToMp3: {
      statusWorking: "ЛОКАЛЬНЫЙ СИНТЕЗ АУДИО И КОДИРОВАНИЕ MP3...",
      statusReady: "ЛОКАЛЬНЫЙ MIDI-СИНТЕЗАТОР И MP3-КОДИРОВЩИК · ГОТОВ",
      convertAnother: "Конвертировать другой MIDI",
      dropTitle: "Перетащите .mid или .midi для конвертации в MP3 и WAV",
      dropSub: "100% локальный синтез и кодирование в браузере · Без загрузки на сервер",
      wavBadge: "→ WAV без потерь",
      selectMidi: "Выбрать MIDI-файл",
      loadSample: "Загрузить пример MIDI",
      localNotice:
        "Синтез пианино и кодирование LAME MP3 выполняются локально в браузере. Файлы не покидают устройство.",
      renderingMsg:
        "Синтезируем ноты в браузере и кодируем в MP3 128 kbps...",
      downloadMp3: "Скачать .mp3",
      downloadWav: "Скачать .wav (без потерь)",
      resultFootnote:
        "Локальный рендеринг на лёгком фортепианном синтезаторе. Для оркестровых библиотек и многодорожечного сведения откройте .mid в DAW.",
    },
    midiToSheet: {
      statusReady: "ЛОКАЛЬНЫЙ ДВИЖОК НОТ (СКРИПИЧНЫЙ И БАСОВЫЙ КЛЮЧИ) · ГОТОВ",
      loadAnother: "Загрузить другой MIDI",
      dropTitle: "Перетащите .mid или .midi для просмотра фортепианных нот",
      dropSub: "Скрипичный и басовый ключи · Печать PDF · Экспорт MusicXML для MuseScore",
      pdfBadge: "Печать PDF",
      selectMidi: "Выбрать MIDI-файл",
      loadSample: "Загрузить пример нот",
      localNotice:
        "Рендеринг выполняется 100% локально в браузере. Ваши MIDI-файлы не отправляются на сервер.",
      listenWhileReading: "Слушать и следить по нотам",
      downloadMusicXml: "Скачать .musicxml",
      downloadSvg: "Скачать .svg",
      printPdf: "Печать / Сохранить PDF",
      resultFootnote:
        "Автоматическое разделение рук по До первой октавы (C4) с квантованием по восьмым. Для сложной партитуры доработайте .musicxml в MuseScore.",
      sheetPreviewLabel: "ПРОСМОТР НОТ",
      measuresUnit: "такт.",
      notesUnit: "нот",
      clickMeasureHint: "Нажмите на любой такт, чтобы начать с него",
      titlePlaceholder: "Название партитуры",
      staffLabel: "Стан",
      staffGrand: "Обе руки",
      staffTreble: "Правая",
      staffBass: "Левая",
      noteNamesLabel: "Подписи",
      noteNamesOff: "Выкл",
      transposeLabel: "Транспон.",
      speedLabel: "Скорость",
    },
    tagEditor: {
      dropTitle: "Перетащите MP3-файл сюда",
      dropSub: "Локальное чтение тегов ID3v2.3 / ID3v2.4 / ID3v1 · Без загрузки на сервер",
      chooseMp3: "Выбрать MP3-файл",
      replaceBtn: "Заменить",
      coverHeading: "Обложка альбома (APIC)",
      noCover: "Нет обложки",
      coverHint:
        "Вставьте квадратную обложку JPG или PNG (рекомендуется 500×500–1000×1000 px) в заголовок MP3 без потери качества.",
      changeCover: "Сменить обложку",
      uploadCover: "Выбрать обложку",
      removeCover: "Удалить",
      metadataHeading: "Редактировать теги ID3v2.3",
      resetBtn: "Сбросить",
      clearAllBtn: "Очистить всё",
      loadToUnlock: "Откройте MP3 для редактирования",
      fieldTitle: "Название (TIT2)",
      fieldArtist: "Исполнитель (TPE1)",
      fieldAlbum: "Альбом (TALB)",
      fieldAlbumArtist: "Исполнитель альбома (TPE2)",
      fieldYear: "Год (TYER)",
      fieldTrack: "Номер трека (TRCK)",
      fieldGenre: "Жанр (TCON)",
      genrePlaceholder: "Выберите или введите жанр",
      fieldComment: "Комментарий (COMM)",
      commentPlaceholder: "Заметки, BPM, тональность или авторы",
      fieldOutputName: "Имя выходного файла",
      losslessFooter: "ID3v2.3 без потерь · Без перекодирования аудио · 100% локально",
      saving: "Сохранение...",
      saveDownload: "Сохранить и скачать .mp3",
      statusLoadedV2Prefix: "Загружены существующие теги:",
      statusLoadedV1: "Загружены устаревшие теги ID3v1 (при сохранении обновятся до ID3v2.3).",
      statusNoTags: "Теги ID3 не найдены — заполните новые метаданные ниже.",
      statusCoverUpdated: "Обложка обновлена — нажмите «Сохранить», чтобы скачать .mp3.",
      statusSavedPrefix: "Сохранено:",
      statusSavedSuffix: "— качество аудио сохранено на 100% без потерь.",
      statusCleared: "Все поля очищены — сохраните файл, чтобы скачать MP3 без тегов.",
      statusRestored: "Восстановлены исходные теги загруженного MP3.",
    },
  },

  it: {
    trustStrip: ["100% Gratis", "Uso illimitato", "Senza registrazione", "Locale nel browser"],
    header: {
      moreTools: "Altri strumenti",
      allFreeTools: "Tutti gli strumenti gratis",
      languageLabel: "Lingua",
      about: "Chi siamo",
      contact: "Contatti",
      toggleMenuAria: "Apri il menu di navigazione",
      selectLanguageAria: "Seleziona lingua",
      moreToolsAria: "Altri strumenti audio e MIDI",
      languagesAria: "Lingue disponibili",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — Convertitore gratuito da MP3 a MIDI e strumenti audio direttamente nel browser. Zero caricamenti su server.",
      toolsHeading: "Strumenti gratuiti",
      legalHeading: "Informazioni e supporto",
      rightsPrefix: "Tutti i diritti riservati. Contatti:",
      trademarkNotice:
        "Tutti i nomi di prodotti e marchi citati (Spotify, GarageBand, FL Studio, Logic, Ableton ecc.) appartengono ai rispettivi proprietari e non implicano alcuna affiliazione.",
    },
    cookie: {
      message:
        "I tuoi file audio vengono sempre elaborati localmente nel browser. Utilizziamo cookie analitici (Google Analytics 4, Microsoft Clarity) per migliorare gli strumenti.",
      policyLink: "Cookie Policy",
      essentialOnly: "Solo essenziali",
      accept: "Accetta",
    },
    relatedTools: {
      kicker: "05 / STRUMENTI AUDIO GRATUITI",
      heading: "Strumenti audio e MIDI gratuiti nel browser",
      subtitle:
        "Tutti i 10 strumenti sono 100% gratuiti, senza registrazione e funzionano localmente sul tuo dispositivo.",
    },
    faq: {
      kicker: "06 / DOMANDE FREQUENTI",
      heading: "Domande frequenti (FAQ)",
      subtitle:
        "Risposte chiare su privacy, precisione della trascrizione, formati supportati e diritti d'autore.",
    },
    finalCta: {
      heading: "Basta tirare a indovinare le note a orecchio",
      body: "Apri un file MP3 o WAV su MP3toMIDI.cc. Controlla le note sul Piano Roll e scarica un file .mid standard senza caricare nulla su server esterni.",
      button: "Converti MP3 in MIDI gratis",
      footnote: "100% locale nel browser · Senza registrazione · File .mid standard",
    },
    workbench: {
      uploadAudio: "Scegli audio",
      recordMic: "Registra microfono",
      recordPrompt: "Canticchia una melodia o suona uno strumento",
      recordingPrefix: "Registrazione",
      stopRecording: "Ferma registrazione",
      startRecording: "Avvia registrazione",
      dropPrompt: "Trascina qui un file audio o sceglilo dal dispositivo",
      chooseAudioFile: "Scegli file audio",
      qualityLabel: "Precisione",
      qualityNames: { clean: "Pulito", balanced: "Bilanciato", detailed: "Dettagliato" },
      convertToMidi: "Converti in MIDI",
      phases: {
        idle: "Pronto",
        processing_audio: "Decodifica audio...",
        loading_model: "Caricamento modello locale...",
        converting_notes: "Rilevamento note...",
        generating_midi: "Creazione file .mid...",
        completed: "Completato",
        failed: "Interrotto",
      },
      localFootnote: "100% locale nel browser · Zero caricamenti su server",
      rightHeaderEmpty: "Anteprima MIDI e cronologia",
      notesWord: "note",
      engineReady: "Motore locale pronto",
      downloadMid: "Scarica .mid",
      noConversionsTitle: "Nessuna conversione ancora",
      noConversionsDesc:
        "Qui appariranno l'anteprima sul Piano Roll, il lettore MIDI e la cronologia recente.",
      trySampleMidi: "Prova MIDI di pianoforte d'esempio",
      recentLabel: "RECENTI",
      tabSessionOnly: "Salvato solo in questa scheda",
      aiDisclaimer:
        "IA open-source nel browser · La precisione varia sui mix complessi · Usa solo file audio di cui detieni i diritti.",
    },
    analysis: {
      analyzingStatus: "Analisi audio locale nel browser...",
      reAnalyze: "Analizza di nuovo",
      startNewFile: "Nuovo file",
      dspSubtitle: "Analisi DSP 100% locale nel browser · Risultato immediato · Zero caricamenti",
      dspBadge: "DSP locale",
      localNotice:
        "Tutta l'analisi avviene localmente nel browser. I tuoi file audio non lasciano mai il dispositivo.",
      copyChords: "Copia accordi",
      copied: "Copiato!",
      exportChordsMid: "Esporta accordi .mid",
      trackAnalysisHeading: "Report di analisi della traccia",
      copyReport: "Copia report",
      speedLabel: "Velocità",
      semitonesLabel: "Trasposizione (semitoni)",
      tapBeatHere: "Tocca qui a tempo",
      resetLabel: "Azzera",
      notesInScalePrefix: "Note della scala:",
      scaleNotesHint:
        "La nota in arancione è la tonica. Usa queste 7 note per assoli, melodie e linee di basso.",
      compatibleKeysHeading: "Tonalità compatibili per mixaggio armonico (Camelot)",
      chromagramHeading: "Distribuzione energetica delle 12 note (Cromagramma)",
      confidence: {
        high: "Stima locale · Segnale nitido",
        medium: "Stima locale · Segnale moderato",
        low: "Stima locale · Bassa confidenza",
      },
      chordsCountSuffix: "blocchi di accordi",
      nowPlaying: "In riproduzione",
      selectedChord: "Accordo selezionato",
      minorTriad: "Triade minore",
      majorTriad: "Triade maggiore",
      hearChordPrefix: "Ascolta accordo",
      hearChordSuffix: "al piano",
      pianoKeysLabel: "Tastiera pianoforte",
      nextChordLabel: "Prossimo accordo",
      endOfTrack: "Fine traccia",
      transposeLabel: "Trasponi",
      loopSegmentLabel: "Ripeti sezione",
      uniqueChordsLabel: "Accordi rilevati:",
      clickChordHint: "Clicca su un accordo per avviare la riproduzione esattamente da quel punto",
      keyShortLabel: "Tonalità",
      onLabel: "Attivo",
      offLabel: "Off",
      specRelativeKey: "Tonalità relativa",
      specCamelotCode: "Codice Camelot",
      specSecondKey: "2ª tonalità candidata",
      specRefPitch: "Intonazione rif.",
      specPreciseTempo: "Tempo preciso",
      specHalfDouble: "Metà / Doppio tempo",
      metronomeCheck: "Verifica con metronomo",
      stopMetronome: "Ferma metronomo",
      playClickPrefix: "Avvia click a",
      playClickSuffix: "BPM",
      manualTapTempo: "Tap Tempo manuale",
      tapThreeTimes: "Tocca 3+ volte",
      durationLabel: "Durata",
      tempoCardHeading: "TEMPO (BPM)",
      keyCardHeading: "TONALITÀ (KEY)",
      modes: {
        bpm: {
          statusReady: "MOTORE LOCALE BPM E TONALITÀ · PRONTO",
          dropTitle: "Trascina un MP3 o WAV per ottenere il report preciso di BPM e tonalità",
          ctaLabel: "Scegli audio per misurare BPM",
          sampleLabel: "Carica esempio 100 BPM",
          notice:
            "Stima locale nel browser · Brani con tempo libero (rubato) o poche percussioni possono rilevare la metà o il doppio dei BPM.",
        },
        key: {
          statusReady: "MOTORE LOCALE TONALITÀ E BPM · PRONTO",
          dropTitle: "Trascina un MP3 o WAV per rilevare tonalità, codice Camelot e scala",
          ctaLabel: "Scegli audio per tonalità",
          sampleLabel: "Carica esempio Do Maggiore",
          notice:
            "Stima locale tramite cromagramma a 12 note · Modulazioni, forte distorsione o accordature non standard possono generare più candidati.",
        },
        chord: {
          statusReady: "MOTORE LOCALE ACCORDI · PRONTO",
          dropTitle: "Trascina un MP3 o WAV per rilevare gli accordi dal vivo con tastiera",
          ctaLabel: "Scegli audio per accordi",
          sampleLabel: "Carica esempio C–Am–F–G",
          notice:
            "Stima locale (triadi maggiori e minori) · Mix densi, accordi di settima o riverbero intenso possono produrre sigle approssimative.",
        },
      },
    },
    midiPlayer: {
      statusReady: "SINTETIZZATORE LOCALE NEL BROWSER · PRONTO",
      loadAnother: "Carica un altro MIDI",
      dropTitle: "Trascina un file .mid o .midi per ascoltarlo e vederlo sul Piano Roll",
      dropSub: "Sintetizzatore istantaneo · Griglia visiva delle note · Senza DAW",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Sintetizzatore locale",
      selectMidi: "Scegli file MIDI",
      loadSample: "Carica MIDI d'esempio",
      localNotice:
        "Riprodotto 100% localmente nel browser. I tuoi file MIDI non vengono mai caricati su server.",
    },
    midiToMp3: {
      statusWorking: "SINTESI AUDIO E CODIFICA MP3 LOCALE IN CORSO...",
      statusReady: "SINTETIZZATORE MIDI E CODIFICATORE MP3 LOCALE · PRONTO",
      convertAnother: "Converti un altro MIDI",
      dropTitle: "Trascina un file .mid o .midi per generare MP3 e WAV riproducibili",
      dropSub: "Sintesi e codifica 100% locali nel browser · Zero caricamenti",
      wavBadge: "→ WAV senza perdita",
      selectMidi: "Scegli file MIDI",
      loadSample: "Carica MIDI d'esempio",
      localNotice:
        "Sintetizzato e codificato localmente con pianoforte integrato e LAME MP3. Nessun file lascia il dispositivo.",
      renderingMsg:
        "Sintesi delle note nel browser e codifica MP3 a 128 kbps in corso...",
      downloadMp3: "Scarica .mp3",
      downloadWav: "Scarica .wav (senza perdita)",
      resultFootnote:
        "Renderizzato localmente con un sintetizzatore di pianoforte leggero. Per librerie orchestrali o mix multitraccia, apri il .mid nella tua DAW.",
    },
    midiToSheet: {
      statusReady: "MOTORE LOCALE SPARTITO (CHIAVI DI VIOLINO E BASSO) · PRONTO",
      loadAnother: "Carica un altro MIDI",
      dropTitle: "Trascina un file .mid o .midi per visualizzare lo spartito per pianoforte",
      dropSub: "Chiavi di violino e basso · Stampa PDF · Esportazione MusicXML per MuseScore",
      pdfBadge: "Stampa PDF",
      selectMidi: "Scegli file MIDI",
      loadSample: "Carica spartito d'esempio",
      localNotice:
        "Renderizzato 100% localmente nel browser. I tuoi file MIDI non vengono mai caricati su server.",
      listenWhileReading: "Ascolta seguendo lo spartito",
      downloadMusicXml: "Scarica .musicxml",
      downloadSvg: "Scarica .svg",
      printPdf: "Stampa / Salva PDF",
      resultFootnote:
        "Divisione automatica tra mano destra e sinistra al Do centrale (C4) su griglia di crome. Per partiture complesse, rifinisci il .musicxml in MuseScore.",
      sheetPreviewLabel: "ANTEPRIMA SPARTITO",
      measuresUnit: "battute",
      notesUnit: "note",
      clickMeasureHint: "Clicca su una battuta per riprodurre da quel punto",
      titlePlaceholder: "Modifica titolo spartito",
      staffLabel: "Rigo",
      staffGrand: "Due mani",
      staffTreble: "Violino",
      staffBass: "Basso",
      noteNamesLabel: "Nomi note",
      noteNamesOff: "Off",
      transposeLabel: "Trasponi",
      speedLabel: "Velocità",
    },
    tagEditor: {
      dropTitle: "Trascina qui un file MP3",
      dropSub: "Lettura locale dei tag ID3v2.3 / ID3v2.4 / ID3v1 · Zero caricamenti",
      chooseMp3: "Scegli file MP3",
      replaceBtn: "Sostituisci",
      coverHeading: "Copertina album (APIC)",
      noCover: "Nessuna copertina",
      coverHint:
        "Inserisci una copertina quadrata JPG o PNG (consigliato: 500×500–1000×1000 px) nell'intestazione MP3 senza perdita audio.",
      changeCover: "Cambia copertina",
      uploadCover: "Scegli copertina",
      removeCover: "Rimuovi",
      metadataHeading: "Modifica metadati ID3v2.3",
      resetBtn: "Ripristina",
      clearAllBtn: "Cancella tutto",
      loadToUnlock: "Apri un MP3 per iniziare a modificare",
      fieldTitle: "Titolo (TIT2)",
      fieldArtist: "Artista (TPE1)",
      fieldAlbum: "Album (TALB)",
      fieldAlbumArtist: "Artista album (TPE2)",
      fieldYear: "Anno (TYER)",
      fieldTrack: "Traccia (TRCK)",
      fieldGenre: "Genere (TCON)",
      genrePlaceholder: "Scegli o digita un genere",
      fieldComment: "Commento (COMM)",
      commentPlaceholder: "Note opzionali, BPM, tonalità o crediti",
      fieldOutputName: "Nome file di output",
      losslessFooter: "ID3v2.3 senza perdita · Nessuna ricodifica audio · 100% locale",
      saving: "Salvataggio...",
      saveDownload: "Salva e scarica .mp3",
      statusLoadedV2Prefix: "Tag esistenti caricati:",
      statusLoadedV1: "Vecchi tag ID3v1 caricati (verranno aggiornati a ID3v2.3 al salvataggio).",
      statusNoTags: "Nessun tag ID3 trovato — compila i nuovi metadati qui sotto.",
      statusCoverUpdated: "Copertina aggiornata — clicca su Salva per esportare il .mp3.",
      statusSavedPrefix: "Salvato:",
      statusSavedSuffix: "— qualità audio preservata al 100% senza perdite.",
      statusCleared: "Tutti i campi sono stati svuotati — salva per scaricare un MP3 senza tag.",
      statusRestored: "Ripristinati i tag originali del file MP3.",
    },
  },

  id: {
    trustStrip: ["100% Gratis", "Tanpa batas", "Tanpa daftar", "Lokal di browser"],
    header: {
      moreTools: "Alat lainnya",
      allFreeTools: "Semua alat gratis",
      languageLabel: "Bahasa",
      about: "Tentang",
      contact: "Kontak",
      toggleMenuAria: "Buka menu navigasi",
      selectLanguageAria: "Pilih bahasa",
      moreToolsAria: "Alat audio dan MIDI lainnya",
      languagesAria: "Bahasa yang tersedia",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — Konverter MP3 ke MIDI dan alat audio gratis langsung di browser. Tanpa unggah file ke server.",
      toolsHeading: "Alat gratis",
      legalHeading: "Informasi & dukungan",
      rightsPrefix: "Hak cipta dilindungi. Kontak:",
      trademarkNotice:
        "Semua nama produk dan merek dagang yang disebutkan (Spotify, GarageBand, FL Studio, Logic, Ableton, dll.) adalah milik pemiliknya masing-masing dan tidak menyiratkan afiliasi.",
    },
    cookie: {
      message:
        "File audio Anda selalu diproses secara lokal di browser. Kami menggunakan cookie analitik (Google Analytics 4, Microsoft Clarity) untuk meningkatkan kualitas alat.",
      policyLink: "Kebijakan Cookie",
      essentialOnly: "Esensial saja",
      accept: "Terima",
    },
    relatedTools: {
      kicker: "05 / ALAT AUDIO GRATIS",
      heading: "Alat audio & MIDI gratis langsung di browser",
      subtitle:
        "Semua 10 alat 100% gratis, tanpa daftar, dan berjalan secara lokal di perangkat Anda.",
    },
    faq: {
      kicker: "06 / PERTANYAAN UMUM",
      heading: "Pertanyaan yang sering diajukan (FAQ)",
      subtitle:
        "Jawaban jujur mengenai privasi, akurasi transkripsi, format yang didukung, dan hak cipta.",
    },
    finalCta: {
      heading: "Berhenti menebak nada secara manual",
      body: "Buka file MP3 atau WAV Anda di MP3toMIDI.cc. Periksa not di Piano Roll dan unduh file .mid standar tanpa mengunggah apa pun ke server.",
      button: "Ubah MP3 ke MIDI gratis",
      footnote: "100% lokal di browser · Tanpa daftar · File .mid standar",
    },
    workbench: {
      uploadAudio: "Pilih audio",
      recordMic: "Rekam mikrofon",
      recordPrompt: "Senandungkan melodi atau mainkan alat musik",
      recordingPrefix: "Merekam",
      stopRecording: "Hentikan rekaman",
      startRecording: "Mulai merekam",
      dropPrompt: "Tarik file audio ke sini atau pilih dari perangkat",
      chooseAudioFile: "Pilih file audio",
      qualityLabel: "Akurasi",
      qualityNames: { clean: "Bersih", balanced: "Seimbang", detailed: "Detail" },
      convertToMidi: "Ubah ke MIDI",
      phases: {
        idle: "Siap",
        processing_audio: "Mendekode audio...",
        loading_model: "Memuat model lokal...",
        converting_notes: "Mendeteksi not...",
        generating_midi: "Membuat file .mid...",
        completed: "Selesai",
        failed: "Dihentikan",
      },
      localFootnote: "100% lokal di browser · Tanpa unggah ke server",
      rightHeaderEmpty: "Pratinjau MIDI & riwayat terbaru",
      notesWord: "not",
      engineReady: "Mesin lokal siap",
      downloadMid: "Unduh .mid",
      noConversionsTitle: "Belum ada konversi",
      noConversionsDesc:
        "Pratinjau Piano Roll, pemutar MIDI, dan riwayat konversi terbaru akan muncul di sini.",
      trySampleMidi: "Coba contoh MIDI piano",
      recentLabel: "TERBARU",
      tabSessionOnly: "Hanya tersimpan di tab ini",
      aiDisclaimer:
        "AI open-source di browser · Akurasi bervariasi pada mix kompleks · Gunakan hanya audio yang Anda miliki haknya.",
    },
    analysis: {
      analyzingStatus: "Menganalisis audio secara lokal di browser...",
      reAnalyze: "Analisis ulang",
      startNewFile: "File baru",
      dspSubtitle: "Analisis DSP 100% lokal di browser · Hasil instan · Tanpa unggah",
      dspBadge: "DSP lokal",
      localNotice:
        "Semua analisis berjalan secara lokal di browser. File audio Anda tidak pernah meninggalkan perangkat.",
      copyChords: "Salin chord",
      copied: "Tersalin!",
      exportChordsMid: "Ekspor chord .mid",
      trackAnalysisHeading: "Laporan analisis lagu",
      copyReport: "Salin laporan",
      speedLabel: "Kecepatan",
      semitonesLabel: "Transpos (semiton)",
      tapBeatHere: "Ketuk di sini sesuai irama",
      resetLabel: "Reset",
      notesInScalePrefix: "Susunan tangga nada:",
      scaleNotesHint:
        "Nada berwarna oranye adalah nada dasar (tonika). Gunakan ke-7 nada ini untuk solo, melodi, dan bassline.",
      compatibleKeysHeading: "Kunci nada cocok untuk mixing harmonis (Camelot)",
      chromagramHeading: "Distribusi energi 12 nada (Kromagram)",
      confidence: {
        high: "Estimasi lokal · Sinyal jelas",
        medium: "Estimasi lokal · Sinyal sedang",
        low: "Estimasi lokal · Keyakinan rendah",
      },
      chordsCountSuffix: "blok chord",
      nowPlaying: "Sedang diputar",
      selectedChord: "Chord dipilih",
      minorTriad: "Triad minor",
      majorTriad: "Triad mayor",
      hearChordPrefix: "Dengar chord",
      hearChordSuffix: "di piano",
      pianoKeysLabel: "Tuts piano",
      nextChordLabel: "Chord berikutnya",
      endOfTrack: "Akhir lagu",
      transposeLabel: "Transpos",
      loopSegmentLabel: "Ulangi bagian",
      uniqueChordsLabel: "Chord terdeteksi:",
      clickChordHint: "Klik kartu chord mana saja untuk memutar tepat dari titik tersebut",
      keyShortLabel: "Kunci",
      onLabel: "Aktif",
      offLabel: "Mati",
      specRelativeKey: "Kunci relatif",
      specCamelotCode: "Kode Camelot",
      specSecondKey: "Kandidat kunci ke-2",
      specRefPitch: "Nada referensi",
      specPreciseTempo: "Tempo presisi",
      specHalfDouble: "Tempo setengah / ganda",
      metronomeCheck: "Cek dengan metronom",
      stopMetronome: "Hentikan metronom",
      playClickPrefix: "Putar klik",
      playClickSuffix: "BPM",
      manualTapTempo: "Tap Tempo manual",
      tapThreeTimes: "Ketuk 3+ kali",
      durationLabel: "Durasi",
      tempoCardHeading: "TEMPO (BPM)",
      keyCardHeading: "KUNCI NADA (KEY)",
      modes: {
        bpm: {
          statusReady: "MESIN LOKAL BPM & KUNCI · SIAP",
          dropTitle: "Tarik file MP3 atau WAV untuk laporan BPM dan kunci nada",
          ctaLabel: "Pilih audio untuk cek BPM",
          sampleLabel: "Muat contoh 100 BPM",
          notice:
            "Estimasi lokal di browser · Lagu bertempo bebas atau minim perkusi dapat terdeteksi setengah atau dua kali BPM.",
        },
        key: {
          statusReady: "MESIN LOKAL KUNCI & BPM · SIAP",
          dropTitle: "Tarik file MP3 atau WAV untuk deteksi kunci nada, Camelot, dan tangga nada",
          ctaLabel: "Pilih audio untuk cek kunci",
          sampleLabel: "Muat contoh C Mayor",
          notice:
            "Estimasi lokal via kromagram 12 nada · Lagu dengan modulasi, distorsi berat, atau tuning non-standar dapat memunculkan beberapa kandidat.",
        },
        chord: {
          statusReady: "MESIN LOKAL DETEKSI CHORD · SIAP",
          dropTitle: "Tarik file MP3 atau WAV untuk deteksi chord langsung dengan tuts piano",
          ctaLabel: "Pilih audio untuk cek chord",
          sampleLabel: "Muat contoh C–Am–F–G",
          notice:
            "Estimasi lokal (triad mayor & minor) · Mix yang padat, chord 7th/ekstensi, atau reverb tebal dapat menghasilkan simbol perkiraan.",
        },
      },
    },
    midiPlayer: {
      statusReady: "SINTESIZER LOKAL DI BROWSER · SIAP",
      loadAnother: "Muat MIDI lain",
      dropTitle: "Tarik file .mid atau .midi untuk langsung diputar dan dilihat di Piano Roll",
      dropSub: "Sintesizer instan · Tampilan not visual · Tanpa perlu DAW",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Sintesizer lokal",
      selectMidi: "Pilih file MIDI",
      loadSample: "Muat contoh MIDI",
      localNotice:
        "Diputar 100% lokal di browser. File MIDI Anda tidak pernah diunggah ke server.",
    },
    midiToMp3: {
      statusWorking: "MENYINTESIS AUDIO & ENCODING MP3 LOKAL...",
      statusReady: "SINTESIZER MIDI & ENCODER MP3 LOKAL · SIAP",
      convertAnother: "Ubah MIDI lain",
      dropTitle: "Tarik file .mid atau .midi untuk diubah ke MP3 dan WAV",
      dropSub: "Sintesis & encoding 100% lokal di browser · Tanpa unggah",
      wavBadge: "→ WAV tanpa kompresi",
      selectMidi: "Pilih file MIDI",
      loadSample: "Muat contoh MIDI",
      localNotice:
        "Disintesis dan di-encode secara lokal dengan piano bawaan dan LAME MP3. Tidak ada file yang keluar dari perangkat.",
      renderingMsg:
        "Menyintesis not di browser dan meng-encode MP3 128 kbps...",
      downloadMp3: "Unduh .mp3",
      downloadWav: "Unduh .wav (lossless)",
      resultFootnote:
        "Dirender lokal dengan sintesizer piano ringan. Untuk instrumen orkestra atau mixing multitrack, buka file .mid di DAW Anda.",
    },
    midiToSheet: {
      statusReady: "MESIN LOKAL PARTITUR (KUNCI G & F) · SIAP",
      loadAnother: "Muat MIDI lain",
      dropTitle: "Tarik file .mid atau .midi untuk melihat partitur not balok piano",
      dropSub: "Kunci G & F · Cetak PDF · Ekspor MusicXML untuk MuseScore",
      pdfBadge: "Cetak PDF",
      selectMidi: "Pilih file MIDI",
      loadSample: "Muat contoh partitur",
      localNotice:
        "Dirender 100% lokal di browser. File MIDI Anda tidak pernah diunggah ke server.",
      listenWhileReading: "Dengarkan sambil membaca partitur",
      downloadMusicXml: "Unduh .musicxml",
      downloadSvg: "Unduh .svg",
      printPdf: "Cetak / Simpan PDF",
      resultFootnote:
        "Pembagian otomatis tangan kanan dan kiri pada C tengah (C4) dengan grid not seperdelapan. Untuk aransemen kompleks, rapikan .musicxml di MuseScore.",
      sheetPreviewLabel: "PRATINJAU PARTITUR",
      measuresUnit: "birama",
      notesUnit: "not",
      clickMeasureHint: "Klik birama mana saja untuk memutar dari titik tersebut",
      titlePlaceholder: "Ubah judul partitur",
      staffLabel: "Paranada",
      staffGrand: "2 Tangan",
      staffTreble: "Kunci G",
      staffBass: "Kunci F",
      noteNamesLabel: "Nama not",
      noteNamesOff: "Mati",
      transposeLabel: "Transpos",
      speedLabel: "Tempo",
    },
    tagEditor: {
      dropTitle: "Tarik file MP3 ke sini",
      dropSub: "Baca tag ID3v2.3 / ID3v2.4 / ID3v1 secara lokal · Tanpa unggah",
      chooseMp3: "Pilih file MP3",
      replaceBtn: "Ganti",
      coverHeading: "Sampul album (APIC)",
      noCover: "Tanpa sampul",
      coverHint:
        "Sematkan sampul persegi JPG atau PNG (disarankan 500×500–1000×1000 px) ke header MP3 tanpa penurunan kualitas audio.",
      changeCover: "Ganti sampul",
      uploadCover: "Pilih sampul",
      removeCover: "Hapus",
      metadataHeading: "Edit metadata ID3v2.3",
      resetBtn: "Kembalikan",
      clearAllBtn: "Hapus semua",
      loadToUnlock: "Buka file MP3 untuk mulai mengedit",
      fieldTitle: "Judul lagu (TIT2)",
      fieldArtist: "Artis (TPE1)",
      fieldAlbum: "Album (TALB)",
      fieldAlbumArtist: "Artis album (TPE2)",
      fieldYear: "Tahun (TYER)",
      fieldTrack: "Nomor trek (TRCK)",
      fieldGenre: "Genre (TCON)",
      genrePlaceholder: "Pilih atau ketik genre",
      fieldComment: "Komentar (COMM)",
      commentPlaceholder: "Catatan opsional, BPM, kunci nada, atau kredit",
      fieldOutputName: "Nama file keluaran",
      losslessFooter: "ID3v2.3 tanpa kompresi ulang · Kualitas audio utuh · 100% lokal",
      saving: "Menyimpan...",
      saveDownload: "Simpan & unduh .mp3",
      statusLoadedV2Prefix: "Tag yang ada dimuat:",
      statusLoadedV1: "Tag ID3v1 lama dimuat (akan diperbarui ke ID3v2.3 saat disimpan).",
      statusNoTags: "Tidak ada tag ID3 ditemukan — isi metadata baru di bawah.",
      statusCoverUpdated: "Sampul album diperbarui — klik Simpan untuk mengunduh .mp3.",
      statusSavedPrefix: "Tersimpan:",
      statusSavedSuffix: "— kualitas audio terjaga 100% utuh.",
      statusCleared: "Semua kolom dikosongkan — simpan untuk mengunduh MP3 tanpa tag.",
      statusRestored: "Tag asli dari file MP3 telah dikembalikan.",
    },
  },

  vi: {
    trustStrip: ["Miễn phí 100%", "Không giới hạn", "Không cần đăng ký", "Xử lý tại trình duyệt"],
    header: {
      moreTools: "Thêm công cụ",
      allFreeTools: "Tất cả công cụ miễn phí",
      languageLabel: "Ngôn ngữ",
      about: "Giới thiệu",
      contact: "Liên hệ",
      toggleMenuAria: "Mở menu điều hướng",
      selectLanguageAria: "Chọn ngôn ngữ",
      moreToolsAria: "Các công cụ âm thanh và MIDI khác",
      languagesAria: "Danh sách ngôn ngữ hỗ trợ",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — Bộ công cụ chuyển MP3 sang MIDI và xử lý âm thanh miễn phí ngay trên trình duyệt. Không tải tệp lên máy chủ.",
      toolsHeading: "Công cụ miễn phí",
      legalHeading: "Thông tin & hỗ trợ",
      rightsPrefix: "Bảo lưu mọi quyền. Liên hệ:",
      trademarkNotice:
        "Mọi tên sản phẩm và nhãn hiệu được đề cập (Spotify, GarageBand, FL Studio, Logic, Ableton, v.v.) thuộc về chủ sở hữu tương ứng và không hàm ý liên kết.",
    },
    cookie: {
      message:
        "Tệp âm thanh của bạn luôn được xử lý cục bộ trên trình duyệt. Chúng tôi sử dụng cookie phân tích (Google Analytics 4, Microsoft Clarity) để cải thiện chất lượng công cụ.",
      policyLink: "Chính sách Cookie",
      essentialOnly: "Chỉ thiết yếu",
      accept: "Chấp nhận",
    },
    relatedTools: {
      kicker: "05 / CÔNG CỤ ÂM THANH MIỄN PHÍ",
      heading: "Công cụ âm thanh & MIDI miễn phí ngay trên trình duyệt",
      subtitle:
        "Cả 10 công cụ đều miễn phí 100%, không cần đăng ký và chạy hoàn toàn cục bộ trên thiết bị của bạn.",
    },
    faq: {
      kicker: "06 / CÂU HỎI THƯỜNG GẶP",
      heading: "Câu hỏi thường gặp (FAQ)",
      subtitle:
        "Giải đáp minh bạch về quyền riêng tư, độ chính xác khi nhận diện nốt, định dạng hỗ trợ và bản quyền.",
    },
    finalCta: {
      heading: "Ngừng đoán nốt bằng tai theo cảm tính",
      body: "Mở tệp MP3 hoặc WAV trên MP3toMIDI.cc. Kiểm tra nốt nhạc trên Piano Roll và tải xuống tệp .mid chuẩn mà không cần tải tệp lên máy chủ.",
      button: "Chuyển MP3 sang MIDI miễn phí",
      footnote: "100% cục bộ trên trình duyệt · Không cần đăng ký · Tệp .mid chuẩn",
    },
    workbench: {
      uploadAudio: "Chọn âm thanh",
      recordMic: "Thu âm micro",
      recordPrompt: "Ngân nga giai điệu hoặc chơi nhạc cụ trực tiếp",
      recordingPrefix: "Đang thu",
      stopRecording: "Dừng thu âm",
      startRecording: "Bắt đầu thu âm",
      dropPrompt: "Kéo thả tệp âm thanh vào đây hoặc chọn từ máy",
      chooseAudioFile: "Chọn tệp âm thanh",
      qualityLabel: "Độ chính xác",
      qualityNames: { clean: "Gọn", balanced: "Cân bằng", detailed: "Chi tiết" },
      convertToMidi: "Chuyển sang MIDI",
      phases: {
        idle: "Sẵn sàng",
        processing_audio: "Đang giải mã âm thanh...",
        loading_model: "Đang tải mô hình cục bộ...",
        converting_notes: "Đang nhận diện nốt nhạc...",
        generating_midi: "Đang tạo tệp .mid...",
        completed: "Hoàn tất",
        failed: "Đã dừng",
      },
      localFootnote: "100% cục bộ trên trình duyệt · Không tải lên máy chủ",
      rightHeaderEmpty: "Xem trước MIDI & lịch sử gần đây",
      notesWord: "nốt",
      engineReady: "Bộ xử lý cục bộ đã sẵn sàng",
      downloadMid: "Tải xuống .mid",
      noConversionsTitle: "Chưa có bản chuyển đổi nào",
      noConversionsDesc:
        "Bản xem trước Piano Roll, trình phát MIDI và lịch sử gần đây sẽ hiển thị tại đây.",
      trySampleMidi: "Thử MIDI piano mẫu",
      recentLabel: "GẦN ĐÂY",
      tabSessionOnly: "Chỉ lưu tạm trong tab này",
      aiDisclaimer:
        "AI mã nguồn mở chạy trên trình duyệt · Độ chính xác thay đổi với bản phối phức tạp · Chỉ xử lý âm thanh bạn có quyền sử dụng.",
    },
    analysis: {
      analyzingStatus: "Đang phân tích âm thanh cục bộ trên trình duyệt...",
      reAnalyze: "Phân tích lại",
      startNewFile: "Tệp mới",
      dspSubtitle: "Phân tích DSP 100% cục bộ trên trình duyệt · Kết quả tức thì · Không tải lên",
      dspBadge: "DSP cục bộ",
      localNotice:
        "Mọi phân tích đều chạy cục bộ trên trình duyệt. Tệp âm thanh của bạn không bao giờ rời khỏi thiết bị.",
      copyChords: "Sao chép hợp âm",
      copied: "Đã sao chép!",
      exportChordsMid: "Xuất hợp âm .mid",
      trackAnalysisHeading: "Báo cáo phân tích bản nhạc",
      copyReport: "Sao chép báo cáo",
      speedLabel: "Tốc độ",
      semitonesLabel: "Dịch tông (nửa cung)",
      tapBeatHere: "Nhấn vào đây theo nhịp",
      resetLabel: "Đặt lại",
      notesInScalePrefix: "Các nốt trong âm giai:",
      scaleNotesHint:
        "Nốt màu cam là chủ âm. Dùng 7 nốt này để chạy solo, viết giai điệu hoặc đi bass.",
      compatibleKeysHeading: "Các tông hòa hợp để mix nhạc (Camelot)",
      chromagramHeading: "Phân bố năng lượng 12 cao độ (Chromagram)",
      confidence: {
        high: "Ước tính cục bộ · Tín hiệu rõ",
        medium: "Ước tính cục bộ · Tín hiệu vừa",
        low: "Ước tính cục bộ · Độ tin cậy thấp",
      },
      chordsCountSuffix: "đoạn hợp âm",
      nowPlaying: "Đang phát",
      selectedChord: "Hợp âm đang chọn",
      minorTriad: "Hợp âm ba thứ",
      majorTriad: "Hợp âm ba trưởng",
      hearChordPrefix: "Nghe hợp âm",
      hearChordSuffix: "bằng piano",
      pianoKeysLabel: "Phím đàn piano",
      nextChordLabel: "Hợp âm tiếp theo",
      endOfTrack: "Hết bài",
      transposeLabel: "Dịch tông",
      loopSegmentLabel: "Lặp lại đoạn",
      uniqueChordsLabel: "Hợp âm phát hiện:",
      clickChordHint: "Nhấn vào thẻ hợp âm bất kỳ để phát ngay từ đúng vị trí đó",
      keyShortLabel: "Tông",
      onLabel: "Bật",
      offLabel: "Tắt",
      specRelativeKey: "Giọng song song",
      specCamelotCode: "Mã Camelot",
      specSecondKey: "Tông gợi ý thứ 2",
      specRefPitch: "Cao độ chuẩn",
      specPreciseTempo: "Nhịp chính xác",
      specHalfDouble: "Nhịp nửa / gấp đôi",
      metronomeCheck: "Bật máy đếm nhịp",
      stopMetronome: "Dừng máy đếm nhịp",
      playClickPrefix: "Phát nhịp",
      playClickSuffix: "BPM",
      manualTapTempo: "Gõ nhịp thủ công (Tap)",
      tapThreeTimes: "Nhấn 3+ lần",
      durationLabel: "Thời lượng",
      tempoCardHeading: "NHỊP ĐỘ (BPM)",
      keyCardHeading: "TÔNG NHẠC (KEY)",
      modes: {
        bpm: {
          statusReady: "BỘ PHÂN TÍCH BPM & TÔNG CỤC BỘ · SẴN SÀNG",
          dropTitle: "Kéo thả MP3 hoặc WAV để xem báo cáo BPM và tông nhạc chính xác",
          ctaLabel: "Chọn âm thanh để đo BPM",
          sampleLabel: "Tải mẫu 100 BPM",
          notice:
            "Ước tính cục bộ trên trình duyệt · Bài hát nhịp tự do hoặc ít bộ gõ có thể cho kết quả nửa nhịp hoặc gấp đôi BPM.",
        },
        key: {
          statusReady: "BỘ PHÂN TÍCH TÔNG & BPM CỤC BỘ · SẴN SÀNG",
          dropTitle: "Kéo thả MP3 hoặc WAV để tìm tông nhạc, mã Camelot và âm giai",
          ctaLabel: "Chọn âm thanh để tìm tông",
          sampleLabel: "Tải mẫu Đô trưởng (C Major)",
          notice:
            "Ước tính cục bộ qua biểu đồ 12 nốt · Bài có chuyển tông, méo tiếng mạnh hoặc lệch chuẩn 440 Hz có thể xuất hiện nhiều ứng viên.",
        },
        chord: {
          statusReady: "BỘ NHẬN DIỆN HỢP ÂM CỤC BỘ · SẴN SÀNG",
          dropTitle: "Kéo thả MP3 hoặc WAV để bắt hợp âm trực tiếp kèm phím piano",
          ctaLabel: "Chọn âm thanh để bắt hợp âm",
          sampleLabel: "Tải mẫu C–Am–F–G",
          notice:
            "Ước tính cục bộ (hợp âm ba trưởng/thứ) · Bản phối dày, hợp âm 7/mở rộng hoặc vang nhiều có thể hiển thị gần đúng.",
        },
      },
    },
    midiPlayer: {
      statusReady: "BỘ TỔNG HỢP ÂM THANH CỤC BỘ · SẴN SÀNG",
      loadAnother: "Mở MIDI khác",
      dropTitle: "Kéo thả tệp .mid hoặc .midi để phát ngay và xem Piano Roll",
      dropSub: "Phát nhạc tức thì · Lưới nốt trực quan · Không cần cài DAW",
      pianoRollBadge: "Piano Roll",
      synthBadge: "Tổng hợp cục bộ",
      selectMidi: "Chọn tệp MIDI",
      loadSample: "Tải MIDI mẫu",
      localNotice:
        "Phát 100% cục bộ trên trình duyệt. Tệp MIDI của bạn không bao giờ được tải lên máy chủ.",
    },
    midiToMp3: {
      statusWorking: "ĐANG TỔNG HỢP ÂM THANH & MÃ HÓA MP3 CỤC BỘ...",
      statusReady: "BỘ TỔNG HỢP MIDI & MÃ HÓA MP3 CỤC BỘ · SẴN SÀNG",
      convertAnother: "Chuyển MIDI khác",
      dropTitle: "Kéo thả tệp .mid hoặc .midi để xuất sang MP3 và WAV",
      dropSub: "Tổng hợp & mã hóa 100% cục bộ trên trình duyệt · Không tải lên máy chủ",
      wavBadge: "→ WAV không nén",
      selectMidi: "Chọn tệp MIDI",
      loadSample: "Tải MIDI mẫu",
      localNotice:
        "Được tổng hợp và mã hóa cục bộ bằng tiếng piano tích hợp cùng LAME MP3. Không có tệp nào rời khỏi thiết bị.",
      renderingMsg:
        "Đang tổng hợp nốt nhạc trên trình duyệt và mã hóa MP3 128 kbps...",
      downloadMp3: "Tải xuống .mp3",
      downloadWav: "Tải xuống .wav (không nén)",
      resultFootnote:
        "Kết xuất cục bộ bằng tiếng piano gọn nhẹ. Để dùng nhạc cụ giao hưởng hoặc mix nhiều track, hãy mở tệp .mid trong DAW.",
    },
    midiToSheet: {
      statusReady: "BỘ HIỂN THỊ BẢN NHẠC CỤC BỘ (KHÓA SOL & FA) · SẴN SÀNG",
      loadAnother: "Mở MIDI khác",
      dropTitle: "Kéo thả tệp .mid hoặc .midi để xem bản nhạc khuông đôi piano",
      dropSub: "Khóa Sol & khóa Fa · In PDF sạch · Xuất MusicXML cho MuseScore",
      pdfBadge: "In PDF",
      selectMidi: "Chọn tệp MIDI",
      loadSample: "Tải bản nhạc mẫu",
      localNotice:
        "Kết xuất 100% cục bộ trên trình duyệt. Tệp MIDI của bạn không bao giờ được tải lên máy chủ.",
      listenWhileReading: "Nghe nhạc theo từng ô nhịp",
      downloadMusicXml: "Tải .musicxml",
      downloadSvg: "Tải .svg",
      printPdf: "In / Lưu PDF",
      resultFootnote:
        "Tự động tách tay phải và tay trái tại nốt Đô trung tâm (C4) theo lưới nốt móc đơn. Với bản phối phức tạp, hãy tinh chỉnh tệp .musicxml trong MuseScore.",
      sheetPreviewLabel: "XEM TRƯỚC BẢN NHẠC",
      measuresUnit: "ô nhịp",
      notesUnit: "nốt",
      clickMeasureHint: "Nhấn vào ô nhịp bất kỳ để phát từ đó",
      titlePlaceholder: "Đổi tiêu đề bản nhạc",
      staffLabel: "Khuông",
      staffGrand: "2 tay",
      staffTreble: "Khóa Sol",
      staffBass: "Khóa Fa",
      noteNamesLabel: "Tên nốt",
      noteNamesOff: "Tắt",
      transposeLabel: "Dịch tông",
      speedLabel: "Tốc độ",
    },
    tagEditor: {
      dropTitle: "Kéo thả tệp MP3 vào đây",
      dropSub: "Đọc thẻ ID3v2.3 / ID3v2.4 / ID3v1 cục bộ · Không tải lên máy chủ",
      chooseMp3: "Chọn tệp MP3",
      replaceBtn: "Đổi tệp",
      coverHeading: "Ảnh bìa album (APIC)",
      noCover: "Chưa có ảnh bìa",
      coverHint:
        "Gắn ảnh bìa vuông JPG hoặc PNG (khuyên dùng 500×500–1000×1000 px) vào phần đầu tệp MP3 mà không giảm chất lượng âm thanh.",
      changeCover: "Đổi ảnh bìa",
      uploadCover: "Chọn ảnh bìa",
      removeCover: "Xóa",
      metadataHeading: "Chỉnh sửa siêu dữ liệu ID3v2.3",
      resetBtn: "Khôi phục",
      clearAllBtn: "Xóa tất cả",
      loadToUnlock: "Mở tệp MP3 để bắt đầu chỉnh sửa",
      fieldTitle: "Tên bài hát (TIT2)",
      fieldArtist: "Ca sĩ / Nghệ sĩ (TPE1)",
      fieldAlbum: "Album (TALB)",
      fieldAlbumArtist: "Nghệ sĩ album (TPE2)",
      fieldYear: "Năm phát hành (TYER)",
      fieldTrack: "Số thứ tự bài (TRCK)",
      fieldGenre: "Thể loại (TCON)",
      genrePlaceholder: "Chọn hoặc nhập thể loại",
      fieldComment: "Ghi chú (COMM)",
      commentPlaceholder: "Ghi chú tùy chọn, BPM, tông nhạc hoặc tác giả",
      fieldOutputName: "Tên tệp xuất ra",
      losslessFooter: "ID3v2.3 không nén lại · Giữ nguyên chất lượng âm thanh · 100% cục bộ",
      saving: "Đang lưu...",
      saveDownload: "Lưu & tải .mp3",
      statusLoadedV2Prefix: "Đã đọc thẻ hiện có:",
      statusLoadedV1: "Đã đọc thẻ ID3v1 cũ (sẽ tự động nâng cấp lên ID3v2.3 khi lưu).",
      statusNoTags: "Chưa có thẻ ID3 — hãy điền thông tin mới bên dưới.",
      statusCoverUpdated: "Đã cập nhật ảnh bìa — nhấn Lưu để tải xuống tệp .mp3.",
      statusSavedPrefix: "Đã lưu:",
      statusSavedSuffix: "— giữ nguyên 100% chất lượng âm thanh gốc.",
      statusCleared: "Đã xóa toàn bộ trường — nhấn Lưu để tải tệp MP3 không có thẻ.",
      statusRestored: "Đã khôi phục thẻ gốc của tệp MP3.",
    },
  },

  th: {
    trustStrip: ["ฟรี 100%", "ไม่จำกัดครั้ง", "ไม่ต้องสมัครสมาชิก", "ประมวลผลบนเบราว์เซอร์"],
    header: {
      moreTools: "เครื่องมือเพิ่มเติม",
      allFreeTools: "เครื่องมือฟรีทั้งหมด",
      languageLabel: "ภาษา",
      about: "เกี่ยวกับเรา",
      contact: "ติดต่อ",
      toggleMenuAria: "เปิดเมนูนำทาง",
      selectLanguageAria: "เลือกภาษา",
      moreToolsAria: "เครื่องมือเสียงและ MIDI เพิ่มเติม",
      languagesAria: "ภาษาที่รองรับ",
    },
    footer: {
      tagline:
        "MP3toMIDI.cc — แปลง MP3 เป็น MIDI และชุดเครื่องมือเสียงฟรีบนเบราว์เซอร์ ประมวลผลในเครื่อง 100% ไม่อัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์",
      toolsHeading: "เครื่องมือฟรี",
      legalHeading: "ข้อมูลและข้อกำหนด",
      rightsPrefix: "สงวนลิขสิทธิ์ ติดต่อ:",
      trademarkNotice:
        "ชื่อผลิตภัณฑ์และเครื่องหมายการค้าที่กล่าวถึง (Spotify, GarageBand, FL Studio, Logic, Ableton ฯลฯ) เป็นทรัพย์สินของเจ้าของแต่ละรายและไม่ได้หมายถึงการเป็นพันธมิตร",
    },
    cookie: {
      message:
        "ไฟล์เสียงของคุณจะประมวลผลบนเบราว์เซอร์ของคุณเท่านั้น เราใช้คุกกี้วิเคราะห์ (Google Analytics 4, Microsoft Clarity) เพื่อพัฒนาคุณภาพเครื่องมือ",
      policyLink: "นโยบายคุกกี้",
      essentialOnly: "เฉพาะที่จำเป็น",
      accept: "ยอมรับ",
    },
    relatedTools: {
      kicker: "05 / เครื่องมือเสียงฟรีบนเบราว์เซอร์",
      heading: "เครื่องมือเสียงและ MIDI ฟรีครบวงจรบนเบราว์เซอร์",
      subtitle:
        "ทั้ง 10 เครื่องมือฟรี 100% ไม่ต้องสมัครสมาชิก และประมวลผลในเครื่องของคุณโดยตรง",
    },
    faq: {
      kicker: "06 / คำถามที่พบบ่อย",
      heading: "คำถามที่พบบ่อย (FAQ)",
      subtitle:
        "คำตอบชัดเจนเรื่องความเป็นส่วนตัว ความแม่นยำในการแกะโน้ต ไฟล์ที่รองรับ และลิขสิทธิ์",
    },
    finalCta: {
      heading: "เลิกเดาโน้ตเพลงด้วยหูเปล่าทีละตัว",
      body: "เปิดไฟล์ MP3 หรือ WAV บน MP3toMIDI.cc ตรวจสอบโน้ตบนเปียโนโรลและดาวน์โหลดไฟล์ .mid มาตรฐานได้ทันทีโดยไม่อัปโหลดไฟล์ขึ้นเซิร์ฟเวอร์",
      button: "แปลง MP3 เป็น MIDI ฟรี",
      footnote: "ประมวลผลบนเบราว์เซอร์ 100% · ไม่ต้องสมัครสมาชิก · ไฟล์ .mid มาตรฐาน",
    },
    workbench: {
      uploadAudio: "เลือกไฟล์เสียง",
      recordMic: "อัดเสียงจากไมค์",
      recordPrompt: "ฮัมทำนองหรือเล่นเครื่องดนตรีผ่านไมโครโฟนได้เลย",
      recordingPrefix: "กำลังอัด",
      stopRecording: "หยุดอัดเสียง",
      startRecording: "เริ่มอัดเสียง",
      dropPrompt: "ลากไฟล์เสียงมาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์",
      chooseAudioFile: "เลือกไฟล์เสียง",
      qualityLabel: "ความละเอียด",
      qualityNames: { clean: "สะอาด", balanced: "สมดุล", detailed: "ละเอียด" },
      convertToMidi: "แปลงเป็น MIDI",
      phases: {
        idle: "พร้อมใช้งาน",
        processing_audio: "กำลังถอดรหัสเสียง...",
        loading_model: "กำลังโหลดโมเดลในเครื่อง...",
        converting_notes: "กำลังแกะโน้ตเพลง...",
        generating_midi: "กำลังสร้างไฟล์ .mid...",
        completed: "เสร็จสิ้น",
        failed: "ไม่สำเร็จ",
      },
      localFootnote: "ประมวลผลบนเบราว์เซอร์ 100% · ไม่อัปโหลดขึ้นเซิร์ฟเวอร์",
      rightHeaderEmpty: "พรีวิว MIDI และประวัติล่าสุด",
      notesWord: "โน้ต",
      engineReady: "เอนจินในเครื่องพร้อมทำงาน",
      downloadMid: "ดาวน์โหลด .mid",
      noConversionsTitle: "ยังไม่มีประวัติการแปลง",
      noConversionsDesc:
        "เปียโนโรล ตัวเล่น MIDI และรายการแปลงล่าสุดจะแสดงที่นี่เมื่อแปลงเสร็จ",
      trySampleMidi: "ลองฟัง MIDI เปียโนตัวอย่าง",
      recentLabel: "ล่าสุด",
      tabSessionOnly: "เก็บชั่วคราวในแท็บนี้เท่านั้น",
      aiDisclaimer:
        "ใช้ AI โอเพนซอร์สบนเบราว์เซอร์ · ความแม่นยำขึ้นอยู่กับความซับซ้อนของมิกซ์ · โปรดใช้เฉพาะไฟล์เสียงที่คุณมีสิทธิ์ใช้งาน",
    },
    analysis: {
      analyzingStatus: "กำลังวิเคราะห์เสียงบนเบราว์เซอร์...",
      reAnalyze: "วิเคราะห์ใหม่",
      startNewFile: "เลือกไฟล์ใหม่",
      dspSubtitle: "วิเคราะห์ DSP บนเบราว์เซอร์ 100% · รู้ผลทันที · ไม่อัปโหลดไฟล์",
      dspBadge: "DSP ในเครื่อง",
      localNotice:
        "การวิเคราะห์ทั้งหมดทำงานบนเบราว์เซอร์ของคุณ ไฟล์เสียงจะไม่ถูกส่งออกจากอุปกรณ์",
      copyChords: "คัดลอกคอร์ด",
      copied: "คัดลอกแล้ว!",
      exportChordsMid: "ส่งออกคอร์ด .mid",
      trackAnalysisHeading: "รายงานการวิเคราะห์เพลง",
      copyReport: "คัดลอกรายงาน",
      speedLabel: "ความเร็ว",
      semitonesLabel: "เปลี่ยนคีย์ (ครึ่งเสียง)",
      tapBeatHere: "แตะที่นี่ตามจังหวะ",
      resetLabel: "รีเซ็ต",
      notesInScalePrefix: "โน้ตในสเกล:",
      scaleNotesHint:
        "โน้ตสีส้มคือโน้ตหลัก (Root) ใช้โน้ตทั้ง 7 ตัวนี้สำหรับโซโล่ เมโลดี้ และไลน์เบส",
      compatibleKeysHeading: "คีย์ที่มิกซ์เข้ากันได้ (Camelot)",
      chromagramHeading: "การกระจายพลังงาน 12 ระดับเสียง (Chromagram)",
      confidence: {
        high: "ประเมินในเครื่อง · สัญญาณชัดเจน",
        medium: "ประเมินในเครื่อง · สัญญาณปานกลาง",
        low: "ประเมินในเครื่อง · ความมั่นใจต่ำ",
      },
      chordsCountSuffix: "ช่วงคอร์ด",
      nowPlaying: "กำลังเล่น",
      selectedChord: "คอร์ดที่เลือก",
      minorTriad: "คอร์ดไมเนอร์ (3 เสียง)",
      majorTriad: "คอร์ดเมเจอร์ (3 เสียง)",
      hearChordPrefix: "ฟังเสียงคอร์ด",
      hearChordSuffix: "ด้วยเปียโน",
      pianoKeysLabel: "ลิ่มเปียโน",
      nextChordLabel: "คอร์ดถัดไป",
      endOfTrack: "จบเพลง",
      transposeLabel: "เปลี่ยนคีย์",
      loopSegmentLabel: "วนซ้ำท่อนนี้",
      uniqueChordsLabel: "คอร์ดที่พบ:",
      clickChordHint: "คลิกการ์ดคอร์ดใดก็ได้เพื่อเริ่มเล่นจากจุดนั้นทันที",
      keyShortLabel: "คีย์",
      onLabel: "เปิด",
      offLabel: "ปิด",
      specRelativeKey: "คีย์สัมพันธ์ (Relative)",
      specCamelotCode: "รหัส Camelot",
      specSecondKey: "คีย์รองที่เป็นไปได้",
      specRefPitch: "ระดับเสียงอ้างอิง",
      specPreciseTempo: "จังหวะละเอียด",
      specHalfDouble: "จังหวะครึ่ง / สองเท่า",
      metronomeCheck: "เปิดเมโทรนอม",
      stopMetronome: "หยุดเมโทรนอม",
      playClickPrefix: "เล่นเสียงคลิก",
      playClickSuffix: "BPM",
      manualTapTempo: "เคาะจังหวะเอง (Tap)",
      tapThreeTimes: "แตะ 3+ ครั้ง",
      durationLabel: "ความยาว",
      tempoCardHeading: "จังหวะ (BPM)",
      keyCardHeading: "คีย์เพลง (KEY)",
      modes: {
        bpm: {
          statusReady: "เอนจินวัด BPM และคีย์ในเครื่อง · พร้อมใช้งาน",
          dropTitle: "วางไฟล์ MP3 หรือ WAV เพื่อดูรายงาน BPM และคีย์เพลงอย่างละเอียด",
          ctaLabel: "เลือกไฟล์เสียงวัด BPM",
          sampleLabel: "โหลดตัวอย่าง 100 BPM",
          notice:
            "ประเมินบนเบราว์เซอร์ · เพลงที่จังหวะอิสระหรือไม่มีกลองชัดเจนอาจแสดงค่าครึ่งหนึ่งหรือสองเท่าของ BPM",
        },
        key: {
          statusReady: "เอนจินหาคีย์และ BPM ในเครื่อง · พร้อมใช้งาน",
          dropTitle: "วางไฟล์ MP3 หรือ WAV เพื่อหาคีย์เพลง รหัส Camelot และสเกล",
          ctaLabel: "เลือกไฟล์เสียงหาคีย์",
          sampleLabel: "โหลดตัวอย่าง C Major",
          notice:
            "ประเมินด้วย Chromagram 12 โน้ตในเครื่อง · เพลงที่มีการเปลี่ยนคีย์ เสียงแตกหนัก หรือจูนไม่ตรง 440 Hz อาจมีหลายตัวเลือก",
        },
        chord: {
          statusReady: "เอนจินแกะคอร์ดในเครื่อง · พร้อมใช้งาน",
          dropTitle: "วางไฟล์ MP3 หรือ WAV เพื่อแกะคอร์ดแบบเรียลไทม์พร้อมลิ่มเปียโน",
          ctaLabel: "เลือกไฟล์เสียงแกะคอร์ด",
          sampleLabel: "โหลดตัวอย่าง C–Am–F–G",
          notice:
            "ประเมินในเครื่อง (คอร์ดเมเจอร์และไมเนอร์) · มิกซ์ที่แน่น คอร์ดเซเว่น (7th) หรือรีเวิร์บหนาอาจแสดงคอร์ดโดยประมาณ",
        },
      },
    },
    midiPlayer: {
      statusReady: "ซินธิไซเซอร์บนเบราว์เซอร์ · พร้อมใช้งาน",
      loadAnother: "เปิด MIDI อื่น",
      dropTitle: "วางไฟล์ .mid หรือ .midi เพื่อเล่นทันทีและดูเปียโนโรล",
      dropSub: "เล่นเสียงทันที · ตารางโน้ตชัดเจน · ไม่ต้องติดตั้ง DAW",
      pianoRollBadge: "เปียโนโรล",
      synthBadge: "ซินธ์ในเครื่อง",
      selectMidi: "เลือกไฟล์ MIDI",
      loadSample: "โหลด MIDI ตัวอย่าง",
      localNotice:
        "เล่นเสียงบนเบราว์เซอร์ 100% ไฟล์ MIDI ของคุณจะไม่ถูกอัปโหลดขึ้นเซิร์ฟเวอร์",
    },
    midiToMp3: {
      statusWorking: "กำลังสังเคราะห์เสียงและเข้ารหัส MP3 ในเครื่อง...",
      statusReady: "ซินธิไซเซอร์ MIDI และตัวเข้ารหัส MP3 ในเครื่อง · พร้อมใช้งาน",
      convertAnother: "แปลง MIDI อื่น",
      dropTitle: "วางไฟล์ .mid หรือ .midi เพื่อแปลงเป็นไฟล์ MP3 และ WAV",
      dropSub: "สังเคราะห์เสียงและเข้ารหัสบนเบราว์เซอร์ 100% · ไม่อัปโหลดไฟล์",
      wavBadge: "→ WAV ไม่บีบอัด",
      selectMidi: "เลือกไฟล์ MIDI",
      loadSample: "โหลด MIDI ตัวอย่าง",
      localNotice:
        "สังเคราะห์เสียงเปียโนและเข้ารหัส LAME MP3 บนเบราว์เซอร์โดยตรง ไม่มีไฟล์ออกจากอุปกรณ์",
      renderingMsg:
        "กำลังสังเคราะห์โน้ตบนเบราว์เซอร์และเข้ารหัส MP3 128 kbps...",
      downloadMp3: "ดาวน์โหลด .mp3",
      downloadWav: "ดาวน์โหลด .wav (ไม่บีบอัด)",
      resultFootnote:
        "เรนเดอร์ในเครื่องด้วยซินธิไซเซอร์เปียโนน้ำหนักเบา หากต้องการเสียงออร์เคสตราหรือมิกซ์หลายแทร็ก ให้นำ .mid ไปเปิดใน DAW",
    },
    midiToSheet: {
      statusReady: "เอนจินโน้ตเพลงในเครื่อง (กุญแจซอลและฟา) · พร้อมใช้งาน",
      loadAnother: "เปิด MIDI อื่น",
      dropTitle: "วางไฟล์ .mid หรือ .midi เพื่อดูโน้ตเพลงเปียโนสองมือ",
      dropSub: "กุญแจซอลและฟา · พิมพ์ PDF สะอาด · ส่งออก MusicXML สำหรับ MuseScore",
      pdfBadge: "พิมพ์ PDF",
      selectMidi: "เลือกไฟล์ MIDI",
      loadSample: "โหลดโน้ตตัวอย่าง",
      localNotice:
        "เรนเดอร์บนเบราว์เซอร์ 100% ไฟล์ MIDI ของคุณจะไม่ถูกอัปโหลดขึ้นเซิร์ฟเวอร์",
      listenWhileReading: "ฟังเสียงตามโน้ตเพลง",
      downloadMusicXml: "ดาวน์โหลด .musicxml",
      downloadSvg: "ดาวน์โหลด .svg",
      printPdf: "พิมพ์ / บันทึก PDF",
      resultFootnote:
        "แยกมือขวาและมือซ้ายอัตโนมัติที่โดกลาง (C4) บนกริดเขบ็ตหนึ่งชั้น สำหรับเพลงที่ซับซ้อนสามารถส่งออก .musicxml ไปปรับแต่งใน MuseScore",
      sheetPreviewLabel: "พรีวิวโน้ตเพลง",
      measuresUnit: "ห้อง",
      notesUnit: "โน้ต",
      clickMeasureHint: "คลิกห้องเพลงใดก็ได้เพื่อเริ่มเล่นจากจุดนั้น",
      titlePlaceholder: "แก้ไขชื่อโน้ตเพลง",
      staffLabel: "บรรทัด",
      staffGrand: "สองมือ",
      staffTreble: "กุญแจซอล",
      staffBass: "กุญแจฟา",
      noteNamesLabel: "ชื่อโน้ต",
      noteNamesOff: "ปิด",
      transposeLabel: "เปลี่ยนคีย์",
      speedLabel: "ความเร็ว",
    },
    tagEditor: {
      dropTitle: "ลากไฟล์ MP3 มาวางที่นี่",
      dropSub: "อ่านแท็ก ID3v2.3 / ID3v2.4 / ID3v1 ในเครื่อง · ไม่อัปโหลดไฟล์",
      chooseMp3: "เลือกไฟล์ MP3",
      replaceBtn: "เปลี่ยนไฟล์",
      coverHeading: "ภาพปกอัลบั้ม (APIC)",
      noCover: "ไม่มีภาพปก",
      coverHint:
        "ใส่ภาพปกสี่เหลี่ยมจัตุรัส JPG หรือ PNG (แนะนำ 500×500–1000×1000 px) ลงในหัวไฟล์ MP3 โดยไม่ลดคุณภาพเสียง",
      changeCover: "เปลี่ยนภาพปก",
      uploadCover: "เลือกภาพปก",
      removeCover: "ลบออก",
      metadataHeading: "แก้ไขข้อมูลเมตา ID3v2.3",
      resetBtn: "คืนค่าเดิม",
      clearAllBtn: "ล้างทั้งหมด",
      loadToUnlock: "เปิดไฟล์ MP3 เพื่อเริ่มแก้ไข",
      fieldTitle: "ชื่อเพลง (TIT2)",
      fieldArtist: "ศิลปิน (TPE1)",
      fieldAlbum: "อัลบั้ม (TALB)",
      fieldAlbumArtist: "ศิลปินอัลบั้ม (TPE2)",
      fieldYear: "ปีที่เผยแพร่ (TYER)",
      fieldTrack: "ลำดับเพลง (TRCK)",
      fieldGenre: "แนวเพลง (TCON)",
      genrePlaceholder: "เลือกหรือพิมพ์แนวเพลง",
      fieldComment: "หมายเหตุ (COMM)",
      commentPlaceholder: "บันทึกเพิ่มเติม BPM คีย์เพลง หรือเครดิต",
      fieldOutputName: "ชื่อไฟล์ที่บันทึก",
      losslessFooter: "ID3v2.3 ไม่เข้ารหัสเสียงซ้ำ · คุณภาพเสียงเดิม 100% · ประมวลผลในเครื่อง",
      saving: "กำลังบันทึก...",
      saveDownload: "บันทึกและดาวน์โหลด .mp3",
      statusLoadedV2Prefix: "โหลดแท็กที่มีอยู่แล้ว:",
      statusLoadedV1: "โหลดแท็ก ID3v1 รุ่นเก่าแล้ว (จะอัปเกรดเป็น ID3v2.3 อัตโนมัติเมื่อบันทึก)",
      statusNoTags: "ไม่พบแท็ก ID3 เดิม — กรอกข้อมูลใหม่ด้านล่างได้เลย",
      statusCoverUpdated: "อัปเดตภาพปกแล้ว — กดบันทึกเพื่อดาวน์โหลดไฟล์ .mp3",
      statusSavedPrefix: "บันทึกแล้ว:",
      statusSavedSuffix: "— รักษาคุณภาพเสียงต้นฉบับ 100%",
      statusCleared: "ล้างข้อมูลทุกช่องแล้ว — กดบันทึกเพื่อดาวน์โหลด MP3 แบบไม่มีแท็ก",
      statusRestored: "คืนค่าแท็กต้นฉบับของไฟล์ MP3 เรียบร้อยแล้ว",
    },
  },
};

export function getUiCopy(locale: Locale): UiCopy {
  return UI_COPY[locale];
}
