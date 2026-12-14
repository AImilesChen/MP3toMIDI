# Stage 03 — MP3 to MIDI 在线工具站合规审查报告（V1.0）

- **对应产品**：MP3 to MIDI 在线工具站（MVP / 第一阶段，方案 A：纯免费，暂不上 `/pricing/` 与支付系统）
- **上游依据**：[MP3_to_MIDI_PRD_v1.0.md](./MP3_to_MIDI_PRD_v1.0.md)
- **核心铁律**：合规文档必须与网站**实际代码行为 100% 一致**，零空头支票；未上线的功能（如付费订阅、云端存储、Google AdSense/GA4）严禁提前写入正式法律页。
- **占位符说明**：文中所有 `[待确认]` 字段（品牌名、域名、运营主体、联系邮箱、适用法域等）在正式上线前必须替换为真实信息。

---

## 一、合规风险定级

| 维度 | 评估结论 | 说明 |
| :--- | :--- | :--- |
| **综合风险等级** | **低风险偏中（Low-to-Medium Risk）** | 介于“纯前端本地工具”与“含 AI/版权敏感素材工具”之间 |
| **低风险特征** | 无注册登录、无服务器端音频上传/存储、无支付与自动续费 | 第一阶段纯浏览器本地处理（Web Audio API + Web Worker + Basic Pitch） |
| **中风险关注点** | 1. **音乐版权**：用户可能上传受版权保护的商业歌曲<br>2. **AI 识别透明性与免责**：客户端模型转录存在错音/漏音，需遵守 EU AI Act 透明标识习惯<br>3. **开源许可**：模型权重、合成器、SoundFont 音色库商用合规<br>4. **后续广告/追踪切换点**：若后续接入 AdSense / GA4 / Clarity，将触发 Cookie Consent 与 GDPR 同意机制 | 必须在本阶段划清边界，避免文案、设计和开发踩雷 |

---

## 二、数据流图（MVP 实际数据流）

```text
[1. 音频核心处理链路 — 100% 浏览器本地，零上传]
用户选择本地 MP3/WAV 文件
   ↓ (File API / Web Audio API)
浏览器本地内存 (RAM) 解码 & 裁剪
   ↓ (Web Worker)
浏览器本地运行 Basic Pitch 模型推理 → 生成 MIDI 数据 / Piano Roll / BPM / Key
   ↓
浏览器本地合成试听 (Tone.js) & 导出 .mid 下载
   ↓
用户刷新或关闭标签页 → 内存对象释放，零服务器留存

[2. 网络请求链路 — 实际发生外发的数据]
用户浏览器
   ├── 静态页面与模型权重加载 ──→ Cloudflare Workers / CDN（产生常规 HTTP/安全日志：IP、UA、请求路径）
   ├── 匿名流量统计 ───────────→ Cloudflare Web Analytics（无 Cookie、不采集 PII、不记录文件名或音频内容）
   └── 主动联系/版权反馈 ──────→ 运营邮箱 [privacy@yourdomain.com]（仅用户主动发送时）

[3. 明确不发生的链路（MVP 阶段）]
× 不上传原始音频或生成的 MIDI 到业务服务器 / R2 / D1
× 不接入第三方付费 AI API
× 不接入 Stripe / PayPal / Creem 支付
× 不在事件埋点中记录音频文件名、音轨元数据或个人隐私内容
```

---

## 三、数据处理表（Privacy Policy 底稿）

> 以下表格仅涵盖 **MVP 实际发生的数据处理**。若后续上线 Google AdSense、GA4、Microsoft Clarity 或云端处理，上线前必须先更新本表和 `/privacy/`。

| 数据类型 | 采集/处理方式 | 用途 | GDPR 合法依据 (Lawful Basis) | 第三方处理方 | 具体保留期限 | 用户可否删除 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 用户选择的音频文件（MP3/WAV 等）及生成的 MIDI | 仅在用户浏览器本地内存（RAM）处理，**不上传服务器** | 音频解码、裁剪、音符转录、试听与下载 | 履行用户请求的服务（本地执行，不涉及服务端收集） | 无（不发送给任何第三方） | **0 秒（服务器不留存）**；浏览器端随页面刷新/关闭立即释放 | 用户关闭或刷新页面即刻清除 |
| HTTP 访问与边缘安全日志（IP 地址、User-Agent、时间戳、请求 URL） | Cloudflare 边缘节点自动处理 | 网站分发、DDoS 防护、防滥用与故障排查 | Legitimate Interest（网站安全与正常运行） | Cloudflare, Inc. | 按 Cloudflare 边缘日志策略保留（通常 **24–72 小时**，最长不超过 **30 天** `[待确认 Cloudflare 账户实际日志保留设置]`） | 属技术安全日志，到期自动轮转清除 |
| 匿名访问与基础事件统计（页面浏览、点击转换/下载等聚合计数） | Cloudflare Web Analytics（无 Cookie） | 衡量工具可用性、转换成功率与 SEO 流量表现 | Legitimate Interest（无个人身份识别的聚合产品分析） | Cloudflare, Inc. | 聚合统计数据最长保留 **6 个月**（不含个人可识别信息） | 无个人级记录可识别 |
| 用户主动联系/支持/版权投诉邮件（姓名、邮箱、消息内容） | 用户主动发送至联系邮箱 | 回复咨询、处理技术反馈或版权投诉 | Consent / Legitimate Interest（响应用户请求） | 邮件服务商（如 Cloudflare Email Routing + `[待确认目标邮箱服务商]`） | 问题解决后保留 **90 天**（涉及法律/版权争议的记录按法定要求保留最长 **2 年**） | 可随时发邮件至 `[privacy@yourdomain.com]` 请求提前删除 |

---

## 四、地域合规义务与必建页面清单

### 4.1 地域义务
- **目标市场**：初期主攻英语全球市场，默认适用 **GDPR（欧盟）**、**UK GDPR（英国）** 及 **CCPA/CPRA（美国加州）**。
- **Cookie Banner 判定（严禁空头支票）**：
  - **MVP 初期（仅用 Cloudflare Web Analytics + Cloudflare 必要安全技术 + 无广告）**：**不设置非必要 Cookie，不需要弹出 Cookie Banner，也不建空壳 `/cookie-policy`**，仅在 `/privacy/` 中如实说明“不使用广告或跨站追踪 Cookie”。
  - **未来接入广告（如 Google AdSense）或 GA4 / Clarity 时**：必须**同步**上线独立 `/cookie-policy` + 面向 EEA/UK 用户的真实可用 CMP（Consent Management Platform，如 Google Funding Choices / CookieYes），拒绝广告 Cookie 时脚本不得加载。

### 4.2 页面清单（MVP 阶段）

| 页面 / 元素 | 路由 | MVP 是否必建 | 说明 |
| :--- | :--- | :--- | :--- |
| Privacy Policy | `/privacy/` | **必建** | 包含完整 7 大模块，Footer 固定链接 |
| Terms of Service | `/terms/` | **必建** | 含 `"AS IS"`、音频版权责任、AI 转录版权安全表述、DMCA 联系方式 |
| Contact & Copyright Notice | `/contact/` | **必建** | 提供真实可收信的联系邮箱及版权/DMCA 反馈渠道 |
| 工具区隐私与版权短句 | 工具页首屏/上传区下方 | **必建** | 如：`Processed locally in your browser · Your audio is never uploaded to our servers.` |
| 结果区 AI 识别透明标识 | 转换结果区底部 | **必建** | 提示自动 AI 转录存在误差及原曲版权自负 |
| Refund Policy | `/refund/` | **暂不建** | 方案 A 无付费订阅，不放空壳页 |
| Cookie Policy & Banner | `/cookie-policy/` | **暂不建** | 待接入 AdSense / GA4 / Clarity 时同步上线 |

---

## 五、开源模型、代码库与音色许可证核查（PRD 13.4）

> 开源不等于无条件商用。以下为 PRD 候选核心组件的已核实许可状态及合规动作：

| 组件 | 已核实开源协议 | 商用许可 | 必须履行的合规义务 | 风险提示 |
| :--- | :--- | :--- | :--- | :--- |
| **Spotify Basic Pitch** (`spotify/basic-pitch` / `basic-pitch-ts`) | **Apache-2.0** | 允许商用 | 保留 Spotify AB 版权声明、Apache-2.0 许可证全文及修改说明（可在仓库 `THIRD_PARTY_LICENSES.txt` 或关于/声明页体现） | 禁止使用 Spotify 名称或 Logo 暗示官方合作或背书 |
| **Tone.js** (`Tonejs/Tone.js`) | **MIT** | 允许商用 | 保留原始 MIT 版权与许可声明 | 低风险 |
| **OpenSheetMusicDisplay (OSMD)**（阶段 C 五线谱） | **BSD-3-Clause**（核心开源版） | 允许商用 | 保留版权与 BSD-3-Clause 声明；**第 3 条明确禁止未经书面许可使用 PhonicScore 或贡献者名义宣传背书** | 注意区分免费核心版与付费的 `OSMD Extended` / Sponsor 扩展插件，勿误用付费版 |
| **MIDI 编码库**（如 `@tonejs/midi` 等） | `[开发选型时核实，多为 MIT]` | 待选型确认 | 选型时优先 MIT / Apache-2.0 / BSD | 严禁引入 GPL / AGPL 传染性库 |
| **SoundFont 音色文件**（用于 MIDI 试听 / MIDI to MP3） | **高风险待逐项核实** | 视具体音色包而定 | 上线前必须核实具体 `.sf2` / 采样包的商业再分发条款（优先 MIT / CC0 / CC-BY 并按要求署名） | 严禁使用 `CC-BY-NC`（非商用）、未知来源或受版权保护的商业采样音色 |

---

## 六、Privacy Policy 英文草稿（7 大必填模块）

> 部署路由：`/privacy/`。上线前请将所有 `[待确认: ...]` 替换为真实信息。

```markdown
# Privacy Policy

**Last Updated:** [待确认: EFFECTIVE_DATE, e.g., December 14, 2026]

Welcome to [待确认: BRAND_NAME] ("[待确认: DOMAIN]", "we", "our", or "us"). We are committed to protecting your privacy and being transparent about how our website works.

## 1. What We Collect

Our core audio-to-MIDI conversion tools run **locally inside your web browser**. We do **not** upload, transmit, or store your audio files or generated MIDI files on our servers.

We only process the following limited categories of information:
- **Standard Server & Security Logs:** When you load our web pages or model files, our infrastructure provider (Cloudflare) automatically processes technical request data, including your IP address, browser type (User-Agent), requested URL, and timestamp.
- **Cookie-Free Aggregated Analytics:** We use privacy-friendly, cookie-free analytics (Cloudflare Web Analytics) to measure aggregate page views, browser performance, and anonymous tool usage counts (such as conversion success or failure counts). We do **not** record your file names, audio contents, or personal identifiers in analytics events.
- **Communications You Send Us:** If you contact us via email, we collect your email address, name (if provided), and the contents of your message.

We do **not** require user registration, and we do **not** collect payment information during the current free version of the service.

## 2. Why We Collect It

We use the limited data above strictly for the following purposes:
- **Service Delivery & Security:** To deliver static web pages and open-source recognition models to your browser, prevent abuse/DDoS attacks, and troubleshoot technical errors.
- **Product Improvement:** To understand aggregate conversion success rates, browser compatibility, and page performance.
- **User Support & Legal Compliance:** To respond to your inquiries, bug reports, or copyright/legal notices.

## 3. Third-Party Services

We rely on the following third-party service providers to operate this website:
- **Cloudflare, Inc.** (Web hosting, CDN, security/DDoS protection, and cookie-free Cloudflare Web Analytics). Learn more at Cloudflare's Privacy Policy: https://www.cloudflare.com/privacypolicy/
- **Email Service Provider:** [待确认: EMAIL_PROVIDER, e.g., Cloudflare Email Routing + Gmail/Fastmail], used solely to receive and reply to messages you send to our support or privacy email addresses.

We do **not** use third-party advertising cookies, cross-site tracking pixels, or third-party cloud AI APIs to process your audio files in the current version of this website. If we introduce advertising partners or cloud-based processing in the future, we will update this Privacy Policy and obtain any required consent before enabling them.

## 4. Data Storage & Retention

- **Audio Files & Generated MIDI:** Stored for **0 seconds** on our servers (never uploaded). Data exists only in your browser's temporary memory (RAM) and is cleared when you refresh or close the browser tab.
- **Server & Security Logs:** Retained by Cloudflare for up to **[待确认: e.g., 72 hours / 30 days]** for security and operational diagnostics, then automatically purged.
- **Aggregated Analytics:** Retained in anonymized, aggregated form for up to **6 months**.
- **Support & Inquiry Emails:** Retained for **90 days** after your inquiry is resolved, or up to **2 years** if required to document a legal or copyright dispute.

## 5. Your Privacy Rights (GDPR & CCPA)

Depending on your location (including the European Economic Area, the United Kingdom, and California, USA), you may have the following rights regarding your personal data:
- **GDPR / UK GDPR Rights:** The right to access, rectify, or erase your personal data; the right to restrict or object to processing; and the right to data portability where applicable.
- **CCPA / CPRA Rights (California Residents):** The right to know what personal information is collected, the right to request deletion, and the right to opt out of the "sale" or "sharing" of personal information. **We do not sell or share your personal information for cross-context behavioral advertising.**

Because we do not collect accounts or upload your audio files, most personal data we hold is limited to emails you send us. To exercise any of these rights, email us at **[待确认: privacy@yourdomain.com]**. We will respond within **30 days**.

## 6. Children's Privacy

This website is intended for a general audience and is **not directed to children under the age of 13** (or under 16 in certain EEA jurisdictions). We do not knowingly collect personal information from children. If you believe a child has provided personal information to us via email, please contact us at **[待确认: privacy@yourdomain.com]** and we will promptly delete it.

## 7. Contact Us

If you have questions about this Privacy Policy or wish to exercise your privacy rights, please contact:
- **Operator:** [待确认: OPERATOR_OR_COMPANY_NAME]
- **Email:** [待确认: privacy@yourdomain.com]
- **Website:** [待确认: https://yourdomain.com/contact/]
```

---

## 七、Terms of Service 英文草稿

> 部署路由：`/terms/`。上线前请将所有 `[待确认: ...]` 替换为真实信息。

```markdown
# Terms of Service

**Last Updated:** [待确认: EFFECTIVE_DATE, e.g., December 14, 2026]

By accessing or using [待确认: BRAND_NAME] ("[待确认: DOMAIN]", the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Service.

## 1. Description of Service

[待确认: BRAND_NAME] provides free, browser-based audio analysis and conversion tools—including MP3 to MIDI, WAV to MIDI, audio trimming, MIDI playback, Piano Roll preview, and related music learning utilities. Audio conversion runs locally in your web browser using open-source software and machine learning models.

## 2. Acceptable Use & Restrictions

You agree not to:
- Use the Service for any unlawful purpose or in violation of any applicable local, national, or international law.
- Infringe upon the copyrights, trademarks, or other intellectual property rights of third parties.
- Attempt to disrupt, overload, scrape, reverse-engineer, or bypass technical limits or security protections of the Service.
- Misrepresent the Service as affiliated with, endorsed by, or officially operated by any third-party brand (including Spotify or The MIDI Association).

## 3. Audio Copyright & User Responsibility

You are solely responsible for the audio files you select and process through the Service. By using the Service, you represent and warrant that you own the necessary rights, licenses, or legal permissions (such as personal study or fair use where applicable) to process the source audio.

We do **not** host, distribute, or provide downloads of copyrighted commercial music, and we do **not** provide tools to download or rip audio from YouTube, Spotify, or other third-party streaming platforms.

If you believe any content hosted on our website infringes your copyright, please contact us at **[待确认: legal@yourdomain.com or privacy@yourdomain.com]** with details of the allegedly infringing material, and we will review and respond promptly.

## 4. AI Transcription Accuracy & Output Rights

Our tools use automated open-source audio transcription models. **Automated note, pitch, BPM, key, and chord recognition is approximate and may contain missed notes, wrong pitches, or timing errors**, particularly on complex multi-instrument or noisy recordings.

- You may use the generated MIDI files for personal or commercial purposes **subject to your rights in the original source audio** and applicable copyright law.
- **AI-transcribed or AI-generated output may not be eligible for copyright protection in all jurisdictions**, and converting a copyrighted recording into MIDI does **not** grant you rights to the underlying musical composition.

## 5. Disclaimer of Warranties ("AS IS")

THE SERVICE IS PROVIDED ON AN **"AS IS"** AND **"AS AVAILABLE"** BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, OR NON-INFRINGEMENT. WE DO NOT GUARANTEE THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPATIBLE WITH EVERY DEVICE OR BROWSER.

## 6. Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY LAW, [待确认: OPERATOR_OR_COMPANY_NAME] SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF DATA, PROFITS, OR REVENUE ARISING OUT OF OR RELATED TO YOUR USE OF THE SERVICE.

## 7. Changes & Termination

We reserve the right to modify, suspend, or discontinue any part of the Service at any time without prior notice. We may also update these Terms from time to time; continued use of the Service after updates constitutes acceptance of the revised Terms.

## 8. Governing Law

These Terms shall be governed by and construed in accordance with the laws of **[待确认: JURISDICTION, e.g., the State of Wyoming, USA]**, without regard to its conflict of law principles.

## 9. Contact

For questions regarding these Terms or copyright inquiries, please contact **[待确认: privacy@yourdomain.com]**.
```

---

## 八、AI 透明标识、品牌商标与广告红线自查

### 8.1 AI 识别透明标识与防滥用防线（面向本项目定制）
由于本项目是**本地音频转 MIDI**（不涉及开放式文生图/文生文 UGC），不需要接入 OpenAI Moderation API，但必须落地以下 3 条技术与交互防线：
1. **文件安全防线**：仅通过真实解码能力与文件头/大小/时长校验接受文件，不轻信文件扩展名；防止畸形文件导致标签页崩溃；转换完成或切换文件后主动释放 `AudioBuffer` / `ObjectURL`。
2. **版权红线**：严禁上线 YouTube/TikTok/Spotify 链接抓取下载；网站内置的公开示例音频必须使用 **CC0 / 公共领域 / 自录原创音频**。
3. **结果区 AI 透明标识（必放文案）**：
   > `Transcribed locally in your browser with open-source AI · Results may contain pitch or timing inaccuracies on complex mixes · Make sure you have the right to use the source audio.`

### 8.2 品牌与商标自查
- 域名与站名**不得包含** `Spotify`、`BasicPitch`、`Apple`、`Logic`、`Ableton`、`FLStudio`、`Yamaha` 等他人商标。
- 全站严禁使用 `official`、`approved`、`partner`、`certified`、`endorsed` 等误导词。
- 若后续制作对比页（如 `/vs/...`），**严禁使用竞品 Logo**，并在页脚加声明：`All product names and trademarks are the property of their respective owners. Use does not imply affiliation or endorsement.`

### 8.3 未来接入广告的合规闸门（现在先记死）
MVP 上线初期暂不接入广告时，无需 Cookie Banner；**一旦在阶段 D 申请并接入 Google AdSense 或其他广告联盟**，上线前必须同步完成：
1. 新增 `/cookie-policy/` 并部署面向 EEA/UK 的真实可用 CMP Cookie Banner；
2. 更新 `/privacy/` 第 1、3、4 节，如实披露 Google AdSense 及其广告 Cookie 留存周期；
3. 严守交互红线：广告位不得遮挡上传/转换/下载按钮，不得使用酷似“Upload / Convert / Download”的误导性样式。

---

## 九、4 大真实翻车红线对照检查

| 翻车红线 | 本项目锁定口径 |
| :--- | :--- |
| 1. 首页与 PP 留存天数打架 | 全站唯一口径：**音频文件 0 秒服务器留存（纯浏览器本地处理，关闭页面即清除）**。 |
| 2. 法律页写了 Cookie Banner 或设置链接，实际没做 | MVP 无非必要 Cookie，PP **明确写不设广告/追踪 Cookie**，不写空壳 Cookie Settings 链接。 |
| 3. 实际加载了 GA4 / Clarity，PP 没披露 | MVP 锁定仅用无 Cookie 的 **Cloudflare Web Analytics**；开发若新增任何第三方脚本，必须同步更新 PP。 |
| 4. 虚构媒体背书或虚标准确率 | 严禁出现 `As seen on...`、`99.9% Accuracy` 等未经实测验证的背书和数据。 |

---

## 十、上线前合规自查清单（Checklist）

- [ ] 已替换文中全部 `[待确认]` 字段（品牌名、域名、运营主体、真实可收信的 `privacy@` 邮箱、生效日期、适用法域）
- [ ] 已完成风险定级（Low-to-Medium）与数据处理表
- [ ] `/privacy/` 已包含全部 7 大模块、具体留存数字、所有真实第三方（Cloudflare + 邮件服务商）及真实可用邮箱
- [ ] `/terms/` 已包含 `"AS IS"` 免责、音频版权责任、AI 转录版权安全表述（无 `"You own all generated content"`）及版权反馈邮箱
- [ ] 开源依赖许可证已核查完毕（Basic Pitch Apache-2.0、Tone.js MIT、OSMD BSD-3-Clause、SoundFont 音色包商业许可已确认且已保留署名文件）
- [ ] 公开示例音频已确认为 CC0 / 公共领域 / 自录原创素材
- [ ] 工具页上传区已放本地隐私短句，结果区已放 AI 识别准确度与版权提示短句
- [ ] 全站无 `/pricing/` 空壳页、无 `/refund/` 空壳页、无空壳 Cookie Settings 链接、无虚构背书、无 `official` 误导词
- [ ] Footer 已链接 `/privacy/`、`/terms/`、`/contact/`

---

## 十一、给下游阶段的交接摘要

### 交给 Stage 04（文案写作）
- **定位口径**：`100% Free Online MP3 to MIDI Converter`，**不写价格、不写订阅、不写 Pro 套餐**（方案 A）。
- **核心卖点（可合规宣传）**：`Runs locally in your browser` / `No upload to servers` / `No sign-up required`。
- **严禁承诺的文案**：严禁写 `100% accurate`、`99% accuracy`、`studio-grade multi-track separation`、`You own full copyright to all outputs`、`official`、`download from YouTube`。
- **必带微文案**：上传区下方附本地隐私短句；结果区下方附 AI 转录精度提示与版权提醒；FAQ 必须包含“音频是否会上传服务器”“复杂完整歌曲为什么识别有误差”的诚实回答。

### 交给 Stage 05（页面设计）& Stage 06（前端开发）
- **导航栏**：去掉 `Pricing` 入口；Footer 必含 `Privacy Policy`（`/privacy/`）、`Terms of Service`（`/terms/`）、`Contact`（`/contact/`）。
- **统计与隐私一致**：仅接入 Cloudflare Web Analytics（无 Cookie）；所有自定义事件埋点（如 `upload_started`、`conversion_success`、`midi_download`）**严禁上报文件名、音频时长外的个人元数据或文件内容**。
- **许可证文件**：在代码仓库中保留 `THIRD_PARTY_LICENSES.txt`（收录 Basic Pitch Apache-2.0、Tone.js MIT、所选 MIDI 库及 SoundFont 音色包许可声明）。
