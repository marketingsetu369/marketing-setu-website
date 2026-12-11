"use client";

import { useThemeStore } from "@/store/themeStore";
import {
  BuildSteps,
  CtaBanner,
  HomeFaq,
  InstantCardGenerator,
  InteractiveShowcase,
  PageWrapper,
  PhoneShowcase,
  Pricing,
  SalesInsightsShowcase,
  TestimonialQuote,
  useWhatsApp,
} from "@/views/home-page/component";
import { translations } from "@/views/home-page/data";

export default function HomeView() {
  const { openWhatsApp } = useWhatsApp();
  const { language } = useThemeStore();
  const t = translations[language] || translations.en;

  return (
    <PageWrapper>
      <div className="font-sans text-primary bg-[#F5F5F5] selection:bg-brand-main selection:text-white">
        
        {/* ─── SECTION 0: XPRESS-STYLE HERO ───────────────────────── */}
        <section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden bg-[#F5F5F5]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            {/* Top Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200/80 text-gray-800 font-semibold text-xs uppercase tracking-wider mb-6 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
              <span>#1 Digital Store & WhatsApp Platform India</span>
            </div>

            {/* Giant Heading matching xpress.site */}
            <h1 className="font-sans font-medium text-black tracking-[-0.03em] text-[42px] leading-[1.1] sm:text-[60px] md:text-[72px] lg:text-[84px] max-w-5xl mx-auto">
              Create your Digital{" "}
              <br className="md:hidden" />
              Store{" "}
              <br className="hidden md:block" />
              instantly,{" "}
              <br className="md:hidden" />
              <span className="inline-flex items-center gap-x-2 sm:gap-x-3.5 align-baseline">
                at just{" "}
                <span className="inline-flex items-center border-[2.5px] sm:border-[3px] border-[#C952C0] rounded-full px-4 py-1 sm:px-6 sm:py-1 font-bold text-[44px] sm:text-[64px] md:text-[76px] lg:text-[88px] leading-none text-brand-main shadow-xs bg-white/80">
                  ₹199
                  <span className="pl-1 sm:pl-2 text-[0.85em]">😍</span>
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 sm:mt-7 text-[16px] sm:text-[19px] md:text-[21px] text-gray-600 max-w-3xl mx-auto font-normal leading-relaxed">
              MarketingSetu helps you turn your small business into an online brand in minutes — smart digital visiting cards, automated WhatsApp replies on missed calls, interactive product catalogs & Google local SEO.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-10">
              <button
                onClick={() => openWhatsApp("Hi MarketingSetu, I would like to get started with the ₹199 plan!")}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-brand-main hover:bg-brand-dark text-white font-semibold text-sm sm:text-base rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <span>Get Started — for Free</span>
                <svg className="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <a
                href="https://play.google.com/store/apps/details?id=com.marketingsetu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 sm:py-3.5 bg-white text-gray-900 rounded-full border border-gray-300 hover:border-gray-400 hover:bg-gray-50 active:scale-95 transition-all shadow-xs font-semibold text-sm"
              >
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M3.6 1.8L13.8 12 3.6 22.2c-.4-.3-.6-.8-.6-1.4V3.2c0-.6.2-1.1.6-1.4z" />
                  <path fill="#34A853" d="M17.2 8.6L13.8 12l3.4 3.4 4-2.3c.7-.4.7-1.7 0-2.2l-4-2.3z" />
                  <path fill="#FBBC04" d="M3.6 1.8l10.2 10.2 3.4-3.4L6.1 1.2c-.8-.5-1.9-.3-2.5.6z" />
                  <path fill="#EA4335" d="M3.6 22.2l13.6-7.8-3.4-3.4L3.6 22.2z" />
                </svg>
                <span>Download Android App</span>
              </a>
            </div>

            {/* ─── PROPER PHONE MOCK IN CENTER + HORIZONTALLY SCROLLING SCREENS ─── */}
            <PhoneShowcase />

          </div>
        </section>

        {/* ─── SECTION 1: SEE HOW YOU CAN BUILD IN MINUTES (3 STEPS) ─ */}
        <BuildSteps />

        {/* ─── SECTION 2: LIVE CARD BUILDER SIMULATOR (DESIGN YOUR DIGITAL BUSINESS PAGE IN 30 SECONDS) ─── */}
        <InstantCardGenerator t={t} />

        {/* ─── SECTION 3: SOCIAL SALES INSIGHTS & ANALYTICS SHOWCASE ── */}
        <SalesInsightsShowcase />

        {/* ─── SECTION 4: EVERYTHING YOUR BUSINESS NEEDS (BENTO) ────── */}
        <section className="py-16 lg:py-20 bg-[#F5F5F5] border-t border-black/[0.06]" id="services">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-secondary bg-white border border-brand-secondary/20 px-3.5 py-1 rounded-full inline-block mb-3.5 shadow-2xs">
                ALL-IN-ONE PLATFORM
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight text-gray-950 leading-tight mb-3">
                Smart Tools to <span className="text-brand-secondary">Attract, Engage</span> & Grow Customers
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
                Everything you need to turn customer calls into repeat business — WhatsApp auto-replies, interactive business pages, and daily marketing tools.
              </p>
            </div>

            <InteractiveShowcase t={t} />
          </div>
        </section>

        {/* ─── SECTION 5: TESTIMONIAL QUOTE (CLIENT STORIES) ───────── */}
        <TestimonialQuote />

        {/* ─── SECTION 6: SIGNATURE DASHED-BORDER PRICING SECTION ──── */}
        <Pricing />

        {/* ─── SECTION 6: FREQUENTLY ASKED ACCORDION ───────────────── */}
        <HomeFaq t={t} />

        {/* ─── SECTION 7: BOTTOM CTA BANNER ────────────────────────── */}
        <CtaBanner />

      </div>
    </PageWrapper>
  );
}
