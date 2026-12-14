# Stage 05 — MP3toMIDI.cc 页面设计交付手册（HANDOFF.md）

- **产品 / 域名**：`MP3toMIDI.cc`（`https://mp3tomidi.cc`）
- **上游依据**：[MP3_to_MIDI_PRD_v1.0.md](../MP3_to_MIDI_PRD_v1.0.md) · [MP3_to_MIDI_Compliance_Review_v1.0.md](../MP3_to_MIDI_Compliance_Review_v1.0.md) · [MP3_to_MIDI_Copywriting_v1.0.md](../MP3_to_MIDI_Copywriting_v1.0.md)
- **交付原型**：[landing.html](./landing.html)（可直接双击在浏览器中预览桌面 + 移动端响应式效果与工作台双状态切换）

---

## 一、竞品视觉分析与反向差异化

| 竞品 | 主色与背景 | 布局与质感 | 我们的反向差异化决策 |
| :--- | :--- | :--- | :--- |
| **Spotify Basic Pitch Demo** | 纯黑 `#121212` + 霓虹绿 `#1ED760` | 极简暗色研发 Demo，偏技术展示 | 不做全暗黑绿，避免被误认为 Spotify 衍生页 |
| **Klangio** | 通用白底 + 高饱和紫/蓝渐变 | 典型 AI SaaS 营销页，收费卡片多 | **彻底放弃紫蓝渐变与通用白灰 SaaS 模板**（覆盖原 PRD 中临时建议的 `#635BFF` 紫色） |
| **AnyConv** | 冷白 `#F9F9F9` + 传统企业蓝 | 拥挤的纯工具表单 + 密集 SEO 链接云 | 保留首屏直达工具的高效率，但用高质感**乐器/乐谱级排版与留白**建立 50ms 信任感 |

---

## 二、3 个视觉方向对比与最终选型

| 方向 | 视觉方案 | 评估结论 |
| :--- | :--- | :--- |
| **方向 A（纯暗色 DAW 感）** | 深灰黑底 `#0F0E0D` + 琥珀橙 `#D94E1F` | 容易显得像复杂专业 DAW，与“面向普通音乐学习者”的轻量定位略有距离，且接近 Basic Pitch 暗色感 |
| **方向 B（纯浅色文档感）** | 纯白底 `#FFFFFF` + 深蓝 `#1D4ED8` | 过于像普通文件转换站（AnyConv），Piano Roll 在浅底上对比度与音乐质感偏弱 |
| **方向 C（最终选定：暖象牙纸面 + 乌木琴键工作台混合）** | **暖象牙纸背景 `#FBF9F5` + 乌木深色工具工作台 `#141312` + 演播室朱砂橙主 CTA `#D94E1F`** | **唯一胜出**：既像乐谱纸张般亲切易读，又让首屏核心工具工作台与 Piano Roll 呈现高对比专业乐器质感；全网竞品无撞色，完全摆脱 AI 模板味 |

---

## 三、反 AI 味约束表与 Design Tokens

### 3.1 调性与禁用清单
- **选定调性**：`Minimal`（带有物理乐器/乐谱触感的 Studio Editorial 极简风）
- **明确禁用**：
  - 禁用 `Inter` / `Roboto` / `Arial`
  - 禁用紫蓝渐变、`#635BFF`、Tailwind 默认冷灰白灰交替 Section
  - 禁用居中对称 3 列 Feature 卡片
  - 禁用任何 Emoji（⚡✨🎵🔥）做图标
  - 禁用 `lh3.googleusercontent.com` 外链占位图、`href="#"` 死链、虚构评价与媒体 Logo

### 3.2 4 色系统（精确 HEX + WCAG 2.1 对比度核验）

| 角色 | Token | HEX | 用途 | 对比度核验 |
| :--- | :--- | :--- | :--- | :--- |
| **背景色** | `--bg-paper` | `#FBF9F5` | 全站主背景（卡片 `#FFFFFF`，细边 `#E7E2D8`） | — |
| **主色** | `--ink-primary` | `#141312` | 主标题、乌木工作台背景、导航强调 | `17.6:1` on `#FBF9F5` (AAA) |
| **强调色** | `--accent` | `#D94E1F` | 主 CTA 按钮、品牌 `.cc`、Piano Roll 音符高亮（Hover `#B83E15`） | `4.65:1` with `#FFFFFF` (AA) |
| **次级文字色** | `--ink-secondary` | `#57534E` | 正文段落、卡片描述、副标题 | `7.1:1` on `#FBF9F5` (AAA) |

*功能辅助色*：成功/本地就绪 `#15803D`（背景 `#ECFDF5`），局限/警告 `#B45309`（背景 `#FFFBEB`），错误 `#B91C1C`。

### 3.3 字体系统（Google Fonts）
- **Display（标题 / 按钮 / 品牌）**：`Space Grotesk`（500 / 600 / 700），`letter-spacing: -0.025em`
- **Body（正文 / FAQ / 卡片）**：`Plus Jakarta Sans`（400 / 500 / 600 / 700）
- **Technical Mono（时间码 / 步骤号 / 状态栏 / 文件名）**：`JetBrains Mono`（400 / 500 / 600）

### 3.4 Tailwind v4 / CSS Token 映射（Stage 06 直接粘贴）
```css
@theme {
  --color-paper: #FBF9F5;
  --color-surface: #FFFFFF;
  --color-subtle: #F3EFE7;
  --color-hairline: #E7E2D8;
  --color-ink: #141312;
  --color-ink-secondary: #57534E;
  --color-ink-muted: #78716C;
  --color-accent: #D94E1F;
  --color-accent-hover: #B83E15;
  --color-studio: #141312;
  --color-studio-panel: #1E1C1A;
  --color-studio-border: #2E2B28;
  --font-display: "Space Grotesk", system-ui, sans-serif;
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
```

---

## 四、布局结构与交互规格

1. **首屏（Tool-First 居中宽幅工具台布局）**：
   - 上方紧凑标题区（居中 `max-width: 760px`）：短痛点标签 + H1 + 1 句核心说明 + 3 项降摩擦短句（移除多余重复按钮，视觉焦点唯一）。
   - 正下方宽幅**乌木工作台（Ebony Studio Workbench，`max-width: 980px`）**：一屏内完整呈现拖拽上传区 + `Choose Audio File` 主按钮 + 本地隐私短句；切换或转换后提供超宽横向视野展示 Audio Trimmer 波形、Piano Roll 音符网格、MIDI 播放器与 `Download .mid` 主按钮。
2. **Features（Asymmetric Bento Grid）**：
   - 采用 6 列网格：第一行 `4 列深色焦点卡（本地隐私处理） + 2 列浅色卡（音频裁剪）`；第二行 `2 + 2 + 2` 展示 MIDI Player、Piano Roll、`.mid` 导出，彻底打破传统对称 3 列模板。
3. **FAQ（现代原生 `<details>` 手风琴）**：
   - 遵循 Modern Web Guidance：使用语义化 `<details>` + `<summary>`（不在 `<summary>` 内嵌套 `<h3>`，保留非互斥展开以便用户对照阅读），默认展开第 1 条，并附带 `::details-content` + `interpolate-size` 渐进增强动画与 `prefers-reduced-motion` 尊重。
4. **3 处高对比 CTA 分布**：
   - 首屏（Hero 主按钮 + 工作台内选择/下载按钮）
   - 顶部导航栏（`Convert Free`）
   - 页面底部（深色 `Final CTA` 横幅 + 朱砂橙按钮）
5. **移动端规范（`<= 720px`）**：
   - 全部网格自动折为单列；顶部导航收起为 `44×44px` 汉堡菜单；主 CTA 按钮全宽显示；Piano Roll 支持内部横向滚动且全页 `overflow-x: clip` 零整体溢出。

---

## 五、品牌素材清单（`design-handoff/assets/`）

| 文件 | 规格与用途 | Stage 06 前端落位 |
| :--- | :--- | :--- |
| [icon.svg](./assets/icon.svg) | `64×64` 几何声波→MIDI 音符矢量标（16px 清晰可辨） | `app/icon.svg`（Favicon）+ 导航栏 Logo 图标 |
| [logo-horizontal.svg](./assets/logo-horizontal.svg) | `260×56` 水平品牌组合标 | 导航栏 / 文档 / 社媒 |
| [logo-stacked.svg](./assets/logo-stacked.svg) | `180×124` 垂直品牌组合标 | 分享页 / 邮件签名 |
| [og-image.svg](./assets/og-image.svg) | `1200×630` OpenGraph / Twitter Card 主视觉 | Stage 06 导出为 `public/og-image.png`（1200×630）供微信/X/Discord 抓取，同时用 `icon.svg` 导出 `favicon.ico`、`icon.png (192×192)`、`apple-icon.png (180×180)` |

---

## 六、Stage 05 交付前自查清单

- [x] 已完成 3 家竞品视觉分析并制定反向差异化配色与字体
- [x] 零 `Inter/Roboto/Arial`、零紫蓝渐变、零 Emoji 图标、零对称 3 列 AI 模板味
- [x] 全页 100% 使用 Stage 04 定稿英文文案，无擅自篡改标题或 FAQ
- [x] 方案 A 落地：无 `Pricing` 导航与空壳价目表；仅展示 MVP 实际存在的工具链接
- [x] 已清理全部占位外链与 `href="#"`，补全 Favicon / OG / Twitter Card Meta
- [x] 已生成全套零版权风险纯手写矢量 SVG 品牌素材
- [x] 移动端 `<= 720px` 单列堆叠、触控区 `>= 44×44px`、零横向溢出

---

## 七、给 Stage 06（前端开发）的交接指引

1. **直接复用**：以 [landing.html](./landing.html) 的语义结构、CSS Token 与英文文案为基准，拆分为 Next.js App Router 组件（`Header`、`HeroWorkbench`、`HowItWorks`、`UseCases`、`FeaturesBento`、`HonestProof`、`RelatedTools`、`FaqAccordion`、`FinalCta`、`Footer`）。
2. **技术验证优先（PRD 阶段 A）**：优先在 `HeroWorkbench` 中接入真实 Web Audio API 解码/裁剪 + Web Worker 运行 `@spotify/basic-pitch` + `Tone.js` 试听 + `.mid` 导出，确保真实转换跑通后再铺开 `/wav-to-midi/`、`/audio-to-midi/`、`/midi-player/` 子页。
3. **合规落地**：同步创建 `/privacy/`、`/terms/`、`/contact/` 页面（直接填入 `MP3_to_MIDI_Compliance_Review_v1.0.md` 英文草稿并替换剩余 `[待确认]` 字段）。
4. **上线前体检**：前端完成后，按手册流水线运行 `crap-web-design`（排版视觉审计）和 `site-qa-acceptance`（桌面 1280 + 移动 375 全量 QA）。
