"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  CafeCardView,
  MarketingSetuCardView,
  ParlourCardView,
  PortfolioCardView,
  SolarCardView,
  TwoWheelerCardView,
} from "@/views/home-page/card-views";

interface CarouselCard {
  id: string;
  layoutType: string;
  title: string;
  category: string;
  emoji: string;
  bubbleLabel: string;
  bubbleColor: string;
}

interface PhoneShowcaseProps {
  cards?: CarouselCard[];
}

const DEFAULT_CARDS: CarouselCard[] = [
  {
    id: "card-1",
    layoutType: "cafe-artisan",
    title: "Cafe & Artisan Roastery",
    category: "Cafe & Bakery",
    emoji: "☕️",
    bubbleLabel: "Cafe & Bakery",
    bubbleColor: "#C39C6C",
  },
  {
    id: "card-2",
    layoutType: "solar-tech",
    title: "Solar Rooftop Energy",
    category: "Solar Energy",
    emoji: "☀️",
    bubbleLabel: "Solar Energy",
    bubbleColor: "#059669",
  },
  {
    id: "card-3",
    layoutType: "parlour-beauty",
    title: "Luxury Beauty Parlour",
    category: "Salon & Beauty",
    emoji: "💅",
    bubbleLabel: "Jewellery & Beauty",
    bubbleColor: "#82B098",
  },
  {
    id: "card-4",
    layoutType: "two-wheeler-broker",
    title: "Two Wheeler Broker",
    category: "Automobile Broker",
    emoji: "🏍️",
    bubbleLabel: "Automobile Broker",
    bubbleColor: "#D97706",
  },
  {
    id: "card-5",
    layoutType: "personal-portfolio",
    title: "Personal Portfolio & UI Studio",
    category: "Designer Brand",
    emoji: "👨‍💻",
    bubbleLabel: "Designer Brand",
    bubbleColor: "#7C3AED",
  },
  {
    id: "card-6",
    layoutType: "default-marketing-setu",
    title: "MarketingSetu Official Store",
    category: "Smart Card Platform",
    emoji: "🚀",
    bubbleLabel: "Original Smart Card",
    bubbleColor: "#003058",
  },
];

export default function PhoneShowcase({ cards = DEFAULT_CARDS }: PhoneShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : cards.length - 1));
  }, [cards.length]);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev < cards.length - 1 ? prev + 1 : 0));
  }, [cards.length]);

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activeCard = cards[activeIndex];

  const renderCardContent = (layoutType: string, isCenter: boolean) => {
    switch (layoutType) {
      case "cafe-artisan":
        return <CafeCardView isCenter={isCenter} />;
      case "solar-tech":
        return <SolarCardView isCenter={isCenter} />;
      case "personal-portfolio":
        return <PortfolioCardView isCenter={isCenter} />;
      case "default-marketing-setu":
        return <MarketingSetuCardView isCenter={isCenter} />;
      case "parlour-beauty":
        return <ParlourCardView isCenter={isCenter} />;
      case "two-wheeler-broker":
        return <TwoWheelerCardView isCenter={isCenter} />;
      default:
        return <div className="w-full h-full bg-white" />;
    }
  };

  return (
    <div className="w-full relative select-none">
      {/* Category Pills Ticker */}
      <div className="mb-8">
        <p className="text-center text-[13px] sm:text-[14px] font-medium text-gray-500 mb-3.5">
          Click to visit sample stores & digital cards:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-4xl mx-auto px-4">
          {cards.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeIndex === idx
                  ? "bg-black text-white shadow-xs scale-105"
                  : "bg-white text-gray-700 border border-gray-200/90 hover:border-gray-400 hover:bg-gray-50"
              }`}
            >
              <span>{c.category}</span>
              <span className="text-xs">{c.emoji}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Speech Bubble Above Center Phone (Matching xpress.site) */}
      <div className="flex justify-center mb-4 transition-all duration-300">
        <div className="relative inline-block animate-fade-in-up">
          <span
            className="px-3.5 py-1.5 text-white text-[12px] font-sans font-medium tracking-tight whitespace-nowrap block shadow-md"
            style={{ backgroundColor: activeCard.bubbleColor, borderRadius: "100px" }}
          >
            {activeCard.bubbleLabel} <span className="ml-0.5">{activeCard.emoji}</span>
            <span className="inline-flex items-center ml-1 text-[11px] font-bold">↗</span>
          </span>
          <div
            style={{
              position: "absolute",
              bottom: "-6px",
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderTop: `6px solid ${activeCard.bubbleColor}`,
            }}
          />
        </div>
      </div>

      {/* Horizontal Carousel Stage */}
      <div
        className="relative w-full overflow-hidden flex items-center justify-center min-h-[640px] sm:min-h-[680px] py-4"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Arrow Button */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-8 md:left-12 lg:left-20 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-gray-800 shadow-xl border border-gray-200 flex items-center justify-center text-lg sm:text-xl font-bold hover:scale-110 active:scale-95 transition-all cursor-pointer hover:bg-gray-50"
          aria-label="Previous Slide"
        >
          &larr;
        </button>

        {/* Right Arrow Button */}
        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-8 md:right-12 lg:right-20 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-gray-800 shadow-xl border border-gray-200 flex items-center justify-center text-lg sm:text-xl font-bold hover:scale-110 active:scale-95 transition-all cursor-pointer hover:bg-gray-50"
          aria-label="Next Slide"
        >
          &rarr;
        </button>

        {/* ─── HORIZONTALLY SCROLLING CARDS TRACK ─── */}
        <div className="relative w-full max-w-7xl h-[620px] sm:h-[660px] flex items-center justify-center">
          {cards.map((card, idx) => {
            const N = cards.length;
            let rawOffset = idx - activeIndex;
            let offset = ((rawOffset % N) + N) % N;
            if (offset > N / 2) {
              offset -= N;
            }

            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            // Spacing step between cards
            const cardWidth = 320; // base width
            const gap = 30;
            const xOffset = offset * (cardWidth + gap);

            // Compute scaling & opacity for smooth depth
            let scale = 1;
            let opacity = 1;
            let zIndex = 30 - absOffset * 5;

            if (isCenter) {
              scale = 1;
              opacity = 1;
              zIndex = 30;
            } else if (absOffset === 1) {
              scale = 0.88;
              opacity = 0.85;
              zIndex = 20;
            } else if (absOffset === 2) {
              scale = 0.76;
              opacity = 0.45;
              zIndex = 10;
            } else {
              scale = 0.65;
              opacity = 0;
              zIndex = 0;
            }

            // Hide cards beyond 2 positions to keep layout crisp
            if (absOffset > 2) {
              return null;
            }

            // If it's the center card, render inside the PROPER PHONE MOCKUP!
            if (isCenter) {
              return (
                <div
                  key={card.id}
                  style={{
                    transform: `translateX(0px) scale(${scale})`,
                    zIndex: zIndex,
                    opacity: opacity,
                  }}
                  className="absolute transition-all duration-500 ease-out flex items-center justify-center"
                >
                  {/* PROPER CENTER SMARTPHONE MOCKUP */}
                  <div className="relative w-[300px] sm:w-[325px] h-[610px] sm:h-[645px] rounded-[50px] sm:rounded-[54px] p-[10px] sm:p-[11px] bg-gradient-to-b from-[#2c2c2e] via-[#1c1c1e] to-[#111113] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.18)_inset,0_0_0_2px_#3a3a3c_inset]">
                    
                    {/* Hardware Buttons - Left Side */}
                    <div className="absolute -left-[3px] top-[95px] w-[3px] h-[22px] bg-[#3a3a3c] rounded-l-xs" />
                    <div className="absolute -left-[3px] top-[135px] w-[3px] h-[44px] bg-[#3a3a3c] rounded-l-xs" />
                    <div className="absolute -left-[3px] top-[190px] w-[3px] h-[44px] bg-[#3a3a3c] rounded-l-xs" />

                    {/* Hardware Button - Right Side (Power Button) */}
                    <div className="absolute -right-[3px] top-[150px] w-[3px] h-[64px] bg-[#3a3a3c] rounded-r-xs" />

                    {/* Inner Screen Display */}
                    <div className="w-full h-full rounded-[40px] sm:rounded-[44px] overflow-hidden relative bg-white flex flex-col text-left shadow-inner">
                      
                      {/* Top Dynamic Island Notch */}
                      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-40 w-24 h-5 rounded-full bg-black flex items-center justify-between px-2.5 shadow-xs pointer-events-none">
                        <div className="w-2 h-2 rounded-full bg-[#1c1c24] ring-1 ring-[#2c2c3a] flex items-center justify-center">
                          <div className="w-0.5 h-0.5 rounded-full bg-[#3b82f6]/70" />
                        </div>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#052e16] ring-1 ring-[#14532d]" />
                      </div>

                      {/* Status Bar */}
                      <div className="absolute top-2 left-0 right-0 h-6 px-6 flex items-center justify-between z-30 text-[11px] font-semibold text-gray-900 pointer-events-none">
                        <span>9:41</span>
                        <div className="flex items-center gap-1.5 text-gray-900">
                          <span className="text-[10px] font-bold">5G</span>
                          <div className="w-5 h-2.5 rounded-xs border border-gray-800 p-0.5 flex items-center">
                            <div className="w-full h-full bg-gray-900 rounded-xs" />
                          </div>
                        </div>
                      </div>

                      {/* Active Card Content */}
                      <div className="w-full h-full pt-4">
                        {renderCardContent(card.layoutType, true)}
                      </div>

                      {/* Bottom Home Indicator */}
                      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-40 w-28 h-1 rounded-full bg-black/40 pointer-events-none" />
                    </div>
                  </div>
                </div>
              );
            }

            // FLANKING CARDS (SCROLLING HORIZONTALLY THROUGH/BEHIND)
            return (
              <div
                key={card.id}
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: `translateX(${xOffset}px) scale(${scale})`,
                  zIndex: zIndex,
                  opacity: opacity,
                }}
                className="absolute transition-all duration-500 ease-out cursor-pointer hover:opacity-100 flex items-center justify-center select-none"
              >
                {/* Flanking Phone Screen */}
                <div className="w-[285px] sm:w-[305px] h-[580px] sm:h-[610px] rounded-[42px] p-[8px] bg-white border border-gray-200/90 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.12)] hover:shadow-2xl transition-all overflow-hidden flex flex-col text-left">
                  {/* Subtle Top Notch for flanking screen */}
                  <div className="w-16 h-2 bg-gray-200 rounded-full mx-auto my-1 shrink-0" />
                  
                  {/* Flanking Card Screen Content */}
                  <div className="w-full h-full rounded-[34px] overflow-hidden relative bg-white">
                    {renderCardContent(card.layoutType, false)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dots Pagination */}
      <div className="flex justify-center items-center gap-2 mt-4">
        {cards.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIndex
                ? "w-7 bg-black shadow-xs"
                : "w-2.5 bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
