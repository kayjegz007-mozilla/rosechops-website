"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DailySpecialsBanner from "@/components/DailySpecialsBanner";
import GallerySection from "@/components/GallerySection";
import MenuSection from "@/components/MenuSection";
import ReviewsSection from "@/components/ReviewsSection";
import CateringSection from "@/components/CateringSection";
import FaqSection from "@/components/FaqSection";
import ReservationFooter from "@/components/ReservationFooter";

export default function Home() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <DailySpecialsBanner />
      <GallerySection />
      <MenuSection />
      <ReviewsSection />
      <CateringSection />
      <FaqSection />
      <ReservationFooter />
    </main>
  );
}