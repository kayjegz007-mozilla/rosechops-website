"use client";

import { useState } from "react";
import { REVIEWS } from "@/data/restaurantData";

interface ReviewItem {
  id: string;
  author: string;
  rating: string;
  comment: string;
  source: string;
}

function ReviewCard({ review }: { review: ReviewItem }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden bg-white p-6 rounded-2xl border flex flex-col justify-between transition-all ${
        isHovered
          ? "border-amber-400/80 shadow-[0_12px_36px_-8px_rgba(245,158,11,0.32)] -translate-y-1 duration-200"
          : "border-stone-200 shadow-sm translate-y-0 duration-700 ease-out"
      }`}
    >
      {/* Cursor-Tracking Primary Amber Gradient Spotlight */}
      <div
        className={`pointer-events-none absolute -inset-px rounded-2xl transition-opacity ${
          isHovered ? "opacity-100 duration-200" : "opacity-0 duration-700 ease-out"
        }`}
        style={{
          background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(245, 158, 11, 0.16), rgba(251, 191, 36, 0.05) 45%, transparent 80%)`,
        }}
      />

      {/* Card Text Content */}
      <div className="relative z-10">
        <div className="text-amber-500 text-lg tracking-tight mb-3">
          {review.rating}
        </div>
        <p className="text-stone-700 text-sm leading-relaxed mb-6">
          &ldquo;{review.comment}&rdquo;
        </p>
      </div>

      {/* Reviewer Info */}
      <div className="relative z-10">
        <p className="font-bold text-stone-900 text-sm">{review.author}</p>
        <p className="text-xs text-stone-400">{review.source}</p>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 px-6 bg-stone-100 text-stone-900 border-t border-stone-200"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 px-3.5 py-1 rounded-full text-xs font-bold mb-3">
            <span>★★★★☆ 4.5 / 5.0</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">What Local Diners Say</h2>
          <p className="text-stone-600 mt-2 max-w-xl mx-auto">
            See why hundreds of guests rate RoseChops 4.5 stars for our signature grills and hospitality.
          </p>
        </div>

        {/* Interactive 6-Card Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

      </div>
    </section>
  );
}
