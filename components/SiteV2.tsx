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
    sub: "Record how your best people do the job, once. Flexlore turns it into step-by-step video training and shows who is ready at every location." },
  tr: { h1a: "İşin doğru yapılışı,", h1b: "her vardiyada aynı.", hl: "doğru",
    sub: "İşi en iyi yapan kişinin yöntemini bir kez kaydedin. Flexlore onu adım adım video eğitime dönüştürür, her şubede kimin hazır olduğunu gösterir." },
};
import { WhyV3, SectorsV3, CasesV3, EndV3 } from "./v3/Home";
import { ThreeStepsV2, CreateV2, PlatformV2, ScenariosV2, QrV2, FieldV2, LangV2 } from "./v2/HomeV2";
import { useLocale } from "./i18n/LocaleProvider";
import { ChapterRail } from "./v2/ChapterRail";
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
          <HeroV3 copy={HERO[locale]}><TrustStrip as="div" lang={locale} label={d.trust.programs} /></HeroV3>
          <WhyV3 n="01" /><ThreeStepsV2 /><CreateV2 /><PlatformV2 /><ScenariosV2 /><QrV2 /><FieldV2 /><LangV2 />
          <SectorsV3 n="09" /><CasesV3 n="10" soon={false} /><EndV3 />
        </main>
      </VideoPause.Provider>
      <ChapterRail />
      <Footer />
    </>);
}
