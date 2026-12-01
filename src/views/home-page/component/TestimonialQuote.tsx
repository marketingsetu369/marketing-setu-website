"use client";

import React from "react";
import Image from "next/image";

export default function TestimonialQuote() {
  const reviews = [
    {
      stars: 5,
      tag: "FASHION BOUTIQUE",
      text: "MarketingSetu has helped me showcase my fashion designs professionally and connect with more customers. The digital presence and promotional tools have made it much easier to grow Designer Sanu.",
      name: "Sanika Bondre",
      role: "Owner, Designer Sanu",
      image: "/testimonials/sanika-bondre.png",
      location: "Pune, Maharashtra",
      url: "https://marketingsetu.com/designer-sanu",
    },
    {
      stars: 5,
      tag: "BEAUTY & WELLNESS",
      text: "MarketingSetu makes it so easy to promote my beauty parlour and stay connected with customers. Our online visibility has improved, and we are getting more enquiries from local customers.",
      name: "Amruta Agrawal",
      role: "Owner, Amruta Beauty Parlour",
      image: "/testimonials/amruta-agrawal.png",
      location: "Satara, Maharashtra",
      url: "https://marketingsetu.com/amruta-makeover",
    },
    {
      stars: 5,
      tag: "FLOWER & DECOR",
      text: "MarketingSetu has made promoting our latest collections and floral arrangements much easier. Customers can quickly discover our offers and products, and we are getting better engagement from our local audience.",
      name: "Kumod Bhujbal",
      role: "Owner, Kumode Flower",
      image: "/testimonials/kumod-bhujbal.jpg",
      location: "Pune, Maharashtra",
      url: "https://marketingsetu.com/kumod-flowers",
    },
  ];

  return (
    <section className="bg-[#F5F5F5] py-16 lg:py-24 border-t border-black/[0.06]" id="reviews">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200/90 text-gray-800 font-semibold text-xs uppercase tracking-wider mb-4 shadow-2xs">
            <span className="text-amber-500 font-bold">★ 4.9</span>
            <span className="text-gray-300">•</span>
            <span>Client Stories</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-bold tracking-tight text-gray-950 leading-tight mb-3.5">
            Loved by local business owners across Maharashtra
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            Real feedback from entrepreneurs who use MarketingSetu to reach more local customers, showcase products, and automate orders on WhatsApp.
          </p>
        </div>

        {/* 3-Column Reviews Grid with Dashed Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] sm:rounded-[28px] p-7 sm:p-8 border-2 border-dashed border-gray-300 hover:border-black shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Row: Stars + Category Pill */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  {/* 5 Golden Stars */}
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {[...Array(rev.stars)].map((_, i) => (
                      <span key={i} className="text-base sm:text-lg leading-none">★</span>
                    ))}
                  </div>

                  {/* Category Tag */}
                  <span className="px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-bold text-gray-700 bg-gray-100 border border-gray-200/80 uppercase tracking-wider">
                    {rev.tag}
                  </span>
                </div>

                {/* Review Text */}
                <blockquote className="text-gray-700 text-sm sm:text-[14.5px] leading-relaxed font-normal mb-6">
                  &ldquo;{rev.text}&rdquo;
                </blockquote>
              </div>

              {/* Author Footer with Real Customer Image and Link */}
              <div className="flex items-center justify-between gap-3 pt-5 mt-auto border-t border-gray-100">
                <div className="flex items-center gap-3.5 min-w-0">
                  <a
                    href={rev.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-gray-100 hover:ring-brand-main shadow-2xs flex-shrink-0 bg-gray-100 transition-all hover:scale-105"
                    title={`Visit ${rev.name}'s page`}
                  >
                    <Image
                      src={rev.image}
                      alt={rev.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </a>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <a
                        href={rev.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-gray-950 hover:text-brand-main text-sm sm:text-base leading-tight truncate transition-colors hover:underline"
                        title={`Visit ${rev.name}'s page`}
                      >
                        {rev.name}
                      </a>
                      <span className="inline-flex items-center text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full shrink-0">
                        ✓
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium truncate mt-0.5">
                      {rev.role}
                    </p>
                  </div>
                </div>

                {/* View Digital Store Link */}
                <a
                  href={rev.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-brand-main hover:text-white bg-brand-main/10 hover:bg-brand-main transition-all group/link shadow-2xs"
                  title={`View ${rev.name}'s digital store`}
                >
                  <span className="hidden sm:inline">View Store</span>
                  <span className="sm:hidden">Store</span>
                  <svg className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Trust & Google Review CTA */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white shadow-xs border border-gray-200 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z" />
                <path fill="#FBBC04" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15Z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                4.9 / 5.0 Star Rating on Google Business
              </p>
              <p className="text-xs text-gray-500">
                Based on 1,250+ verified merchant reviews across Maharashtra
              </p>
            </div>
          </div>

          <a
            href="https://g.page/r/marketingsetu/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-gray-50 border border-gray-300 text-gray-900 font-semibold text-xs sm:text-sm shadow-2xs hover:shadow-xs transition-all"
          >
            <span>Rate us on Google</span>
            <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
