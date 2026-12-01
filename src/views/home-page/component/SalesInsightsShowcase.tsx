"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface SlideData {
  id: string;
  badge: string;
  badgeGradient: string;
  avatar: string;
  quote: string;
  title: string;
  description: string;
  demoUrl: string;
  mockupType?: "phone" | "standee" | "card";
  phoneImage: string;
  phoneImageAlt: string;
  // Annotation texts
  annTop: string;
  annRight: string;
  annBottom: string;
}

const SLIDES: SlideData[] = [
  {
    id: "whatsapp-automation",
    badge: "Automate WhatsApp orders 24/7",
    badgeGradient: "from-[#25D366] to-[#128C4E]",
    avatar: "/testimonials/kumod-bhujbal.jpg",
    quote:
      "Customers place fresh flower orders directly on WhatsApp even when my shop is closed.",
    title: "Turn missed calls into instant customers.",
    description:
      "Never lose a customer inquiry again. MarketingSetu automatically sends your digital catalog and business card link whenever a customer calls, turning inquiries into confirmed orders.",
    demoUrl: "https://marketingsetu.com/kumod-flowers",
    mockupType: "card",
    phoneImage: "/showcase/missed-call-whatsapp.jpg",
    phoneImageAlt: "Customer receiving Kumod Flowers WhatsApp auto-reply on missed call",
    annTop: "Instant auto-reply with catalog",
    annRight: "1-Tap direct payment",
    annBottom: "Zero commission on orders",
  },
  {
    id: "social-insights",
    badge: "See who bought, who didn't",
    badgeGradient: "from-[#FF2D87] to-[#E60067]",
    avatar: "/testimonials/sanika-bondre.png",
    quote:
      "Now I can see how many customers view my business page, contact me on WhatsApp, and visit my showroom.",
    title: "My business performance, all in one place.",
    description:
      "See how many people view your business page, send enquiries, click to call, connect through WhatsApp, and request directions. Track your performance trends and understand how customers interact with my business — all from one simple dashboard.",
    demoUrl: "https://marketingsetu.com/designer-sanu",
    mockupType: "card",
    phoneImage: "/showcase/analytics-trends.jpg",
    phoneImageAlt: "MarketingSetu Analytics Trends dashboard",
    annTop: "See how much you earn from each post",
    annRight: "See who requested link",
    annBottom: "See how many added to cart",
  },
  {
    id: "standee-reviews",
    badge: "Billing Counter QR Standee",
    badgeGradient: "from-[#7265E3] to-[#5143C8]",
    avatar: "/testimonials/amruta-agrawal.png",
    quote:
      "Our billing counter standee got us 450+ 5-star Google reviews in just 60 days.",
    title: "Grow Google reviews & walk-in loyalty.",
    description:
      "Place your custom QR standee on your cash counter. Customers scan to leave 5-star Google reviews, save your WhatsApp contact in one tap, and access seasonal festival discounts.",
    demoUrl: "https://marketingsetu.com/amruta-makeover",
    mockupType: "standee",
    phoneImage: "/showcase/google-review-standee-3d.jpg",
    phoneImageAlt: "Amruta Makeover Google Review QR Table Standee",
    annTop: "Direct 5-Star Google rating link",
    annRight: "Instant contact saving",
    annBottom: "Track in-store customer visits",
  },
];

export default function SalesInsightsShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const slide = SLIDES[activeIdx];

  const prevSlide = () => {
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : SLIDES.length - 1));
  };

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section className="bg-[#F5F5F5] py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sky-Blue Container */}
        <div className="relative rounded-[32px] sm:rounded-[44px] bg-gradient-to-br from-[#C9E8FF] via-[#BCE1FD] to-[#A8D4F5] p-6 sm:p-10 lg:p-14 border border-blue-200/50 shadow-sm">
          {/* Subtle decorative radial glow */}
          <div className="absolute inset-0 rounded-[32px] sm:rounded-[44px] overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-white/20 blur-3xl -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-200/30 blur-3xl translate-y-1/2 -translate-x-1/4" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* ─── LEFT COLUMN: WHITE CARD ─────────────────────── */}
            <div className="lg:col-span-5 bg-white/95 backdrop-blur-sm rounded-[28px] sm:rounded-[36px] p-7 sm:p-9 lg:p-11 shadow-md border border-white/80 flex flex-col justify-between min-h-[460px] sm:min-h-[520px] transition-all duration-500">
              <div>
                {/* Gradient Pill Badge */}
                <div className="inline-block">
                  <div
                    className={`inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r ${slide.badgeGradient} text-white text-xs sm:text-[13px] font-bold shadow-lg shadow-black/10 mb-3 transition-all duration-500`}
                  >
                    {slide.badge}
                  </div>
                </div>

                {/* Speech Bubble Card */}
                <div className="bg-gradient-to-br from-[#F8F9FA] to-[#F1F3F5] rounded-[22px] p-3.5 sm:p-4 border border-gray-100/80 flex items-center gap-3.5 shadow-sm mb-6">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-white shadow-md bg-gray-100">
                    <Image
                      src={slide.avatar}
                      alt="Customer review avatar"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-gray-700 text-xs sm:text-[13px] italic leading-snug">
                    &ldquo;{slide.quote}&rdquo;
                  </p>
                </div>

                {/* Main Headline */}
                <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-black text-gray-950 tracking-tight leading-[1.14] mb-4 transition-all duration-500">
                  {slide.title}
                </h2>

                {/* Description */}
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-normal">
                  {slide.description}
                </p>
              </div>

              {/* Bottom Carousel Controls */}
              <div className="pt-8 mt-6 border-t border-gray-100 flex items-center justify-between">
                {/* Progress Dots + Pause */}
                <div className="flex items-center gap-2 bg-gray-100/90 px-3.5 py-1.5 rounded-full">
                  {SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        activeIdx === i
                          ? "w-6 bg-gray-900"
                          : "w-2 bg-gray-300 hover:bg-gray-400"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="ml-1 text-gray-500 hover:text-gray-900 transition-colors p-0.5 cursor-pointer"
                    aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
                    title={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                      </svg>
                    ) : (
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Nav Arrows */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-full border border-gray-200 hover:border-gray-900 bg-white hover:bg-gray-50 text-gray-700 hover:text-black flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-full border border-gray-200 hover:border-gray-900 bg-white hover:bg-gray-50 text-gray-700 hover:text-black flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
                    aria-label="Next slide"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

              {/* ─── RIGHT COLUMN: PREMIUM MOCKUP (PHONE, CARD, OR TABLE STANDEE) ───────────── */}
            <div className="lg:col-span-7 relative flex items-center justify-center py-8 sm:py-10 lg:py-12 min-h-[500px] sm:min-h-[580px]">
              {/* ─── PREMIUM MOCKUP: TABLE STANDEE, CARD, OR PHONE FRAME ─── */}
              {slide.mockupType === "card" ? (
                <div className="relative group">
                  {/* Ambient glow behind the card */}
                  <div className="absolute -inset-6 sm:-inset-8 bg-gradient-to-br from-emerald-300/25 via-transparent to-blue-400/20 rounded-[48px] blur-2xl opacity-70 group-hover:opacity-90 transition-opacity duration-700 pointer-events-none" />

                  {/* Premium Framed Lifestyle Card */}
                  <div
                    className="relative w-[300px] sm:w-[360px] lg:w-[400px] rounded-[28px] sm:rounded-[34px] bg-white p-[6px] sm:p-[8px] shadow-2xl ring-1 ring-black/5 transition-transform duration-700 ease-out group-hover:-translate-y-1"
                    style={{
                      boxShadow:
                        "0 25px 60px -12px rgba(0,0,0,0.22), 0 12px 25px -8px rgba(0,0,0,0.14)",
                    }}
                  >
                    <div className="relative rounded-[22px] sm:rounded-[26px] overflow-hidden bg-white">
                      <Image
                        src={slide.phoneImage}
                        alt={slide.phoneImageAlt}
                        width={520}
                        height={560}
                        className="w-full h-auto object-cover select-none"
                        priority
                      />
                    </div>
                  </div>

                  {/* Floating WhatsApp verified badge (bottom-left) */}
                  <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 z-20 bg-white rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-lg border border-gray-100/80 flex items-center gap-2 backdrop-blur-sm">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#25D366] flex items-center justify-center shadow-sm">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.344 0-4.509-.8-6.232-2.142l-.435-.345-2.831.949.949-2.831-.345-.435A9.965 9.965 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-[11px] font-bold text-gray-900 leading-tight">
                        Auto-reply sent
                      </p>
                      <p className="text-[9px] sm:text-[10px] text-gray-500 font-medium">
                        Catalog + Store link
                      </p>
                    </div>
                  </div>

                  {/* Floating stats badge (top-right) */}
                  <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-20 bg-white rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-lg border border-gray-100/80 backdrop-blur-sm">
                    <p className="text-[10px] sm:text-[11px] text-gray-500 font-medium">
                      Orders today
                    </p>
                    <p className="text-base sm:text-lg font-black text-gray-950 leading-tight">
                      47{" "}
                      <span className="text-emerald-500 text-xs font-bold">
                        ↑ 23%
                      </span>
                    </p>
                  </div>
                </div>
              ) : slide.mockupType === "standee" ? (
                <div className="relative group">
                  {/* Ambient warm glow behind the standee */}
                  <div className="absolute -inset-6 sm:-inset-8 bg-gradient-to-br from-teal-300/25 via-transparent to-blue-400/20 rounded-[48px] blur-2xl opacity-70 group-hover:opacity-90 transition-opacity duration-700 pointer-events-none" />

                  {/* Premium Framed Table Standee Photo */}
                  <div
                    className="relative w-[300px] sm:w-[360px] lg:w-[400px] rounded-[28px] sm:rounded-[34px] bg-white p-[6px] sm:p-[8px] shadow-2xl ring-1 ring-black/5 transition-transform duration-700 ease-out group-hover:-translate-y-1"
                    style={{
                      boxShadow:
                        "0 25px 60px -12px rgba(0,0,0,0.22), 0 12px 25px -8px rgba(0,0,0,0.14)",
                    }}
                  >
                    <div className="relative rounded-[22px] sm:rounded-[26px] overflow-hidden bg-white">
                      <Image
                        src={slide.phoneImage}
                        alt={slide.phoneImageAlt}
                        width={520}
                        height={560}
                        className="w-full h-auto object-cover select-none"
                        priority
                      />
                    </div>
                  </div>

                  {/* Floating Google Reviews badge (bottom-left) */}
                  <div className="absolute -bottom-2 -left-4 sm:-bottom-3 sm:-left-6 z-20 bg-white rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-lg border border-gray-100/80 flex items-center gap-2.5 backdrop-blur-sm">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-amber-50 border border-amber-200/70 flex items-center justify-center shadow-2xs text-amber-500 font-bold text-base">
                      ★
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-[11px] font-bold text-gray-900 leading-tight">
                        450+ 5-Star Reviews
                      </p>
                      <p className="text-[9px] sm:text-[10px] text-gray-500 font-medium">
                        In just 60 days
                      </p>
                    </div>
                  </div>

                  {/* Floating QR Scan badge (top-right) */}
                  <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-20 bg-white rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-lg border border-gray-100/80 backdrop-blur-sm">
                    <p className="text-[10px] sm:text-[11px] text-gray-500 font-medium">
                      Counter Standee
                    </p>
                    <p className="text-sm sm:text-base font-black text-gray-950 leading-tight">
                      1-Scan{" "}
                      <span className="text-emerald-600 text-xs font-bold">
                        Google Review
                      </span>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative group">
                {/* Ambient glow behind the phone */}
                <div className="absolute -inset-6 sm:-inset-8 bg-gradient-to-br from-blue-400/20 via-transparent to-purple-400/15 rounded-[60px] blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none" />

                {/* Phone device */}
                <div
                  className="relative w-[260px] sm:w-[290px] lg:w-[310px] rounded-[42px] sm:rounded-[46px] bg-gradient-to-b from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] p-[6px] sm:p-[7px] shadow-2xl transition-transform duration-700 ease-out"
                  style={{
                    boxShadow:
                      "0 25px 60px -12px rgba(0,0,0,0.35), 0 12px 25px -8px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(255,255,255,0.05)",
                  }}
                >
                  {/* Dynamic Island / Notch */}
                  <div className="absolute top-[10px] sm:top-[11px] left-1/2 -translate-x-1/2 z-30">
                    <div className="w-[90px] sm:w-[100px] h-[26px] sm:h-[28px] bg-black rounded-full flex items-center justify-center gap-2">
                      <div className="w-[8px] h-[8px] rounded-full bg-[#1a1a1a] ring-1 ring-gray-700/50" />
                    </div>
                  </div>

                  {/* Screen with bezel radius */}
                  <div className="relative rounded-[36px] sm:rounded-[40px] overflow-hidden bg-white">
                    {/* Subtle screen reflection overlay */}
                    <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-br from-white/[0.08] via-transparent to-transparent" />

                    {/* WhatsApp Screenshot Image */}
                    <Image
                      src={slide.phoneImage}
                      alt={slide.phoneImageAlt}
                      width={450}
                      height={920}
                      className="w-full h-auto object-cover select-none"
                      priority
                    />
                  </div>

                  {/* Side button (power) */}
                  <div className="absolute top-[100px] sm:top-[120px] -right-[2px] w-[3px] h-[42px] sm:h-[48px] bg-gradient-to-b from-[#333] via-[#444] to-[#333] rounded-r-full" />

                  {/* Side buttons (volume) */}
                  <div className="absolute top-[85px] sm:top-[100px] -left-[2px] w-[3px] h-[28px] sm:h-[32px] bg-gradient-to-b from-[#333] via-[#444] to-[#333] rounded-l-full" />
                  <div className="absolute top-[120px] sm:top-[140px] -left-[2px] w-[3px] h-[28px] sm:h-[32px] bg-gradient-to-b from-[#333] via-[#444] to-[#333] rounded-l-full" />
                </div>

                {/* Floating WhatsApp verified badge */}
                <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 z-20 bg-white rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-lg border border-gray-100/80 flex items-center gap-2 backdrop-blur-sm">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#25D366] flex items-center justify-center shadow-sm">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.344 0-4.509-.8-6.232-2.142l-.435-.345-2.831.949.949-2.831-.345-.435A9.965 9.965 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-[11px] font-bold text-gray-900 leading-tight">
                      Auto-reply sent
                    </p>
                    <p className="text-[9px] sm:text-[10px] text-gray-500 font-medium">
                      Catalog + Store link
                    </p>
                  </div>
                </div>

                {/* Floating stats badge (top-right) */}
                <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-20 bg-white rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-lg border border-gray-100/80 backdrop-blur-sm">
                  <p className="text-[10px] sm:text-[11px] text-gray-500 font-medium">
                    Orders today
                  </p>
                  <p className="text-base sm:text-lg font-black text-gray-950 leading-tight">
                    47{" "}
                    <span className="text-emerald-500 text-xs font-bold">
                      ↑ 23%
                    </span>
                  </p>
                </div>
              </div>
              )}
            </div>
          </div>

          {/* ─── BOTTOM FLOATING PILL: "See Demo Site ↗" ─────── */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20">
            <a
              href={slide.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 bg-white rounded-full shadow-lg border border-gray-200/90 text-xs sm:text-sm font-bold text-gray-950 hover:bg-gray-50 hover:shadow-xl hover:scale-105 active:scale-95 transition-all group cursor-pointer"
            >
              {/* Overlapping customer avatars */}
              <div className="flex -space-x-2 overflow-hidden shrink-0">
                <div className="relative w-6 h-6 rounded-full overflow-hidden ring-2 ring-white bg-gray-100 shadow-sm">
                  <Image
                    src="/testimonials/sanika-bondre.png"
                    alt="Demo Merchant 1"
                    width={24}
                    height={24}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative w-6 h-6 rounded-full overflow-hidden ring-2 ring-white bg-gray-100 shadow-sm">
                  <Image
                    src="/testimonials/kumod-bhujbal.jpg"
                    alt="Demo Merchant 2"
                    width={24}
                    height={24}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span>See Demo Site</span>
              <span className="text-gray-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
