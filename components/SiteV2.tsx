"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { TrustStrip } from "./home/TrustStrip";
import { HeroV3, type HeroCopy } from "./v3/Top";

/** The v2 headline: the value (the job done right, the same on every shift), not a speed promise. Other locales keep the live one. */
const HERO: Record<string, HeroCopy> = {
  en: { h1a: "The right way to do the job,", h1b: "on every shift.", hl: "right",
    sub: "Film your best person's method once. Flexlore teaches it to every shift, step by step." },
  tr: { h1a: "İşin doğru yapılışı,", h1b: "her vardiyada aynı.", hl: "doğru",
    sub: "Ustanızın yöntemini bir kez çekin. Flexlore onu her vardiyaya adım adım öğretir." },
};
/** Sectors on v2: one short line per industry (Ata 2026-11-30: fewer words, more meaning). Order as in SectorsV3. */
const SECTOR_LINES: Record<string, readonly string[]> = {
  en: ["The same dish in every branch.", "Your best operator's method, every shift.", "Every room to the same standard.", "Every store, the same experience."],
  tr: ["Her şubede aynı tabak.", "Ustanın yöntemi, her vardiyada.", "Her oda aynı standartta.", "Her mağazada aynı deneyim."],
};
/** "Why" on v2: one short line per reason (fewer words, Ata 2026-11-30). */
const WHY_CARDS: Record<string, readonly (readonly [string, string])[]> = {
  en: [["Know-how stays", "Your expert's method stays, even on their day off."], ["Video, not paper", "Short steps instead of manuals nobody reads."], ["Made for the floor", "Filmed on a phone, watched on a phone."]],
  tr: [["Ustalık şirkette kalır", "Usta izne çıksa da yöntemi sizde."], ["Kâğıt yerine video", "Kimsenin okumadığı kılavuz yerine kısa adımlar."], ["Saha için yapıldı", "Telefonla çekilir, telefonda izlenir."]],
};
import { WhyV3, SectorsV3, CasesV3, EndV3 } from "./v3/Home";
import { ThreeStepsV2, AiV2, CreateV2, PlatformV2, UseV2, QrV2, LangV2, ExtV2, LinksV2 } from "./v2/HomeV2";
import { useLocale } from "./i18n/LocaleProvider";
import { VideoPause } from "./ui/SmartVideo";

/** /v2 demo (noindex, not in the sitemap): the approved hero, the new story chapters with real screens, then the approved
 *  industries, customers and closing card. */
export default function SiteV2() {
  const { d, locale } = useLocale(); const [paused, setPaused] = useState(false); const reduce = useReducedMotion();
  // The v3 sections use the page-wide .rv reveal; run it here too.
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".home-v3 .rv")]; if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => { el.classList.add("rv-js"); io.observe(el); }); return () => io.disconnect();
  }, []);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-3 focus:text-bg">{d.nav.skip}</a>
      <Header home paused={paused} setPaused={setPaused} motionOk={!reduce} />
      <VideoPause.Provider value={paused}>
        <main id="main" lang={locale} className="home-v3">
          <HeroV3 copy={HERO[locale]} calm band><TrustStrip as="div" lang={locale} label={d.trust.programs} /></HeroV3>
          <WhyV3 n="01" cards={WHY_CARDS[locale]} /><ThreeStepsV2 /><AiV2 /><CreateV2 /><PlatformV2 /><UseV2 /><QrV2 /><LangV2 /><ExtV2 n="09" /><LinksV2 n="10" />
          <SectorsV3 n="11" lines={SECTOR_LINES[locale]} /><CasesV3 n="12" soon={false} /><EndV3 />
        </main>
      </VideoPause.Provider>
      <Footer />
    </>);
}
