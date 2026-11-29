"use client";
/* v2 demo home (2026-11-30, noindex): the approved v3 language (two-tone headings, photo cards, glass, one calm rhythm)
 * with real app screens only. New chapters: the story on one pinned phone, QR labels, every language, every screen.
 * Every screen here is a real Flexlore screenshot (public/v2, from the 2.0 store set and the web showcase); nothing is
 * redrawn. Motion: one rise (12 px, 0.7 s), crossfades between screens, nothing that loops; reduced motion shows stills. */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useLocale } from "../i18n/LocaleProvider";
import { Device } from "../AppScreens";
import { Ch, Head, H2 } from "../v3/Home";
import { rise } from "../v3/Top";
import { Check, QrCode, DeviceMobile, DeviceTablet, Monitor, Microphone } from "../ui/icons";

type L = "en" | "tr";
const pick = <T,>(lang: L, v: { en: T; tr: T }) => v[lang];

/** One real screenshot at phone size (390/780 px wide WebP, AVIF where made). */
function Shot({ name, alt = "", eager = false, className = "" }: { name: string; alt?: string; eager?: boolean; className?: string }) {
  return (
    <picture className={`absolute inset-0 ${className}`}>
      <source type="image/avif" srcSet={`/v2/${name}-390.avif 390w, /v2/${name}-780.avif 780w`} sizes="(min-width:1024px) 340px, 70vw" />
      <img src={`/v2/${name}-390.webp`} srcSet={`/v2/${name}-390.webp 390w, /v2/${name}-780.webp 780w`} sizes="(min-width:1024px) 340px, 70vw"
        alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" />
    </picture>);
}

/* ---------- 01 The story on one phone ---------- */
const STORY = {
  en: { k: "How it works", h: "One job, filmed once.", h2: "Ready on every shift.", p: "Follow one job from the person who knows it best to everyone who needs it. Every screen below is the real app.",
    steps: [
      ["film", "Film the job once.", "Your best person does the job, you hold the phone. Tap Next when a new step starts. No studio, no script."],
      ["steps", "AI splits it into steps.", "Flexlore cuts the video into steps and writes each step's name and words. You check, change and publish."],
      ["learn", "Your team learns step by step.", "On their own phone, in their own language. Any step can be watched again, right at the job."],
      ["quiz", "AI writes the quiz.", "The questions come from the training itself. You approve them before anyone sees them."],
      ["ready", "See who is ready.", "Who watched and who passed, by person and location. Remind the ones who are not ready with one tap."],
      ["ask", "Ask out loud.", "Flex AI answers from your own trainings and shows the step that says so."],
    ] as [string, string, string][] },
  tr: { k: "Nasıl çalışır", h: "Bir iş, bir kez çekilir.", h2: "Her vardiyada hazır.", p: "Bir işi, onu en iyi bilen kişiden ona ihtiyacı olan herkese kadar izleyin. Aşağıdaki her ekran uygulamanın kendisi.",
    steps: [
      ["film", "İşi bir kez çekin.", "İşi en iyi yapan kişi yapar, siz telefonu tutarsınız. Yeni adım başlayınca İleri'ye dokunun. Stüdyo da senaryo da gerekmez."],
      ["steps", "Yapay zekâ adımlara böler.", "Flexlore videoyu adımlara ayırır, her adımın adını ve açıklamasını yazar. Siz kontrol eder, değiştirir, gönderirsiniz."],
      ["learn", "Ekibiniz adım adım öğrenir.", "Kendi telefonunda, kendi dilinde. Takıldığı adımı işin başında yeniden izler."],
      ["quiz", "Yapay zekâ quizi yazar.", "Sorular eğitimin kendisinden çıkar. Kimse görmeden önce siz onaylarsınız."],
      ["ready", "Kimin hazır olduğunu görün.", "Kim izledi, kim geçti; kişi ve şube bazında. Hazır olmayanlara tek dokunuşla hatırlatın."],
      ["ask", "Sesli sorun.", "Flex AI cevabı kendi eğitimlerinizden verir ve bunu söyleyen adımı gösterir."],
    ] as [string, string, string][] },
};

export function StoryV2() {
  const { lang } = useLocale(); const c = pick(lang, STORY); const reduce = useReducedMotion();
  const [act, setAct] = useState(0); const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setAct(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el)); return () => io.disconnect();
  }, []);
  return (
    <section id="how" aria-labelledby="how-h" className="section-y scroll-mt-[var(--header-h)]">
      <div className="container-x">
        <Head n="01" k={c.k} id="how-h" h={c.h} h2={c.h2} p={c.p} />
        <div className="mt-14 grid-12 gap-y-10 lg:mt-20">
          {/* Words: one chapter per step. Large screens scroll them past the pinned phone; phones stack each with its own screen. */}
          <ol className="col-span-12 lg:col-span-6">
            {c.steps.map(([shot, h, p], i) => { const on = act === i; return (
              <li key={shot} data-i={i} ref={(el) => { refs.current[i] = el; }} className="relative lg:flex lg:min-h-[78vh] lg:items-center">
                <m.div {...rise(reduce)} className="w-full">
                  <div className="flex items-baseline gap-4">
                    <span aria-hidden="true" className={`text-[13px] tabular-nums transition-colors duration-500 ${on ? "text-[var(--color-accent,#EC6726)]" : "text-ink-faint"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <h3 className={`text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.06] tracking-[-0.035em] transition-colors duration-500 lg:max-w-[16ch] ${on ? "text-ink" : "lg:text-ink/35 text-ink"}`}>{h}</h3>
                  </div>
                  <p className={`ms-[2.3rem] mt-4 max-w-[30rem] text-[16px] leading-[1.6] transition-colors duration-500 ${on ? "text-ink-soft" : "lg:text-ink/30 text-ink-soft"}`}>{p}</p>
                  {/* Phones and tablets: the step's own screen under its words. */}
                  <div className="ms-[2.3rem] mt-8 w-[min(64vw,280px)] lg:hidden"><Device label={h}><Shot name={`${shot}-${lang}`} /></Device></div>
                </m.div>
              </li>); })}
          </ol>
          {/* Large screens: one phone pinned in the middle of the view; the screens crossfade as the chapters pass. */}
          <div className="col-span-12 hidden lg:col-span-5 lg:col-start-8 lg:block">
            <div className="sticky top-[calc(50vh-min(34vw,360px))]">
              <div className="relative mx-auto w-[min(26vw,330px)]">
                <span aria-hidden="true" className="absolute -inset-[30%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(236_103_38/0.16),transparent)] blur-2xl" />
                <Device label={c.steps[act][1]}>
                  {c.steps.map(([shot], i) => (
                    <div key={shot} aria-hidden={act !== i} className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${act === i ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]"}`}>
                      <Shot name={`${shot}-${lang}`} eager={i === 0} />
                    </div>))}
                </Device>
                {/* Progress: six short marks under the phone, the current one filled. */}
                <div aria-hidden="true" className="mt-7 flex justify-center gap-1.5">
                  {c.steps.map((_, i) => <span key={i} className={`h-[3px] rounded-full transition-all duration-500 ${i === act ? "w-8 bg-[#EC6726]" : i < act ? "w-4 bg-white/40" : "w-4 bg-white/12"}`} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);
}

/* ---------- 02 QR labels ---------- */
const QR = {
  en: { k: "QR labels", h: "Stick it on the machine.", h2: "Scan to learn.", p: "The training lives where the work happens. No searching through folders, no asking who knows.",
    beats: [["Ready for every training", "Each training has its own QR code. Print the label and stick it where the job is done. It keeps working when you change the steps."],
      ["Scan, watch, do", "Anyone on the team scans it and the steps open right at the machine, in their own language."],
      ["Checkpoints you choose", "Pick the steps that must be done on site, like the top of a ladder. The next step opens only after that code is scanned there."]] as [string, string][],
    note: "AI writes the steps behind the code. You decide where the checkpoints go.", photoAlt: "A Flexlore QR label on a production machine" },
  tr: { k: "QR etiketleri", h: "Makineye yapıştırın.", h2: "Okutan öğrensin.", p: "Eğitim, işin yapıldığı yerde durur. Klasörde aramak da kimin bildiğini sormak da gerekmez.",
    beats: [["Her eğitimin kodu hazır", "Her eğitimin kendi QR kodu vardır. Etiketi yazdırın, işin yapıldığı yere yapıştırın. Adımları değiştirseniz de çalışmaya devam eder."],
      ["Okut, izle, yap", "Ekipten biri kodu okutur, adımlar makinenin başında, kendi dilinde açılır."],
      ["Kontrol noktalarını siz seçersiniz", "Yerinde yapılması gereken adımları seçin, örneğin merdivenin tepesi. Sonraki adım ancak o kod orada okutulunca açılır."]] as [string, string][],
    note: "Kodun arkasındaki adımları yapay zekâ yazar. Kontrol noktalarının yerine siz karar verirsiniz.", photoAlt: "Üretim makinesinde bir Flexlore QR etiketi" },
};
export function QrV2() {
  const { lang } = useLocale(); const c = pick(lang, QR); const reduce = useReducedMotion();
  return (
    <section id="qr" aria-labelledby="qr-h" className="section-y pt-0">
      <div className="container-x">
        <Head n="02" k={c.k} id="qr-h" h={c.h} h2={c.h2} p={c.p} />
        <div className="mt-12 grid-12 gap-y-6 lg:mt-16">
          {/* The scene: a real production photo, the app's own printed label settles onto it, and the phone that scanned it. */}
          <m.div {...rise(reduce)} className="dark relative col-span-12 aspect-[4/5] overflow-hidden rounded-[28px] bg-[#171717] sm:aspect-[16/11] lg:col-span-8">
            <picture className="absolute inset-0"><source type="image/avif" srcSet="/photos/hero-uretim-800.avif 800w, /photos/hero-uretim-1600.avif 1600w" sizes="(min-width:1024px) 66vw, 100vw" />
              <img src="/photos/hero-uretim-800.webp" srcSet="/photos/hero-uretim-800.webp 800w, /photos/hero-uretim-1600.webp 1600w" sizes="(min-width:1024px) 66vw, 100vw" alt={c.photoAlt} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: "40% 45%" }} /></picture>
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgb(16_16_16/0.15)_0%,rgb(16_16_16/0)_45%,rgb(16_16_16/0.55)_100%)]" />
            <m.img src={`/v2/qr-label-${lang}.webp`} alt="" aria-hidden="true" loading="lazy" decoding="async"
              initial={reduce ? false : { opacity: 0, y: -18, rotate: -6, scale: 1.04 }} whileInView={{ opacity: 1, y: 0, rotate: -2.5, scale: 1 }} viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="absolute left-[8%] top-[14%] w-[34%] max-w-[260px] rounded-[10px] shadow-[0_24px_40px_-18px_rgb(0_0_0/0.85),0_0_0_1px_rgb(0_0_0/0.15)]" />
            <m.div initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
              className="absolute bottom-[7%] right-[7%] w-[24%] max-w-[200px]"><Device label=""><Shot name={`ppe-${lang}`} /></Device></m.div>
          </m.div>
          {/* The three beats, read top to bottom. */}
          <ol className="col-span-12 flex flex-col justify-center gap-7 lg:col-span-4 lg:ps-10">
            {c.beats.map(([h, p], i) => (
              <m.li key={h} {...rise(reduce, i)} className="border-s border-line ps-5">
                <h3 className="text-[19px] font-medium tracking-[-0.02em] text-ink">{h}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft">{p}</p>
              </m.li>))}
            <m.p {...rise(reduce, 3)} className="inline-flex items-start gap-2 text-[14px] leading-[1.5] text-ink-faint"><QrCode size={16} aria-hidden="true" className="mt-0.5 shrink-0" />{c.note}</m.p>
          </ol>
        </div>
      </div>
    </section>);
}

/* ---------- 03 Every language: the same step, the captions switch ---------- */
const LANG = {
  en: { k: "Every language", h: "One standard.", h2: "Every language.", p: "Captions, step names and words are translated into each person's app language. Tap a language.", alt: "The same training step with captions in" },
  tr: { k: "Her dil", h: "Tek standart.", h2: "Her dilde.", p: "Altyazılar, adım adları ve açıklamalar herkesin uygulama diline çevrilir. Bir dile dokunun.", alt: "Aynı eğitim adımı, altyazı dili:" },
};
const LANGS: [string, string, string][] = [["en", "us", "English"], ["es", "es", "Español"], ["tr", "tr", "Türkçe"]];
export function LangV2() {
  const { lang } = useLocale(); const c = pick(lang, LANG); const reduce = useReducedMotion();
  const [on, setOn] = useState(lang === "tr" ? 2 : 1);
  return (
    <section id="languages" aria-labelledby="lang-h" className="section-y pt-0">
      <div className="container-x">
        <div className="dark grid-12 items-center gap-y-10 overflow-hidden rounded-[36px] bg-[#161616] p-6 ring-1 ring-white/[.07] sm:p-10 lg:p-14">
          <div className="col-span-12 lg:col-span-6">
            <Ch n="03">{c.k}</Ch><H2 id="lang-h" a={c.h} b={c.h2} className="max-w-[14ch]" />
            <p className="intro mt-4 max-w-[28rem]">{c.p}</p>
            {/* Real choice: the button swaps the screenshot of the same step in that language. */}
            <div role="radiogroup" aria-label={c.k} className="mt-8 inline-flex gap-1 rounded-full bg-white/[.05] p-1 ring-1 ring-white/[.07]">
              {LANGS.map(([code, flag, name], i) => (
                <button key={code} type="button" role="radio" aria-checked={on === i} onClick={() => setOn(i)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[14px] transition-colors duration-300 ${on === i ? "bg-white/[.12] text-ink" : "text-ink-soft hover:text-ink"}`}>
                  <img src={`/flags/${flag}.svg`} alt="" width={18} height={18} className="h-[18px] w-[18px] rounded-full object-cover" />{name}
                </button>))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto w-[min(64vw,300px)]">
              <Device label={`${c.alt} ${LANGS[on][2]}`}>
                <AnimatePresence initial={false}>
                  <m.div key={on} className="absolute inset-0" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
                    <Shot name={`lang-${LANGS[on][0]}`} />
                  </m.div>
                </AnimatePresence>
              </Device>
            </div>
          </div>
        </div>
      </div>
    </section>);
}

/* ---------- 04 Every screen: one training on every surface, with honest status ---------- */
const EVERY = {
  en: { k: "Every screen", h: "One training.", h2: "Every screen.", p: "The same steps follow your team from the phone in their pocket to the tablet on the line and the label on the machine.",
    live: "Available", soon: "Coming soon",
    items: [["phone", "iPhone and Android", "The app your team carries"], ["tablet", "Tablet", "Full screen on iPad, video beside the words"], ["qr", "QR on the job", "Scan at the machine or station"],
      ["voice", "Voice", "Ask Flex AI out loud"], ["web", "Browser", "The full workspace on a computer"]] as [string, string, string][] },
  tr: { k: "Her ekranda", h: "Bir eğitim.", h2: "Her ekranda.", p: "Aynı adımlar ekibinizi cebindeki telefondan hattaki tablete ve makinedeki etikete kadar takip eder.",
    live: "Kullanımda", soon: "Yakında",
    items: [["phone", "iPhone ve Android", "Ekibinizin cebindeki uygulama"], ["tablet", "Tablet", "iPad'de tam ekran, video ve metin yan yana"], ["qr", "İşin başında QR", "Makinede ya da istasyonda okutun"],
      ["voice", "Ses", "Flex AI'a sesli sorun"], ["web", "Tarayıcı", "Bilgisayarda tüm çalışma alanı"]] as [string, string, string][] },
};
const EV_IC = { phone: DeviceMobile, tablet: DeviceTablet, qr: QrCode, voice: Microphone, web: Monitor } as const;
/** A plain dark frame for the tablet and the computer (no maker's bezel: real screenshots in a neutral frame). */
const Frame = ({ src, w, alt, className = "" }: { src: string; w: number; alt: string; className?: string }) => (
  <div className={`overflow-hidden rounded-[18px] bg-[#0b0b0b] p-[1.2%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9),inset_0_0_0_1px_rgb(255_255_255/0.08)] ${className}`}>
    <img src={`/v2/${src}-${w}.webp`} alt={alt} loading="lazy" decoding="async" className="h-auto w-full rounded-[12px]" />
  </div>);
export function EverywhereV2() {
  const { lang } = useLocale(); const c = pick(lang, EVERY); const reduce = useReducedMotion();
  const enter = (i: number, x = 0) => reduce ? {} : { initial: { opacity: 0, y: 28, x }, whileInView: { opacity: 1, y: 0, x: 0 }, viewport: { once: true, amount: 0.35 },
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const, delay: 0.12 * i } };
  return (
    <section id="everywhere" aria-labelledby="ev-h" className="section-y pt-0">
      <div className="container-x">
        <Head n="04" k={c.k} id="ev-h" h={c.h} h2={c.h2} p={c.p} />
        {/* One composition: the computer at the back, the tablet and the phone settle in front of it, one after another. */}
        <div className="relative mt-14 lg:mt-20">
          <m.div {...enter(0)} className="relative mx-auto w-[92%] lg:w-[74%]">
            <Frame src="desk-en" w={1440} alt={c.items[4][1]} />
            <span className="absolute end-4 top-4 rounded-full bg-[rgb(17_17_17/0.72)] px-3 py-1 text-[12px] text-ink-soft ring-1 ring-white/[.08] backdrop-blur">{c.items[4][1]} · {c.soon}</span>
          </m.div>
          <m.div {...enter(1, -20)} className="absolute bottom-[-10%] start-0 w-[30%] lg:start-[2%] lg:w-[24%]"><Frame src="tablet-en" w={820} alt={c.items[1][1]} className="rounded-[22px]" /></m.div>
          <m.div {...enter(2, 20)} className="absolute bottom-[-14%] end-[2%] w-[19%] lg:end-[6%] lg:w-[14%]"><Device label={c.items[0][1]}><Shot name="home-en" /></Device></m.div>
        </div>
        {/* The surfaces as one quiet row with their status, so nothing promises more than ships today. */}
        <ul className="mt-28 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:mt-36 lg:grid-cols-5">
          {c.items.map(([id, h, p], i) => { const Ic = EV_IC[id as keyof typeof EV_IC]; const soon = id === "web"; return (
            <m.li key={id} {...rise(reduce, i)} className={soon ? "opacity-70" : ""}>
              <Ic size={22} aria-hidden="true" className="text-ink-soft" />
              <p className="mt-3 text-[16px] font-medium tracking-[-0.01em] text-ink">{h}</p>
              <p className="mt-1 text-[14px] leading-[1.5] text-ink-soft">{p}</p>
              <p className={`mt-2 inline-flex items-center gap-1.5 text-[12.5px] ${soon ? "text-ink-faint" : "text-ink-soft"}`}>
                {soon ? null : <Check size={12} aria-hidden="true" />}{soon ? c.soon : c.live}</p>
            </m.li>); })}
        </ul>
      </div>
    </section>);
}
