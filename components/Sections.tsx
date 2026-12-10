"use client";
import Link from "./i18n/Link";
import { I, Arr } from "./Icons";
import { SITE } from "./config";
import { PhotoBand, glassTile } from "./ui/PhotoBand";
import { useLocale } from "./i18n/LocaleProvider";
import { base } from "./i18n/locales";

const Tag = ({ live }: { live: boolean }) => (
  <span className={`mono inline-flex items-center gap-1.5 text-xs uppercase tracking-[.16em] ${live ? "text-white" : "text-white/70"}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-ice-100" : "bg-white/40"}`} />{live ? "Live" : "Coming soon"}</span>);

const AI_NOW = [
  { i: I.split, h: "Video into steps", p: "Upload a phone video of the job. Flexlore cuts it into clear steps, so nobody scrubs through a long recording to find the bit they need." },
  { i: I.steps, h: "Instructions, drafted", p: "Each step gets a written instruction drafted from the content. You edit, you approve." },
  { i: I.quiz, h: "Quizzes, written for you", p: "Flexlore drafts a short quiz from the steps. You see who understood the job, not just who watched it." },
  { i: I.chat, h: "Your trainings in your AI assistant", p: "Connect Claude, ChatGPT or Cursor through MCP and ask about your own trainings." },
];
const AI_NEXT = [
  { i: I.lang, h: "Multilingual content", p: "Content in the languages your team speaks, so the standard holds whoever is on shift." },
  { i: I.brand, h: "Your brand, your words", p: "Your logo, colours and welcome screen in the app, with templates adapted to your roles, branches and terms." },
  { i: I.qr, h: "Scan a QR, start the job", p: "Every job gets a shareable link. Print a QR for a machine, a station or a branch door. Scan it and the right job opens." },
];
const Card = ({ title, live, items, muted }: { title: string; live: boolean; items: string[]; muted?: boolean }) => (
  <div className={`rounded-2xl p-7 md:p-9 ${muted ? "bg-white/[.025]  " : "bg-white/[.05]  "}`}>
    <div className="flex items-baseline justify-between"><h3 className="text-base font-semibold">{title}</h3><Tag live={live} /></div>
    <ol className="mt-8 space-y-4">{items.map((h, i) => (<li key={h} className="flex items-baseline gap-4"><span className="mono w-6 text-xs tabular-nums text-white/70">{String(i + 1).padStart(2, "0")}</span><span className={`text-lg font-semibold tracking-tight ${muted ? "text-white/70" : "text-white"}`}>{h}</span></li>))}</ol>
  </div>);

export function AISection() {
  return (
    <section id="ai" className="py-14 md:py-20" aria-labelledby="ai-h">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8"><p className="eyebrow">AI</p>
            <h2 id="ai-h" className="display mt-4 max-w-[15ch] text-h1">AI does the paperwork. Your experts have the final say.</h2></div>
          <p className="text-base leading-[1.4] text-white/70 md:col-span-4">Every draft is reviewed and approved by your team before it goes out.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Card title="Today" live items={AI_NOW.map((x) => x.h)} />
          <Card title="Coming soon" live={false} muted items={AI_NEXT.map((x) => x.h)} />
        </div>
        <Link href="/ai/" className="mt-6 inline-block text-sm text-white/70 hover:text-white">Full AI roadmap <Arr className="ml-1" /></Link>
      </div>
    </section>
  );
}

/* AI page body: today and coming soon as two glass tiles over a dimmed photo of a phone filming a step.
   Turkish strings below; every other locale shows English (base(locale)). */
const AI_NOW_TR: [string, string][] = [
  ["Videodan adımlara", "İşin telefonla çekilmiş videosunu yükleyin. Flexlore onu net adımlara böler; kimse aradığı kısmı bulmak için uzun bir kaydı ileri geri sarmak zorunda kalmaz."],
  ["Talimatlar taslak olarak hazır", "Her adım için içerikten yazılı bir talimat taslağı çıkarılır. Siz düzenlersiniz, siz onaylarsınız."],
  ["Quizler sizin için yazılır", "Flexlore adımlardan kısa bir quiz taslağı hazırlar. Kimin yalnızca izlediğini değil, işi kimin anladığını görürsünüz."],
  ["Eğitimleriniz yapay zekâ asistanınızda", "Claude, ChatGPT veya Cursor'ı MCP ile bağlayın, kendi eğitimlerinizi sorun."],
];
const AI_NEXT_TR: [string, string][] = [
  ["Çok dilli içerik", "İçerik ekibinizin konuştuğu dillerde olur; vardiyada kim olursa olsun standart aynı kalır."],
  ["Sizin markanız, sizin diliniz", "Uygulamada logonuz, renkleriniz ve karşılama ekranınız; şablonlar rollerinize, şubelerinize ve kullandığınız terimlere göre uyarlanır."],
  ["QR'ı okutun, işe başlayın", "Her işin paylaşılabilir bir bağlantısı olur. Bir makine, istasyon ya da şube kapısı için QR yazdırın. Okuttuğunuzda doğru iş açılır."],
];
const DETAIL_TR = { today: "Bugün", soon: "Yakında", live: "Yayında", ent: "Enterprise", roadmap: "Yol haritamızda. Henüz tarih yok." };
const DETAIL_EN = { today: "Today", soon: "Coming soon", live: "Live", ent: "Enterprise", roadmap: "On our roadmap. No dates yet." };
/* Status pill: Live (light), Coming soon (quiet) and Enterprise (plan-gated: outlined, between the two). */
type St = "live" | "soon" | "ent";
const PillL = ({ live, st, t }: { live?: boolean; st?: St; t: typeof DETAIL_EN }) => { const k: St = st ?? (live ? "live" : "soon");
  return (<span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold ${k === "live" ? "bg-[#F4F0EB] text-[#111]" : k === "ent" ? "text-white/90 ring-1 ring-inset ring-white/35" : "bg-white/10 text-white/75"}`}>{t[k]}</span>); };
export function AIDetail() {
  const tr = base(useLocale().locale) === "tr"; const t = tr ? DETAIL_TR : DETAIL_EN;
  const loc = (xs: typeof AI_NOW, txt: [string, string][]) => tr ? xs.map((x, k) => ({ ...x, h: txt[k][0], p: txt[k][1] })) : xs;
  const Col = ({ t: title, live, xs }: { t: string; live: boolean; xs: typeof AI_NOW }) => (
    <div className={`${glassTile} p-6 md:p-8`}>
      <div className="flex items-center justify-between gap-3"><h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/60">{title}</h2><PillL live={live} t={t} /></div>
      <ul className="mt-4 divide-y divide-white/10">{xs.map((x) => (<li key={x.h} className="flex gap-4 py-5 last:pb-0"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-white/10 text-white"><x.i size={18} /></span>
        <div><h3 className={`text-[18px] font-semibold tracking-[-0.015em] ${live ? "" : "text-white/85"}`}>{x.h}</h3><p className="mt-1.5 max-w-[52ch] text-[15px] leading-[1.55] text-white/70">{x.p}</p></div></li>))}</ul>
    </div>);
  return (<PhotoBand img="food-qa" pos="50% 40%" className="mt-12 p-3 md:mt-16 md:p-5">
    <div className="grid gap-3 md:grid-cols-2"><Col t={t.today} live xs={loc(AI_NOW, AI_NOW_TR)} /><Col t={t.soon} live={false} xs={loc(AI_NEXT, AI_NEXT_TR)} /></div>
    <p className="px-3 pb-2 pt-5 text-[13px] text-white/60">{t.roadmap}</p>
  </PhotoBand>);
}
const Pill = ({ live }: { live: boolean }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold ${live ? "bg-[#F4F0EB] text-[#111]" : "bg-white/10 text-white/75"}`}>{live ? "Live" : "Coming soon"}</span>);

// Directory by category (verified on production, 2026-12-10). Live: iOS, Android, the web app (app.flexlore.com), the
// Mac app, AI assistants through MCP (Claude, ChatGPT, Cursor), Slack and Microsoft Teams notices, Google and Microsoft
// sign-in, REST API, webhooks, Zapier (through webhooks), Power BI (through the API) and CSV/Excel import. Coming soon: the
// Chrome extension (in store review, no store link), Grok, WhatsApp notices and HR system connectors (no partner names).
// SSO (Okta and others) is on the Enterprise plan. Official brand logos keep their own colours on this page only
// (admin-approved exception, sources in public/brand/integrations/SOURCES.md); everything else uses the icon set.
type It = { i: (p: { className?: string }) => React.ReactNode; logo?: string; h: string; p: string; st: St; href?: string };
const lg = (n: string) => `/brand/integrations/${n}.svg`;
const DIR: { cat: string; wide?: boolean; items: It[] }[] = [
  { cat: "Apps", wide: true, items: [
    { i: I.ios, h: "iOS", p: "Film and learn on iPhone.", st: "live", href: SITE.appStore },
    { i: I.android, h: "Android", p: "Film and learn on Android.", st: "live", href: SITE.googlePlay },
    { i: I.web, h: "Web app", p: "Assign trainings and see who finished and who is late.", st: "live", href: SITE.webApp },
    { i: I.laptop, h: "Mac app", p: "Flexlore as a desktop app on your Mac.", st: "live", href: SITE.macApp },
    { i: I.browser, h: "Chrome extension", p: "Your trainings in Chrome's side panel, next to any web tool.", st: "soon" } ] },
  { cat: "AI assistants (MCP)", items: [
    { i: I.chat, logo: lg("claude"), h: "Claude", p: "Ask Claude about your own trainings.", st: "live" },
    { i: I.chat, logo: lg("chatgpt"), h: "ChatGPT", p: "Ask ChatGPT about your own trainings.", st: "live" },
    { i: I.chat, logo: lg("cursor"), h: "Cursor", p: "Ask about your trainings from Cursor.", st: "live" },
    { i: I.chat, logo: lg("grok"), h: "Grok", p: "Ask Grok about your own trainings.", st: "soon" } ] },
  { cat: "Team chat", items: [
    { i: I.chat, logo: lg("slack"), h: "Slack", p: "Assignment notices and summaries in the manager's channel, without scores.", st: "live" },
    { i: I.chat, logo: lg("teams"), h: "Microsoft Teams", p: "Assignment notices and summaries in the manager's channel, without scores.", st: "live" },
    { i: I.chat, logo: lg("whatsapp"), h: "WhatsApp", p: "Training notices on WhatsApp.", st: "soon" } ] },
  { cat: "Sign-in", items: [
    { i: I.key, logo: lg("google"), h: "Google", p: "Sign in with a Google account.", st: "live" },
    { i: I.key, logo: lg("microsoft"), h: "Microsoft", p: "Sign in with a Microsoft account.", st: "live" },
    { i: I.key, h: "SSO", p: "Okta and other SSO providers.", st: "ent" } ] },
  { cat: "Data", items: [
    { i: I.plug, h: "REST API", p: "Connect your own software with API keys.", st: "live" },
    { i: I.hook, h: "Webhooks", p: "Events sent to your systems as they happen.", st: "live" },
    { i: I.plug, logo: lg("zapier"), h: "Zapier", p: "Connect other apps through webhooks.", st: "live" },
    { i: I.chart, h: "Power BI", p: "Training data in your Power BI reports, through the API.", st: "live" } ] },
  { cat: "People", wide: true, items: [
    { i: I.table, h: "CSV or Excel import", p: "Add your team from a CSV or Excel file.", st: "live" },
    { i: I.users, h: "HR systems", p: "Keep your people list in step with your HR system.", st: "soon" } ] },
];
export function Integrations() {
  const all = DIR.flatMap((c) => c.items); const live = all.filter((x) => x.st === "live").slice(0, 6); const soon = all.filter((x) => x.st === "soon");
  return (
    <section id="integrations" className="py-14 md:py-20" aria-labelledby="int-h">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8"><p className="eyebrow">Integrations</p>
            <h2 id="int-h" className="display mt-4 text-h1">Works where your team already is.</h2></div>
          <p className="text-base leading-[1.4] text-white/70 md:col-span-4">Phones for the people doing the job. The web app and the Mac app for managers.</p>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {live.map((x) => { const body = (<div className="flex h-full flex-col justify-between rounded-2xl bg-white/[.05] p-7 transition hover:bg-white/[.08]"><Tag live /><div className="mt-10"><p className="text-h3 font-semibold tracking-tight">{x.h}</p><p className="mt-1 text-sm leading-[1.4] text-white/70">{x.p}</p></div></div>);
            return <li key={x.h}>{x.href ? <a href={x.href} target={x.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="block h-full">{body}</a> : body}</li>; })}
        </ul>
        <div className="mt-6 flex flex-col gap-3 pt-5 md:flex-row md:items-baseline md:justify-between">
          <p className="text-sm text-white/70"><span className="mono mr-3 text-xs uppercase tracking-[.16em] text-white/70">Coming soon</span>{soon.map((x) => x.h).join(" · ")}</p>
          <Link href="/integrations/" className="text-sm text-white/70 hover:text-white">All integrations <Arr className="ml-1" /></Link>
        </div>
      </div>
    </section>
  );
}

/* Integrations page body: every category as a quiet tile on the dark ground; only Coming soon and Enterprise carry a pill.
   DIR_TR mirrors DIR by index (category name, then [title, text] per item). Other locales show English. */
const DIR_TR: { cat: string; items: [string, string][] }[] = [
  { cat: "Uygulamalar", items: [["iOS", "iPhone'da çekin ve öğrenin."], ["Android", "Android'de çekin ve öğrenin."], ["Web uygulaması", "Eğitim atayın, kimin bitirdiğini ve kimin geciktiğini görün."], ["Mac uygulaması", "Flexlore, Mac'inizde bir masaüstü uygulaması olarak."], ["Chrome uzantısı", "Eğitimleriniz Chrome'un yan panelinde, her web aracının yanında."]] },
  { cat: "Yapay zekâ asistanları (MCP)", items: [["Claude", "Claude'a kendi eğitimlerinizi sorun."], ["ChatGPT", "ChatGPT'ye kendi eğitimlerinizi sorun."], ["Cursor", "Eğitimlerinizi Cursor'dan sorun."], ["Grok", "Grok'a kendi eğitimlerinizi sorun."]] },
  { cat: "Ekip sohbeti", items: [["Slack", "Atama bildirimleri ve özetler yöneticinin kanalında, puanlar olmadan."], ["Microsoft Teams", "Atama bildirimleri ve özetler yöneticinin kanalında, puanlar olmadan."], ["WhatsApp", "Eğitim bildirimleri WhatsApp'ta."]] },
  { cat: "Giriş", items: [["Google", "Google hesabıyla giriş yapın."], ["Microsoft", "Microsoft hesabıyla giriş yapın."], ["SSO", "Okta ve diğer SSO sağlayıcıları."]] },
  { cat: "Veri", items: [["REST API", "Kendi yazılımınızı API anahtarlarıyla bağlayın."], ["Webhook'lar", "Olaylar, gerçekleştikçe sistemlerinize gider."], ["Zapier", "Diğer uygulamaları webhook'larla bağlayın."], ["Power BI", "Eğitim verileri, API üzerinden Power BI raporlarınızda."]] },
  { cat: "Kişiler", items: [["CSV veya Excel ile içe aktarma", "Ekibinizi bir CSV veya Excel dosyasından ekleyin."], ["İK sistemleri", "Kişi listeniz İK sisteminizle uyumlu kalsın."]] },
];
export function IntegrationsDetail() {
  const tr = base(useLocale().locale) === "tr"; const t = tr ? DETAIL_TR : DETAIL_EN;
  const dir = tr ? DIR.map((c, k) => ({ ...c, cat: DIR_TR[k].cat, items: c.items.map((x, j) => ({ ...x, h: DIR_TR[k].items[j][0], p: DIR_TR[k].items[j][1] })) })) : DIR;
  return (<div className="mt-12 md:mt-16">
    <div className="grid gap-3 md:grid-cols-2">
      {dir.map((c) => (<div key={c.cat} className={`rounded-[22px] bg-white/[.035] p-6 ring-1 ring-inset ring-white/[.06] md:p-8 ${c.wide ? "md:col-span-2" : ""}`}>
        <h2 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/55">{c.cat}</h2>
        <ul className={`mt-6 grid gap-x-8 gap-y-6 ${c.wide ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
          {c.items.map((x) => { const body = (<div className="flex gap-4">
            {/* Official brand logos keep their own colours here (admin-approved exception, Integrations page only). */}
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-white/[.07] text-white" {...(x.logo ? { "data-allow-color": "" } : {})}>{x.logo ? <img src={x.logo} alt="" width={20} height={20} loading="lazy" decoding="async" className="h-5 w-5 object-contain" /> : <x.i className="h-[18px] w-[18px]" />}</span>
            <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><p className="text-[17px] font-semibold tracking-[-0.01em]">{x.h}</p>{x.st !== "live" && <PillL st={x.st} t={t} />}</div><p className="mt-1 text-[14px] leading-[1.5] text-white/65">{x.p}</p></div></div>);
            return <li key={x.h}>{x.href ? <a href={x.href} target={x.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="block rounded-[14px] transition-opacity hover:opacity-80">{body}</a> : body}</li>; })}
        </ul></div>))}
    </div>
  </div>);
}

export { Footer } from "./Footer";
