"use client";

import { StarRating } from "@/components/library";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useBusinessPageTheme } from "../common/BusinessPageContext";
import { getImageUrl } from "../common/utils";

interface Testimonial {
  name?: string;
  author_name?: string;
  avatar?: string;
  avatar_url?: string;
  avatarUrl?: string;
  photo?: string;
  image?: string;
  rating?: number;
  comment?: string;
  content?: string;
  text?: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  sectionClass: string;
  googleReviewLink?: string;
  businessName?: string;
}

export default function TestimonialsSection({
  testimonials,
  activeIndex,
  onPrev,
  onNext,
  sectionClass,
  googleReviewLink,
  businessName,
}: TestimonialsSectionProps) {
  const { fontHeader, t } = useBusinessPageTheme();
  const active = testimonials[activeIndex];

  if (testimonials.length === 0 || !active) return null;

  const authorName = active.name || active.author_name || "";
  const authorAvatar = active.avatarUrl || active.avatar || active.avatar_url || active.photo || active.image || "";
  const reviewText = active.comment || active.content || active.text || "";

  return (
    <section className={`text-center flex flex-col items-center animate-fade-in-up animation-delay-300 w-full ${sectionClass}`}>
      <h2 className="text-lg font-semibold text-gray-950 tracking-tight mb-1" style={{ fontFamily: fontHeader }}>
        {t("bp_testimonials_heading")}
      </h2>
      <p className="text-xs text-gray-500 font-semibold mb-20">
        {t("bp_testimonials_subtext")}
      </p>

      {/* Active card */}
      <div className="relative w-full max-w-md bg-white rounded-[32px] px-8 pb-10 pt-16 shadow-card flex flex-col items-center mb-0">
        {/* Overlapping Avatar */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full overflow-hidden bg-white ring-6 ring-[var(--color-gray-50)] shadow-sm flex items-center justify-center">
          {authorAvatar ? (
            <img
              src={getImageUrl(authorAvatar)}
              alt={authorName}
              className="w-full h-full object-cover rounded-full animate-fade-in-up"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                if (fallback) fallback.style.display = "flex";
              }}
            />
          ) : null}
          <div
            style={{
              display: authorAvatar ? "none" : "flex",
              backgroundColor: "color-mix(in srgb, var(--primary-color, #7265E3) 12%, white)",
              color: "var(--primary-color, #7265E3)",
            }}
            className="w-full h-full rounded-full items-center justify-center text-2xl font-bold uppercase"
          >
            {authorName
              .split(" ")
              .map((p: string) => p[0])
              .join("")
              .slice(0, 2) || "U"}
          </div>
        </div>

        <StarRating rating={Number(active.rating) || 5} />

        <h3 className="font-bold text-gray-900 text-lg mb-2" style={{ fontFamily: fontHeader }}>
          {authorName}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed text-center font-normal max-w-sm">
          &ldquo;{reviewText}&rdquo;
        </p>
      </div>

      {/* Navigation & Google Review CTA */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
        {testimonials.length > 1 && (
          <div className="flex gap-4">
            <button
              onClick={onPrev}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 active:scale-95 transition-all shadow-xs border border-gray-100 cursor-pointer"
            >
              <HugeiconsIcon icon={ArrowLeft02Icon} size={20} />
            </button>
            <button
              onClick={onNext}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 active:scale-95 transition-all shadow-xs border border-gray-100 cursor-pointer"
            >
              <HugeiconsIcon icon={ArrowRight02Icon} size={20} />
            </button>
          </div>
        )}

        {googleReviewLink && (
          <a
            href={googleReviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-gray-800 border border-gray-200 shadow-xs hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95"
          >
            <span>⭐ Rate us on Google</span>
          </a>
        )}
      </div>
    </section>
  );
}
