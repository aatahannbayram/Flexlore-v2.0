"use client";
/* v2 demo home (2026-11-30, noindex). New chapters are built in the live site's own stage pattern (see StepsV3):
 * a compact step list on one side (role chips, one open line), a large rounded stage on the other with a softened real
 * scene and the phone standing in front of it, steps advancing every 6 s with a progress pill inside the stage.
 * Every phone screen is a real Flexlore screenshot (public/v2); the stage photo is the same kind of place as the screen. */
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

const glass = "rounded-[16px] bg-[rgb(24_24_24/0.62)]";

/* ---------- QR labels: the code is ready, the team scans and learns, checkpoints you choose ----------
 * Truth (2026-11-30, app 2.0.1 + backend): every training has its own QR code (made when the manager opens the QR screen,
 * printed as a PDF label that keeps working when the steps change); scanning opens the steps in the person's language;
 * checkpoints are picked by the manager per step (no AI suggestion exists). AI writes the steps behind the code. */
const QR = {
  en: { k: "QR labels", h: "Stick it on the machine.", h2: "Scan to learn.",
    steps: [["The code is ready", "Every training has its own QR code. Print the label and stick it where the job is done. It keeps working when you change the steps.", "Print the label"],
      ["Scan, watch, do", "Anyone on the team scans it at the machine and the steps open in their own language. No searching, no asking around.", "Scanned at the machine"],
      ["Checkpoints you choose", "Pick the steps that must be done on site, like the top of a ladder. The next step opens only after that code is scanned there.", "Done on site"]] as [string, string, string][],
    note: "AI writes the steps behind the code. You decide where the checkpoints go.", play: "Play", pause: "Pause" },
  tr: { k: "QR etiketleri", h: "Makineye yapıştırın.", h2: "Okutan öğrensin.",
    steps: [["Kod hazır", "Her eğitimin kendi QR kodu vardır. Etiketi yazdırın, işin yapıldığı yere yapıştırın. Adımları değiştirseniz de çalışmaya devam eder.", "Etiketi yazdırın"],
      ["Okut, izle, yap", "Ekipten biri kodu makinenin başında okutur, adımlar kendi dilinde açılır. Aramak da sormak da gerekmez.", "Makinede okutuldu"],
      ["Kontrol noktalarını siz seçersiniz", "Yerinde yapılması gereken adımları seçin, örneğin merdivenin tepesi. Sonraki adım ancak o kod orada okutulunca açılır.", "Yerinde yapıldı"]] as [string, string, string][],
    note: "Kodun arkasındaki adımları yapay zekâ yazar. Kontrol noktalarının yerine siz karar verirsiniz.", play: "Oynat", pause: "Duraklat" },
};
/* Screen and stage per step: the QR screen on the line, the PPE steps it opens, the QR screen's checkpoint list. */
const QR_SHOT = ["qr", "ppe", "qr"] as const;
const QR_STAGE = ["stage-uretim", "how-uretim", "stage-uretim"] as const;
/* Who holds the phone: 0 you (the manager), 1 your team. */
const QR_ROLE = [0, 1, 0] as const;

function StagePhoto({ n }: { n: string }) {
  return (<picture><source type="image/avif" srcSet={`/photos/${n}-800.avif 800w, /photos/${n}-1600.avif 1600w`} sizes="(min-width:1024px) 55vw, 100vw" />
    <img src={`/photos/${n}-1600.webp`} srcSet={`/photos/${n}-800.webp 800w, /photos/${n}-1600.webp 1600w`} sizes="(min-width:1024px) 55vw, 100vw" alt="" decoding="async" loading="lazy"
      style={{ objectPosition: "60% 40%" }} className="absolute inset-0 h-full w-full scale-[1.06] object-cover blur-[6px]" /></picture>);
}

export function QrV2() {
  const { lang, locale } = useLocale(); const c = QR[lang]; const roles = HOME2[locale].roles; const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null); const on = useInView(ref, { amount: 0.35 }); const near = useInView(ref, { margin: "300px 0px", once: true });
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false); const run = on && !paused && !reduce;
  useEffect(() => { if (!run) return; const t = window.setTimeout(() => setI((k) => (k + 1) % c.steps.length), 6000); return () => window.clearTimeout(t); }, [run, i, c.steps.length]);
  return (
    <section id="qr" aria-labelledby="qr-h" className="section-y pt-0">
      <div className="container-x">
        <Ch n="02">{c.k}</Ch><H2 id="qr-h" a={c.h} b={c.h2} className="max-w-[30ch]" />
        <div ref={ref} className="mt-8 grid gap-5 md:mt-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* The stage: the production line, softened, the phone standing in front of it with the real screen. */}
          <m.div {...rise(reduce)} className="dark card-pro relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#171717] sm:aspect-[16/11] lg:order-last lg:col-span-7 lg:aspect-auto lg:h-[600px]">
            <AnimatePresence initial={false}>
              <m.div key={QR_STAGE[i]} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}>
                {near && <div className={`absolute inset-0 ${reduce ? "" : "stage-zoom"}`}><StagePhoto n={QR_STAGE[i]} /></div>}
              </m.div>
            </AnimatePresence>
            <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_55%,rgb(16_16_16/0.05)_0%,rgb(16_16_16/0.55)_100%)]" />
            {!reduce && <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? c.play : c.pause} className="absolute end-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-[rgb(24_24_24/0.7)] text-white/80 transition-colors hover:text-white md:end-5 md:top-5">{paused ? <Play size={15} weight="fill" aria-hidden="true" /> : <Pause size={15} weight="fill" aria-hidden="true" />}</button>}
            <div className="absolute left-1/2 top-[52%] h-[76%] -translate-x-1/2 -translate-y-1/2 rounded-[13%/6%] shadow-[0_50px_80px_-30px_rgb(0_0_0/0.8),0_18px_36px_-18px_rgb(0_0_0/0.55)] md:top-[48%] md:h-[80%]" style={{ aspectRatio: "440 / 956" }} dir="ltr">
              <Device max label={c.steps[i][0]}>{near ? <AnimatePresence initial={false}><m.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.35 }}><Shot name={`${QR_SHOT[i]}-${lang}`} eager /></m.div></AnimatePresence> : <div className="absolute inset-0 bg-[#111]" />}</Device>
            </div>
            <div aria-hidden="true" className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[rgb(17_17_17/0.55)] px-3 py-2.5 ring-1 ring-white/10 backdrop-blur-md md:bottom-5">
              {c.steps.map((_, k) => <span key={k} className="h-[3px] w-7 overflow-hidden rounded-full bg-white/20 md:w-10">
                <span key={`${i}-${run}`} className="block h-full origin-left rounded-full bg-[#EC6726] rtl:origin-right" style={k < i ? { transform: "none" } : k === i ? (run ? { animation: "barfill 6s linear both" } : { transform: "none" }) : { transform: "scaleX(0)" }} /></span>)}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <m.div key={i} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}
                className={`${glass} absolute start-3 top-3 flex w-max max-w-[calc(100%-4.5rem)] items-center gap-2 !rounded-full py-1.5 pe-3.5 ps-1.5 text-[13px] font-medium text-white md:start-5 md:top-5`}>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${QR_ROLE[i] ? "bg-[#F4F0EB] text-[#111]" : "bg-white/15"}`}>{roles[QR_ROLE[i]]}</span><span className="truncate">{c.steps[i][2]}</span>
              </m.div>
            </AnimatePresence>
          </m.div>
          {/* The three steps as the live "how it works" list: quiet rows on a rail, the open one lifts onto a card. */}
          <div className="flex min-w-0 flex-col lg:col-span-5">
            <ol className="relative flex flex-col gap-1 before:absolute before:bottom-6 before:start-[27px] before:top-6 before:w-px before:bg-line md:before:start-[31px]" role="tablist" aria-label={c.k}>
              {c.steps.map(([h, q], k) => { const act = i === k; const done = k < i; return (
                <li key={h}>
                  <button type="button" role="tab" aria-selected={act} onClick={() => setI(k)} onFocus={() => setI(k)}
                    className={`group relative w-full overflow-hidden rounded-[18px] px-4 py-3 text-start transition-colors duration-300 md:px-5 md:py-3.5 ${act ? "bg-[var(--card)]" : "hover:bg-white/[.03]"}`}>
                    <span className="flex items-center gap-3">
                      <span className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-semibold tabular-nums ring-1 transition-colors duration-300 ${act ? "bg-ink text-bg ring-ink" : done ? "bg-bg text-ink-muted ring-line-strong" : "bg-bg text-ink-faint ring-line"}`}>
                        {done ? <Check size={12} aria-hidden="true" /> : k + 1}</span>
                      <span className={`min-w-0 flex-1 text-[17px] font-medium leading-snug tracking-[-0.02em] transition-colors duration-300 md:text-[18px] ${act ? "text-ink" : done ? "text-ink-muted" : "text-ink-faint group-hover:text-ink-muted"}`}>{h}</span>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12.5px] font-medium transition-colors duration-300 ${act ? "bg-white/[.08] text-ink-muted" : "text-ink-faint"}`}>{roles[QR_ROLE[k]]}</span>
                    </span>
                    <span aria-hidden={!act} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${act ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <span className="overflow-hidden"><span className="grid ps-9 pt-1.5 text-[14.5px] leading-[1.6] text-ink-muted">
                        {c.steps.map(([, t], j) => <span key={j} aria-hidden={j !== k} className={`[grid-area:1/1] ${j === k ? "" : "invisible"}`}>{t}</span>)}</span></span>
                    </span>
                  </button>
                </li>); })}
            </ol>
            <p className="mt-5 ps-4 text-[13px] leading-[1.5] text-ink-faint md:ps-5">{c.note}</p>
          </div>
        </div>
      </div>
    </section>);
}
