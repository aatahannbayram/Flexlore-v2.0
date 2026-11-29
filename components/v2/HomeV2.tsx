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
import { Check, Pause, Play } from "../ui/icons";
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
  en: { k: "QR labels", h: "Stick it on the machine.", h2: "Scan to learn.", note: "AI writes the steps behind the code. You decide where the checkpoints go.",
    rows: [["The code is ready", "Every training has its own QR code. Print the label and stick it where the job is done. It keeps working when you change the steps.", "Print the label"],
      ["Scan, watch, do", "Anyone on the team scans it at the machine and the steps open in their own language. No searching, no asking around.", "Scanned at the machine"],
      ["Checkpoints you choose", "Pick the steps that must be done on site, like the top of a ladder. The next step opens only after that code is scanned there.", "Done on site"]] },
  tr: { k: "QR etiketleri", h: "Makineye yapıştırın.", h2: "Okutan öğrensin.", note: "Kodun arkasındaki adımları yapay zekâ yazar. Kontrol noktalarının yerine siz karar verirsiniz.",
    rows: [["Kod hazır", "Her eğitimin kendi QR kodu vardır. Etiketi yazdırın, işin yapıldığı yere yapıştırın. Adımları değiştirseniz de çalışmaya devam eder.", "Etiketi yazdırın"],
      ["Okut, izle, yap", "Ekipten biri kodu makinenin başında okutur, adımlar kendi dilinde açılır. Aramak da sormak da gerekmez.", "Makinede okutuldu"],
      ["Kontrol noktalarını siz seçersiniz", "Yerinde yapılması gereken adımları seçin, örneğin merdivenin tepesi. Sonraki adım ancak o kod orada okutulunca açılır.", "Yerinde yapıldı"]] },
} satisfies Record<Lang, { k: string; h: string; h2: string; note: string; rows: [string, string, string][] }>;
const QR_SHOT = ["qr", "ppe", "qr"] as const; const QR_ROLE = [0, 1, 0] as const;
export function QrV2() {
  const { lang, locale } = useLocale(); const c = QR[lang]; const roles = HOME2[locale].roles;
  return <StageSection id="qr" n="02" k={c.k} h={c.h} h2={c.h2} note={c.note} stages={["stage-uretim", "how-uretim", "stage-uretim"]}
    rows={c.rows.map(([h, p, chip], x) => ({ h, p, chip, tag: roles[QR_ROLE[x]] }))}
    device={(i) => <Phone label={c.rows[i][0]}><Shot name={`${QR_SHOT[i]}-${lang}`} eager /></Phone>} />;
}

/* ---------- Every language: the same housekeeping step, captioned in three languages ----------
 * The screens are the same step of "Make the bed" with the app's auto-translated captions (store set, real UI). */
const LANG = {
  en: { k: "Every language", h: "One standard.", h2: "Every language.", note: "Captions, step names and words follow each person's app language. Translated by AI.", auto: "Auto-translated from English" },
  tr: { k: "Her dil", h: "Tek standart.", h2: "Her dilde.", note: "Altyazılar, adım adları ve açıklamalar herkesin uygulama dilinde gelir. Çeviriyi yapay zekâ yapar.", auto: "İngilizceden otomatik çevrildi" },
};
const LANG_ROWS: { code: "en" | "es" | "tr"; flag: string; name: string; line: string }[] = [
  { code: "en", flag: "us", name: "English", line: "Fold the duvet corner and tuck it in." },
  { code: "es", flag: "es", name: "Español", line: "Dobla la esquina del edredón y métela bien." },
  { code: "tr", flag: "tr", name: "Türkçe", line: "Nevresimin köşesini katlayıp şilteye sıkıca yerleştirin." },
];
export function LangV2() {
  const { lang } = useLocale(); const c = LANG[lang];
  const rows: Row[] = LANG_ROWS.map((r, x) => ({ h: r.name, p: `“${r.line}”`, chip: x === 0 ? r.name : `${c.auto} · ${r.name}`, tag: r.code.toUpperCase(),
    mark: <img src={`/flags/${r.flag}.svg`} alt="" width={24} height={24} className="h-full w-full object-cover" /> }));
  return <StageSection id="languages" n="04" k={c.k} h={c.h} h2={c.h2} note={c.note} stages={["how-otel", "stage-otel", "how-otel"]} rows={rows}
    device={(i) => <Phone label={LANG_ROWS[i].name}><Shot name={`lang-${LANG_ROWS[i].code}`} eager /></Phone>} />;
}

/* ---------- Every screen: one training on the phone, the tablet, the label and the computer ----------
 * Status is honest: the phone and iPad apps and QR labels are live; the web workspace is on test (coming soon). */
const EVERY = {
  en: { k: "Every screen", h: "One training.", h2: "Every screen.", live: "Available", soon: "Coming soon",
    rows: [["Phone", "iPhone and Android. The app your team carries, with every training they are given.", "In their pocket"],
      ["Tablet", "Full screen on iPad, for a station or a device the shift shares.", "At the station"],
      ["QR on the job", "The printed label opens the right training at the machine, in a second.", "On the machine"],
      ["Computer", "The full workspace in the browser: build the library, assign, see who is ready.", "At the desk"]] },
  tr: { k: "Her ekranda", h: "Bir eğitim.", h2: "Her ekranda.", live: "Kullanımda", soon: "Yakında",
    rows: [["Telefon", "iPhone ve Android. Ekibinizin cebindeki uygulama, kendisine verilen her eğitimle.", "Cebinde"],
      ["Tablet", "iPad'de tam ekran, istasyon ya da vardiyanın ortak cihazı için.", "İstasyonda"],
      ["İşin başında QR", "Basılı etiket, makinenin başında doğru eğitimi bir saniyede açar.", "Makinede"],
      ["Bilgisayar", "Tarayıcıda tüm çalışma alanı: kütüphaneyi kurun, atayın, kimin hazır olduğunu görün.", "Masada"]] },
};
export function EverywhereV2() {
  const { lang } = useLocale(); const c = EVERY[lang];
  const rows: Row[] = c.rows.map(([h, p, chip], x) => ({ h, p, chip, tag: x === 3 ? c.soon : c.live }));
  const device = (i: number) => i === 0 ? <Phone label={c.rows[0][0]}><Shot name={lang === "tr" ? "list-tr" : "home-en"} eager /></Phone>
    : i === 1 ? <Slate src="/v2/tablet-en-820.webp" w={1640} h={2360} alt={c.rows[1][0]} />
    : i === 2 ? <Phone label={c.rows[2][0]}><Shot name={`qr-${lang}`} eager /></Phone>
    : <Slate src="/v2/desk-en-1440.webp" w={2880} h={1800} alt={c.rows[3][0]} wide />;
  return <StageSection id="everywhere" n="04" k={c.k} h={c.h} h2={c.h2} stages={["how-firin", "how-restoran", "stage-uretim", "how-franchise"]} rows={rows} device={device} />;
}

/* ---------- Three steps: the logic at a glance (after Shift's "three screens, one line each") ----------
 * No phone frame: each card is the app's own screen, full height, with the real job behind its UI (factory, kitchen,
 * hotel), so the screen reads as a scene from the floor. One short line under each. */
const THREE = {
  en: { k: "How it works", h: "Three steps", h2: "to a ready team.", note: "Real app screens with sample content.",
    cards: [["film", "Film it", "Your best person does the job; you film it on a phone, right where it happens."],
      ["steps", "AI splits it into steps", "The video is cut into steps. Names, words and a quiz are drafted for you to approve."],
      ["learn", "Your team learns", "Everyone watches on their own phone, in their own language, and takes the quiz. You see who is ready."]] },
  tr: { k: "Nasıl çalışır", h: "Üç adımda", h2: "hazır bir ekip.", note: "Uygulamanın kendi ekranları, örnek içerikle.",
    cards: [["film", "Çekin", "İşi en iyi yapan kişi yapar, siz işin başında telefonla çekersiniz."],
      ["steps", "Yapay zekâ adımlara böler", "Video adımlara ayrılır. Adlar, açıklamalar ve quiz siz onaylayın diye taslak olarak hazırlanır."],
      ["learn", "Ekip öğrenir", "Herkes kendi telefonunda, kendi dilinde izler ve quizi çözer. Kimin hazır olduğunu siz görürsünüz."]] },
};
export function ThreeStepsV2() {
  const { lang } = useLocale(); const c = THREE[lang]; const reduce = useReducedMotion();
  return (
    <section id="how" aria-labelledby="three-h" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-x">
        <Ch n="01">{c.k}</Ch><H2 id="three-h" a={c.h} b={c.h2} className="max-w-[24ch]" />
        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:mt-16 lg:gap-10">
          {c.cards.map(([shot, h, p], i) => (
            <m.li key={shot} {...rise(reduce, i)} className="min-w-0">
              <div className="dark relative mx-auto aspect-[1290/2796] w-full max-w-[min(280px,calc((100svh-200px)*0.4614))] overflow-hidden rounded-[30px] bg-[#111] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] ring-1 ring-white/[.08]">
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
          <div><Ch n="03">{c.k}</Ch><H2 id="field-h" a={c.h} b={c.h2} className="max-w-[22ch]" /></div>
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
