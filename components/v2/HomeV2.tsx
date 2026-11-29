"use client";
/* v2 demo home (2026-11-30, noindex). New chapters are built in the live site's own stage pattern (see StepsV3):
 * a compact list on one side (one open line, a small chip on the right), a large rounded stage on the other with a
 * softened real scene and the device standing in front of it, advancing every 6 s with a progress pill inside the stage.
 * Every screen is a real Flexlore screenshot (public/v2); each stage photo is the same kind of place as its screen. */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLocale } from "../i18n/LocaleProvider";
import { HOME2 } from "../i18n/home2";
import { Device } from "../AppScreens";
import { Ch, H2 } from "../v3/Home";
import { rise } from "../v3/Top";
import { EASE } from "../ui/Reveal";
import { Check, DeviceMobile, DeviceTablet, FilePdf, Monitor, Pause, PencilSimple, Play, QrCode, Scissors } from "../ui/icons";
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
/** Tablet and computer: a plain dark frame around the real screenshot (no maker's bezel). */
const Slate = ({ src, w, h, alt, wide }: { src: string; w: number; h: number; alt: string; wide?: boolean }) => (
  <div className={`absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-[#0b0b0b] shadow-[0_50px_80px_-30px_rgb(0_0_0/0.8),inset_0_0_0_1px_rgb(255_255_255/0.08)] ${wide ? "w-[86%] rounded-[16px] p-[0.8%]" : "h-[80%] rounded-[22px] p-[1.4%]"}`} style={{ aspectRatio: `${w} / ${h}` }}>
    <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${wide ? "rounded-[11px]" : "rounded-[16px]"}`} /></div>);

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
                <span key={`${i}-${run}`} className="block h-full origin-left rounded-full bg-[#EC6726] rtl:origin-right" style={x < i ? { transform: "none" } : x === i ? (run ? { animation: "barfill 6s linear both" } : { transform: "none" }) : { transform: "scaleX(0)" }} /></span>)}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <m.div key={i} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}
                className={`${glass} absolute start-3 top-3 z-10 flex w-max max-w-[calc(100%-4.5rem)] items-center gap-2 !rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white md:start-5 md:top-5`}>
                <span className="truncate">{rows[i].chip}</span>
              </m.div>
            </AnimatePresence>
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
                      <span className="overflow-hidden"><span className="grid ps-9 pt-1.5 text-[14.5px] leading-[1.6] text-ink-muted">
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
  en: { k: "QR labels", h: "Stick it on the machine.", h2: "Scan to learn.", note: "Flexlore prepares the steps behind the code. You decide where the checkpoints go.",
    rows: [["The code is ready", "Every training has its own QR code. Print the label and stick it where the job is done. It keeps working when you change the steps.", "Print the label"],
      ["Scan, watch, do", "Anyone on the team scans it at the machine and the steps open in their own language. No searching, no asking around.", "Scanned at the machine"],
      ["Checkpoints you choose", "Pick the steps that must be done on site, like the top of a ladder. The next step opens only after that code is scanned there.", "Done on site"]] },
  tr: { k: "QR etiketleri", h: "Makineye yapıştırın.", h2: "Okutan öğrensin.", note: "Kodun arkasındaki adımları Flexlore hazırlar. Kontrol noktalarının yerine siz karar verirsiniz.",
    rows: [["Kod hazır", "Her eğitimin kendi QR kodu vardır. Etiketi yazdırın, işin yapıldığı yere yapıştırın. Adımları değiştirseniz de çalışmaya devam eder.", "Etiketi yazdırın"],
      ["Okut, izle, yap", "Ekipten biri kodu makinenin başında okutur, adımlar kendi dilinde açılır. Aramak da sormak da gerekmez.", "Makinede okutuldu"],
      ["Kontrol noktalarını siz seçersiniz", "Yerinde yapılması gereken adımları seçin, örneğin merdivenin tepesi. Sonraki adım ancak o kod orada okutulunca açılır.", "Yerinde yapıldı"]] },
} satisfies Record<Lang, { k: string; h: string; h2: string; note: string; rows: [string, string, string][] }>;
const QR_SHOT = ["qr", "ppe", "qr"] as const; const QR_ROLE = [0, 1, 0] as const;
export function QrV2() {
  const { lang, locale } = useLocale(); const c = QR[lang]; const roles = HOME2[locale].roles;
  return <StageSection id="qr" n="06" k={c.k} h={c.h} h2={c.h2} note={c.note} stages={["stage-uretim", "how-uretim", "stage-uretim"]}
    rows={c.rows.map(([h, p, chip], x) => ({ h, p, chip, tag: roles[QR_ROLE[x]] }))}
    device={(i) => <Phone label={c.rows[i][0]}><Shot name={`${QR_SHOT[i]}-${lang}`} eager /></Phone>} />;
}

/* ---------- Every language: the same housekeeping step, captioned in three languages ----------
 * The screens are the same step of "Make the bed" with the app's auto-translated captions (store set, real UI). */
const LANG = {
  en: { k: "Every language", h: "One standard.", h2: "Every language.", note: "Captions, step names and words follow each person's app language. Translation is automatic.", auto: "auto-translated" },
  tr: { k: "Her dil", h: "Tek standart.", h2: "Her dilde.", note: "Altyazılar, adım adları ve açıklamalar herkesin uygulama dilinde gelir. Çeviri otomatik yapılır.", auto: "otomatik çeviri" },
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
        <ol className="no-sb -mx-[var(--pad-x)] mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--pad-x)] pb-2 sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:gap-10">
          {LANG_ROWS.map((r, x) => (
            <m.li key={r.code} {...rise(reduce, x)} className="w-[74%] min-w-0 shrink-0 snap-center sm:w-auto">
              <div className="relative mx-auto aspect-[440/956] w-full max-w-[min(230px,calc((100svh-260px)*0.46))]" dir="ltr"><Device max label={r.name}><Shot name={`lang-${r.code}`} /></Device></div>
              <div className="mx-auto mt-6 flex max-w-[280px] items-start gap-3">
                <img src={`/flags/${r.flag}.svg`} alt="" width={24} height={24} className="mt-0.5 h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-line" />
                <div className="min-w-0">
                  <p className="text-[17px] font-medium tracking-[-0.02em] text-ink">{r.name}{x > 0 && <span className="ms-2 text-[12.5px] font-normal text-ink-faint">{c.auto}</span>}</p>
                  <p className="mt-1 text-[14.5px] leading-[1.55] text-ink-muted">“{r.line}”</p>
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
  en: { k: "How it works", h: "Three steps", h2: "to a ready team.", note: "Real app screens with sample content.",
    cards: [["film", "Film it", "Your best person does the job; you film it on a phone, right where it happens."],
      ["steps", "It becomes a training", "The video is cut into steps. Step names, short notes and a quiz come back as a draft for you to approve."],
      ["learn", "Your team learns", "Everyone watches on their own phone, in their own language, and takes the quiz. You see who is ready."]] },
  tr: { k: "Nasıl çalışır", h: "Üç adımda", h2: "hazır bir ekip.", note: "Uygulamanın kendi ekranları, örnek içerikle.",
    cards: [["film", "Çekin", "İşi en iyi yapan kişi yapar, siz işin başında telefonla çekersiniz."],
      ["steps", "Eğitime dönüşür", "Video adımlara ayrılır. Adım adları, kısa notlar ve quiz onayınıza taslak olarak gelir."],
      ["learn", "Ekip öğrenir", "Herkes kendi telefonunda, kendi dilinde izler ve quizi çözer. Kimin hazır olduğunu siz görürsünüz."]] },
};
export function ThreeStepsV2() {
  const { lang } = useLocale(); const c = THREE[lang]; const reduce = useReducedMotion();
  return (
    <section id="how" aria-labelledby="three-h" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-x">
        <Ch n="02">{c.k}</Ch><H2 id="three-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <ol className="no-sb -mx-[var(--pad-x)] mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--pad-x)] pb-2 sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:mt-16 lg:gap-10">
          {c.cards.map(([shot, h, p], i) => (
            <m.li key={shot} {...rise(reduce, i)} className="w-[74%] min-w-0 shrink-0 snap-center sm:w-auto">
              <div className="dark relative mx-auto aspect-[1290/2796] w-full max-w-[min(280px,calc((100svh-200px)*0.4614))] max-sm:max-w-[min(260px,calc((100svh-260px)*0.4614))] overflow-hidden rounded-[30px] bg-[#111] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] ring-1 ring-white/[.08]">
                <Shot name={`${shot}-${lang}`} alt={h} />
              </div>
              <div className="mx-auto mt-6 max-w-[300px]">
                <p className="text-[13px] tabular-nums text-ink-faint">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-[22px] font-medium leading-tight tracking-[-0.025em] text-ink">{h}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-muted">{p}</p>
              </div>
            </m.li>))}
        </ol>
        <p className="mt-8 text-center text-[13px] text-ink-faint">{c.note}</p>
      </div>
    </section>);
}

/* ---------- From the floor: a sideways row of real-work cards (hands on the job), each with the app's step chip ----------
 * Pictures: the approved hands set (2.0 store visuals) and stills of the site's own clips. Step names are the sample
 * trainings' real step names in the app. */
const FIELD = {
  en: { k: "From the floor", h: "Kitchens, hotels, factories.", h2: "Every shift.", note: "Steps from sample trainings.", prev: "Previous", next: "Next",
    sector: { cafe: "Café", plant: "Production", hotel: "Hotel", rest: "Restaurant" } },
  tr: { k: "Sahadan", h: "Mutfakta, otelde, fabrikada.", h2: "Her vardiyada.", note: "Örnek eğitimlerden adımlar.", prev: "Önceki", next: "Sonraki",
    sector: { cafe: "Kafe", plant: "Üretim", hotel: "Otel", rest: "Restoran" } },
};
type Sector = keyof typeof FIELD.en.sector;
const FIELD_CARDS: { img: string; big?: boolean; s: Sector; en: [string, string]; tr: [string, string] }[] = [
  { img: "latte", big: true, s: "cafe", en: ["Step 3 of 5", "Tilt the cup and pour from the centre"], tr: ["Adım 3 / 5", "Fincanı eğip ortadan dökün"] },
  { img: "guard", big: true, s: "plant", en: ["Step 2 of 4", "Close and lock the guard"], tr: ["Adım 2 / 4", "Koruyucuyu kapatıp kilitleyin"] },
  { img: "bed", big: true, s: "hotel", en: ["Step 3 of 5", "Fold the duvet corner and tuck it in"], tr: ["Adım 3 / 5", "Nevresimin köşesini katlayın"] },
  { img: "chop", big: true, s: "rest", en: ["Step 2 of 3", "Chop the parsley"], tr: ["Adım 2 / 3", "Maydanozu doğrayın"] },
  { img: "line", s: "plant", en: ["Step 3 of 4", "Start the line"], tr: ["Adım 3 / 4", "Hattı çalıştırın"] },
  { img: "fryer", big: true, s: "rest", en: ["Step 1 of 3", "Check the fryer oil"], tr: ["Adım 1 / 3", "Fritöz yağını kontrol edin"] },
  { img: "greens", big: true, s: "rest", en: ["Step 2 of 3", "Wash and prep the greens"], tr: ["Adım 2 / 3", "Yeşillikleri yıkayıp hazırlayın"] },
  { img: "espresso", s: "cafe", en: ["Step 2 of 4", "Lock the portafilter in"], tr: ["Adım 2 / 4", "Portafiltreyi takın"] },
  { img: "plate", big: true, s: "rest", en: ["Step 3 of 3", "Plate the main course"], tr: ["Adım 3 / 3", "Ana yemeği tabaklayın"] },
];
export function FieldV2() {
  const { lang } = useLocale(); const c = FIELD[lang]; const reduce = useReducedMotion(); const row = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => { const el = row.current; if (!el) return; const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16) * 2, behavior: reduce ? "auto" : "smooth" }); };
  return (
    <section id="field" aria-labelledby="field-h" className="section-y pt-0">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Ch n="07">{c.k}</Ch><H2 id="field-h" a={c.h} b={c.h2} className="max-w-[22ch]" /></div>
          <div className="hidden gap-2 md:flex">
            {([[-1, c.prev, "‹"], [1, c.next, "›"]] as const).map(([d, l, g]) => (
              <button key={l} type="button" onClick={() => go(d)} aria-label={l} className="grid h-11 w-11 place-items-center rounded-full bg-white/[.06] text-[22px] leading-none text-ink-muted ring-1 ring-white/[.08] transition-colors hover:text-ink">{g}</button>))}
          </div>
        </div>
      </div>
      {/* Full-bleed row: starts at the content edge, runs off the right side; snaps card by card. */}
      <ul ref={row} className="no-sb mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto lg:mt-14" style={{ paddingInline: "max(var(--pad-x), calc((100% - var(--container)) / 2))", scrollPaddingInline: "max(var(--pad-x), calc((100% - var(--container)) / 2))" }}>
        {FIELD_CARDS.map((f, i) => { const [n, step] = f[lang]; return (
          <m.li key={f.img} {...rise(reduce, Math.min(i, 4))} className="w-[72vw] shrink-0 snap-start sm:w-[42vw] md:w-[30vw] lg:w-[22vw] xl:w-[19vw]">
            <figure className="dark relative aspect-[3/4] overflow-hidden rounded-[24px] bg-[#171717]">
              <img src={`/v2/field/${f.img}-480.webp`} srcSet={f.big ? `/v2/field/${f.img}-480.webp 480w, /v2/field/${f.img}-960.webp 960w` : undefined} sizes="(min-width:1024px) 22vw, 72vw"
                alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] hover:scale-[1.04]" />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(16_16_16/0.35)_0%,rgb(16_16_16/0)_24%,rgb(16_16_16/0)_55%,rgb(16_16_16/0.88)_100%)]" />
              <span className={`${glass} absolute start-3 top-3 !rounded-full px-3 py-1 text-[12.5px] font-medium text-white`}>{c.sector[f.s]}</span>
              {/* The app's step caption, as the person watching sees it. */}
              <figcaption className="absolute inset-x-3 bottom-3 rounded-[16px] bg-[rgb(17_17_17/0.66)] px-3.5 py-2.5 text-white backdrop-blur-md">
                <span className="block text-[11.5px] text-white/60">{n}</span>
                <span className="mt-0.5 block text-[14.5px] font-medium leading-snug">{step}</span>
              </figcaption>
            </figure>
          </m.li>); })}
      </ul>
      <div className="container-x"><p className="mt-6 text-[13px] text-ink-faint">{c.note}</p></div>
    </section>);
}

/* ---------- In your business: one example day per industry, told as it would happen (after Mitti's stories) ----------
 * Marked as an example scenario: no customer, no numbers. Each beat has a time, what happens, and either a hands-on-the-job
 * picture or a crop of the real app screen for that moment. Only capabilities the app has today. */
type Beat = { t: string; h: string; p: string; img?: string; shot?: string };
type Scenario = { tab: string; photo: string; h: string; p: string; beats: [Beat, Beat, Beat] };
const SCEN: Record<Lang, { k: string; h: string; h2: string; tag: string; list: Scenario[] }> = {
  en: { k: "In your business", h: "In your business,", h2: "it works like this.", tag: "Example scenario", list: [
    { tab: "Restaurant", photo: "sec-restoran", h: "New menu on Monday, in every branch.", p: "The chef shows the new dish once. Every branch plates it the same way.", beats: [
      { t: "Friday, 3 pm", h: "The chef films it", p: "Plates the new dish during prep with a phone. No studio, no script.", img: "plate" },
      { t: "Friday, 3:20 pm", h: "Steps and a quiz, ready to approve", p: "Chop, cook, plate: each step named and a short quiz drafted. The chef approves and assigns it to the branches.", shot: "steps" },
      { t: "Monday, 7:30 am", h: "Who is ready, branch by branch", p: "Before opening you see who watched and who passed. Remind the rest with one tap.", shot: "ready" }] },
    { tab: "Hotel", photo: "sec-otel", h: "The season opens. The new team is ready on day one.", p: "The head housekeeper shows the room once. Everyone learns it in their own language.", beats: [
      { t: "A week before", h: "The head housekeeper films it", p: "Bed, bathroom, final check, step by step in a sample room.", img: "bed" },
      { t: "The same day", h: "Everyone in their own language", p: "Captions and step names are translated into each person's app language.", shot: "lang-es" },
      { t: "Day one", h: "No shadowing needed", p: "New staff prepare the room step by step and replay any step they need.", shot: "lang-en" }] },
    { tab: "Production", photo: "sec-uretim", h: "A night-shift changeover, without the expert on site.", p: "Your best operator's method stays on the machine.", beats: [
      { t: "Day shift", h: "The expert films it", p: "Records the changeover on the line, step by step.", shot: "film" },
      { t: "The same day", h: "A QR label on the machine", p: "Print the label and stick it on the machine. The locking step gets a checkpoint.", shot: "qr" },
      { t: "2 am", h: "Scan, watch, do", p: "The night shift scans the code. The next step opens only after the guard is locked and its code scanned there.", img: "guard" }] },
    { tab: "Franchise", photo: "sec-franchise", h: "Head office explains the new drink once. Every store makes it the same.", p: "One standard, every location, from the first cup.", beats: [
      { t: "Before the launch", h: "Head office films it", p: "The product team films the new drink once.", img: "latte" },
      { t: "The same day", h: "Watched and checked", p: "Assigned by role and store. Everyone watches the steps and takes a short quiz.", shot: "quiz" },
      { t: "Launch morning", h: "Who is ready, store by store", p: "See which stores are ready before the doors open.", shot: "ready" }] },
  ] },
  tr: { k: "Kendi işinizde", h: "Kendi işinizde", h2: "böyle çalışır.", tag: "Örnek senaryo", list: [
    { tab: "Restoran", photo: "sec-restoran", h: "Yeni menü pazartesi, bütün şubelerde.", p: "Şef yeni tabağı bir kez gösterir. Her şubede aynı tabak çıkar.", beats: [
      { t: "Cuma 15:00", h: "Şef çeker", p: "Yeni tabağı hazırlık sırasında telefonla çeker. Stüdyo da senaryo da yok.", img: "plate" },
      { t: "Cuma 15:20", h: "Adımlar ve quiz onaya hazır", p: "Doğrama, pişirme, tabaklama: her adımın adı ve kısa bir quiz hazır. Şef onaylar, şubelere atar.", shot: "steps" },
      { t: "Pazartesi 07:30", h: "Kim hazır, şube şube", p: "Açılıştan önce kim izledi, kim geçti görürsünüz. Kalanlara tek dokunuşla hatırlatırsınız.", shot: "ready" }] },
    { tab: "Otel", photo: "sec-otel", h: "Sezon açılıyor. Yeni ekip ilk gün hazır.", p: "Kat şefi odayı bir kez gösterir. Herkes kendi dilinde öğrenir.", beats: [
      { t: "Bir hafta önce", h: "Kat şefi çeker", p: "Örnek odada yatak, banyo, son kontrol; adım adım.", img: "bed" },
      { t: "Aynı gün", h: "Herkes kendi dilinde", p: "Altyazılar ve adım adları herkesin uygulama diline çevrilir.", shot: "lang-es" },
      { t: "İlk gün", h: "Yanında dolaştırmadan", p: "Yeni görevli odayı adım adım hazırlar, takıldığı adımı yeniden açar.", shot: "lang-tr" }] },
    { tab: "Üretim", photo: "sec-uretim", h: "Gece vardiyasında kalıp değişimi, usta yanınızda değilken.", p: "En iyi operatörünüzün yöntemi makinenin üstünde durur.", beats: [
      { t: "Gündüz vardiyası", h: "Usta çeker", p: "Değişimi kendi hattında, adım adım kayda alır.", shot: "film" },
      { t: "Aynı gün", h: "Makineye QR etiketi", p: "Etiket yazdırılır, makineye yapıştırılır. Kilitleme adımına kontrol noktası konur.", shot: "qr" },
      { t: "Gece 02:00", h: "Okut, izle, yap", p: "Gece vardiyası kodu okutur. Koruyucu kilitlenip kodu orada okutulmadan sonraki adım açılmaz.", img: "guard" }] },
    { tab: "Franchise", photo: "sec-franchise", h: "Merkez yeni içeceği bir kez anlatır. Bütün mağazalar aynı yapar.", p: "Tek standart, her şube, ilk fincandan itibaren.", beats: [
      { t: "Lansmandan önce", h: "Merkez çeker", p: "Ürün ekibi yeni içeceği bir kez çeker.", img: "latte" },
      { t: "Aynı gün", h: "İzlenir, quizle pekişir", p: "Role ve şubeye göre atanır. Herkes adımları izler, kısa quizi çözer.", shot: "quiz" },
      { t: "Lansman sabahı", h: "Kim hazır, mağaza mağaza", p: "Kapılar açılmadan hangi mağazanın hazır olduğunu görürsünüz.", shot: "ready" }] },
  ] },
};
/* Screens that exist in one language only are named in full ("lang-es"); the rest take the page language. */
const shotName = (s: string, lang: Lang) => (s.startsWith("lang-") ? s : `${s}-${lang}`);
export function ScenariosV2() {
  const { lang } = useLocale(); const c = SCEN[lang]; const reduce = useReducedMotion(); const [k, setK] = useState(0); const s = c.list[k];
  return (
    <section id="scenarios" aria-labelledby="scen-h" className="section-y pt-0">
      <div className="container-x">
        <Ch n="05">{c.k}</Ch><H2 id="scen-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <div role="tablist" aria-label={c.k} className="mt-10 flex gap-7 overflow-x-auto border-b border-line no-sb">
          {c.list.map((x, i) => (
            <button key={x.tab} type="button" role="tab" aria-selected={k === i} onClick={() => setK(i)}
              className={`relative min-h-11 shrink-0 pb-3 text-[16px] transition-colors ${k === i ? "text-ink" : "text-ink-faint hover:text-ink-muted"}`}>
              {x.tab}{k === i && <m.span layoutId="scen-tab" className="absolute inset-x-0 -bottom-px h-[2px] bg-ink" />}
            </button>))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <m.div key={`${lang}-${k}`} role="tabpanel" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }} className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-10">
            {/* The day's headline on the industry's own photo. */}
            <div className="dark relative min-h-[360px] overflow-hidden rounded-[28px] bg-[#171717] lg:col-span-7 lg:min-h-[560px]">
              <picture className="absolute inset-0"><source type="image/avif" srcSet={`/photos/${s.photo}-800.avif 800w, /photos/${s.photo}-1600.avif 1600w`} sizes="(min-width:1024px) 58vw, 100vw" />
                <img src={`/photos/${s.photo}-800.webp`} srcSet={`/photos/${s.photo}-800.webp 800w, /photos/${s.photo}-1600.webp 1600w`} sizes="(min-width:1024px) 58vw, 100vw" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" /></picture>
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(16_16_16/0.25)_0%,rgb(16_16_16/0)_30%,rgb(16_16_16/0.35)_55%,rgb(16_16_16/0.92)_100%)]" />
              <span className={`${glass} absolute start-5 top-5 !rounded-full px-3 py-1 text-[12.5px] font-medium text-white`}>{c.tag}</span>
              <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
                <h3 className="max-w-[20ch] text-[clamp(26px,3vw,40px)] font-medium leading-[1.08] tracking-[-0.03em] text-white">{s.h}</h3>
                <p className="mt-3 max-w-[34rem] text-[15.5px] leading-[1.55] text-white/75">{s.p}</p>
              </div>
            </div>
            {/* The day, beat by beat: time, what happens, and the moment itself. */}
            <ol className="relative flex flex-col justify-center gap-7 lg:col-span-5 before:absolute before:bottom-10 before:start-[39px] before:top-10 before:w-px before:bg-line">
              {s.beats.map((b, i) => (
                <m.li key={b.h} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.12 + i * 0.1 }} className="relative flex gap-5">
                  <div className="dark relative z-10 h-[104px] w-[78px] shrink-0 overflow-hidden rounded-[14px] bg-[#111] ring-1 ring-white/[.1]">
                    {b.img ? <img src={`/v2/field/${b.img}-480.webp`} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                      : <Shot name={shotName(b.shot ?? "", lang)} pos="50% 30%" />}
                  </div>
                  <div className="min-w-0 pt-1">
                    <p className="text-[12.5px] tabular-nums text-ink-faint">{b.t}</p>
                    <p className="mt-1 text-[18px] font-medium leading-snug tracking-[-0.02em] text-ink">{b.h}</p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.55] text-ink-muted">{b.p}</p>
                  </div>
                </m.li>))}
            </ol>
          </m.div>
        </AnimatePresence>
      </div>
    </section>);
}

/* ---------- From the desk to the floor: the platform, not only an app ----------
 * The manager works in the browser (library, assignments, readiness); the team learns on phone, iPad and at the QR label.
 * WEB_LIVE: the web workspace is on test (test-app.flexlore.com). Flip to true the day it opens to customers; until then
 * the computer card says "coming soon". Screens: real captures with sample data (Kadıköy Şube). */
export const WEB_LIVE = true; // Ata 2026-11-30: the web workspace opens with the new site.
const PLAT = {
  en: { k: "One platform", h: "Run it from the desk.", h2: "Learn it on the floor.", soon: "Coming soon",
    cards: [["Computer", "Build the library, assign trainings, see who is ready. The whole workspace in the browser.", "Readiness, at the desk"],
      ["iPad", "Full screen at a station or on the device the shift shares.", "At the station"],
      ["Phone", "iPhone and Android. Every training they are given, in their own language.", "In their pocket"],
      ["QR label", "Stuck on the machine. One scan opens the right steps, right there.", "On the job"]] },
  tr: { k: "Tek platform", h: "Masadan yönetin.", h2: "Sahada öğrensinler.", soon: "Yakında",
    cards: [["Bilgisayar", "Kütüphaneyi kurun, eğitimleri atayın, kimin hazır olduğunu görün. Tüm çalışma alanı tarayıcıda.", "Hazırlık, masada"],
      ["iPad", "İstasyonda ya da vardiyanın ortak cihazında tam ekran.", "İstasyonda"],
      ["Telefon", "iPhone ve Android. Kendisine verilen her eğitim, kendi dilinde.", "Cebinde"],
      ["QR etiket", "Makineye yapıştırılır. Tek okutma doğru adımları orada açar.", "İşin başında"]] },
};
const PLAT_ICON = [Monitor, DeviceTablet, DeviceMobile, QrCode];
export function PlatformV2() {
  const { lang } = useLocale(); const c = PLAT[lang]; const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null); const near = useInView(ref, { margin: "300px 0px", once: true });
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const deskY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -24]); const phoneY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, -70]);
  const view = (x: number) => x === 0 ? (<>
      <m.div style={{ y: deskY }} className="absolute inset-0">
      <div className="absolute left-[5%] top-[9%] w-[80%] overflow-hidden rounded-[14px] bg-[#0b0b0b] p-[0.6%] shadow-[0_50px_80px_-30px_rgb(0_0_0/0.8),inset_0_0_0_1px_rgb(255_255_255/0.08)]" style={{ aspectRatio: "1440 / 845" }}>
        <img src={`/v2/desk/ready-${lang}-1440.webp`} srcSet={`/v2/desk/ready-${lang}-1440.webp 1440w, /v2/desk/ready-${lang}-2880.webp 2880w`} sizes="(min-width:1024px) 900px, 90vw" alt={c.cards[0][0]} loading="lazy" decoding="async" className="h-full w-full rounded-[10px] object-cover object-left-top" /></div></m.div>
      <m.div style={{ y: phoneY, aspectRatio: "440 / 956" }} className="absolute bottom-[6%] right-[5%] h-[66%] rounded-[13%/6%] shadow-[0_40px_70px_-25px_rgb(0_0_0/0.85)]" dir="ltr">
        <Device max label={c.cards[2][0]}><Shot name={`list-${lang}`} eager /></Device></m.div></>)
    : x === 1 ? <Slate src="/v2/tablet-en-820.webp" w={1640} h={2360} alt={c.cards[1][0]} />
    : x === 2 ? <Phone label={c.cards[2][0]}><Shot name={`learn-${lang}`} eager /></Phone>
    : <Phone label={c.cards[3][0]}><Shot name={`qr-${lang}`} eager /></Phone>;
  return (
    <section id="platform" aria-labelledby="plat-h" className="section-y pt-0">
      <div className="container-x" ref={ref}>
        <Ch n="04">{c.k}</Ch><H2 id="plat-h" a={c.h} b={c.h2} className="max-w-[26ch]" />
        <m.div {...rise(reduce)} className="dark card-pro relative mt-8 aspect-[4/3] overflow-hidden rounded-[28px] bg-[#171717] md:mt-12 lg:aspect-[16/9]">
          {near && <div className={`absolute inset-0 ${reduce ? "" : "stage-zoom"}`}><StagePhoto n="how-franchise" /></div>}
          <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_55%,rgb(16_16_16/0.15)_0%,rgb(16_16_16/0.65)_100%)]" />
          {near && <AnimatePresence initial={false}><m.div key={i} className="absolute inset-0" initial={{ opacity: 0, y: reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.55, ease: EASE }}>{view(i)}</m.div></AnimatePresence>}
          <div className={`${glass} absolute start-3 top-3 z-10 !rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white md:start-5 md:top-5`}>{c.cards[i][2]}</div>
        </m.div>
        <div role="tablist" aria-label={c.k} className="mt-4 grid grid-cols-2 gap-2 md:mt-5 lg:grid-cols-4 lg:gap-3">
          {c.cards.map(([h, p], x) => { const Icon = PLAT_ICON[x]; const act = i === x; const live = x !== 0 || WEB_LIVE; return (
            <button key={h} type="button" role="tab" aria-selected={act} onClick={() => setI(x)}
              className={`group relative flex flex-col justify-start rounded-[18px] p-4 text-start ring-1 transition-colors duration-300 md:p-5 ${act ? "bg-[var(--card)] ring-line-strong" : "ring-line hover:bg-white/[.03]"}`}>
              <span className="flex items-center justify-between gap-2">
                <Icon size={20} aria-hidden="true" className={act ? "text-ink" : "text-ink-faint"} />
                {!live && <span className="rounded-full bg-white/[.08] px-2.5 py-0.5 text-[12px] font-medium text-ink-muted">{c.soon}</span>}
              </span>
              <span className={`mt-4 block text-[17px] font-medium tracking-[-0.02em] md:text-[18px] ${act ? "text-ink" : "text-ink-muted"}`}>{h}</span>
              <span className="mt-1 hidden text-[14px] leading-[1.55] text-ink-muted sm:block">{p}</span>
            </button>); })}
        </div>
      </div>
    </section>);
}

/* ---------- Whatever you have becomes a training: video, PDF or a few sentences (web workspace) ----------
 * Truth (web app on test, 2026-11-30): each path gives a draft of steps; nothing enters the training until the manager
 * reviews it ("I reviewed" tick). Screens: real captures with sample data, cropped above the sidebar's sample account. */
const CREATE = {
  en: { k: "Create", h: "Whatever you have", h2: "becomes a training.", note: "Every draft enters the training only after you review it.",
    tabs: [["cut", "From a video", "Upload a long video. It is split into steps, each with a suggested name and note. You move the cuts where you want them."],
      ["pdf", "From a PDF", "Upload the procedure or manual you already have. Its pages become a draft of steps, and a page's picture can go on its step."],
      ["describe", "By describing it", "Write the job in a few sentences. You get a draft of steps, each with the detail filled in, to check and add to the training."]] },
  tr: { k: "Eğitim oluşturma", h: "Elinizde ne varsa,", h2: "eğitime dönüşür.", note: "Her taslak, siz gözden geçirdikten sonra eğitime girer.",
    tabs: [["cut", "Videodan", "Uzun bir videoyu yükleyin. Adımlara bölünür, her adıma ad ve açıklama önerilir. Kesme noktalarını siz kaydırırsınız."],
      ["pdf", "PDF'ten", "Elinizdeki prosedürü ya da kılavuzu yükleyin. Sayfalar adım taslağına dönüşür, sayfanın görselini adıma ekleyebilirsiniz."],
      ["describe", "Anlatarak", "İşi birkaç cümleyle yazın. Her adımın ayrıntısı doldurulmuş bir taslak çıkar; gözden geçirip eğitime eklersiniz."]] },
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
        <Ch n="03">{c.k}</Ch><H2 id="create-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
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
                  <span className="overflow-hidden"><span className="block ps-8 pt-1.5 text-[14.5px] leading-[1.6] text-ink-muted">{p}</span>
                    <span aria-hidden="true" className="ms-8 mt-3 block h-[2px] overflow-hidden rounded-full bg-white/10">
                      {act && <span key={`${i}-${run}`} className="block h-full origin-left rounded-full bg-[#EC6726] rtl:origin-right" style={run ? { animation: "barfill 7s linear both" } : { transform: "none" }} />}</span></span>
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
