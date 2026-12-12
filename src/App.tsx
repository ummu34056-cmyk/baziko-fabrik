import { useState } from "react";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import {
  CONTACT_INFO,
  IMAGES,
  Lang,
  PRODUCTION_HIGHLIGHTS,
  UI_COPY,
  WHY_CHOOSE_ITEMS,
} from "./data/translations";
import { ResilientImage } from "./components/ResilientImage";
import { ProductGallery } from "./components/ProductGallery";
import { ContactSection } from "./components/ContactSection";
import { RunningMarquee } from "./components/RunningMarquee";
import { ChatbotWidget } from "./components/ChatbotWidget";

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "ru", label: "Русский" },
  { code: "ky", label: "Кыргызча" },
  { code: "en", label: "English" },
];

export default function App() {
  const [lang, setLang] = useState<Lang>("ru");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState<string | undefined>(
    undefined
  );

  function handleSelectProductForQuote(productTitle: string) {
    setPreselectedProduct(productTitle);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-900 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#0A0A0B]/95 backdrop-blur-sm border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="#"
            className="text-lg sm:text-xl font-semibold tracking-[0.14em] uppercase text-white whitespace-nowrap shrink-0 font-display"
          >
            BAZIKO PREMIUM
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
          >
            <a
              href="#about"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.about[lang]}
            </a>
            <a
              href="#products"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.products[lang]}
            </a>
            <a
              href="#production"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.production[lang]}
            </a>
            <a
              href="#why-us"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.whyUs[lang]}
            </a>
            <a
              href="#contact"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.contact[lang]}
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-zinc-950 bg-[#C5A059] hover:bg-[#D4B06A] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.cta[lang]}
            </a>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 text-zinc-300 hover:text-white rounded-lg"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t border-zinc-800 bg-[#0A0A0B] px-6 py-4 space-y-3">
            <a
              href="#about"
              onClick={() => setMobileNavOpen(false)}
              className="block text-sm font-medium text-zinc-300 py-1.5"
            >
              {UI_COPY.nav.about[lang]}
            </a>
            <a
              href="#products"
              onClick={() => setMobileNavOpen(false)}
              className="block text-sm font-medium text-zinc-300 py-1.5"
            >
              {UI_COPY.nav.products[lang]}
            </a>
            <a
              href="#production"
              onClick={() => setMobileNavOpen(false)}
              className="block text-sm font-medium text-zinc-300 py-1.5"
            >
              {UI_COPY.nav.production[lang]}
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileNavOpen(false)}
              className="block text-sm font-medium text-zinc-300 py-1.5"
            >
              {UI_COPY.nav.whyUs[lang]}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileNavOpen(false)}
              className="block text-sm font-medium text-zinc-300 py-1.5"
            >
              {UI_COPY.nav.contact[lang]}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileNavOpen(false)}
              className="inline-flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-zinc-950 bg-[#C5A059] rounded-lg"
            >
              {UI_COPY.nav.cta[lang]}
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 1. HOME / HERO SECTION */}
        <section className="relative bg-[#0A0A0B] text-white overflow-hidden">
          <div className="absolute inset-0">
            <ResilientImage
              src={IMAGES.heroFactory}
              alt="BAZIKO PREMIUM clothing factory production floor in Kyrgyzstan"
              fallbackTitle="BAZIKO PREMIUM Factory"
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/85 to-[#0A0A0B]/60" />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
            {/* Hero Eyebrow + Multilingual Switcher (Outside Header per Top Bar Contract) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-10 border-b border-zinc-800/80">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-zinc-300">
                {UI_COPY.hero.eyebrow[lang]}
              </p>

              <div
                role="group"
                aria-label="Language Selector"
                className="inline-flex items-center gap-1 p-1 bg-[#141416] border border-zinc-800 rounded-lg self-start sm:self-auto"
              >
                {LANG_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => setLang(option.code)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      lang === option.code
                        ? "bg-[#C5A059] text-zinc-950 font-semibold"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12 lg:mt-16 max-w-4xl">
              <h1 className="text-[clamp(2.35rem,4.6vw,4.1rem)] font-semibold tracking-tight text-white leading-[1.06] text-balance">
                {UI_COPY.hero.headline[lang]}
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl tracking-[0.01em]">
                {UI_COPY.hero.subheadline[lang]}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-zinc-950 bg-[#C5A059] hover:bg-[#D4B06A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-zinc-700 hover:border-[#C5A059] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                  <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                </a>
              </div>
            </div>

            {/* Full-Width 4-Column KPI Strip Below Hero */}
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 border border-zinc-800 bg-[#141416]/90 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-zinc-800">
              {UI_COPY.hero.stats.map((stat, idx) => (
                <div key={idx} className="p-6">
                  <p className="text-2xl lg:text-3xl font-semibold font-mono tabular-nums text-[#C5A059]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-300 tracking-[0.01em]">
                    {stat.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 1B. RUNNING EDITORIAL MARQUEE */}
        <RunningMarquee lang={lang} />

        {/* 2. ABOUT US SECTION */}
        <section id="about" className="py-20 lg:py-28 bg-white text-zinc-900">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6A2F] mb-3">
                  {UI_COPY.about.kicker[lang]}
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 leading-[1.1] text-balance">
                  {UI_COPY.about.title[lang]}
                </h2>
                <p className="mt-6 text-base text-zinc-700 leading-relaxed">
                  {UI_COPY.about.p1[lang]}
                </p>
                <p className="mt-4 text-base text-zinc-600 leading-relaxed">
                  {UI_COPY.about.p2[lang]}
                </p>

                <div className="mt-8 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {UI_COPY.about.highlights.map((hl, idx) => (
                    <div key={idx}>
                      <h3 className="text-sm font-semibold text-zinc-950">
                        {hl.title[lang]}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-600 leading-relaxed">
                        {hl.desc[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[300px] lg:min-h-[460px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                  <ResilientImage
                    src={IMAGES.automatedTech}
                    alt="Automated CNC laser cutting technology at BAZIKO PREMIUM"
                    fallbackTitle="BAZIKO PREMIUM Automation"
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. OUR PRODUCTS SECTION */}
        <ProductGallery
          lang={lang}
          onSelectProductForQuote={handleSelectProductForQuote}
        />

        {/* 4. OUR PRODUCTION SECTION */}
        <section id="production" className="py-20 lg:py-28 bg-[#141416] text-zinc-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl pb-12 border-b border-zinc-800">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C5A059] mb-3">
                {UI_COPY.production.kicker[lang]}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.1] text-balance">
                {UI_COPY.production.title[lang]}
              </h2>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                {UI_COPY.production.subtitle[lang]}
              </p>
            </div>

            {/* Dual Production Photography Showcase */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <figure className="bg-[#0A0A0B] border border-zinc-800 rounded-xl overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={IMAGES.qualityControl}
                    alt="Quality control specialists inspecting finished dress shirts at BAZIKO PREMIUM"
                    fallbackTitle="Quality Control"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-xs text-zinc-400 border-t border-zinc-800">
                  {UI_COPY.production.qcCaption[lang]}
                </figcaption>
              </figure>

              <figure className="bg-[#0A0A0B] border border-zinc-800 rounded-xl overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={IMAGES.heroFactory}
                    alt="Modern automated sewing lines at BAZIKO PREMIUM"
                    fallbackTitle="Production Lines"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-xs text-zinc-400 border-t border-zinc-800">
                  {UI_COPY.production.floorCaption[lang]}
                </figcaption>
              </figure>
            </div>

            {/* 6 Production Pillars Grid */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTION_HIGHLIGHTS.map((item) => (
                <div
                  key={item.number}
                  className="p-6 bg-[#0A0A0B] border border-zinc-800 rounded-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs mb-3">
                      <span className="font-mono tabular-nums text-[#C5A059] font-medium">
                        {item.number}.
                      </span>
                      <span className="font-mono text-zinc-400">
                        {item.metric[lang]}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white tracking-tight">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                      {item.description[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WHY CHOOSE US SECTION */}
        <section id="why-us" className="py-20 lg:py-28 bg-white text-zinc-900">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl pb-12 border-b border-zinc-200">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6A2F] mb-3">
                {UI_COPY.whyUs.kicker[lang]}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 leading-[1.1] text-balance">
                {UI_COPY.whyUs.title[lang]}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.number} className="pt-2">
                  <p className="text-xs font-mono tabular-nums font-medium text-[#8A6A2F] mb-2">
                    {item.number}.
                  </p>
                  <h3 className="text-lg font-semibold text-zinc-950 tracking-tight">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CONTACT SECTION */}
        <ContactSection lang={lang} preselectedProduct={preselectedProduct} />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#060607] text-zinc-400 border-t border-zinc-900 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] uppercase text-white font-display">
              BAZIKO PREMIUM
            </p>
            <p className="text-xs text-zinc-500 mt-1.5">{UI_COPY.footer.rights[lang]}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C5A059] transition-colors font-mono tabular-nums"
            >
              WhatsApp: {CONTACT_INFO.whatsappDisplay}
            </a>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C5A059] transition-colors"
            >
              Instagram: {CONTACT_INFO.instagramHandle}
            </a>
            <div className="flex items-center gap-2 text-zinc-500">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`transition-colors ${
                    lang === opt.code ? "text-[#C5A059] font-semibold" : "hover:text-zinc-200"
                  }`}
                >
                  {opt.code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* AI Production Consultant Chatbot */}
      <ChatbotWidget lang={lang} />
    </div>
  );
}
