"use client";
/* v3 home page, first screen: hero (B1), plus the shared photo, kicker and heading helpers.
 * The rest of the page is in ./Home.tsx and loads after this. */
import { useCallback, useEffect, useState } from "react";
import { Device, WorkScreen, CheckRing } from "../AppScreens";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { SITE } from "../config";
import { useLocale } from "../i18n/LocaleProvider";
import { StoreButtons } from "../Icons";
import { VideoModal } from "../ui/VideoModal";
import { Play } from "../ui/icons";
import { track } from "../track";
import M from "./media.json";

export type Media = keyof typeof M;
/** A v3 photo. Landscape AVIF/WebP at 800 and 1600, JPG fallback; `portrait` adds the 4:5 crop for phones. */
export function Photo({ n, sizes = "100vw", className = "", priority = false, portrait = false, alt = "" }: { n: Media; sizes?: string; className?: string; priority?: boolean; portrait?: boolean; alt?: string }) {
  const b = `/media/v3/${n}`;
  return (
    <picture>
      {portrait && <source media="(max-width: 767px)" type="image/avif" srcSet={`${b}-m.avif`} />}
      {portrait && <source media="(max-width: 767px)" type="image/webp" srcSet={`${b}-m.webp`} />}
      <source type="image/avif" srcSet={`${b}-800.avif 800w, ${b}-1600.avif 1600w`} sizes={sizes} />
      <source type="image/webp" srcSet={`${b}-800.webp 800w, ${b}-1600.webp 1600w`} sizes={sizes} />
      <img src={`${b}-1600.jpg`} alt={alt} decoding="async" loading={priority ? "eager" : "lazy"} {...(priority ? { fetchPriority: "high" as const } : {})}
        className={className} style={{ objectPosition: portrait ? undefined : M[n].pos }} />
    </picture>);
}

export const Kicker = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`text-[14px] font-medium tracking-[-0.005em] ${light ? "text-white/70" : "text-ink-faint"}`}>{children}</p>);
/** Two-tone heading: the set-up in ink, the result in orange. */
export const H2 = ({ id, a, b, className = "" }: { id: string; a: string; b?: string; className?: string }) => (
  <h2 id={id} className={`v4-h2 mt-4 ${className}`}>{a}{b && <> <span className="text-ink-faint">{b}</span></>}</h2>);
export const rise = (reduce: boolean | null, i = 0) => reduce ? {} : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-8% 0px" }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: i * 0.06 } };

/* Over the headline: one quiet line naming the trade of the scene on screen (existing 8-language copy). */
function Eyebrow({ word, k }: { word: string; k: number }) {
  const { d } = useLocale(); const h = d.hero;
  return (
    <p className="hs-in flex items-center justify-center gap-3 text-[14px] text-white/60">
      <span aria-hidden="true" className="h-px w-8 bg-white/30" />
      <span className="truncate">{h.rotPre}<AnimatePresence mode="wait" initial={false}><m.span key={k} className="font-medium text-white/95" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.22, ease: "easeOut" }}>{word}</m.span></AnimatePresence>{h.rotPost}</span>
    </p>);
}

/* The world behind the phone is the step the phone is playing: the same real clips (production line, warehouse,
 * kitchen), full-bleed, a little softened and darkened, with a warm orange wash. The phone leads; the page follows its
 * steps, and the eyebrow names the trade of the scene. Only the first poster is in the page as sent; the clips load
 * once the page is idle. Reduced motion: the first poster, still. */
const SCENES = [{ clip: "line", rot: 1 }, { clip: "warehouse", rot: 4 }, { clip: "steam", rot: 0 }] as const;
function Scene({ k, rest, reduce, calm }: { k: number; rest: boolean; reduce: boolean | null; calm?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 hidden overflow-hidden md:block">
      {SCENES.map((s, i) => { const on = i === k; return (
        <div key={s.clip} className={`absolute inset-0 transition-opacity duration-700 ease-out ${on ? "opacity-100" : "opacity-0"}`}>
          {rest && !reduce
            ? <video onLoadedMetadata={(e) => { e.currentTarget.playbackRate = 0.6; }} className={`h-full w-full scale-[1.08] object-cover blur-[5px] saturate-[1.2] contrast-[1.06] brightness-[0.92] ${on ? "stage-zoom" : ""}`} src={`/video/${s.clip}.mp4`} poster={`/video/${s.clip}.webp`} muted loop playsInline autoPlay preload="auto" />
            /* The poster comes through <picture> with a media query, so phones never download it. */
            : (i === 0 || rest) && <picture><source media="(min-width: 768px)" srcSet={`/video/${s.clip}.webp`} /><img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" decoding="async" {...(i === 0 ? { fetchPriority: "high" as const } : {})} className="h-full w-full scale-[1.08] object-cover blur-[5px] saturate-[1.2] contrast-[1.06] brightness-[0.92]" /></picture>}
        </div>); })}
      {/* Darker and calmer than the clip: a deep wash from the text side, a vignette that closes the corners, one warm
          glow behind the phone, and a long fade into the ground so the strip below starts on #111. */}
      <span className="absolute inset-0 bg-[rgb(10_10_10/0.12)]" />
      <span className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_42%,rgb(10_10_10/0.72)_0%,rgb(10_10_10/0.55)_55%,rgb(10_10_10/0.82)_100%)]" />
      <span className="absolute inset-0 bg-[rgb(10_10_10/0.4)] md:hidden" />
      <span className="absolute inset-0 bg-[radial-gradient(120%_100%_at_70%_45%,transparent_50%,rgb(8_8_8/0.55)_100%)]" />
      {!calm && <>
      <span className="absolute inset-0 bg-[radial-gradient(75%_55%_at_50%_0%,rgb(236_103_38/0.30)_0%,rgb(236_103_38/0.12)_45%,rgb(236_103_38/0)_80%)] mix-blend-screen" />
      <span className="absolute inset-0 bg-[radial-gradient(40%_45%_at_18%_42%,rgb(236_103_38/0.035)_0%,rgb(236_103_38/0)_70%)]" />
      </>}
      <span className="absolute inset-x-0 top-0 h-48 bg-[linear-gradient(to_bottom,rgb(12_12_12/0.85),rgb(12_12_12/0))]" />
      <span className="absolute inset-x-0 bottom-0 h-[45%] bg-[linear-gradient(to_top,#111111_8%,rgb(17_17_17/0.85)_35%,rgb(17_17_17/0))]" />
    </div>);
}

/* Phones: no clip behind the phone (too small to read, costly on mobile data and battery). A drawn backdrop instead:
 * a fine grid that fades out from the middle, a slow warm glow behind the phone and a soft light from the top.
 * CSS only (globals.css .m-hero-*), transform and opacity animations, still under reduced motion. */
function PhoneBackdrop({ calm }: { calm?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden md:hidden">
      <span className="m-hero-grid absolute inset-0" />
      {!calm && <span className="absolute inset-x-0 top-0 h-[75%] bg-[radial-gradient(90%_75%_at_50%_0%,rgb(236_103_38/0.30)_0%,rgb(236_103_38/0.12)_45%,transparent_80%)]" />}
      <span className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,#111111,rgb(17_17_17/0))]" />
    </div>);
}

/** Hero lines stand without a closing full stop (any language). */
const bare = (t: string) => t.replace(/[.。]\s*$/, "");
/** Letters that come into focus one after another (CSS only, .hs-ch). Words never break inside; RTL scripts keep
 *  whole words so letters stay joined. */
function Focus({ text, cls, start, hl, hlCls = "hero-ember" }: { text: string; cls: string; start: number; hl?: string; hlCls?: string }) {
  let i = 0; const joined = /[\u0600-\u06FF]/.test(text);
  return (<>{text.split(" ").map((w, k) => { const c0 = hl && w.toLocaleLowerCase().includes(hl.toLocaleLowerCase()) ? hlCls : cls; return (<span key={k}>{k > 0 && " "}
    <span className="inline-block whitespace-nowrap">{joined
      ? <span className={`hs-ch ${c0}`} style={{ animationDelay: `${start + (i += w.length) * 26}ms` }}>{w}</span>
      : [...w].map((c, j) => <span key={j} className={`hs-ch ${c0}`} style={{ animationDelay: `${start + i++ * 26}ms` }}>{c}</span>)}</span></span>); })}</>);
}
/* The one word in the promise that carries the ember (Krea-style headline, 2026-11-15). */
const HL: Record<string, string> = { en: "Minutes", tr: "dakikalar", de: "Minuten", nl: "minuten", fr: "minutes", es: "minutos", pt: "minutos", pl: "minut", ar: "دقائق" };
const STEP_DONE: Record<string, string> = { en: "Step complete", tr: "Adım tamamlandı", de: "Schritt erledigt", ar: "اكتملت الخطوة", es: "Paso completado", pt: "Etapa concluída", nl: "Stap voltooid", fr: "Étape terminée", pl: "Krok ukończony" };
/** `copy` replaces the headline and the line under it (the /v2 demo tries its own); `calm` drops the orange washes and
 *  the floating "step complete" note (/v2, Ata 2026-11-30: too much orange, text over text). The live home passes nothing. */
export type HeroCopy = { h1a: string; h1b: string; sub: string; hl: string };
/** The v2 hero's film band (after Opus's hero, Ata 2026-11-30): real clips sharp in a wide rounded frame, four quiet tabs on
 *  top (training, standards, notices, AI) that change the clip and the one notification on a phone rising from the bottom
 *  edge, half in view. Moves on by itself every 4.5 s; a tap picks a tab. Phones get each clip's poster still. */
const BAND = [{ clip: "steam", rot: 0 }, { clip: "line", rot: 1 }, { clip: "warehouse", rot: 4 }, { clip: "plating", rot: 0 }] as const;
const BAND_COPY: Record<string, { tabs: string[]; notes: [string, string][] }> = {
  en: { tabs: ["Training", "Standards", "Notices", "AI"], notes: [["Step complete", "Opening routine · 4 of 6"], ["Checkpoint confirmed", "Guard locked, code scanned on site"], ["Read and understood", "Urgent: inspection tomorrow morning"], ["Steps are ready", "Split into 6 steps, quiz drafted"]] },
  tr: { tabs: ["Eğitim", "Standart", "Duyuru", "Yapay zekâ"], notes: [["Adım tamamlandı", "Açılış rutini · 4/6"], ["Kontrol noktası onaylandı", "Koruyucu kilitlendi, kod yerinde okutuldu"], ["Okudum ve anladım", "Acil: Yarın sabah denetim var"], ["Adımlar hazır", "6 adıma bölündü, quiz taslağı hazır"]] },
};
function Band({ k, setK, rest, reduce, lang, label }: { k: number; setK: (n: number) => void; rest: boolean; reduce: boolean | null; lang: string; label: string }) {
  const c = BAND_COPY[lang] ?? BAND_COPY.en; const [held, setHeld] = useState(false);
  useEffect(() => { if (reduce || held) return; const id = window.setTimeout(() => setK((k + 1) % BAND.length), 4500); return () => window.clearTimeout(id); }, [k, reduce, held, setK]);
  return (
    <m.div initial={reduce ? false : { opacity: 0, scale: 0.965, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#171717] ring-1 ring-white/[.06] sm:aspect-[16/9] lg:aspect-[2.3/1]">
      {BAND.map((s, i) => { const on = i === k; return (
        <div key={s.clip} aria-hidden="true" className={`absolute inset-0 transition-opacity duration-1000 ease-out ${on ? "opacity-100" : "opacity-0"}`}>
          {rest && !reduce
            ? <video className={`h-full w-full object-cover brightness-[0.8] ${on ? "stage-zoom" : ""}`} src={`/video/${s.clip}.mp4`} poster={`/video/${s.clip}.webp`} muted loop playsInline autoPlay preload="auto" />
            : <img src={`/video/${s.clip}.webp`} alt="" decoding="async" loading={i === 0 ? "eager" : "lazy"} {...(i === 0 ? { fetchPriority: "high" as const } : {})} className={`h-full w-full object-cover brightness-[0.8] ${on && !reduce ? "stage-zoom" : ""}`} />}
        </div>); })}
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(17_17_17/0.35)_0%,rgb(17_17_17/0)_30%,rgb(17_17_17/0)_60%,rgb(17_17_17/0.55)_100%)]" />
      {/* The four tabs. */}
      <div role="tablist" aria-label={label} className="no-sb absolute inset-x-0 top-4 flex justify-center gap-1.5 overflow-x-auto px-4 sm:top-5">
        {c.tabs.map((t, i) => (
          <button key={t} type="button" role="tab" aria-selected={k === i} onClick={() => { setK(i); setHeld(true); }}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium backdrop-blur-md transition-colors duration-300 ${k === i ? "bg-white text-[#111]" : "bg-[rgb(17_17_17/0.45)] text-white/80 hover:text-white"}`}>{t}</button>))}
      </div>
      {/* The phone rising from the bottom edge, half in view, with the one notification for the tab. */}
      <div aria-hidden="true" className="absolute bottom-0 left-1/2 w-[58%] max-w-[270px] -translate-x-1/2 translate-y-[48%] sm:w-[26%] lg:w-[250px]" dir="ltr">
        <div className="rounded-[42px] shadow-[0_-20px_60px_-20px_rgb(0_0_0/0.8)]"><Device max label=""><div className="absolute inset-0 bg-[#0e0e0e]">
          {/* The app underneath, quiet, so the screen reads as a real phone. */}
          <img src={`/v2/list-${lang === "tr" ? "tr" : "en"}-780.webp`} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top opacity-40 blur-[1px]" />
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={k} initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-[5%] top-[13%] flex items-center gap-[4cqw] rounded-[6cqw] bg-[rgb(34_34_34/0.92)] px-[5cqw] py-[5cqw] shadow-[0_20px_40px_-16px_rgb(0_0_0/0.9)] ring-1 ring-white/[.1] backdrop-blur-md">
              <span className="grid h-[14cqw] w-[14cqw] shrink-0 place-items-center [&>svg]:h-full [&>svg]:w-full"><CheckRing on reduce={reduce} /></span>
              <span className="min-w-0 leading-tight"><span className="block truncate text-[7cqw] font-semibold text-white">{c.notes[k][0]}</span><span className="mt-[1.5cqw] block truncate text-[5.6cqw] text-white/65">{c.notes[k][1]}</span></span>
            </m.div>
          </AnimatePresence></div></Device></div>
      </div>
    </m.div>);
}

export function HeroV3({ children, copy, calm = false, band = false }: { children?: React.ReactNode; copy?: HeroCopy; calm?: boolean; band?: boolean }) {
  const { d, lang, locale } = useLocale(); const h = copy ? { ...d.hero, ...copy } : d.hero; const [demo, setDemo] = useState(false); const reduce = useReducedMotion();
  const [k, setK] = useState(0); const [ticks, setTicks] = useState(0); const [note, setNote] = useState(false);
  const onStep = useCallback((step: number, done: number) => { setK(step); setTicks((t) => { if (done > t) { setNote(true); } return done; }); }, []);
  useEffect(() => { if (!note) return; const id = window.setTimeout(() => setNote(false), 2200); return () => window.clearTimeout(id); }, [note, ticks]);
  /* The clips load once the page is idle, so the first paint stays light. */
  const [rest, setRest] = useState(false);
  useEffect(() => { if (!matchMedia("(min-width: 768px)").matches) return; // phones never load the clips
    const go = () => setRest(true); const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (document.readyState === "complete") { ric ? ric(go, { timeout: 2500 }) : window.setTimeout(go, 1500); } else window.addEventListener("load", () => (ric ? ric(go, { timeout: 2500 }) : window.setTimeout(go, 1500)), { once: true }); }, []);
  const word = h.rot[(band ? BAND[k % BAND.length].rot : SCENES[k].rot) % h.rot.length];
  return (
    <section aria-labelledby="hero-h" className="dark relative isolate overflow-hidden bg-[#111111] pt-[var(--header-h)] text-ink">
      {!band && <><Scene k={k} rest={rest} reduce={reduce} calm={calm} />
      <PhoneBackdrop calm={calm} /></>}
      <div className="container-x relative">
        <div className={`flex flex-col items-center text-center ${band ? "gap-y-10 pb-8 pt-10 md:gap-y-12 md:pt-14 lg:pt-16" : "gap-y-12 pb-10 pt-12 md:pb-12 md:pt-20 lg:pt-24"}`}>
          {/* The promise, wide: each sentence on one line on large screens. */}
          <div className="relative z-10 flex w-full max-w-[1000px] flex-col items-center">
            <Eyebrow word={word} k={k} />
            {/* "Train your team in minutes / not hours": the letters come into focus left to right (blur to sharp), the
                second line in the ember gradient. Screen readers get the plain sentence once. */}
            <h1 id="hero-h" className="kh kh-xl mt-6 [text-wrap:balance]">
              <span className="sr-only">{`${bare(h.h1a)} ${bare(h.h1b)}`}</span>
              <span aria-hidden="true" className="block"><Focus text={bare(h.h1a)} cls="hero-cream" start={180} hl={copy ? copy.hl : HL[locale]} /></span>
              <span aria-hidden="true" className="block"><Focus text={bare(h.h1b)} cls="hero-mute" start={180 + [...bare(h.h1a)].length * 26 + 120} /></span>
            </h1>
            <p className="hs-in mx-auto mt-6 hidden max-w-[36rem] text-[17px] leading-[1.6] text-white/70 md:block md:text-[19px]" style={{ animationDelay: "150ms" }}>{h.sub}</p>
            <div className="hs-in mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "250ms" }}>
              <a href={SITE.demo} className="grid min-h-11 place-items-center"><span className="btn btn-cta btn-38">{d.nav.cta}</span></a>
              <button type="button" onClick={() => { setDemo(true); track("watch_demo", { placement: "hero" }); }} className="grid min-h-11 place-items-center"><span className="btn btn-glass-2 btn-38"><Play size={12} weight="fill" aria-hidden="true" />{h.watch}</span></button>
            </div>
            {!band && <div className="hs-in mt-5 flex flex-wrap items-center justify-center gap-3 md:mt-6" style={{ animationDelay: "350ms" }}>
              <StoreButtons small lang={lang} className="opacity-70 transition-opacity hover:opacity-100 [&_img]:!h-8 [&_a]:!rounded-[6px] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
            </div>}
          </div>
          {/* The phone on the end side, playing the step the scene shows; a glass note pops beside it each time a
              step is ticked. */}
          {band ? <Band k={k} setK={setK} rest={rest} reduce={reduce} lang={lang} label={h.chip.t} />
          : <div className="relative flex w-full justify-center">
            <div className="hs-device relative w-[66%] max-w-[300px] lg:w-[300px]" style={{ animationDelay: "200ms" }} dir="ltr">
              <div className="hero-lift rounded-[42px] shadow-[0_60px_90px_-35px_rgb(0_0_0/0.85),0_20px_40px_-20px_rgb(0_0_0/0.6)]"><Device max label={h.chip.t}><WorkScreen active lang={lang} onStep={onStep} /></Device></div>
              <AnimatePresence>{note && !calm && (
                <m.div key={ticks} aria-hidden="true" initial={reduce ? false : { opacity: 0, x: 12, scale: 0.96 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={reduce ? undefined : { opacity: 0, x: -6 }} transition={{ duration: 0.22, ease: "easeOut" }}
                  className="absolute -start-[46%] top-[58%] flex items-center max-md:start-1/2 max-md:top-auto max-md:bottom-[14%] max-md:-translate-x-1/2 gap-2.5 whitespace-nowrap rounded-[16px] bg-[rgb(17_17_17/0.78)] py-2.5 pe-4 ps-3 text-white shadow-[0_24px_50px_-24px_rgb(0_0_0/0.95)] ring-1 ring-white/15 backdrop-blur-md lg:-start-[46%]">
                  <span className="grid h-7 w-7 place-items-center [&>svg]:h-7 [&>svg]:w-7"><CheckRing on reduce={reduce} /></span>
                  <span className="leading-tight"><span className="block text-[14px] font-semibold">{STEP_DONE[locale] ?? STEP_DONE.en}</span><span className="block text-[12px] text-white/70">{ticks}/6</span></span>
                </m.div>)}</AnimatePresence>
            </div>
          </div>}
        </div>
      </div>
      <div className="relative isolate pb-10 pt-2 md:pb-14">{children}</div>
      <VideoModal open={demo} onClose={() => setDemo(false)} title={h.watchTitle} youtubeId="4CLIlnp0L28" closeLabel={d.nav.close} />
    </section>);
}
