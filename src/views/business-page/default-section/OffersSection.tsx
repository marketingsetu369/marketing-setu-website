"use client";

import React from "react";
import { BusinessOffer } from "@/types/businessPage";

interface OffersSectionProps {
  offers?: BusinessOffer[];
  showOffers?: boolean;
  businessName?: string;
  whatsapp?: string;
  phone?: string;
  sectionClass?: string;
}

export default function OffersSection({
  offers = [],
  showOffers = true,
  businessName = "Business",
  whatsapp,
  phone,
  sectionClass = "",
}: OffersSectionProps) {
  // Filter active offers
  const activeOffers = offers.filter((o) => o.isActive !== false);

  if (!showOffers || activeOffers.length === 0) {
    return null;
  }

  const contactNumber = (whatsapp || phone || "").replace(/[^0-9]/g, "");

  const handleClaimOffer = (offer: BusinessOffer) => {
    const title = offer.title;
    const priceText = offer.offerPrice || offer.offer_price ? ` at ${offer.offerPrice || offer.offer_price}` : "";
    const msg = encodeURIComponent(
      `Hi ${businessName}, I would like to claim the offer: "${title}"${priceText}. Please let me know how to proceed!`
    );

    if (contactNumber) {
      window.open(`https://wa.me/${contactNumber}?text=${msg}`, "_blank");
    } else {
      const el = document.getElementById("clientName");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        el.focus();
      }
    }
  };

  return (
    <section className={`px-4 md:px-8 py-6 border-b border-gray-100 ${sectionClass}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[var(--primary-color)]/10 text-[var(--primary-color)]">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            </span>
            <h2 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">
              Special Offers & Deals
            </h2>
          </div>
          <p className="text-xs md:text-sm text-gray-500 mt-0.5 ml-9">
            Exclusive discounts and limited-time festive promotions
          </p>
        </div>
      </div>

      <div className="flex overflow-x-auto gap-4 pb-2 snap-x snap-mandatory scrollbar-hide">
        {activeOffers.map((offer) => {
          const badge = offer.badgeText || offer.badge_text;
          const offerPrice = offer.offerPrice || offer.offer_price;
          const originalPrice = offer.originalPrice || offer.original_price;
          const validTill = offer.validTill || offer.valid_till;

          return (
            <div
              key={offer.id || offer.title}
              style={{
                background:
                  "linear-gradient(135deg, color-mix(in srgb, var(--primary-color, #7265E3) 10%, white), #ffffff, color-mix(in srgb, var(--primary-color, #7265E3) 20%, white))",
                borderColor:
                  "color-mix(in srgb, var(--primary-color, #7265E3) 25%, transparent)",
              }}
              className="min-w-[270px] sm:min-w-[300px] shrink-0 snap-start relative group rounded-2xl p-4 border hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Header row: Badge & Validity */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  {badge ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[var(--primary-color)]/10 text-[var(--primary-color)] border border-[var(--primary-color)]/20">
                      {badge}
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                      SPECIAL DEAL
                    </span>
                  )}
                  {validTill && (
                    <span className="text-[11px] text-gray-400 font-medium">
                      Till {validTill}
                    </span>
                  )}
                </div>

                {/* Offer Title */}
                <h3 className="text-base font-bold text-gray-900 group-hover:text-[var(--primary-color)] transition-colors line-clamp-2">
                  {offer.title}
                </h3>

                {/* Offer Description */}
                {offer.description && (
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                    {offer.description}
                  </p>
                )}
              </div>

              {/* Bottom row: Pricing (optional) */}
              {(offerPrice || originalPrice) && (
                <div className="mt-4 pt-3 border-t border-dashed border-gray-200 flex items-baseline gap-2">
                  {offerPrice && (
                    <span className="text-lg font-extrabold text-[var(--primary-color)]">
                      {offerPrice.startsWith("₹") ? offerPrice : `₹${offerPrice}`}
                    </span>
                  )}
                  {originalPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      {originalPrice.startsWith("₹") ? originalPrice : `₹${originalPrice}`}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
