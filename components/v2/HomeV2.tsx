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
import { Check, DeviceMobile, DeviceTablet, FilePdf, ListChecks, Monitor, Pause, PencilSimple, Play, QrCode, Scissors, Translate } from "../ui/icons";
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
const LANG_ROWS: { code: "en" | "es" | "tr"; flag: string; name: string; line: string }[] = [
  { code: "en", flag: "us", name: "English", line: "Fold the duvet corner and tuck it in." },
  { code: "es", flag: "es", name: "Español", line: "Dobla la esquina del edredón y métela bien." },
  { code: "tr", flag: "tr", name: "Türkçe", line: "Nevresimin köşesini katlayıp şilteye sıkıca yerleştirin." },
];
export function LangV2() {
  const { lang } = useLocale(); const c = LANG[lang]; const reduce = useReducedMotion();
  return (
    <section id="languages" aria-labelledby="languages-h" className="section-y pt-0">
      <div className="container-x">
        <Ch n="08">{c.k}</Ch><H2 id="languages-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <ol className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-3 sm:gap-6 lg:gap-10">
          {LANG_ROWS.map((r, x) => (
            <m.li key={r.code} {...rise(reduce, x)} className="grid min-w-0 grid-cols-[40%_1fr] items-center gap-5 sm:block">
              <div className="relative mx-auto aspect-[440/956] w-full max-w-[min(230px,calc((100svh-260px)*0.46))] max-sm:max-w-none" dir="ltr"><Device max label={r.name}><Shot name={`lang-${r.code}`} /></Device></div>
              <div className="flex min-w-0 items-start gap-3 sm:mx-auto sm:mt-6 sm:max-w-[280px]">
                <img src={`/flags/${r.flag}.svg`} alt="" width={24} height={24} className="mt-0.5 h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-line" />
                <div className="min-w-0">
                  <p className="text-[17px] font-medium tracking-[-0.02em] text-ink">{r.name}{x > 0 && <span className="ms-2 text-[12.5px] font-normal text-ink-faint">{c.auto}</span>}</p>
                  <p className="mt-1 text-[15.5px] leading-[1.55] text-ink-muted">“{r.line}”</p>
                </div>
              </div>
            </m.li>))}
        </ol>
        <p className="mt-8 text-[13px] text-ink-faint">{c.note}</p>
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
        <ol className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-3 sm:gap-6 lg:mt-16 lg:gap-10">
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
        <p className="mt-8 text-center text-[13px] text-ink-faint">{c.note}</p>
      </div>
    </section>);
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

/* ---------- On the floor: each feature where it is used, in a real place ----------
 * Two large scenes carry the real app screen on the phone in the picture (public/v2/use: the TR/EN screenshot set
 * into the photo by scratchpad comp.py); the smaller ones are the same kind of place with a person using a device.
 * Captions sit under the pictures. Only capabilities the app has today. */
type Use = { img: string; local?: boolean; h: string; p?: string };
const USE: Record<Lang, { k: string; h: string; h2: string; big: [Use, Use]; small: Use[] }> = {
  en: { k: "On the floor", h: "On the floor,", h2: "where the work happens.",
    big: [
      { img: "mount", local: true, h: "The expert films while working", p: "Phone on the machine, hands on the job." },
      { img: "qr", local: true, h: "Scan, and the steps open", p: "Every machine, its own training." }],
    small: [
      { img: "huddle", h: "The whole team, one method" },
      { img: "cafe-opening", h: "Ready on day one" },
      { img: "warehouse", h: "Everyone in their own language" },
      { img: "hotel-desk", h: "Who is ready, at a glance" }] },
  tr: { k: "Sahadan", h: "Sahada,", h2: "işin yapıldığı yerde.",
    big: [
      { img: "mount", local: true, h: "Usta çalışırken çeker", p: "Telefon makinede, eller işte." },
      { img: "qr", local: true, h: "Okut, adımlar açılsın", p: "Her makinenin kendi eğitimi." }],
    small: [
      { img: "huddle", h: "Bütün ekip, tek yöntem" },
      { img: "cafe-opening", h: "Yeni gelen ilk gün hazır" },
      { img: "warehouse", h: "Herkes kendi dilinde" },
      { img: "hotel-desk", h: "Kim hazır, tek bakışta" }] },
};
function UsePic({ u, lang, big }: { u: Use; lang: Lang; big?: boolean }) {
  const base = u.local ? `/v2/use/${u.img}-${lang}` : `/photos/${u.img}`; const sizes = big ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw";
  return (
    <div className={`group dark relative overflow-hidden rounded-[24px] bg-[#171717] ${big ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
      <picture className="absolute inset-0">
        {!u.local && <source type="image/avif" srcSet={`${base}-800.avif 800w, ${base}-1600.avif 1600w`} sizes={sizes} />}
        <img src={`${base}-800.webp`} srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`} sizes={sizes} alt="" loading="lazy" decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" style={u.img === "mount" ? { objectPosition: "38% 50%" } : u.img === "qr" ? { objectPosition: "40% 50%" } : undefined} />
      </picture>
    </div>);
}
export function UseV2() {
  const { lang } = useLocale(); const c = USE[lang]; const reduce = useReducedMotion();
  return (
    <section id="use" aria-labelledby="use-h" className="section-y pt-0">
      <div className="container-x">
        <Ch n="06">{c.k}</Ch><H2 id="use-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-14">
          {c.big.map((u, i) => (
            <m.li key={u.img} {...rise(reduce, i)} className="min-w-0">
              <UsePic u={u} lang={lang} big />
              <p className="mt-5 text-[20px] font-medium leading-snug tracking-[-0.02em] text-ink">{u.h}</p>
              <p className="mt-1.5 max-w-[34rem] text-[16px] leading-[1.6] text-ink-muted">{u.p}</p>
            </m.li>))}
        </ul>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {c.small.map((u, i) => (
            <m.li key={u.img} {...rise(reduce, i)} className="min-w-0">
              <UsePic u={u} lang={lang} />
              <p className="mt-4 text-[16.5px] font-medium leading-snug tracking-[-0.015em] text-ink">{u.h}</p>
            </m.li>))}
        </ul>
      </div>
    </section>);
}

/* Alternative banner (?banner=saha, Ata 2026-11-30): "sent from the office, opened on the floor". Two real-looking scenes
 * side by side: the manager assigning "Alerjen yönetimi" on a laptop, a cook watching its first step on a phone. The
 * notification travels from the office to the floor. Photos: generated over-the-shoulder shots with blank screens, the
 * real captures set into the screens (scratchpad mock/place.py). */
const BRIDGE = {
  en: { office: ["At the office", "Assigned in a minute."], floor: ["On the floor", "Opens on their phone."], note: ["New training: Allergen handling", "Assigned to you."] },
  tr: { office: ["Ofiste", "Bir dakikada atanır."], floor: ["Sahada", "Telefonunda açılır."], note: ["Yeni eğitim: Alerjen yönetimi", "Size atandı."] },
};
function Bridge({ lang, reduce, seen }: { lang: Lang; reduce: boolean | null; seen: boolean }) {
  const c = BRIDGE[lang]; const [run, setRun] = useState(0);
  useEffect(() => { if (reduce || !seen) return; const id = window.setInterval(() => setRun((x) => x + 1), 4200); return () => window.clearInterval(id); }, [reduce, seen]);
  const toast = (
    <div className="flex items-start gap-3 rounded-[16px] bg-[rgb(36_34_32/0.92)] px-3.5 py-3 shadow-[0_24px_50px_-18px_rgb(0_0_0/0.9)] ring-1 ring-white/[.14] backdrop-blur-md">
      <img src="/icon.svg" alt="" className="mt-0.5 h-7 w-7 shrink-0 rounded-[8px]" />
      <span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-semibold text-white">{c.note[0]}</span><span className="mt-0.5 block truncate text-[13px] text-white/70">{c.note[1]}</span></span>
    </div>);
  const pic = (n: "office" | "floor", alt: string) => { const f = n === "office" ? `office-${lang}` : "field-tr"; return (
    <div className="dark relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#171717]">
      <img src={`/v2/all/${f}-1000.webp`} srcSet={`/v2/all/${f}-1000.webp 1000w, /v2/all/${f}-1536.webp 1536w`} sizes="(min-width:768px) 50vw, 100vw" alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
    </div>); };
  return (
    <div className="relative mt-8 md:mt-12">
      <ul className="grid gap-x-6 gap-y-8 md:grid-cols-2">
        {([["office", c.office], ["floor", c.floor]] as const).map(([n, [h, p]]) => (
          <li key={n} className="min-w-0">{pic(n, h)}
            <p className="mt-5 text-[20px] font-medium leading-snug tracking-[-0.02em] text-ink">{h}</p>
            <p className="mt-1 text-[16px] text-ink-muted">{p}</p></li>))}
      </ul>
      {/* The notification leaves the office and lands on the floor (larger screens: left to right; phones: top to bottom). */}
      {!reduce && <>
        <m.div key={`d${run}`} aria-hidden="true" className="pointer-events-none absolute top-[26%] z-10 hidden w-[300px] -translate-x-1/2 md:block"
          initial={{ opacity: 0, left: "30%" }} animate={{ opacity: [0, 1, 1, 0], left: ["30%", "30%", "76%", "76%"] }} transition={{ duration: 3.6, times: [0, 0.18, 0.7, 1], ease: EASE }}>{toast}</m.div>
        <m.div key={`m${run}`} aria-hidden="true" className="pointer-events-none absolute left-1/2 z-10 w-[86%] -translate-x-1/2 md:hidden"
          initial={{ opacity: 0, top: "18%" }} animate={{ opacity: [0, 1, 1, 0], top: ["18%", "18%", "64%", "64%"] }} transition={{ duration: 3.6, times: [0, 0.18, 0.7, 1], ease: EASE }}>{toast}</m.div>
      </>}
    </div>);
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
    cards: [["Computer", "Library, assignments, readiness."], ["Tablet", "Full screen at the station."], ["Phone", "iPhone and Android."], ["QR label", "One scan, the right steps."]],
    notes: [["New training: Allergen handling", "Added to the Kitchen folder."], ["Your quiz is ready: Allergen handling", "You watched every step."], ["You passed", "You're ready for Allergen handling."]] },
  tr: { alt: "Flexlore bilgisayarda, tablette ve telefonda: hazırlık, eğitim ve quizi", k: "Tek platform", h: "Her ekranda.", h2: "Her vardiyada.", soon: "Yakında", now: "şimdi",
    cards: [["Bilgisayar", "Kütüphane, atama, hazırlık."], ["Tablet", "İstasyonda tam ekran."], ["Telefon", "iPhone ve Android."], ["QR etiket", "Tek okutma, doğru adımlar."]],
    notes: [["Yeni eğitim: Alerjen yönetimi", "Mutfak klasörüne eklendi."], ["Quizin hazır: Alerjen yönetimi", "Tüm adımları izledin."], ["Geçtin", "Artık Alerjen yönetimi için hazırsın."]] },
};
const PLAT_ICON = [Monitor, DeviceTablet, DeviceMobile, QrCode];
const NOTE_MS = 2400;
export function PlatformV2() {
  const { lang } = useLocale(); const c = PLAT[lang]; const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null); const near = useInView(ref, { margin: "300px 0px", once: true }); const seen = useInView(ref, { amount: 0.35 });
  // Notifications arrive one by one (newest on top), then the stack clears and starts again.
  const [n, setN] = useState(0);
  const [saha, setSaha] = useState(false); // ?banner=saha shows the office/floor alternative for comparison
  useEffect(() => { setSaha(new URLSearchParams(window.location.search).get("banner") === "saha"); }, []);
  useEffect(() => { if (reduce || !seen) return; const id = window.setInterval(() => setN((x) => (x + 1) % 5), NOTE_MS); return () => window.clearInterval(id); }, [reduce, seen]);
  const shown = reduce ? 3 : Math.min(n, 3);
  const toasts = (one: boolean) => c.notes.slice(0, shown).map(([t, b], i) => ({ t, b, i })).reverse().filter(({ i }) => (one ? i === shown - 1 : i >= shown - 2)).map(({ t, b, i }) => (
    <m.div key={`${i}-${lang}`} layout={!one} initial={reduce ? false : { opacity: 0, y: -16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`flex items-start gap-3 rounded-[16px] bg-[rgb(40_38_36/0.72)] px-3.5 py-3 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.9)] ring-1 ring-white/[.1] backdrop-blur-md ${one ? "absolute inset-x-3 top-0" : ""}`}>
      <img src="/icon.svg" alt="" className="mt-0.5 h-7 w-7 shrink-0 rounded-[8px]" />
      <span className="min-w-0 flex-1"><span className="flex items-baseline justify-between gap-2"><span className="truncate text-[13.5px] font-semibold text-white">{t}</span><span className="shrink-0 text-[11.5px] text-white/50">{c.now}</span></span>
        <span className="mt-0.5 block truncate text-[13px] text-white/70">{b}</span></span>
    </m.div>));
  return (
    <section id="platform" aria-labelledby="plat-h" className="section-y pt-0">
      <div className="container-x" ref={ref}>
        <Ch n="05">{c.k}</Ch><H2 id="plat-h" a={c.h} b={c.h2} className="max-w-[26ch]" />
        {saha ? <Bridge lang={lang} reduce={reduce} seen={seen} /> : <div className="dark mt-8 overflow-hidden rounded-[28px] bg-[#0f0d0b] ring-1 ring-white/[.06] md:mt-12">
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
        <ul className="mt-4 grid grid-cols-2 gap-2 md:mt-5 lg:grid-cols-4 lg:gap-3">
          {c.cards.map(([h, p], x) => { const Icon = PLAT_ICON[x]; const live = x !== 0 || WEB_LIVE; return (
            <li key={h} className="rounded-[18px] p-4 ring-1 ring-line md:p-5">
              <span className="flex items-center justify-between gap-2"><Icon size={20} aria-hidden="true" className="text-ink-muted" />
                {!live && <span className="rounded-full bg-white/[.08] px-2.5 py-0.5 text-[12px] font-medium text-ink-muted">{c.soon}</span>}</span>
              <span className="mt-4 block text-[17px] font-medium tracking-[-0.02em] text-ink md:text-[18px]">{h}</span>
              <span className="mt-1 hidden text-[15px] leading-[1.55] text-ink-muted sm:block">{p}</span>
            </li>); })}
        </ul>
      </div>
    </section>);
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
          <div role="tablist" aria-label={c.k} className="flex flex-col gap-1 lg:col-span-4">
            {c.tabs.map(([key, h, p], x) => { const Icon = CREATE_ICON[x]; const act = i === x; return (
              <button key={key} type="button" role="tab" aria-selected={act} onClick={() => { setI(x); setHeld(true); }}
                className={`rounded-[18px] px-4 py-3.5 text-start transition-colors duration-300 md:px-5 ${act ? "bg-[var(--card)]" : "hover:bg-white/[.03]"}`}>
                <span className="flex items-center gap-3">
                  <Icon size={20} aria-hidden="true" className={act ? "text-ink" : "text-ink-faint"} />
                  <span className={`text-[18px] font-medium tracking-[-0.02em] ${act ? "text-ink" : "text-ink-faint"}`}>{h}</span>
                </span>
                <span className={`grid transition-[grid-template-rows,opacity] duration-500 ${act ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="overflow-hidden"><span className="block ps-8 pt-1.5 text-[16px] leading-[1.6] text-ink-muted">{p}</span>
                    <span aria-hidden="true" className="ms-8 mt-3 block h-[2px] overflow-hidden rounded-full bg-white/10">
                      {act && <span key={`${i}-${run}`} className="block h-full origin-left rounded-full bg-white/80 rtl:origin-right" style={run ? { animation: "barfill 7s linear both" } : { transform: "none" }} />}</span></span>
                </span>
              </button>); })}
            <p className="mt-4 ps-4 text-[13px] leading-[1.5] text-ink-faint md:ps-5">{c.note}</p>
          </div>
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
