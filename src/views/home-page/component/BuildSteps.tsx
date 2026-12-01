"use client";

import React, { useState } from "react";
import { useWhatsApp } from "./useWhatsApp";

export default function BuildSteps() {
  const { openWhatsApp } = useWhatsApp();
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      num: 1,
      title: "Enter Business Details",
      desc: "Add your shop name, contact number, logo, category, and Google map location in under 2 minutes.",
      tag: "Step 1 · Basic Info",
      badgeColor: "#003058",
      screen: {
        header: "Business Profile Setup",
        subtitle: "Instant Store Creation",
        items: [
          { label: "Business Name", val: "Artisan Cafe & Roastery", icon: "☕" },
          { label: "WhatsApp Number", val: "+91 91724 15858", icon: "💬" },
          { label: "Location", val: "Hinjawadi Phase 1, Pune", icon: "📍" },
        ],
        action: "Profile Created ✓",
      },
    },
    {
      num: 2,
      title: "Add Products & Catalogs",
      desc: "Upload photos, set prices, create categories, and showcase your best-selling products effortlessly.",
      tag: "Step 2 · Digital Catalog",
      badgeColor: "#089848",
      screen: {
        header: "Catalog & Services",
        subtitle: "1-Click WhatsApp Inquiries",
        items: [
          { label: "Specialty Hazelnut Latte", val: "₹240", icon: "☕" },
          { label: "Fresh Almond Croissant", val: "₹180", icon: "🥐" },
          { label: "Cold Brew Tasting Kit", val: "₹350", icon: "🧊" },
        ],
        action: "3 Items Published ✓",
      },
    },
    {
      num: 3,
      title: "Share on WhatsApp & Collect Leads",
      desc: "Share your smart card link, generate QR standees, and auto-reply to missed calls with your catalog.",
      tag: "Step 3 · Growth & Automation",
      badgeColor: "#C952C0",
      screen: {
        header: "WhatsApp Automation Live",
        subtitle: "Auto-Reply on Missed Calls",
        items: [
          { label: "Missed Call Detected", val: "Just now", icon: "📞" },
          { label: "Auto Greeting Sent", val: "Card + Catalog link", icon: "⚡" },
          { label: "Customer Response", val: "Order placed on WhatsApp!", icon: "🎉" },
        ],
        action: "Active & Automating 🚀",
      },
    },
  ];

  const current = steps[activeStep - 1];

  return (
    <section className="bg-[#F5F5F5] py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Bento Card */}
          <div className="lg:col-span-5 bg-white rounded-[28px] lg:rounded-[36px] p-7 sm:p-9 lg:p-11 flex flex-col justify-between shadow-xs border border-black/[0.06]">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-brand-light text-brand-main font-semibold text-xs uppercase tracking-wider mb-4 border border-brand-light/60">
                Simple 3-Step Setup
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-black tracking-tight leading-[1.18]">
                See how you can build your digital store in just minutes 👇
              </h2>
              <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed font-normal">
                Watch how easy it is to set up your entire business right from your smartphone. MarketingSetu lets you build your dream digital store in 3 simple steps:
              </p>
            </div>

            {/* Interactive Step Switchers */}
            <div className="mt-8 space-y-3.5">
              {steps.map((s) => {
                const isActive = activeStep === s.num;
                return (
                  <button
                    key={s.num}
                    onClick={() => setActiveStep(s.num)}
                    className={`w-full text-left flex items-start gap-3.5 p-3.5 rounded-2xl transition-all cursor-pointer border ${isActive
                      ? "bg-gray-50 border-gray-300 shadow-xs scale-[1.01]"
                      : "bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50/50"
                      }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 text-white transition-transform"
                      style={{ backgroundColor: s.badgeColor }}
                    >
                      {s.num}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-950 text-sm">{s.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{s.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={() => openWhatsApp("Hi MarketingSetu, I would like assistance launching my digital store in 3 steps.")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-main hover:text-brand-dark transition-colors"
              >
                <span>Need help setting up? Chat with an expert</span>
                <span>&rarr;</span>
              </button>
            </div>
          </div>

          {/* Right Bento Card: Interactive Smartphone Frame */}
          <div className="lg:col-span-7 bg-white rounded-[28px] lg:rounded-[36px] p-6 sm:p-10 border border-black/[0.06] shadow-xs flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-white to-gray-50/70">
            {/* Top Interactive Tab Bar */}
            <div className="w-full max-w-sm flex items-center justify-center gap-1.5 p-1 rounded-full bg-gray-100 border border-gray-200 mb-6">
              {steps.map((s) => (
                <button
                  key={s.num}
                  onClick={() => setActiveStep(s.num)}
                  className={`flex-1 py-1.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${activeStep === s.num
                    ? "bg-white text-gray-900 shadow-xs"
                    : "text-gray-500 hover:text-gray-900"
                    }`}
                >
                  Step {s.num}
                </button>
              ))}
            </div>

            {/* Mobile Phone Mockup Container */}
            <div className="w-full max-w-[310px] sm:max-w-[340px] bg-white rounded-[32px] border-[6px] border-gray-900 shadow-2xl p-4 relative overflow-hidden transition-all duration-300">
              {/* Phone Speaker Notch */}
              <div className="w-20 h-3.5 bg-gray-900 rounded-b-xl mx-auto -mt-4 mb-4 flex items-center justify-center">
                <div className="w-8 h-1 rounded-full bg-gray-700" />
              </div>

              {/* Screen Content */}
              <div className="space-y-4">
                <div className="text-center pb-3 border-b border-gray-100">
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-white mb-1.5"
                    style={{ backgroundColor: current.badgeColor }}
                  >
                    {current.tag}
                  </span>
                  <h3 className="font-bold text-gray-900 text-sm sm:text-base">{current.screen.header}</h3>
                  <p className="text-[11px] text-gray-500">{current.screen.subtitle}</p>
                </div>

                {/* List Items in Phone Mockup */}
                <div className="space-y-2">
                  {current.screen.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{item.icon}</span>
                        <span className="font-medium text-gray-800">{item.label}</span>
                      </div>
                      <span className="font-semibold text-gray-900">{item.val}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button inside mockup */}
                <div className="pt-2">
                  <div
                    className="w-full py-2.5 rounded-xl text-center text-xs font-semibold text-white shadow-xs"
                    style={{ backgroundColor: current.badgeColor }}
                  >
                    {current.screen.action}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-4 text-center">
              Fully responsive • No technical knowledge required • Ready in under 5 minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
