// One source for the site's navigation: the desktop mega menu, the mobile menu and the ⌘K search all read from here.
// Every item has an icon, a title and one plain line, in EN and TR.
import {
  PlayCircle, Browser, Sparkle, PlugsConnected, Eye, ForkKnife, Factory, Bed, Storefront, Package, Coffee,
  Article, Handshake, BookOpen, Wrench, Question, EnvelopeSimple, Buildings,
} from "./ui/icons";

type L = { en: string; tr: string };
export type NavItem = { k: string; href: string; icon: (p: { size?: number; className?: string }) => React.ReactElement; t: L; d: L; home?: boolean };
export type NavGroup = { id: string; label: L; items: NavItem[]; more?: { href: string; t: L } };

export const NAV: NavGroup[] = [
  {
    id: "product", label: { en: "Product", tr: "Ürün" },
    items: [
      { k: "how", href: "/#how", home: true, icon: PlayCircle, t: { en: "How it works", tr: "Nasıl çalışır" }, d: { en: "Film a job, get steps and a quiz", tr: "İşi çekin, adımlar ve quiz hazır" } },
      { k: "web", href: "/features/web-panel/", home: false, icon: Browser, t: { en: "Flexlore Web", tr: "Flexlore Web" }, d: { en: "Library and readiness on the desktop", tr: "Kütüphane ve hazırlık masaüstünde" } },
      { k: "ai", href: "/ai/", icon: Sparkle, t: { en: "AI", tr: "Yapay zekâ" }, d: { en: "Drafts that your team approves", tr: "Ekibinizin onayladığı taslaklar" } },
      { k: "integrations", href: "/integrations/", icon: PlugsConnected, t: { en: "Integrations", tr: "Entegrasyonlar" }, d: { en: "Apps, AI assistants, Slack and Teams", tr: "Uygulamalar, yapay zekâ asistanları, Slack ve Teams" } },
      { k: "seeit", href: "/see-it/", icon: Eye, t: { en: "See it in your business", tr: "Kendi işinizde görün" }, d: { en: "One real job, start to finish", tr: "Gerçek bir iş, baştan sona" } },
    ],
  },
  {
    id: "industries", label: { en: "Industries", tr: "Sektörler" },
    items: [
      { k: "restaurants", href: "/industries/restaurants/", icon: ForkKnife, t: { en: "Restaurants", tr: "Restoranlar" }, d: { en: "Same plate, every shift", tr: "Her vardiyada aynı tabak" } },
      { k: "manufacturing", href: "/industries/manufacturing/", icon: Factory, t: { en: "Manufacturing", tr: "Üretim" }, d: { en: "Changeover without guesswork", tr: "Tahminsiz kalıp değişimi" } },
      { k: "hotels", href: "/industries/hotels/", icon: Bed, t: { en: "Hotels", tr: "Oteller" }, d: { en: "Every room to your standard", tr: "Her oda sizin standardınızda" } },
      { k: "franchises", href: "/industries/franchises/", icon: Storefront, t: { en: "Franchises", tr: "Franchise" }, d: { en: "One launch, every branch", tr: "Tek lansman, her şube" } },
      { k: "warehouses", href: "/industries/warehouses/", icon: Package, t: { en: "Warehouses", tr: "Depolar" }, d: { en: "Picking and safety, one way", tr: "Toplama ve güvenlik, tek yol" } },
      { k: "bakeries", href: "/industries/bakeries-cafes/", icon: Coffee, t: { en: "Bakeries and cafés", tr: "Fırın ve kafeler" }, d: { en: "The recipe, not a guess", tr: "Tahmin değil, tarif" } },
    ],
    more: { href: "/see-it/", t: { en: "See Flexlore in your business", tr: "Flexlore'u kendi işinizde görün" } },
  },
  {
    id: "resources", label: { en: "Resources", tr: "Kaynaklar" },
    items: [
      { k: "guides", href: "/guides/", icon: BookOpen, t: { en: "Guides and templates", tr: "Rehberler ve şablonlar" }, d: { en: "SOP, work instruction, skills matrix", tr: "SOP, iş talimatı, beceri matrisi" } },
      { k: "blog", href: "/blog/", icon: Article, t: { en: "Blog", tr: "Blog" }, d: { en: "Training on the floor, in practice", tr: "Sahada eğitim, pratikte" } },
      { k: "apprentice", href: "/use-cases/master-apprentice-skills-transfer/", icon: Handshake, t: { en: "Master to apprentice", tr: "Ustadan çırağa" }, d: { en: "Pass on skills before people leave", tr: "Bilgiyi insanlar gitmeden aktarın" } },
      { k: "installation", href: "/use-cases/installation-training-on-site-orientation/", icon: Wrench, t: { en: "Installation training", tr: "Kurulum eğitimi" }, d: { en: "Hand over machines with the know-how", tr: "Makineyi bilgisiyle teslim edin" } },
      { k: "questions", href: "/#faq", home: true, icon: Question, t: { en: "Questions", tr: "Sorular" }, d: { en: "AI, devices, languages, access", tr: "Yapay zekâ, cihaz, dil, erişim" } },
      { k: "company", href: "/company/", icon: Buildings, t: { en: "About us", tr: "Hakkımızda" }, d: { en: "Our story and mission", tr: "Hikâyemiz ve misyonumuz" } },
      { k: "contact", href: "/support/", icon: EnvelopeSimple, t: { en: "Contact", tr: "İletişim" }, d: { en: "support@flexlore.com", tr: "support@flexlore.com" } },
    ],
  },
];

/** Resolve a nav href for the current page: in-page anchors stay local on the home page. */
export const navHref = (it: NavItem, onHome: boolean) => (it.home && onHome ? it.href.slice(1) : it.href);
