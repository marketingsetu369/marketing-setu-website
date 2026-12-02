"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { PageWrapper, useWhatsApp } from "@/views/home-page/component";
import {
  CITY_FILTERS,
  VENDOR_CATEGORIES,
  VENDORS,
  type VendorItem,
} from "./data/vendors";

export default function VendorsView() {
  const { openWhatsApp } = useWhatsApp();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: VENDORS.length };
    for (const v of VENDORS) {
      counts[v.categoryId] = (counts[v.categoryId] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredVendors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VENDORS.filter((v) => {
      const matchesCat =
        selectedCategory === "all" || v.categoryId === selectedCategory;
      if (!matchesCat) return false;
      const matchesCity =
        selectedCity === "all" ||
        v.city.toLowerCase().includes(selectedCity.toLowerCase());
      if (!matchesCity) return false;
      if (!q) return true;
      return (
        v.name.toLowerCase().includes(q) ||
        v.categoryName.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q) ||
        v.tagline.toLowerCase().includes(q) ||
        v.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, selectedCity, searchQuery]);

  const activeCategoryObj =
    VENDOR_CATEGORIES.find((c) => c.id === selectedCategory) ||
    VENDOR_CATEGORIES[0];

  return (
    <PageWrapper>
      <div className="min-h-screen bg-[#F5F5F5] text-gray-950 font-sans selection:bg-brand-main selection:text-white">
        {/* ─── EDITORIAL HERO + SEARCH ────────────────────────── */}
        <section className="pt-28 sm:pt-32 pb-10 sm:pb-14 bg-gradient-to-b from-white via-[#F9FAFB] to-[#F5F5F5] border-b border-black/[0.05]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200/80 text-gray-800 font-semibold text-xs uppercase tracking-wider mb-5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Verified Local Businesses · India</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-gray-950 leading-[1.1] max-w-4xl mx-auto">
              Discover Trusted{" "}
              <span className="bg-gradient-to-r from-brand-main to-[#C952C0] bg-clip-text text-transparent">
                Local Vendors
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Browse verified makeup artists, florists, boutiques, photographers,
              and caterers. Click any vendor card to visit their live digital
              storefront directly.
            </p>

            {/* Search Bar */}
            <div className="mt-8 max-w-2xl mx-auto">
              <div className="relative flex items-center bg-white rounded-full p-1.5 sm:p-2 shadow-lg shadow-black/[0.04] border border-gray-200/90 focus-within:border-gray-900 transition-colors">
                <svg
                  className="w-5 h-5 text-gray-400 ml-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by vendor, category, or city (e.g. Pune, Flowers, Bridal)..."
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 bg-transparent focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="mr-2 text-xs font-semibold text-gray-500 hover:text-gray-900 px-2.5 py-1 rounded-full bg-gray-100 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ─── CATEGORY SHOWCASE STRIP ────────────────────────── */}
        <section className="py-8 sm:py-10">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-950">
                  Browse by Category
                </h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  Select a category to filter verified vendors
                </p>
              </div>
              <span className="text-xs font-semibold text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200/80">
                {filteredVendors.length}{" "}
                {filteredVendors.length === 1 ? "Vendor" : "Vendors"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {VENDOR_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`group text-left rounded-2xl p-4 transition-all duration-300 border cursor-pointer ${
                      isActive
                        ? "bg-gray-950 text-white border-gray-950 shadow-lg shadow-black/10 -translate-y-0.5"
                        : "bg-white text-gray-900 border-gray-200/80 hover:border-gray-300 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                          isActive
                            ? "bg-white/15"
                            : "bg-gray-100 group-hover:bg-gray-200/70"
                        }`}
                      >
                        {cat.icon}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {count}
                      </span>
                    </div>
                    <p className="font-bold text-sm leading-snug">{cat.name}</p>
                    <p
                      className={`text-[11px] mt-0.5 line-clamp-1 ${
                        isActive ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      {cat.tagline}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── CIRCULAR CITY FILTER STRIP (WEDMEGOOD-INSPIRED) ─── */}
        <section className="pb-8 sm:pb-10">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Active Filter Chips + Clear All */}
            {(selectedCategory !== "all" ||
              selectedCity !== "all" ||
              searchQuery.trim() !== "") && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {selectedCategory !== "all" && (
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:border-gray-400 shadow-2xs cursor-pointer"
                  >
                    <span>{activeCategoryObj.name}</span>
                    <span className="text-gray-400">✕</span>
                  </button>
                )}
                {selectedCity !== "all" && (
                  <button
                    onClick={() => setSelectedCity("all")}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 hover:border-gray-400 shadow-2xs cursor-pointer"
                  >
                    <span>📍 {selectedCity}</span>
                    <span className="text-gray-400">✕</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedCity("all");
                    setSearchQuery("");
                  }}
                  className="text-xs font-bold text-gray-900 underline underline-offset-2 hover:text-brand-main ml-1 cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Circular City Thumbnails */}
            <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto py-3 px-2 no-scrollbar">
              {CITY_FILTERS.map((city) => {
                const isActive = selectedCity === city.id;
                return (
                  <button
                    key={city.id}
                    onClick={() => setSelectedCity(city.id)}
                    className="group flex flex-col items-center shrink-0 cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden transition-all duration-300 ${
                        isActive
                          ? "ring-[3px] ring-brand-main ring-offset-2 ring-offset-[#F5F5F5] scale-105 shadow-md"
                          : "ring-1 ring-black/10 group-hover:ring-gray-400 group-hover:scale-105 shadow-xs"
                      }`}
                    >
                      <Image
                        src={city.image}
                        alt={city.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                      {isActive && (
                        <div className="absolute inset-0 bg-brand-main/15" />
                      )}
                    </div>
                    <span
                      className={`mt-2 text-xs sm:text-[13px] transition-colors ${
                        isActive
                          ? "font-bold text-gray-950"
                          : "font-medium text-gray-600 group-hover:text-gray-950"
                      }`}
                    >
                      {city.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── VENDOR LISTING GRID ────────────────────────────── */}
        <section className="pb-16 sm:pb-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight">
                {activeCategoryObj.name}
              </h3>
              {selectedCategory !== "all" && (
                <button
                  onClick={() => setSelectedCategory("all")}
                  className="text-xs sm:text-sm font-semibold text-brand-main hover:underline cursor-pointer"
                >
                  View all categories →
                </button>
              )}
            </div>

            {filteredVendors.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-2xs">
                <p className="text-lg font-bold text-gray-900 mb-2">
                  No vendors matched your search
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Try clearing your search or switching to another category.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="px-5 py-2.5 rounded-full bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVendors.map((vendor) => (
                  <VendorCard key={vendor.id} vendor={vendor} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ─── BOTTOM CTA: LIST YOUR BUSINESS ─────────────────── */}
        <section className="pb-16 sm:pb-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 p-8 sm:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
              <div className="max-w-xl">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-emerald-300 mb-3">
                  Grow with MarketingSetu
                </span>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                  Want your business featured in our Vendors Directory?
                </h2>
                <p className="text-sm sm:text-base text-gray-300">
                  Launch your digital business page in minutes and get
                  discovered by local customers across India.
                </p>
              </div>
              <button
                onClick={() =>
                  openWhatsApp(
                    "Hi MarketingSetu, I want to list my business in the Vendors directory!"
                  )
                }
                className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-gray-950 font-bold text-sm sm:text-base hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all shadow-lg cursor-pointer"
              >
                <span>Get Listed Today</span>
                <span>↗</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}

function VendorCard({ vendor }: { vendor: VendorItem }) {
  return (
    <a
      href={vendor.websiteUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-white rounded-[24px] overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Cover Image */}
        <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-gray-100">
          <Image
            src={vendor.coverImage}
            alt={vendor.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

          {/* Top Badges */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[11px] font-bold text-gray-900 shadow-xs">
              {vendor.categoryName}
            </span>
            {vendor.verified && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/95 text-white text-[11px] font-bold shadow-xs">
                <span>✓</span>
                <span>Verified</span>
              </span>
            )}
          </div>

          {/* Bottom-left Rating Pill */}
          <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-xs text-white text-xs font-bold">
            <span className="text-amber-400">★</span>
            <span>{vendor.rating.toFixed(1)}</span>
            <span className="text-gray-300 font-normal">
              ({vendor.reviewCount})
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-start gap-3">
            {vendor.avatarImage && (
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 ring-2 ring-gray-100 bg-gray-100">
                <Image
                  src={vendor.avatarImage}
                  alt={vendor.name}
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="min-w-0">
              <h4 className="text-lg font-extrabold text-gray-950 truncate group-hover:text-brand-main transition-colors">
                {vendor.name}
              </h4>
              <p className="text-xs font-medium text-gray-500 flex items-center gap-1 mt-0.5">
                <span>📍</span>
                <span className="truncate">{vendor.city}</span>
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {vendor.tagline}
          </p>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {vendor.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-5 sm:px-6 py-3.5 border-t border-gray-100 bg-gray-50/60 flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 truncate max-w-[180px]">
          {vendor.websiteUrl.replace("https://", "")}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-950 group-hover:text-brand-main transition-colors">
          <span>Visit Website</span>
          <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            ↗
          </span>
        </span>
      </div>
    </a>
  );
}
