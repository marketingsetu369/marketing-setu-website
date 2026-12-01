"use client";

import React from "react";
import { useWhatsApp } from "./useWhatsApp";

export default function CtaBanner() {
  const { openWhatsApp } = useWhatsApp();

  return (
    <section className="bg-[#F5F5F5] px-4 sm:px-6 pb-12 lg:pb-16">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[24px] lg:rounded-[36px] bg-[#00172B] text-white px-7 py-12 sm:px-12 sm:py-14 lg:px-20 lg:py-16 shadow-xl border border-white/10">
        {/* Subtle Background Glow Elements */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-main/40 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-brand-secondary/30 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12">
          {/* Left Column: Heading and Subtitle */}
          <div className="max-w-xl text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-[1.12]">
              The ₹199 digital store that does everything.
            </h2>
            <p className="mt-4 text-gray-300 text-sm sm:text-base font-normal leading-relaxed">
              Join 10,000+ local businesses across Maharashtra using MarketingSetu to capture leads, showcase products, and automate customer follow-ups on WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openWhatsApp("Hi MarketingSetu, I would like to get started with the ₹199 plan!")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-gray-950 font-semibold text-sm sm:text-base rounded-full shadow-md hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <span>Get started — for Free</span>
                <svg className="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Column: Or, get the app */}
          <div className="flex flex-col items-start gap-3">
            <p className="text-xs sm:text-sm font-semibold text-gray-300 uppercase tracking-wider">
              Or, get the app:
            </p>
            <a
              href="https://play.google.com/store/apps/details?id=com.marketingsetu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 bg-white/10 hover:bg-white/15 text-white rounded-2xl border border-white/20 hover:border-white/40 hover:scale-105 active:scale-95 transition-all shadow-md group"
            >
              <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M3.6 1.8L13.8 12 3.6 22.2c-.4-.3-.6-.8-.6-1.4V3.2c0-.6.2-1.1.6-1.4z" />
                <path fill="#34A853" d="M17.2 8.6L13.8 12l3.4 3.4 4-2.3c.7-.4.7-1.7 0-2.2l-4-2.3z" />
                <path fill="#FBBC04" d="M3.6 1.8l10.2 10.2 3.4-3.4L6.1 1.2c-.8-.5-1.9-.3-2.5.6z" />
                <path fill="#EA4335" d="M3.6 22.2l13.6-7.8-3.4-3.4L3.6 22.2z" />
              </svg>
              <div className="text-left leading-tight">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">GET IT ON</p>
                <p className="text-base font-semibold text-white tracking-wide">Google Play</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
