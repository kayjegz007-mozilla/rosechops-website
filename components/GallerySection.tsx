"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryCategory = "All" | "Signature Dishes" | "Charcoal Grill" | "Drinks & Lounge";

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    src: "/images/(Nigeria) Nigerian Jollof.jpeg",
    title: "Firewood-Smoked Party Jollof",
    caption:
      "Slow-cooked over seasoned Nigerian hardwood embers for that unmistakable smoky aroma, served with caramelized dodo and grilled chicken.",
    category: "Signature Dishes",
  },
  {
    id: "gal-2",
    src: "/images/clint-bustrillos-3_M4NxDo89A-unsplash.jpg",
    title: "Whole Charcoal-Grilled Croaker",
    caption:
      "Fresh Atlantic croaker marinated for 12 hours in ginger, garlic, and native spices, blistered over open flames in Wuse 2.",
    category: "Charcoal Grill",
  },
  {
    id: "gal-3",
    src: "/images/Izzy Ero on Instagram_ “Suya without News paper is….jpeg",
    title: "Abuja Prime Beef Suya Skewers",
    caption:
      "Hand-sliced beef tenderloin dusted with house-roasted kuli-kuli groundnut yaji spice and seared to order.",
    category: "Charcoal Grill",
  },
  {
    id: "gal-4",
    src: "/images/How to Make Cold Brew Jamaica Hibiscus Iced Tea.jpeg",
    title: "Hibiscus, Pineapple & Ginger Zobo",
    caption:
      "Small-batch chilled hibiscus infusion brewed with fresh sweet pineapple, cloves, and crushed ginger root.",
    category: "Drinks & Lounge",
  },
  {
    id: "gal-5",
    src: "/images/760615824561177069.jpeg",
    title: "Crispy Pepper Gizzard & Plantain (Gizdodo)",
    caption:
      "Tender char-grilled gizzards tossed with sweet ripe plantains in a fiery scotch bonnet and bell pepper glaze.",
    category: "Signature Dishes",
  },
  {
    id: "gal-6",
    src: "/images/hero-poster.jpg",
    title: "Evening Grill Sessions at RoseChops",
    caption:
      "Warm ambient lighting, live grill smoke, and relaxed hospitality at Plot 24 Adetokunbo Ademola Crescent, Wuse 2.",
    category: "Drinks & Lounge",
  },
];

const GALLERY_TABS: GalleryCategory[] = [
  "All",
  "Signature Dishes",
  "Charcoal Grill",
  "Drinks & Lounge",
];

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeTab === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeTab);

  function showPrevPhoto() {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }

  function showNextPhoto() {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length);
  }

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 px-6 bg-white text-stone-900 border-t border-stone-200"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Part 1: The RoseChops Chef's Story */}
        <div className="grid lg:grid-cols-12 gap-10 items-center bg-stone-50 border border-stone-200 rounded-3xl p-6 md:p-10">
          <div className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/images/louis-hansel-wVoP_Q2Bg_A-unsplash.jpg"
              alt="RoseChops Signature Charcoal Grill Craft"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-3 left-3 right-3 bg-stone-950/85 backdrop-blur-sm text-white px-4 py-2.5 rounded-xl border border-white/10">
              <p className="text-xs font-bold text-amber-400">
                RoseChops Kitchen Philosophy
              </p>
              <p className="text-[11px] text-stone-300">
                Open-flame grilling &amp; fresh daily Nigerian spices
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
              Our Story &amp; Craft
            </p>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Born From Abuja&apos;s Love for Firewood Smoke &amp; Bold Spice
            </h2>
            <p className="text-stone-600 text-sm md:text-base leading-relaxed">
              Founded in the heart of Wuse 2, <strong>RoseChops</strong> started with a simple promise: to bring authentic Nigerian open-flame grilling and party-style firewood Jollof into a warm, modern dining space where every plate is cooked fresh to order.
            </p>
            <p className="text-stone-600 text-sm md:text-base leading-relaxed">
              From single-origin Mambilla highland coffee beans to freshly caught croaker and hand-pounded yaji spices, our kitchen celebrates local Nigerian farmers and culinary heritage in every bite.
            </p>

            {/* 3 Culinary Highlights */}
            <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-stone-200">
              <div>
                <p className="text-lg font-extrabold text-stone-950">100% Hardwood</p>
                <p className="text-xs text-stone-500">
                  Real charcoal &amp; firewood smoke—never artificial flavor
                </p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-stone-950">Farm-to-Grill</p>
                <p className="text-xs text-stone-500">
                  Fresh daily produce, meats &amp; Mambilla coffee
                </p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-amber-600">4.5 ★ Rated</p>
                <p className="text-xs text-stone-500">
                  Trusted by 500+ Abuja diners &amp; families
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Filterable Photo Gallery */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-amber-600 font-semibold text-sm uppercase tracking-wider mb-1">
                Inside RoseChops
              </p>
              <h3 className="text-2xl md:text-3xl font-bold">
                From the Grill Pit to Your Table
              </h3>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {GALLERY_TABS.map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    type="button"
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setLightboxIndex(null);
                    }}
                    className={
                      isSelected
                        ? "px-4 py-2 rounded-full text-xs font-bold bg-stone-950 text-amber-400 shadow-sm transition cursor-pointer"
                        : "px-4 py-2 rounded-full text-xs font-semibold bg-stone-100 text-stone-700 hover:bg-stone-200 transition cursor-pointer"
                    }
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Photo Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo, index) => (
              <button
                type="button"
                key={photo.id}
                onClick={() => setLightboxIndex(index)}
                className="group relative h-64 w-full rounded-2xl overflow-hidden bg-stone-200 border border-stone-200 text-left shadow-sm hover:shadow-xl transition cursor-pointer"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/25 to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="bg-stone-950/80 text-amber-400 text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
                    {photo.category}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-bold text-base leading-snug group-hover:text-amber-300 transition">
                    {photo.title}
                  </p>
                  <p className="text-xs text-stone-300 mt-1">
                    Click to view photo ↗
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Full-Screen Lightbox Modal */}
        {activePhoto && (
          <div
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-stone-900 border border-stone-800 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
            >
              <div className="relative h-72 sm:h-96 w-full bg-stone-950">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo viewer"
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-stone-950/80 hover:bg-amber-500 text-white hover:text-stone-950 font-bold text-sm transition cursor-pointer"
                >
                  X
                </button>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase text-amber-400">
                    {activePhoto.category}
                  </span>
                  <h4 className="text-xl font-bold">{activePhoto.title}</h4>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrevPhoto}
                    className="px-4 py-2 rounded-lg bg-stone-800 hover:bg-amber-500 text-white hover:text-stone-950 text-xs font-bold transition cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={showNextPhoto}
                    className="px-4 py-2 rounded-lg bg-stone-800 hover:bg-amber-500 text-white hover:text-stone-950 text-xs font-bold transition cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

