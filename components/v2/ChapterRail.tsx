"use client";
/* The story's table of contents, on wide screens only: a quiet column of chapter numbers at the left edge. The chapter being
 * read shows its name (from 1536 px, where the margin has room); a click scrolls there. It stays hidden over the hero and the footer (no chapter on screen). */
import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useLocale } from "../i18n/LocaleProvider";

type Chapter = { sel: string; en: string; tr: string };
const CHAPTERS: Chapter[] = [
  { sel: 'section[aria-labelledby="why-h"]', en: "Why", tr: "Neden" },
  { sel: "#how", en: "How it works", tr: "Nasıl çalışır" },
  { sel: "#create", en: "Create", tr: "Eğitim oluşturma" },
  { sel: "#platform", en: "One platform", tr: "Tek platform" },
  { sel: "#scenarios", en: "In your business", tr: "Kendi işinizde" },
  { sel: "#qr", en: "QR labels", tr: "QR etiketleri" },
  { sel: "#field", en: "From the floor", tr: "Sahadan" },
  { sel: "#languages", en: "Every language", tr: "Her dil" },
  { sel: "#industries", en: "Industries", tr: "Sektörler" },
  { sel: "#customers", en: "Customers", tr: "Müşteriler" },
];

export function ChapterRail() {
  const { lang } = useLocale(); const reduce = useReducedMotion(); const [cur, setCur] = useState(-1);
  useEffect(() => {
    const els = CHAPTERS.map((c) => document.querySelector<HTMLElement>(c.sel));
    // The chapter whose box crosses the middle of the screen is the one being read.
    const pick = () => { const mid = innerHeight / 2; let k = -1;
      els.forEach((el, x) => { if (!el) return; const r = el.getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) k = x; }); setCur(k); };
    pick(); addEventListener("scroll", pick, { passive: true }); addEventListener("resize", pick);
    return () => { removeEventListener("scroll", pick); removeEventListener("resize", pick); };
  }, []);
  const go = (x: number) => document.querySelector(CHAPTERS[x].sel)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  return (
    <AnimatePresence>
      {cur >= 0 && (
        <m.nav aria-label={lang === "tr" ? "Bölümler" : "Chapters"} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.35 }}
          className="fixed start-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
          <ol className="flex flex-col gap-1">
            {CHAPTERS.map((c, x) => { const act = x === cur; return (
              <li key={c.sel}>
                <button type="button" onClick={() => go(x)} aria-current={act ? "true" : undefined}
                  className={`group flex h-7 items-center gap-3 text-[12px] tabular-nums transition-colors duration-300 ${act ? "text-ink" : "text-ink-faint hover:text-ink-muted"}`}>
                  <span className={`h-px transition-all duration-500 ${act ? "w-8 bg-[#EC6726]" : "w-4 bg-current opacity-50 group-hover:w-6"}`} />
                  <span>{String(x + 1).padStart(2, "0")}</span>
                  <span className={`hidden whitespace-nowrap transition-opacity 2xl:inline duration-300 ${act ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>{c[lang]}</span>
                </button>
              </li>); })}
          </ol>
        </m.nav>)}
    </AnimatePresence>);
}
