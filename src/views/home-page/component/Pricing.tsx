"use client";

import React from "react";
import { useWhatsApp } from "./useWhatsApp";

export default function Pricing() {
  const { openWhatsApp } = useWhatsApp();

  const plans = [
    {
      id: "starters",
      name: "Default Digital Card",
      desc: "Ideal for individual business owners, freelancers & home shops.",
      price: "₹3,499",
      badge: null,
      isFeatured: false,
      whatsappMsg: "Hi MarketingSetu, I would like to try the Default Digital Card Plan (₹3,499/year).",
      features: [
        { bold: "Smart Digital Business Card", note: "Mobile-responsive card with 1-tap contact saving" },
        { bold: "Unlimited visitors", note: "No limits on card views or visits" },
        { bold: "Unlimited inquiries", note: "Direct WhatsApp & click-to-call links" },
        { bold: "Product Catalog", note: "Upload up to 10 products with photos & pricing" },
        { bold: "Google Map Directions", note: "Guide walk-in customers to your shop" },
        { bold: "Standard Support", note: "Email & WhatsApp onboarding guidance" },
      ],
      excluded: [
        "No custom domain support",
        "Includes 'Made with MarketingSetu' badge",
        "No automated missed-call auto reply",
      ],
    },
    {
      id: "growth",
      name: "Category Smart Card",
      desc: "Our most popular plan for retail shops, salons, doctors & growing local brands.",
      price: "₹7,499",
      badge: "Most Popular",
      isFeatured: true,
      whatsappMsg: "Hi MarketingSetu, I would like to try the Category Smart Card Plan (₹7,499/year).",
      features: [
        { bold: "Everything in Default Digital Card", note: "Plus all advanced automation features" },
        { bold: "WhatsApp Auto-Reply", note: "Automatically replies to missed calls with your catalog" },
        { bold: "Unlimited Products & Services", note: "Multi-category catalog with instant buy buttons" },
        { bold: "Connect Custom Domain", note: "Use your own brand name or domain link" },
        { bold: "Daily Cash Flow Ledger", note: "Track customer leads, income & expenses" },
        { bold: "QR Standee Generator", note: "Printable billing counter standee with QR" },
        { bold: "Remove MarketingSetu branding", note: "100% white-label professional appearance" },
      ],
      excluded: [],
    },
    {
      id: "pro",
      name: "Custom 1-Page Website",
      desc: "For multi-location businesses, agencies & high-volume merchants.",
      price: "₹11,999",
      badge: "VIP Growth",
      isFeatured: false,
      whatsappMsg: "Hi MarketingSetu, I would like to try the Custom 1-Page Website Plan (₹11,999/year).",
      features: [
        { bold: "Everything in Category Smart Card", note: "Plus enterprise-tier marketing & support" },
        { bold: "Priority 24/7 Support", note: "Dedicated WhatsApp & phone assistance" },
        { bold: "Google Business Profile SEO", note: "Rank #1 on local Google Map searches" },
        { bold: "Multi-Staff Cards", note: "Create cards for all team members under 1 brand" },
        { bold: "Dedicated Account Manager", note: "Personalized onboarding & monthly audit" },
        { bold: "Festival Poster Generator", note: "Personalized festive promotional designs" },
      ],
      excluded: [],
    },
  ];

  return (
    <section id="pricing" className="bg-[#F5F5F5] pt-12 pb-16 lg:pt-16 lg:pb-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dashed Border Container matching xpress.site */}
        <div className="rounded-[28px] lg:rounded-[40px] px-6 py-10 sm:px-10 sm:py-14 text-center border-2 border-dashed border-black/25 bg-white/40 backdrop-blur-xs">
          {/* Main Pricing Headline */}
          <h2 className="font-sans font-bold text-[36px] sm:text-[48px] lg:text-[68px] text-black tracking-tight leading-none mb-3">
            All this for just ₹3,499
          </h2>
          <p className="font-sans text-gray-600 text-sm sm:text-base md:text-lg font-normal mb-10 max-w-xl mx-auto">
            Annual plans with full hosting, updates &amp; WhatsApp automation support
          </p>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch text-left">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`bg-white rounded-[24px] lg:rounded-[32px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 relative border ${
                  p.isFeatured
                    ? "border-2 border-brand-main shadow-xl md:-translate-y-2"
                    : "border-gray-200/90 shadow-xs hover:border-gray-300 hover:shadow-md"
                }`}
              >
                {/* Badge */}
                {p.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-main text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-xs">
                    {p.badge}
                  </div>
                )}

                <div>
                  <h3 className="font-bold text-xl text-gray-950 mb-1">{p.name}</h3>
                  <p className="text-xs text-gray-500 min-h-[34px] leading-relaxed mb-5">{p.desc}</p>

                  {/* Price Lockup */}
                  <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-gray-100">
                    <span className="font-extrabold text-4xl sm:text-5xl text-gray-950 tracking-tight">
                      {p.price}
                    </span>
                    <span className="text-sm font-medium text-gray-500">/year</span>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => openWhatsApp(p.whatsappMsg)}
                    className={`w-full py-3 px-4 rounded-full font-semibold text-sm transition-all cursor-pointer text-center mb-8 shadow-xs ${
                      p.isFeatured
                        ? "bg-brand-main text-white hover:bg-brand-dark"
                        : "bg-black text-white hover:bg-gray-800"
                    }`}
                  >
                    Get Started
                  </button>

                  {/* Included Features */}
                  <div className="space-y-3 mb-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                      What&#39;s included:
                    </p>
                    {p.features.map((f, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-700 leading-snug">
                        <span className="text-emerald-600 font-bold text-sm shrink-0">✓</span>
                        <span>
                          <strong className="font-semibold text-gray-950">{f.bold}</strong>
                          {f.note && <span className="text-gray-500 ml-1">— {f.note}</span>}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Excluded items (for Default Digital Card plan) */}
                  {p.excluded.length > 0 && (
                    <div className="space-y-2 pt-4 border-t border-gray-100">
                      {p.excluded.map((exc, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-400 leading-snug">
                          <span className="text-gray-300 font-bold shrink-0">✕</span>
                          <span>{exc}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                  <span>No credit card required</span>
                  <span>Full year support</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
