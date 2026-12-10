"use client";
/* v2 demo home (2026-11-30, noindex). New chapters are built in the live site's own stage pattern (see StepsV3):
 * a compact list on one side (one open line, a small chip on the right), a large rounded stage on the other with a
 * softened real scene and the device standing in front of it, advancing every 6 s with a progress pill inside the stage.
 * Every screen is a real Flexlore screenshot (public/v2); each stage photo is the same kind of place as its screen. */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { useLocale } from "../i18n/LocaleProvider";
import { HOME2 } from "../i18n/home2";
import { Device } from "../AppScreens";
import { Ch, H2 } from "../v3/Home";
import { rise } from "../v3/Top";
import { EASE } from "../ui/Reveal";
import { ArrowRight, Browser, ChartBar, ChatCircle, Check, DeviceMobile, DeviceTablet, Eye, FilePdf, Lightning, ListChecks, Monitor, Pause, PencilSimple, Play, PlugsConnected, QrCode, Scissors, Translate, UsersThree } from "../ui/icons";
import Link from "../i18n/Link";
import { Shot } from "./Shot";

type Lang = "en" | "tr";
const glass = "rounded-[16px] bg-[rgb(24_24_24/0.62)]";
const UI = { en: { play: "Play", pause: "Pause" }, tr: { play: "Oynat", pause: "Duraklat" } };

/** One row of a stage section: title, the line that opens, the chip over the stage, the small label on the right. */
type Row = { h: string; p: string; chip: string; tag: string; mark?: React.ReactNode };

function StagePhoto({ n }: { n: string }) {
  return (<picture><source type="image/avif" srcSet={`/photos/${n}-800.avif 800w, /photos/${n}-1600.avif 1600w`} sizes="(min-width:1024px) 55vw, 100vw" />
    <img src={`/photos/${n}-1600.webp`} srcSet={`/photos/${n}-800.webp 800w, /photos/${n}-1600.webp 1600w`} sizes="(min-width:1024px) 55vw, 100vw" alt="" decoding="async" loading="lazy"
      style={{ objectPosition: "60% 40%" }} className="absolute inset-0 h-full w-full scale-[1.06] object-cover blur-[6px]" /></picture>);
}
/** The phone as the live section stands it: sized by the stage height, whole inside the frame. */
const Phone = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="absolute left-1/2 top-[52%] h-[76%] -translate-x-1/2 -translate-y-1/2 rounded-[13%/6%] shadow-[0_50px_80px_-30px_rgb(0_0_0/0.8),0_18px_36px_-18px_rgb(0_0_0/0.55)] md:top-[48%] md:h-[80%]" style={{ aspectRatio: "440 / 956" }} dir="ltr">
    <Device max label={label}>{children}</Device></div>);
/** The shared stage section: heading, then the list beside the stage, advancing every 6 s while it is on screen. */
function StageSection({ id, n, k, h, h2, rows, stages, device, note }: { id: string; n: string; k: string; h: string; h2: string; rows: Row[];
  stages: readonly string[]; device: (i: number) => React.ReactNode; note?: string }) {
  const { lang } = useLocale(); const ui = UI[lang]; const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null); const on = useInView(ref, { amount: 0.35 }); const near = useInView(ref, { margin: "300px 0px", once: true });
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false); const run = on && !paused && !reduce;
  useEffect(() => { if (!run) return; const t = window.setTimeout(() => setI((x) => (x + 1) % rows.length), 6000); return () => window.clearTimeout(t); }, [run, i, rows.length]);
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="section-y pt-0">
      <div className="container-x">
        <Ch n={n}>{k}</Ch><H2 id={`${id}-h`} a={h} b={h2} className="max-w-[30ch]" />
        <div ref={ref} className="mt-8 grid gap-5 md:mt-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <m.div {...rise(reduce)} className="dark card-pro relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#171717] sm:aspect-[16/11] lg:order-last lg:col-span-7 lg:aspect-auto lg:h-[600px]">
            <AnimatePresence initial={false}>
              <m.div key={stages[i]} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}>
                {near && <div className={`absolute inset-0 ${reduce ? "" : "stage-zoom"}`}><StagePhoto n={stages[i]} /></div>}
              </m.div>
            </AnimatePresence>
            <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_55%,rgb(16_16_16/0.05)_0%,rgb(16_16_16/0.55)_100%)]" />
            {!reduce && <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? ui.play : ui.pause} className="absolute end-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-[rgb(24_24_24/0.7)] text-white/80 transition-colors hover:text-white md:end-5 md:top-5">{paused ? <Play size={15} weight="fill" aria-hidden="true" /> : <Pause size={15} weight="fill" aria-hidden="true" />}</button>}
            {near ? <AnimatePresence initial={false}><m.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.45 }}>{device(i)}</m.div></AnimatePresence> : null}
            <div aria-hidden="true" className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[rgb(17_17_17/0.55)] px-3 py-2.5 ring-1 ring-white/10 backdrop-blur-md md:bottom-5">
              {rows.map((_, x) => <span key={x} className="h-[3px] w-7 overflow-hidden rounded-full bg-white/20 md:w-10">
                <span key={`${i}-${run}`} className="block h-full origin-left rounded-full bg-white/80 rtl:origin-right" style={x < i ? { transform: "none" } : x === i ? (run ? { animation: "barfill 6s linear both" } : { transform: "none" }) : { transform: "scaleX(0)" }} /></span>)}
            </div>
          </m.div>
          {/* The rows, as the live "how it works" list: quiet rows on a rail, the open one lifts onto a card. */}
          <div className="flex min-w-0 flex-col lg:col-span-5">
            <ol className="relative flex flex-col gap-1 before:absolute before:bottom-6 before:start-[27px] before:top-6 before:w-px before:bg-line md:before:start-[31px]" role="tablist" aria-label={k}>
              {rows.map((r, x) => { const act = i === x; const done = x < i; return (
                <li key={r.h}>
                  <button type="button" role="tab" aria-selected={act} onClick={() => setI(x)} onFocus={() => setI(x)}
                    className={`group relative w-full overflow-hidden rounded-[18px] px-4 py-3 text-start transition-colors duration-300 md:px-5 md:py-3.5 ${act ? "bg-[var(--card)]" : "hover:bg-white/[.03]"}`}>
                    <span className="flex items-center gap-3">
                      {r.mark ? <span className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center overflow-hidden rounded-full bg-bg ring-1 transition-opacity duration-300 ${act ? "ring-ink" : "opacity-60 ring-line"}`}>{r.mark}</span>
                        : <span className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-semibold tabular-nums ring-1 transition-colors duration-300 ${act ? "bg-ink text-bg ring-ink" : done ? "bg-bg text-ink-muted ring-line-strong" : "bg-bg text-ink-faint ring-line"}`}>{done ? <Check size={12} aria-hidden="true" /> : x + 1}</span>}
                      <span className={`min-w-0 flex-1 text-[17px] font-medium leading-snug tracking-[-0.02em] transition-colors duration-300 md:text-[18px] ${act ? "text-ink" : done ? "text-ink-muted" : "text-ink-faint group-hover:text-ink-muted"}`}>{r.h}</span>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12.5px] font-medium transition-colors duration-300 ${act ? "bg-white/[.08] text-ink-muted" : "text-ink-faint"}`}>{r.tag}</span>
                    </span>
                    <span aria-hidden={!act} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${act ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <span className="overflow-hidden"><span className="grid ps-9 pt-1.5 text-[16px] leading-[1.6] text-ink-muted">
                        {rows.map((o, j) => <span key={j} aria-hidden={j !== x} className={`[grid-area:1/1] ${j === x ? "" : "invisible"}`}>{o.p}</span>)}</span></span>
                    </span>
                  </button>
                </li>); })}
            </ol>
            {note && <p className="mt-5 ps-4 text-[13px] leading-[1.5] text-ink-faint md:ps-5">{note}</p>}
          </div>
        </div>
      </div>
    </section>);
}

/* ---------- QR labels ----------
 * Truth (2026-11-30, app 2.0.1 + backend): every training has its own QR code (made when the manager opens the QR screen,
 * printed as a PDF label that keeps working when the steps change); scanning opens the steps in the person's language;
 * checkpoints are picked by the manager per step (no AI suggestion exists). AI writes the steps behind the code. */
const QR = {
  en: { k: "QR labels", h: "Stick it on the machine.", h2: "Scan to learn.", note: "You choose the checkpoints.",
    rows: [["The code is ready", "Every training has its own label.", "Print the label"],
      ["Scan, watch, do", "The steps open in their own language.", "Scanned at the machine"],
      ["Checkpoints", "The next step opens only on site.", "Done on site"]] },
  tr: { k: "QR etiketleri", h: "Makineye yapıştırın.", h2: "Okutan öğrensin.", note: "Kontrol noktalarını siz seçersiniz.",
    rows: [["Kod hazır", "Her eğitimin kendi etiketi var.", "Etiketi yazdırın"],
      ["Okut, izle, yap", "Adımlar kendi dilinde açılır.", "Makinede okutuldu"],
      ["Kontrol noktaları", "Sonraki adım ancak yerinde açılır.", "Yerinde yapıldı"]] },
} satisfies Record<Lang, { k: string; h: string; h2: string; note: string; rows: [string, string, string][] }>;
const QR_SHOT = ["qr", "ppe", "qr"] as const; const QR_ROLE = [0, 1, 0] as const;
export function QrV2() {
  const { lang, locale } = useLocale(); const c = QR[lang]; const roles = HOME2[locale].roles;
  return <StageSection id="qr" n="07" k={c.k} h={c.h} h2={c.h2} note={c.note} stages={["stage-uretim", "how-uretim", "stage-uretim"]}
    rows={c.rows.map(([h, p, chip], x) => ({ h, p, chip, tag: roles[QR_ROLE[x]] }))}
    device={(i) => <Phone label={c.rows[i][0]}><Shot name={`${QR_SHOT[i]}-${lang}`} eager /></Phone>} />;
}

/* ---------- Every language: the same housekeeping step, captioned in three languages ----------
 * The screens are the same step of "Make the bed" with the app's auto-translated captions (store set, real UI). */
const LANG = {
  en: { k: "Every language", h: "One standard.", h2: "Every language.", note: "Translated automatically.", auto: "auto-translated" },
  tr: { k: "Her dil", h: "Tek standart.", h2: "Her dilde.", note: "Çeviri otomatik.", auto: "otomatik çeviri" },
};
/* One phone plays the step (the hotel clip; phones get the still) while its subtitle turns through the app's languages;
 * the list beside it lights the one on screen. The lines are the sample step's real translations. */
const LANG_ROWS: { flag: string; name: string; line: string }[] = [
  { flag: "tr", name: "Türkçe", line: "Nevresimin köşesini katlayıp şilteye sıkıca yerleştirin." },
  { flag: "us", name: "English", line: "Fold the duvet corner and tuck it in." },
  { flag: "es", name: "Español", line: "Dobla la esquina del edredón y métela bien." },
  { flag: "de", name: "Deutsch", line: "Falte die Ecke der Bettdecke und steck sie gut fest." },
  { flag: "fr", name: "Français", line: "Pliez le coin de la couette et bordez-la bien." },
];
export function LangV2() {
  const { lang } = useLocale(); const c = LANG[lang]; const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null); const on = useInView(box, { amount: 0.4 }); const [k, setK] = useState(0); const [wide, setWide] = useState(false);
  useEffect(() => { setWide(matchMedia("(min-width: 768px)").matches); }, []);
  useEffect(() => { if (reduce || !on) return; const id = window.setInterval(() => setK((x) => (x + 1) % LANG_ROWS.length), 2600); return () => window.clearInterval(id); }, [reduce, on]);
  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => { const v = vid.current; if (!v) return; if (on) v.play().catch(() => {}); else v.pause(); }, [on]);
  const r = LANG_ROWS[k];
  return (
    <section id="languages" aria-labelledby="languages-h" className="section-y pt-0">
      <div className="container-x">
        <Ch n="08">{c.k}</Ch><H2 id="languages-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <div ref={box} className="mt-10 grid items-center gap-10 sm:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* The phone, playing the step with its subtitle. */}
          <div className="relative mx-auto aspect-[440/956] w-[62%] max-w-[270px] md:w-full" dir="ltr">
            <Device max label={r.name}><div className="absolute inset-0 bg-[#0e0e0e]">
              <img src="/video/hotel2.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
              {wide && !reduce && <video ref={vid} src="/video/hotel2.mp4" muted loop playsInline preload="none" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />}
              <span className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(to_top,rgb(0_0_0/0.85),transparent)]" />
              <span className="absolute left-[6%] top-[9%] rounded-full bg-[rgb(0_0_0/0.45)] px-[3.5cqw] py-[1.2cqw] text-[4cqw] font-medium text-white/90 backdrop-blur">3/5</span>
              <div className="absolute inset-x-[7%] bottom-[9%]" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <m.p key={k} className="text-[6cqw] font-medium leading-[1.3] text-white" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>{r.line}</m.p>
                </AnimatePresence>
              </div>
            </div></Device>
          </div>
          {/* The languages, the one on screen lit. */}
          <div>
            <ul className="grid gap-1.5">
              {LANG_ROWS.map((x, i) => (
                <li key={x.flag}><button type="button" onClick={() => setK(i)} aria-pressed={i === k}
                  className={`flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-start transition-colors duration-300 ${i === k ? "bg-[var(--card)]" : "hover:bg-white/[.03]"}`}>
                  <img src={`/flags/${x.flag}.svg`} alt="" width={24} height={24} className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-line" />
                  <span className={`text-[17px] font-medium tracking-[-0.015em] transition-colors ${i === k ? "text-ink" : "text-ink-faint"}`}>{x.name}</span>
                  {i > 0 && <span className="ms-auto text-[12.5px] text-ink-faint">{c.auto}</span>}
                </button></li>))}
            </ul>
            <p className="mt-6 ps-3 text-[13px] text-ink-faint">{c.note}</p>
          </div>
        </div>
      </div>
    </section>);
}

/* ---------- Three steps: the logic at a glance (after Shift's "three screens, one line each") ----------
 * No phone frame: each card is the app's own screen, full height, with the real job behind its UI (factory, kitchen,
 * hotel), so the screen reads as a scene from the floor. One short line under each. */
const THREE = {
  en: { k: "How it works", h: "Three steps", h2: "to a ready team.", note: "Real app screens, sample content.",
    cards: [["film", "Film it", "On a phone, where the job is done."],
      ["steps", "It becomes a training", "Steps, notes and a quiz, ready to approve."],
      ["learn", "Your team learns", "On their phone, in their language."]] },
  tr: { k: "Nasıl çalışır", h: "Üç adımda", h2: "hazır bir ekip.", note: "Uygulamanın kendi ekranları, örnek içerik.",
    cards: [["film", "Çekin", "Telefonla, işin yapıldığı yerde."],
      ["steps", "Eğitime dönüşür", "Adımlar, notlar ve quiz onayınıza hazır."],
      ["learn", "Ekip öğrenir", "Kendi telefonunda, kendi dilinde."]] },
};
export function ThreeStepsV2() {
  const { lang } = useLocale(); const c = THREE[lang]; const reduce = useReducedMotion();
  return (
    <section id="how" aria-labelledby="three-h" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-x">
        <Ch n="02">{c.k}</Ch><H2 id="three-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <ol className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-3 sm:gap-6 lg:hidden">
          {c.cards.map(([shot, h, p], i) => (
            <m.li key={shot} {...rise(reduce, i)} className="grid min-w-0 grid-cols-[40%_1fr] items-center gap-5 sm:block">
              <div className="dark relative mx-auto aspect-[1290/2796] w-full max-w-[min(280px,calc((100svh-200px)*0.4614))] max-sm:max-w-none max-sm:rounded-[20px] overflow-hidden rounded-[30px] bg-[#111] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] ring-1 ring-white/[.08]">
                <Shot name={`${shot}-${lang}`} alt={h} />
              </div>
              <div className="min-w-0 sm:mx-auto sm:mt-6 sm:max-w-[300px]">
                <p className="text-[13px] tabular-nums text-ink-faint">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-[22px] font-medium leading-tight tracking-[-0.025em] text-ink">{h}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-ink-muted">{p}</p>
              </div>
            </m.li>))}
        </ol>
        <p className="mt-8 text-center text-[13px] text-ink-faint lg:hidden">{c.note}</p>
        <StepsStory c={c} lang={lang} reduce={reduce} />
      </div>
    </section>);
}
/** Large screens: the picture stays in view while the steps scroll past and glides side to side with them (left, right,
 *  left) with a slight turn, the text taking the other side. Each step is a different kind of picture: the phone
 *  recording, the web editor on a laptop cutting the video into steps, a real photo of someone taking the quiz. A new
 *  picture opens from its centre (clip), the old one fades. */
function StepsStory({ c, lang, reduce }: { c: (typeof THREE)["en"]; lang: Lang; reduce: boolean | null }) {
  const [at, setAt] = useState(0); const right = at === 1; const n = c.cards.length;
  const pic = (i: number) => i === 0
    ? <div className="dark relative h-full overflow-hidden rounded-[36px] bg-[#111] shadow-[0_60px_100px_-40px_rgb(0_0_0/0.95)] ring-1 ring-white/[.08]" style={{ aspectRatio: "1290 / 2796" }}>
        <Shot name={`film-${lang}`} alt={c.cards[0][1]} eager /></div>
    : i === 1
    ? <div className="w-full">
        <div className="dark overflow-hidden rounded-t-[14px] bg-[#0b0b0b] p-[0.8%] pb-[1.2%] shadow-[0_60px_100px_-40px_rgb(0_0_0/0.95),inset_0_0_0_1px_rgb(255_255_255/0.1)]" style={{ aspectRatio: "1440 / 860" }}>
          <img src={`/v2/desk/cut-${lang}-1440.webp`} srcSet={`/v2/desk/cut-${lang}-1440.webp 1440w, /v2/desk/cut-${lang}-2880.webp 2880w`} sizes="760px" alt={c.cards[1][1]} loading="lazy" decoding="async" className="h-full w-full rounded-[8px] object-cover object-top" /></div>
        <div aria-hidden="true" className="mx-[-6%] h-[14px] rounded-b-[18px] bg-[linear-gradient(to_bottom,#3b3b3b,#1c1c1c)] shadow-[0_22px_34px_-14px_rgb(0_0_0/0.95)]" /></div>
    : <div className="dark relative h-full overflow-hidden rounded-[30px] bg-[#171717] shadow-[0_60px_100px_-40px_rgb(0_0_0/0.95)]" style={{ aspectRatio: "9 / 10" }}>
        <img src="/v2/all/role-phone-1000.webp" alt={c.cards[2][1]} loading="lazy" decoding="async" className="h-full w-full object-cover" /></div>;
  return (
    <div className="relative hidden lg:mt-4 lg:block">
      {/* The picture layer: sticky, gliding between the two halves with a slight turn. */}
      <div className="pointer-events-none sticky top-[var(--header-h)] z-0 flex h-[calc(100svh-var(--header-h))] items-center [perspective:1600px]">
        <m.div className="absolute h-[min(66svh,600px)] w-[56%]" initial={false}
          animate={reduce ? { left: right ? "44%" : "0%" } : { left: right ? "44%" : "0%", rotateY: [0, right ? -9 : 9, 0] }}
          transition={{ duration: reduce ? 0 : 1, ease: EASE }}>
          <AnimatePresence initial={false}>
            <m.div key={at} className="absolute inset-0 flex items-center justify-center"
              initial={reduce ? false : { opacity: 0, clipPath: "inset(18% 18% 18% 18% round 32px)", scale: 0.96 }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97, transition: { duration: 0.35 } }}
              transition={{ duration: 0.8, ease: EASE }}>{pic(at)}</m.div>
          </AnimatePresence>
        </m.div>
      </div>
      {/* The steps scroll over it, each on the side the picture leaves free. */}
      <ol className="relative z-10 -mt-[calc(100svh-var(--header-h))]">
        {c.cards.map(([shot, h, p], i) => <StoryStep key={shot} i={i} n={n} h={h} p={p} on={i === at} reduce={reduce} side={i === 1 ? "start" : "end"} onSeen={() => setAt(i)} />)}
        <li className="pb-[14vh] ps-[62%] text-[13px] text-ink-faint">{c.note}</li>
      </ol>
    </div>);
}
function StoryStep({ i, n, h, p, on, reduce, side, onSeen }: { i: number; n: number; h: string; p: string; on: boolean; reduce: boolean | null; side: "start" | "end"; onSeen: () => void }) {
  const ref = useRef<HTMLLIElement>(null); const seen = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (seen) onSeen(); }, [seen, onSeen]);
  return (
    <li ref={ref} className={`flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center ${side === "end" ? "ps-[62%]" : "pe-[62%]"}`}>
      <m.div initial={false} animate={{ opacity: on || reduce ? 1 : 0.22, y: on || reduce ? 0 : 14 }} transition={{ duration: 0.6, ease: EASE }}>
        <p className="flex items-center gap-3 text-[14px] tabular-nums text-ink-faint">
          <span>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          <span aria-hidden="true" className="relative h-[2px] w-20 overflow-hidden rounded-full bg-white/10">
            <span className="absolute inset-y-0 left-0 rounded-full bg-white/80 transition-[width] duration-700 ease-[var(--ease-out-expo)]" style={{ width: on ? `${((i + 1) / n) * 100}%` : "0%" }} /></span></p>
        <h3 className="mt-4 text-[clamp(32px,min(3.6vw,6svh),52px)] font-medium leading-[1.04] tracking-[-0.035em] text-ink">{h}</h3>
        <p className="mt-4 max-w-[24rem] text-[18px] leading-[1.6] text-ink-muted">{p}</p>
      </m.div>
    </li>);
}

/* ---------- AI: what it does for you, shown working (2026-11-30) ----------
 * One card plays the job the AI does on a real sample training ("Mutfak açılışı"): it watches the video, cuts it into
 * steps and names them, drafts a quiz question, translates, then waits for your approval. Four short labels above the
 * card light up with the phase. Steps and frames are the sample training's own; the quiz is drafted from step 1's note.
 * Plays only while on screen; reduced motion shows the finished state. */
const AI = {
  en: { k: "AI", h: "The AI prepares it.", h2: "You approve it.", phases: ["Cuts it into steps", "Writes the quiz", "Translates", "Waits for you"],
    steps: ["Check the fryer oil", "Wash and prep the greens", "Plate the main course"], video: "Kitchen opening · 2:40",
    q: "How do you lower the fryer basket?", opts: ["Slowly, letting the oil settle", "All at once, quickly", "While the oil is cold"],
    tr: [["TR", "Fritöz yağını kontrol edin"], ["EN", "Check the fryer oil"], ["ES", "Revise el aceite de la freidora"]], approve: "Approve", draft: "Draft", note: "Nothing goes live before you approve it." },
  tr: { k: "Yapay zekâ", h: "Yapay zekâ hazırlar.", h2: "Siz onaylarsınız.", phases: ["Adımlara böler", "Quizi yazar", "Çevirir", "Onayınızı bekler"],
    steps: ["Fritöz yağını kontrol edin", "Yeşillikleri yıkayıp hazırlayın", "Ana yemeği tabaklayın"], video: "Mutfak açılışı · 2:40",
    q: "Fritöz sepetini nasıl indirirsiniz?", opts: ["Yavaşça, yağın durulmasını bekleyerek", "Tek seferde, hızlıca", "Yağ soğukken"],
    tr: [["TR", "Fritöz yağını kontrol edin"], ["EN", "Check the fryer oil"], ["ES", "Revise el aceite de la freidora"]], approve: "Onayla", draft: "Taslak", note: "Onaylamadan hiçbir şey yayına girmez." },
};
const AI_ICON = [Scissors, ListChecks, Translate, Check];
const AI_FRAMES = ["fryer", "greens", "chop", "plate"]; // the film: step 1 | step 2 (two shots) | step 3
const PHASE_MS = 2600;
export function AiV2() {
  const { lang } = useLocale(); const c = AI[lang]; const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null); const seen = useInView(box, { amount: 0.4 });
  const [ph, setPh] = useState(0); const [t, setT] = useState(0); // phase 0..3, and sub-ticks for the translation
  useEffect(() => { if (reduce || !seen) return; const id = window.setInterval(() => setPh((p) => (p + 1) % 4), PHASE_MS); return () => window.clearInterval(id); }, [reduce, seen]);
  useEffect(() => { if (reduce || !seen || ph !== 2) return; setT(0); const id = window.setInterval(() => setT((x) => Math.min(x + 1, 2)), PHASE_MS / 3); return () => window.clearInterval(id); }, [reduce, seen, ph]);
  const p = reduce ? 3 : ph; const lt = reduce ? 0 : ph === 2 ? t : ph > 2 ? 2 : 0;
  const card = "rounded-[20px] bg-white/[.04] ring-1 ring-white/[.07]";
  return (
    <section id="ai" aria-labelledby="ai-h" className="section-y pt-0">
      <div className="container-x">
        <Ch n="03">{c.k}</Ch><H2 id="ai-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        {/* The four jobs, lighting up in turn: a thin bar fills under the one at work. */}
        <ol className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:mt-14">
          {c.phases.map((x, i) => { const Ic = AI_ICON[i]; const on = p === i; const done = p > i; return (
            <li key={x} className="min-w-0">
              <p className={`flex items-center gap-2 text-[15px] font-medium transition-colors duration-500 ${on || done || reduce ? "text-ink" : "text-ink-faint"}`}>
                <Ic size={16} aria-hidden="true" className="shrink-0" />{x}</p>
              <span className="mt-3 block h-[2px] overflow-hidden rounded-full bg-white/[.08]">
                <m.span key={`${i}-${on}`} className="block h-full origin-left bg-white/80" initial={{ scaleX: done || reduce ? 1 : 0 }} animate={{ scaleX: on ? 1 : done || reduce ? 1 : 0 }}
                  transition={on && !reduce ? { duration: PHASE_MS / 1000, ease: "linear" } : { duration: 0.3 }} /></span>
            </li>); })}
        </ol>
        <div ref={box} className="dark mt-8 grid gap-4 rounded-[28px] bg-[#161616] p-4 ring-1 ring-white/[.06] sm:p-6 lg:grid-cols-12 lg:gap-6 lg:p-8">
          {/* The film and the steps it becomes. */}
          <div className={`${card} p-4 sm:p-5 lg:col-span-7`}>
            <p className="flex items-center justify-between text-[13px] text-ink-faint"><span>{c.video}</span><span className="rounded-full bg-white/[.06] px-2.5 py-1 text-[12px]">{c.draft}</span></p>
            <div className="relative mt-3 grid grid-cols-4 gap-1 overflow-hidden rounded-[12px]">
              {AI_FRAMES.map((f) => <img key={f} src={`/v2/field/${f}-480.webp`} alt="" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />)}
              {/* The read head sweeps the film while it is being cut. */}
              {!reduce && p === 0 && <m.span key={`sweep-${ph}`} aria-hidden="true" className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_16px_rgb(255_255_255/0.7)]"
                initial={{ left: "0%" }} animate={{ left: "100%" }} transition={{ duration: PHASE_MS / 1000 - 0.3, ease: "easeInOut" }} />}
              {/* Cuts between the steps (after shot 1 and shot 3). */}
              {[25, 75].map((x, i) => (
                <m.span key={x} aria-hidden="true" className="absolute inset-y-0 w-[3px] -translate-x-1/2 rounded-full bg-white" style={{ left: `${x}%` }}
                  initial={false} animate={{ opacity: reduce || p > 0 || (p === 0 && !reduce) ? 1 : 0, scaleY: reduce || p > 0 ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: p === 0 ? 0.7 + i * 0.8 : 0 }} />))}
            </div>
            <ol className="mt-4 grid gap-2">
              {c.steps.map((st, i) => (
                <m.li key={st} className="flex items-center gap-3 rounded-[12px] bg-white/[.04] px-3 py-2.5" initial={false}
                  animate={{ opacity: reduce || p > 0 ? 1 : 0.25 }} transition={{ duration: 0.4, delay: reduce ? 0 : 0.15 * i }}>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/[.08] text-[12px] tabular-nums text-ink-muted">{i + 1}</span>
                  <span className="min-w-0 truncate text-[15px] text-ink">{reduce || p > 0 ? st : "…"}</span>
                </m.li>))}
            </ol>
          </div>
          <div className="grid gap-4 lg:col-span-5">
            {/* The quiz question it drafts from step 1's note. */}
            <div className={`${card} p-4 sm:p-5 transition-opacity duration-500 ${reduce || p >= 1 ? "opacity-100" : "opacity-30"}`}>
              <p className="text-[15.5px] font-medium leading-snug text-ink">{c.q}</p>
              <ul className="mt-3 grid gap-2">
                {c.opts.map((o, i) => { const right = i === 0 && (reduce || p >= 1); return (
                  <m.li key={o} initial={false} animate={{ opacity: reduce || p >= 1 ? 1 : 0, y: reduce || p >= 1 ? 0 : 6 }} transition={{ duration: 0.35, delay: reduce ? 0 : 0.25 + i * 0.2 }}
                    className={`flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-[14px] ${right ? "bg-white/[.08] text-ink" : "text-ink-muted"}`}>
                    <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ring-1 ${right ? "bg-white ring-white" : "ring-white/30"}`}>{right && <Check size={11} className="text-[#111]" aria-hidden="true" />}</span>{o}
                  </m.li>); })}
              </ul>
            </div>
            {/* The step name, language by language. */}
            <div className={`${card} p-4 sm:p-5 transition-opacity duration-500 ${reduce || p >= 2 ? "opacity-100" : "opacity-30"}`}>
              <div className="flex gap-1.5">
                {c.tr.map(([code], i) => <span key={code} className={`rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors duration-300 ${i === lt ? "bg-white text-[#111]" : "bg-white/[.06] text-ink-muted"}`}>{code}</span>)}
              </div>
              <div className="relative mt-3 h-6 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <m.p key={lt} className="truncate text-[16px] text-ink" initial={reduce ? false : { y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduce ? undefined : { y: -14, opacity: 0 }} transition={{ duration: 0.3 }}>{c.tr[lt][1]}</m.p>
                </AnimatePresence>
              </div>
            </div>
            {/* Then it waits for you. */}
            <div className={`${card} flex items-center justify-between gap-4 p-4 sm:p-5`}>
              <p className="text-[14px] text-ink-muted">{c.note}</p>
              <m.span aria-hidden="true" animate={!reduce && p === 3 ? { scale: [1, 1.06, 1] } : { scale: 1 }} transition={{ duration: 0.9, repeat: !reduce && p === 3 ? Infinity : 0 }}
                className={`shrink-0 rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-500 ${reduce || p === 3 ? "bg-white text-[#111]" : "bg-white/[.06] text-ink-faint"}`}>{c.approve}</m.span>
            </div>
          </div>
        </div>
      </div>
    </section>);
}

/* ---------- On the floor: a reel of real work (Ata 2026-11-30: make it cooler, more video, no repeats) ----------
 * Edge-to-edge row of tall cards, each a real clip from the floor that plays (muted) while it is on screen on larger
 * screens; phones get the still. One line under each: the trade and the step. Snaps card by card, arrows on desktop. */
const REEL = {
  en: { k: "On the floor", h: "On the floor,", h2: "where the work happens.", prev: "Previous", next: "Next",
    cards: [["plating", "Restaurant", "Plate the main course"], ["coffee", "Café", "Pull the espresso"], ["line", "Production", "Start the line"], ["gen-baker", "Bakery", "The baker films the method"], ["hotel2", "Hotel", "Make the bed"], ["warehouse", "Warehouse", "Shift handover"], ["steam", "Kitchen", "Opening routine"]] },
  tr: { k: "Sahadan", h: "Sahada,", h2: "işin yapıldığı yerde.", prev: "Önceki", next: "Sonraki",
    cards: [["plating", "Restoran", "Ana yemeği tabaklayın"], ["coffee", "Kafe", "Espressoyu hazırlayın"], ["line", "Üretim", "Hattı çalıştırın"], ["gen-baker", "Fırın", "Usta yöntemini çekiyor"], ["hotel2", "Otel", "Yatağı hazırlayın"], ["warehouse", "Depo", "Vardiya teslimi"], ["steam", "Mutfak", "Açılış rutini"]] },
} as const;
function ReelCard({ clip, alt }: { clip: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null); const on = useInView(ref, { amount: 0.6 }); const reduce = useReducedMotion();
  const vid = useRef<HTMLVideoElement>(null); const [wide, setWide] = useState(false);
  useEffect(() => { setWide(matchMedia("(min-width: 768px)").matches); }, []);
  useEffect(() => { const v = vid.current; if (!v) return; if (on) v.play().catch(() => {}); else v.pause(); }, [on]);
  return (
    <div ref={ref} className="group dark relative aspect-[3/4] overflow-hidden rounded-[22px] bg-[#171717]">
      <img src={`/video/${clip}.webp`} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
      {wide && !reduce && <video ref={vid} src={`/video/${clip}.mp4`} muted loop playsInline preload="none" aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 group-hover:scale-[1.04] ${on ? "opacity-100" : "opacity-0"}`} />}
    </div>);
}
export function UseV2() {
  const { lang } = useLocale(); const c = REEL[lang]; const reduce = useReducedMotion(); const row = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => { const el = row.current; if (!el) return; const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16) * 2, behavior: reduce ? "auto" : "smooth" }); };
  return (
    <section id="use" aria-labelledby="use-h" className="section-y pt-0">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Ch n="06">{c.k}</Ch><H2 id="use-h" a={c.h} b={c.h2} className="max-w-[24ch]" /></div>
          <div className="hidden gap-2 md:flex">
            {([[-1, c.prev, "‹"], [1, c.next, "›"]] as const).map(([d, l, g]) => (
              <button key={l} type="button" onClick={() => go(d)} aria-label={l} className="grid h-11 w-11 place-items-center rounded-full bg-white/[.06] text-[22px] leading-none text-ink-muted ring-1 ring-white/[.08] transition-colors hover:text-ink">{g}</button>))}
          </div>
        </div>
      </div>
      <ul ref={row} className="no-sb mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto lg:mt-14" style={{ paddingInline: "max(var(--pad-x), calc((100% - var(--container)) / 2))", scrollPaddingInline: "max(var(--pad-x), calc((100% - var(--container)) / 2))" }}>
        {c.cards.map(([clip, trade, step], i) => (
          <m.li key={clip} {...rise(reduce, Math.min(i, 4))} className="w-[68vw] shrink-0 snap-start sm:w-[40vw] md:w-[28vw] lg:w-[21vw] xl:w-[18vw]">
            <ReelCard clip={clip} alt={`${trade}: ${step}`} />
            <p className="mt-3 text-[13px] text-ink-faint">{trade}</p>
            <p className="mt-0.5 text-[16px] font-medium leading-snug tracking-[-0.015em] text-ink">{step}</p>
          </m.li>))}
      </ul>
    </section>);
}

/* ---------- Who uses it, where (Ata 2026-11-30, after Opus "built for the people"): three real photos side by side ----------
 * Branch manager with a tablet, the frontline team on a phone, head office at a laptop: real Unsplash photos (free licence,
 * scratchpad stock/picked.json) with the real web-app captures set into the screens, one colour grade and fine grain so
 * they read as one shoot. All screens on the same training (Alerjen yönetimi). Captions under the photos; the learner's
 * notifications arrive one by one over the frontline photo. */
const ROLES = {
  en: [["tablet", "Branch managers", "Show the team on a tablet."], ["phone", "Frontline team", "Take the quiz on their phone."], ["desk", "Head office", "Every location on one screen, on the web or Mac."]],
  tr: [["tablet", "Şube yöneticisi", "Ekibine tabletten gösterir."], ["phone", "Saha ekibi", "Quizi telefonunda çözer."], ["desk", "Merkez ofis", "Her şubeyi tek ekranda görür, web'de ya da Mac'te."]],
} as const;
function Roles({ lang, reduce, toast }: { lang: Lang; reduce: boolean | null; toast: React.ReactNode }) {
  const src = (k: string) => k === "tablet" ? ["role-tablet", 900, 1600] as const : k === "phone" ? ["role-phone", 600, 1000] as const : [`role-desk-${lang}`, 600, 1000] as const;
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 lg:grid-cols-[2fr_1fr_1fr] lg:gap-x-5">
      {ROLES[lang].map(([k, h, p], i) => { const [n, a, b] = src(k); return (
        <m.li key={k} {...rise(reduce, i)} className={`min-w-0 ${i === 0 ? "col-span-2 lg:col-span-1" : ""}`}>
          <div className={`group dark relative overflow-hidden rounded-[22px] bg-[#171717] ${i === 0 ? "aspect-[16/10] lg:aspect-auto" : "aspect-[9/10] lg:aspect-auto"} lg:h-[clamp(300px,27vw,400px)]`}>
            <img src={`/v2/all/${n}-${a}.webp`} srcSet={`/v2/all/${n}-${a}.webp ${a}w, /v2/all/${n}-${b}.webp ${b}w`} sizes={i === 0 ? "(min-width:1024px) 560px, 100vw" : "(min-width:1024px) 280px, 50vw"}
              alt={`${h}: ${p}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]" />
            {k === "phone" && <div aria-hidden="true" className="absolute inset-x-3 top-3 hidden sm:block"><AnimatePresence initial={false} mode="popLayout">{toast}</AnimatePresence></div>}
          </div>
          <p className="mt-4 text-[17px] font-medium leading-snug tracking-[-0.015em] text-ink md:text-[18px]">{h}</p>
          <p className="mt-0.5 text-[15px] leading-[1.5] text-ink-muted">{p}</p>
        </m.li>); })}
    </ul>);
}

/* ---------- Every screen, one banner (Ata 2026-11-30: "her yerde bildirim, her yerden ulaşım", like the device-duo photo) ----------
 * One product photograph: computer, tablet and phone on one desk, all on the same training (Alerjen yönetimi): the manager's
 * readiness on the computer, the player on the tablet, the quiz on the phone. The photo is a generated studio shot with
 * blank screens (ElevenLabs, seedream-5-pro) with the real web-app captures set into the screens (scratchpad
 * mock/place.py; signed-in name removed). The notifications arrive in the dark air above the phone, telling the same
 * story: assigned, quiz ready, passed. Texts are the ones the app shows. */
export const WEB_LIVE = true; // Ata 2026-11-30: the web workspace opens with the new site.
const PLAT = {
  en: { alt: "Flexlore on a computer, a tablet and a phone: readiness, the training and its quiz", k: "One platform", h: "Every screen.", h2: "Every shift.", soon: "Coming soon", now: "now",
    cards: [["Computer", "Web app and Mac app."], ["Tablet", "Full screen at the station."], ["Phone", "iPhone and Android."], ["QR label", "One scan, the right steps."]],
    notes: [["New training: Allergen handling", "Added to the Kitchen folder."], ["Your quiz is ready: Allergen handling", "You watched every step."], ["You passed", "You're ready for Allergen handling."]] },
  tr: { alt: "Flexlore bilgisayarda, tablette ve telefonda: hazırlık, eğitim ve quizi", k: "Tek platform", h: "Her ekranda.", h2: "Her vardiyada.", soon: "Yakında", now: "şimdi",
    cards: [["Bilgisayar", "Web ve Mac uygulaması."], ["Tablet", "İstasyonda tam ekran."], ["Telefon", "iPhone ve Android."], ["QR etiket", "Tek okutma, doğru adımlar."]],
    notes: [["Yeni eğitim: Alerjen yönetimi", "Mutfak klasörüne eklendi."], ["Quizin hazır: Alerjen yönetimi", "Tüm adımları izledin."], ["Geçtin", "Artık Alerjen yönetimi için hazırsın."]] },
};
const PLAT_ICON = [Monitor, DeviceTablet, DeviceMobile, QrCode];
const NOTE_MS = 2400;
export function PlatformV2() {
  const { lang } = useLocale(); const c = PLAT[lang]; const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null); const near = useInView(ref, { margin: "300px 0px", once: true }); const seen = useInView(ref, { amount: 0.35 });
  // Notifications arrive one by one (newest on top), then the stack clears and starts again.
  const [n, setN] = useState(0);
  const [photo, setPhoto] = useState(false); // ?banner=urun shows the product-photo banner for comparison
  useEffect(() => { setPhoto(new URLSearchParams(window.location.search).get("banner") === "urun"); }, []);
  useEffect(() => { if (reduce || !seen) return; const id = window.setInterval(() => setN((x) => (x + 1) % 5), NOTE_MS); return () => window.clearInterval(id); }, [reduce, seen]);
  const shown = reduce ? 3 : Math.min(n, 3);
  const toasts = (one: boolean) => c.notes.slice(0, shown).map(([t, b], i) => ({ t, b, i })).reverse().filter(({ i }) => (one ? i === shown - 1 : i >= shown - 2)).map(({ t, b, i }) => (
    <m.div key={`${i}-${lang}`} layout={!one} initial={reduce ? false : { opacity: 0, y: -16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`flex items-start gap-3 rounded-[16px] bg-[rgb(40_38_36/0.72)] px-3.5 py-3 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.9)] ring-1 ring-white/[.1] backdrop-blur-md ${one ? "absolute inset-x-0 top-0" : ""}`}>
      <img src="/icon.svg" alt="" className="mt-0.5 h-7 w-7 shrink-0 rounded-[8px]" />
      <span className="min-w-0 flex-1"><span className="flex items-baseline justify-between gap-2"><span className="truncate text-[13.5px] font-semibold text-white">{t}</span><span className="shrink-0 text-[11.5px] text-white/50">{c.now}</span></span>
        <span className="mt-0.5 block truncate text-[13px] text-white/70">{b}</span></span>
    </m.div>));
  return (
    <section id="platform" aria-labelledby="plat-h" className="section-y pt-0">
      <div className="container-x" ref={ref}>
        <Ch n="05">{c.k}</Ch><H2 id="plat-h" a={c.h} b={c.h2} className="max-w-[26ch]" />
        {!photo ? <Roles lang={lang} reduce={reduce} toast={toasts(true)} /> : <div className="dark mt-8 overflow-hidden rounded-[28px] bg-[#0f0d0b] ring-1 ring-white/[.06] md:mt-12">
          <div className="relative aspect-[16/10] overflow-hidden lg:aspect-[16/9]" dir="ltr">
            {/* Zoomed onto the desk so the screens read; the photo is wider than the devices. */}
            {near && <m.img {...(reduce ? {} : { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 1.2, ease: EASE } })}
              src={`/v2/all/scene-${lang}-1000.webp`} srcSet={`/v2/all/scene-${lang}-1000.webp 1000w, /v2/all/scene-${lang}-2048.webp 2048w`} sizes="(min-width:1024px) 1400px, 130vw"
              alt={c.alt} decoding="async" className="absolute inset-0 h-full w-full origin-[45%_52%] scale-[1.4] object-cover sm:scale-[1.22] lg:scale-[1.3]" />}
            {/* Notifications arrive in the free dark space over the tablet, newest on top (larger screens). */}
            <div aria-hidden="true" className="absolute left-[3.5%] top-[6%] hidden w-[34%] flex-col gap-2 sm:flex lg:w-[29%]">
              <AnimatePresence initial={false}>{toasts(false)}</AnimatePresence>
            </div>
          </div>
          {/* Phones: the latest notification under the photo. */}
          <div aria-hidden="true" className="relative h-[86px] px-3 pb-3 sm:hidden"><AnimatePresence initial={false}>{toasts(true)}</AnimatePresence></div>
        </div>}
        {photo && <ul className="mt-4 grid grid-cols-2 gap-2 md:mt-5 lg:grid-cols-4 lg:gap-3">
          {c.cards.map(([h, p], x) => { const Icon = PLAT_ICON[x]; const live = x !== 0 || WEB_LIVE; return (
            <li key={h} className="rounded-[18px] p-4 ring-1 ring-line md:p-5">
              <span className="flex items-center justify-between gap-2"><Icon size={20} aria-hidden="true" className="text-ink-muted" />
                {!live && <span className="rounded-full bg-white/[.08] px-2.5 py-0.5 text-[12px] font-medium text-ink-muted">{c.soon}</span>}</span>
              <span className="mt-4 block text-[17px] font-medium tracking-[-0.02em] text-ink md:text-[18px]">{h}</span>
              <span className="mt-1 hidden text-[15px] leading-[1.55] text-ink-muted sm:block">{p}</span>
            </li>); })}
        </ul>}
      </div>
    </section>);
}

/** The tab list CreateV2 and ExtV2 share: icon + title, the open one shows its line and a bar that fills while it plays. */
function TabRail({ label, tabs, icons, i, run, ms, note, onPick }: { label: string; tabs: readonly (readonly string[])[];
  icons: readonly (typeof Scissors)[]; i: number; run: boolean; ms: number; note: string; onPick: (x: number) => void }) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-col gap-1 lg:col-span-4">
      {tabs.map(([key, h, p], x) => { const Icon = icons[x]; const act = i === x; return (
        <button key={key} type="button" role="tab" aria-selected={act} onClick={() => onPick(x)}
          className={`rounded-[18px] px-4 py-3.5 text-start transition-colors duration-300 md:px-5 ${act ? "bg-[var(--card)]" : "hover:bg-white/[.03]"}`}>
          <span className="flex items-center gap-3">
            <Icon size={20} aria-hidden="true" className={act ? "text-ink" : "text-ink-faint"} />
            <span className={`text-[18px] font-medium tracking-[-0.02em] ${act ? "text-ink" : "text-ink-faint"}`}>{h}</span>
          </span>
          <span className={`grid transition-[grid-template-rows,opacity] duration-500 ${act ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <span className="overflow-hidden"><span className="block ps-8 pt-1.5 text-[16px] leading-[1.6] text-ink-muted">{p}</span>
              <span aria-hidden="true" className="ms-8 mt-3 block h-[2px] overflow-hidden rounded-full bg-white/10">
                {act && <span key={`${i}-${run}`} className="block h-full origin-left rounded-full bg-white/80 rtl:origin-right" style={run ? { animation: `barfill ${ms / 1000}s linear both` } : { transform: "none" }} />}</span></span>
          </span>
        </button>); })}
      <p className="mt-4 ps-4 text-[13px] leading-[1.5] text-ink-faint md:ps-5">{note}</p>
    </div>);
}

/* ---------- Whatever you have becomes a training: video, PDF or a few sentences (web workspace) ----------
 * Truth (web app on test, 2026-11-30): each path gives a draft of steps; nothing enters the training until the manager
 * reviews it ("I reviewed" tick). Screens: real captures with sample data, cropped above the sidebar's sample account. */
const CREATE = {
  en: { k: "Create", h: "Whatever you have", h2: "becomes a training.", note: "Nothing goes live before you approve it.",
    tabs: [["cut", "From a video", "Split into named steps. You adjust the cuts."],
      ["pdf", "From a PDF", "Your manual becomes a draft of steps."],
      ["describe", "By describing it", "A few sentences become a full draft."]] },
  tr: { k: "Eğitim oluşturma", h: "Elinizde ne varsa,", h2: "eğitime dönüşür.", note: "Onaylamadan hiçbir şey yayına girmez.",
    tabs: [["cut", "Videodan", "Adımlara bölünür, kesimleri siz ayarlarsınız."],
      ["pdf", "PDF'ten", "Kılavuzunuz adım taslağına dönüşür."],
      ["describe", "Anlatarak", "Birkaç cümle, eksiksiz bir taslak olur."]] },
};
const CREATE_ICON = [Scissors, FilePdf, PencilSimple];
/** Where each screen's point is (the cut timeline, the PDF's steps, the written steps): the slow zoom leans toward it. */
const CREATE_FOCUS = ["58% 88%", "50% 40%", "50% 35%"];
export function CreateV2() {
  const { lang } = useLocale(); const c = CREATE[lang]; const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null); const on = useInView(ref, { amount: 0.4 }); const near = useInView(ref, { margin: "300px 0px", once: true });
  const [i, setI] = useState(0); const [held, setHeld] = useState(false);
  // Moves on by itself every 7 s while on screen, until someone picks a tab.
  const run = on && !held && !reduce;
  useEffect(() => { if (!run) return; const t = window.setTimeout(() => setI((x) => (x + 1) % 3), 7000); return () => window.clearTimeout(t); }, [run, i]);
  const shot = c.tabs[i][0];
  return (
    <section id="create" aria-labelledby="create-h" className="section-y pt-0">
      <div className="container-x" ref={ref}>
        <Ch n="04">{c.k}</Ch><H2 id="create-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <div className="mt-8 grid gap-5 md:mt-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <TabRail label={c.k} tabs={c.tabs} icons={CREATE_ICON} i={i} run={run} ms={7000} note={c.note} onPick={(x) => { setI(x); setHeld(true); }} />
          <m.div {...rise(reduce)} className="dark relative lg:col-span-8">
            <div className="relative overflow-hidden rounded-[18px] bg-[#0b0b0b] shadow-[0_60px_100px_-40px_rgb(0_0_0/0.9),inset_0_0_0_1px_rgb(255_255_255/0.09)] lg:-me-[6%]" style={{ aspectRatio: "1440 / 845" }}>
              {near && <AnimatePresence initial={false}>
                <m.img key={`${shot}-${lang}`} src={`/v2/desk/${shot}-${lang}-1440.webp`} srcSet={`/v2/desk/${shot}-${lang}-1440.webp 1440w, /v2/desk/${shot}-${lang}-2880.webp 2880w`}
                  sizes="(min-width:1024px) 900px, 94vw" alt={c.tabs[i][1]} decoding="async" className="absolute inset-0 h-full w-full object-cover object-top"
                  style={{ transformOrigin: CREATE_FOCUS[i] }}
                  initial={{ opacity: 0, scale: 1 }} animate={{ opacity: 1, scale: reduce ? 1 : 1.045 }} exit={{ opacity: 0 }}
                  transition={{ opacity: { duration: reduce ? 0 : 0.6, ease: EASE }, scale: { duration: 7, ease: [0.33, 0, 0.2, 1] } }} />
              </AnimatePresence>}
            </div>
          </m.div>
        </div>
      </div>
    </section>);
}

/** The quiet "Coming soon" pill (same as PlatformV2's). */
const Soon = ({ children }: { children: React.ReactNode }) => <span className="rounded-full bg-white/[.08] px-2.5 py-0.5 text-[12px] font-medium text-ink-muted">{children}</span>;

/* ---------- Chrome extension (coming soon, 2026-12-10): Flexlore next to any web tool ----------
 * Truth: a manager presses Record and does the task once, every click becomes a step with a screenshot; on the live page
 * "Show me" frames the next button and walks the person through, picking up where they left off; select text, right-click,
 * Ask Flexlore. Works only on sites the person allows. Screens: the Chrome Web Store set (1280x800) and the panel cards from
 * docs/showcase (the current peek and resume cards stand in for the store's older Show me card). The store set exists in
 * Turkish only, so both pages show the Turkish UI. */
const EXT = {
  en: { k: "Chrome extension", soon: "Coming soon", h: "Show me,", h2: "on the live page.", note: "Works only on sites you allow.",
    tabs: [["record", "Record once", "Do the task once. Every click becomes a step with a screenshot."],
      ["hint", "Show me", "It points to the next button and picks up where they left off."],
      ["ask", "Ask from any page", "Select text, right-click, Ask Flexlore."]] },
  tr: { k: "Chrome eklentisi", soon: "Yakında", h: "Bana göster,", h2: "işin yapıldığı sayfada.", note: "Yalnızca izin verdiğiniz sitelerde çalışır.",
    tabs: [["record", "Bir kez kaydedin", "İşi bir kez yapın, her tıklama ekran görüntülü bir adım olur."],
      ["hint", "Bana göster", "Sıradaki düğmeyi gösterir, kaldığı yerden devam ettirir."],
      ["ask", "Her sayfadan sorun", "Metni seçin, sağ tıklayın, Flexlore'a sorun."]] },
} as const;
const EXT_ICON = [Browser, Eye, ChatCircle];
const EXT_MS = 7000;
/** The two cards a person sees when a page has trainings: the peek ("2 trainings for this page") and the resume card. */
const ExtCards = ({ className = "" }: { className?: string }) => (
  <div aria-hidden="true" className={`flex flex-col items-end gap-2 ${className}`}>
    <img src="/v2/ext/peek.webp" alt="" width={187} height={83} loading="lazy" decoding="async" className="w-[48%] max-w-[187px] rounded-[14px] shadow-[0_24px_48px_-16px_rgb(0_0_0/0.85)] ring-1 ring-white/10" />
    <img src="/v2/ext/resume.webp" alt="" width={399} height={113} loading="lazy" decoding="async" className="w-full max-w-[399px] rounded-[14px] shadow-[0_24px_48px_-16px_rgb(0_0_0/0.85)] ring-1 ring-white/10" />
  </div>);
export function ExtV2({ n }: { n: string }) {
  const { lang } = useLocale(); const c = EXT[lang]; const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null); const on = useInView(ref, { amount: 0.4 }); const near = useInView(ref, { margin: "300px 0px", once: true });
  const [i, setI] = useState(0); const [held, setHeld] = useState(false); const run = on && !held && !reduce;
  useEffect(() => { if (!run) return; const t = window.setTimeout(() => setI((x) => (x + 1) % 3), EXT_MS); return () => window.clearTimeout(t); }, [run, i]);
  const shot = c.tabs[i][0];
  return (
    <section id="extension" aria-labelledby="ext-h" className="section-y pt-0">
      <div className="container-x" ref={ref}>
        <div className="flex flex-wrap items-center gap-3"><Ch n={n}>{c.k}</Ch><Soon>{c.soon}</Soon></div>
        <H2 id="ext-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <div className="mt-8 grid gap-5 md:mt-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <TabRail label={c.k} tabs={c.tabs} icons={EXT_ICON} i={i} run={run} ms={EXT_MS} note={c.note} onPick={(x) => { setI(x); setHeld(true); }} />
          <m.div {...rise(reduce)} className="dark relative lg:col-span-8">
            <div className="relative overflow-hidden rounded-[14px] bg-[#0b0b0b] shadow-[0_60px_100px_-40px_rgb(0_0_0/0.9),inset_0_0_0_1px_rgb(255_255_255/0.09)]" style={{ aspectRatio: "1280 / 800" }} dir="ltr">
              {near && <AnimatePresence initial={false}>
                <m.div key={shot} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}>
                  <img src={`/v2/ext/${shot}-1280.webp`} srcSet={`/v2/ext/${shot}-640.webp 640w, /v2/ext/${shot}-1280.webp 1280w`} sizes="(min-width:1024px) 900px, 94vw"
                    alt={c.tabs[i][1]} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                  {shot === "hint" && <ExtCards className="absolute bottom-[5%] right-[34%] hidden w-[44%] sm:flex" />}
                </m.div>
              </AnimatePresence>}
            </div>
            {/* Phones: the cards under the picture, at a size they can be read. */}
            {near && shot === "hint" && <ExtCards className="mt-3 sm:hidden" />}
          </m.div>
        </div>
      </div>
    </section>);
}

/* ---------- Works with the tools you use (2026-12-10, live on production) ----------
 * AI assistants (Claude, ChatGPT, Cursor) connect from Settings > Integrations and answer from the company's own trainings
 * with a link; Slack and Teams notices (names and training names only, never scores); Google/Microsoft sign-in; REST API,
 * webhooks, Zapier (through webhooks), Power BI (through the API). Coming soon: Chrome, WhatsApp, Grok, HR systems.
 * Logos: official marks in their own colours (public/brand/integrations/SOURCES.md, the approved third-party exception);
 * API, webhooks and Power BI have no mark of ours to show, so they get a plain icon. */
type Item = readonly [string, string]; // [logo file or icon key, name]
const LINKS = {
  en: { k: "Integrations", h: "Works with the tools", h2: "you already use.", ask: "Ask Claude or ChatGPT:", q: "What temperature should the fryer oil be?",
    a: "The answer comes from your own trainings, with a link to the training.", more: "All integrations", soon: "Coming soon",
    groups: [["AI assistants", ""], ["Team chat", "New assignments and a morning note."], ["Sign-in", "One click with a work account."], ["Data", "Your data in your own tools."]],
    later: [["i:chrome", "Chrome"], ["whatsapp", "WhatsApp"], ["grok", "Grok"], ["i:hr", "HR systems"]] },
  tr: { k: "Entegrasyonlar", h: "Kullandığınız araçlarla", h2: "birlikte çalışır.", ask: "Claude'a ya da ChatGPT'ye sorun:", q: "Fritözde yağ kaç derece olmalı?",
    a: "Cevap kendi eğitimlerinizden gelir, eğitimin bağlantısıyla.", more: "Tüm entegrasyonlar", soon: "Yakında",
    groups: [["Yapay zekâ asistanları", ""], ["Ekip sohbeti", "Yeni atamalar ve sabah notu."], ["Giriş", "İş hesabıyla tek tıkla."], ["Veri", "Verileriniz kendi araçlarınızda."]],
    later: [["i:chrome", "Chrome"], ["whatsapp", "WhatsApp"], ["grok", "Grok"], ["i:hr", "İK sistemleri"]] },
} as const;
const LINK_ITEMS: readonly (readonly Item[])[] = [
  [["claude", "Claude"], ["chatgpt", "ChatGPT"], ["cursor", "Cursor"]],
  [["slack", "Slack"], ["teams", "Microsoft Teams"]],
  [["google", "Google"], ["microsoft", "Microsoft"]],
  [["i:api", "REST API"], ["i:hook", "Webhooks"], ["zapier", "Zapier"], ["i:bi", "Power BI"]],
];
const LINK_ICON: Record<string, typeof Scissors> = { api: PlugsConnected, hook: Lightning, bi: ChartBar, chrome: Browser, hr: UsersThree };
/** A name with its mark on a small dark tile (the white one-colour marks need the dark ground in either theme). */
function Mark({ item: [logo, name], dim }: { item: Item; dim?: boolean }) {
  const Icon = logo.startsWith("i:") ? LINK_ICON[logo.slice(2)] : null;
  return (
    <li className={`inline-flex items-center gap-2 rounded-full bg-white/[.05] py-1 pe-3 ps-1 ring-1 ring-white/[.07] ${dim ? "opacity-60" : ""}`}>
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#1c1c1c] text-white/80">
        {Icon ? <Icon size={15} aria-hidden="true" /> : <img src={`/brand/integrations/${logo}.svg`} alt="" width={15} height={15} loading="lazy" decoding="async" className="h-[15px] w-[15px]" />}</span>
      <span className="whitespace-nowrap text-[14px] font-medium text-ink">{name}</span>
    </li>);
}
export function LinksV2({ n }: { n: string }) {
  const { lang } = useLocale(); const c = LINKS[lang]; const reduce = useReducedMotion();
  const card = "rounded-[22px] bg-[var(--card)] ring-1 ring-white/[.06]";
  return (
    <section id="integrations" aria-labelledby="links-h" className="section-y pt-0">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Ch n={n}>{c.k}</Ch><H2 id="links-h" a={c.h} b={c.h2} className="max-w-[24ch]" /></div>
          <Link href="/integrations/" className="hidden min-h-11 place-items-center md:inline-grid"><span className="btn btn-glass-2 btn-38">{c.more}<ArrowRight size={13} aria-hidden="true" className="rtl:-scale-x-100" /></span></Link>
        </div>
        <div className="mt-8 grid gap-3 md:mt-12 lg:grid-cols-12 lg:gap-4">
          {/* AI assistants, with the one concrete line: a question asked in Claude or ChatGPT, answered from your own trainings. */}
          <m.div {...rise(reduce)} className={`${card} flex flex-col justify-between gap-8 p-5 sm:p-7 lg:col-span-5`}>
            <div><p className="text-[15px] font-semibold text-ink">{c.groups[0][0]}</p>
              <ul className="mt-4 flex flex-wrap gap-2">{LINK_ITEMS[0].map((x) => <Mark key={x[0]} item={x} />)}</ul></div>
            <div>
              <p className="text-[15px] text-ink-muted">{c.ask}</p>
              <p className="mt-2 text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.15] tracking-[-0.03em] text-ink">{c.q}</p>
              <p className="mt-4 text-[15px] leading-[1.55] text-ink-muted">{c.a}</p>
            </div>
          </m.div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:gap-4">
            {c.groups.slice(1).map(([h, p], k) => { const g = k + 1; return (
              <m.li key={h} {...rise(reduce, k)} className={`${card} p-5 sm:p-6 ${g === 3 ? "sm:col-span-2" : ""}`}>
                <p className="text-[15px] font-semibold text-ink">{h}</p>
                <p className="mt-1 text-[14px] leading-[1.5] text-ink-muted">{p}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{LINK_ITEMS[g].map((x) => <Mark key={x[0]} item={x} />)}</ul>
              </m.li>); })}
          </ul>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Soon>{c.soon}</Soon>
          <ul className="flex flex-wrap gap-2">{c.later.map((x) => <Mark key={x[0]} item={x} dim />)}</ul>
        </div>
        <Link href="/integrations/" className="mt-6 inline-grid min-h-11 place-items-center md:hidden"><span className="btn btn-glass-2 btn-38">{c.more}<ArrowRight size={13} aria-hidden="true" className="rtl:-scale-x-100" /></span></Link>
      </div>
    </section>);
}
