"use client";

import Link from "next/link";
import { LOCALE_META, LOCALES, localePath, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleContext";
import { getChromeUiCopy } from "@/i18n/chrome-ui";

const TOOL_LINKS: Array<{ href: string; label: Record<Locale, string> }> = [
  { href: "/", label: { en: "MP3 to MIDI", zh: "MP3 转 MIDI", "zh-TW": "MP3 轉 MIDI", fr: "MP3 en MIDI", de: "MP3 zu MIDI", es: "MP3 a MIDI", ja: "MP3→MIDI 変換", ko: "MP3→MIDI 변환", pt: "MP3 para MIDI", ru: "MP3 в MIDI", it: "MP3 in MIDI", id: "MP3 ke MIDI", vi: "MP3 sang MIDI", th: "MP3 เป็น MIDI", tr: "MP3'ten MIDI'ye" } },
  { href: "/wav-to-midi", label: { en: "WAV to MIDI", zh: "WAV 转 MIDI", "zh-TW": "WAV 轉 MIDI", fr: "WAV en MIDI", de: "WAV zu MIDI", es: "WAV a MIDI", ja: "WAV→MIDI 変換", ko: "WAV→MIDI 변환", pt: "WAV para MIDI", ru: "WAV в MIDI", it: "WAV in MIDI", id: "WAV ke MIDI", vi: "WAV sang MIDI", th: "WAV เป็น MIDI", tr: "WAV'dan MIDI'ye" } },
  { href: "/m4a-to-midi", label: { en: "M4A to MIDI", zh: "M4A 转 MIDI", "zh-TW": "M4A 轉 MIDI", fr: "M4A en MIDI", de: "M4A zu MIDI", es: "M4A a MIDI", ja: "M4A→MIDI 変換", ko: "M4A→MIDI 변환", pt: "M4A para MIDI", ru: "M4A в MIDI", it: "M4A in MIDI", id: "M4A ke MIDI", vi: "M4A sang MIDI", th: "M4A เป็น MIDI", tr: "M4A'dan MIDI'ye" } },
  { href: "/audio-to-midi", label: { en: "Audio to MIDI", zh: "音频转 MIDI", "zh-TW": "音訊轉 MIDI", fr: "Audio en MIDI", de: "Audio zu MIDI", es: "Audio a MIDI", ja: "音声→MIDI 変換", ko: "오디오→MIDI 변환", pt: "Áudio para MIDI", ru: "Аудио в MIDI", it: "Audio in MIDI", id: "Audio ke MIDI", vi: "Âm thanh sang MIDI", th: "ไฟล์เสียงเป็น MIDI", tr: "Sesten MIDI'ye" } },
  { href: "/midi-player", label: { en: "Online MIDI Player", zh: "在线 MIDI 播放器", "zh-TW": "線上 MIDI 播放器", fr: "Lecteur MIDI en ligne", de: "Online MIDI Player", es: "Reproductor MIDI", ja: "オンライン MIDI 再生", ko: "온라인 MIDI 플레이어", pt: "Player MIDI Online", ru: "Онлайн MIDI-плеер", it: "Lettore MIDI Online", id: "Pemutar MIDI Online", vi: "Trình phát MIDI Online", th: "ตัวเล่น MIDI ออนไลน์", tr: "Online MIDI Oynatıcı" } },
  { href: "/bpm-finder", label: { en: "BPM Finder", zh: "BPM 测速工具", "zh-TW": "BPM 測速工具", fr: "Détecteur de BPM", de: "BPM Finder", es: "Detector de BPM", ja: "BPM 測定ツール", ko: "BPM 측정기", pt: "Detector de BPM", ru: "Определитель BPM", it: "Rilevatore BPM", id: "Cek BPM Lagu", vi: "Đo BPM bài hát", th: "วัด BPM เพลง", tr: "BPM Bulucu" } },
  { href: "/key-finder", label: { en: "Key Finder", zh: "调性检测工具", "zh-TW": "調性偵測工具", fr: "Détecteur de tonalité", de: "Tonart-Finder", es: "Detector de tonalidad", ja: "キー判定ツール", ko: "조성(키) 찾기", pt: "Detector de Tom", ru: "Определитель тональности", it: "Rilevatore di tonalità", id: "Deteksi Kunci Nada", vi: "Tìm tông nhạc", th: "หาคีย์เพลง", tr: "Şarkı Tonu Bulucu" } },
  { href: "/chord-detector", label: { en: "Chord Detector", zh: "和弦检测工具", "zh-TW": "和弦偵測工具", fr: "Détecteur d'accords", de: "Akkord-Finder", es: "Detector de acordes", ja: "コード検出ツール", ko: "코드 감지기", pt: "Detector de Acordes", ru: "Определитель аккордов", it: "Rilevatore di accordi", id: "Deteksi Chord Lagu", vi: "Tìm hợp âm bài hát", th: "แกะคอร์ดเพลง", tr: "Akor Bulucu" } },
  { href: "/midi-to-mp3", label: { en: "MIDI to MP3", zh: "MIDI 转 MP3", "zh-TW": "MIDI 轉 MP3", fr: "MIDI en MP3", de: "MIDI zu MP3", es: "MIDI a MP3", ja: "MIDI→MP3 変換", ko: "MIDI→MP3 변환", pt: "MIDI para MP3", ru: "MIDI в MP3", it: "MIDI in MP3", id: "MIDI ke MP3", vi: "MIDI sang MP3", th: "MIDI เป็น MP3", tr: "MIDI'den MP3'e" } },
  { href: "/midi-to-sheet-music", label: { en: "MIDI to Sheet Music", zh: "MIDI 转五线谱", "zh-TW": "MIDI 轉五線譜", fr: "MIDI en partition", de: "MIDI zu Noten", es: "MIDI a partitura", ja: "MIDI→五線譜変換", ko: "MIDI→악보 변환", pt: "MIDI para Partitura", ru: "MIDI в ноты", it: "MIDI in Spartito", id: "MIDI ke Partitur", vi: "MIDI sang bản nhạc", th: "MIDI เป็นโน้ตเพลง", tr: "MIDI'den Notaya" } },
  { href: "/mp3-to-sheet-music", label: { en: "MP3 to Sheet Music", zh: "MP3 转五线谱", "zh-TW": "MP3 轉五線譜", fr: "MP3 en partition", de: "MP3 zu Noten", es: "MP3 a partitura", ja: "MP3→楽譜変換", ko: "MP3→악보 변환", pt: "MP3 para Partitura", ru: "MP3 в ноты", it: "MP3 in Spartito", id: "MP3 ke Partitur", vi: "MP3 sang bản nhạc", th: "MP3 เป็นโน้ตเพลง", tr: "MP3'ten Notaya" } },
  { href: "/piano-to-midi", label: { en: "Piano to MIDI", zh: "钢琴转 MIDI", "zh-TW": "鋼琴轉 MIDI", fr: "Piano en MIDI", de: "Klavier zu MIDI", es: "Piano a MIDI", ja: "ピアノ→MIDI 変換", ko: "피아노→MIDI 변환", pt: "Piano para MIDI", ru: "Пианино в MIDI", it: "Piano in MIDI", id: "Piano ke MIDI", vi: "Piano sang MIDI", th: "เปียโนเป็น MIDI", tr: "Piyanodan MIDI'ye" } },
  { href: "/vocal-to-midi", label: { en: "Vocal to MIDI", zh: "人声转 MIDI", "zh-TW": "人聲轉 MIDI", fr: "Voix en MIDI", de: "Gesang zu MIDI", es: "Voz a MIDI", ja: "ボーカル→MIDI 変換", ko: "보컬→MIDI 변환", pt: "Voz para MIDI", ru: "Вокал в MIDI", it: "Voce in MIDI", id: "Vokal ke MIDI", vi: "Giọng hát sang MIDI", th: "เสียงร้องเป็น MIDI", tr: "Vokalden MIDI'ye" } },
  { href: "/mp3-tag-editor", label: { en: "MP3 Tag Editor", zh: "MP3 标签编辑器", "zh-TW": "MP3 標籤編輯器", fr: "Éditeur de tags MP3", de: "MP3 Tag Editor", es: "Editor de etiquetas MP3", ja: "MP3 タグ編集", ko: "MP3 태그 편집기", pt: "Editor de Tags MP3", ru: "Редактор MP3-тегов", it: "Editor di tag MP3", id: "Editor Tag MP3", vi: "Sửa thẻ MP3", th: "แก้ไขแท็ก MP3", tr: "MP3 Etiket Düzenleyici" } },
];

const LEGAL_LINKS: Array<{ href: string; label: Record<Locale, string> }> = [
  { href: "/about", label: { en: "About", zh: "关于我们", "zh-TW": "關於我們", fr: "À propos", de: "Über uns", es: "Acerca de", ja: "サイトについて", ko: "사이트 소개", pt: "Sobre", ru: "О сайте", it: "Chi siamo", id: "Tentang", vi: "Giới thiệu", th: "เกี่ยวกับเรา", tr: "Hakkında" } },
  { href: "/privacy", label: { en: "Privacy Policy", zh: "隐私政策", "zh-TW": "隱私權政策", fr: "Confidentialité", de: "Datenschutz", es: "Privacidad", ja: "プライバシーポリシー", ko: "개인정보 처리방침", pt: "Privacidade", ru: "Конфиденциальность", it: "Privacy", id: "Kebijakan Privasi", vi: "Quyền riêng tư", th: "นโยบายความเป็นส่วนตัว", tr: "Gizlilik Politikası" } },
  { href: "/cookie-policy", label: { en: "Cookie Policy", zh: "Cookie 政策", "zh-TW": "Cookie 政策", fr: "Politique de cookies", de: "Cookie-Richtlinie", es: "Política de cookies", ja: "Cookie ポリシー", ko: "쿠키 정책", pt: "Política de Cookies", ru: "Политика cookie", it: "Cookie Policy", id: "Kebijakan Cookie", vi: "Chính sách Cookie", th: "นโยบายคุกกี้", tr: "Çerez Politikası" } },
  { href: "/terms", label: { en: "Terms of Service", zh: "服务条款", "zh-TW": "服務條款", fr: "Conditions d'utilisation", de: "Nutzungsbedingungen", es: "Términos de servicio", ja: "利用規約", ko: "이용약관", pt: "Termos de Uso", ru: "Условия использования", it: "Termini di servizio", id: "Ketentuan Layanan", vi: "Điều khoản sử dụng", th: "ข้อกำหนดการใช้งาน", tr: "Kullanım Koşulları" } },
  { href: "/contact", label: { en: "Contact & Copyright", zh: "联系与版权说明", "zh-TW": "聯絡與著作權聲明", fr: "Contact et droits d'auteur", de: "Kontakt & Urheberrecht", es: "Contacto y derechos", ja: "お問い合わせ・著作権", ko: "문의 및 저작권", pt: "Contato e Direitos", ru: "Контакты и права", it: "Contatti e copyright", id: "Kontak & Hak Cipta", vi: "Liên hệ & Bản quyền", th: "ติดต่อและลิขสิทธิ์", tr: "İletişim ve Telif Hakkı" } },
];

export function Footer() {
  const locale = useLocale();
  const ui = getChromeUiCopy(locale).footer;

  return (
    <footer className="border-t border-hairline bg-subtle py-12 text-sm text-ink-secondary">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href={localePath(locale, "/")}
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-ink"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="64" height="64" rx="14" fill="#141312" />
                <rect x="12" y="25" width="4" height="14" rx="2" fill="#FBF9F5" opacity="0.55" />
                <rect x="19" y="17" width="4" height="30" rx="2" fill="#FBF9F5" opacity="0.85" />
                <rect x="26" y="22" width="4" height="20" rx="2" fill="#FBF9F5" />
                <rect x="36" y="17" width="16" height="6" rx="3" fill="#D94E1F" />
                <rect x="40" y="29" width="12" height="6" rx="3" fill="#FBF9F5" />
                <rect x="36" y="41" width="16" height="6" rx="3" fill="#D94E1F" />
              </svg>
              <span>
                MP3toMIDI<span className="text-accent">.cc</span>
              </span>
            </Link>
            <p className="mt-3 max-w-[38ch] text-ink-secondary">{ui.tagline}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5 font-mono text-xs">
              {LOCALES.map((loc, idx) => (
                <span key={loc} className="inline-flex items-center gap-2.5">
                  {idx > 0 ? <span className="text-ink-muted">·</span> : null}
                  <Link
                    href={localePath(loc, "/")}
                    className={
                      loc === locale
                        ? "font-semibold text-accent-hover underline"
                        : "hover:text-ink"
                    }
                  >
                    {LOCALE_META[loc].label}
                  </Link>
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              {ui.toolsHeading}
            </h4>
            <ul className="space-y-1">
              {TOOL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              {ui.legalHeading}
            </h4>
            <ul className="space-y-1">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="inline-flex min-h-9 items-center hover:text-accent-hover hover:underline"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-1.5 border-t border-hairline pt-6 text-xs text-ink-muted">
          <p>
            © 2026 MP3toMIDI.cc. {ui.rightsPrefix}{" "}
            <a href="mailto:support@mp3tomidi.cc" className="underline hover:text-ink">
              support@mp3tomidi.cc
            </a>
          </p>
          <p>{ui.trademarkNotice}</p>
        </div>
      </div>
    </footer>
  );
}
