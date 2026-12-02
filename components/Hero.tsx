"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const isDesktop = window.innerWidth >= 768;

    // Attempt to play with sound on desktop; start muted on mobile
    video.muted = !isDesktop;
    setIsMuted(!isDesktop);

    video.play().catch(() => {
      // Fallback if Safari/Chrome blocks unmuted autoplay before first click
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    });

    // Unlock desktop audio automatically on first user interaction if blocked
    const unlockAudio = () => {
      if (isDesktop && video.muted && !video.paused) {
        video.muted = false;
        setIsMuted(false);
      }
      window.removeEventListener("click", unlockAudio);
    };
    window.addEventListener("click", unlockAudio);

    // Pause video and music when scrolling to other sections; resume when scrolling back
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      window.removeEventListener("click", unlockAudio);
    };
  }, []);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-stone-950 text-white pt-16 px-6 border-b border-stone-900 overflow-hidden">
      
      {/* Full-Screen Repeating Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        playsInline
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      >
        <source src="/videos/hero-grill.mp4" type="video/mp4" />
      </video>

      {/* Dark Gradient Overlay so Navbar & Headline Stay Crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/55 via-stone-950/55 to-stone-950" />

      {/* Centered Foreground Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        
        {/* 4.5-Star Rating Social Proof Pill */}
                <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 whitespace-nowrap bg-stone-950/75 backdrop-blur-sm border border-amber-500/40 px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-sm">
          <span className="text-[10px] sm:text-sm text-amber-400 tracking-tighter">
            ★★★★☆
          </span>
          <span className="font-semibold text-amber-300">
            4.5 Star Rated
          </span>
          <span className="text-stone-200">
            • Loved by 500+ local diners
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto leading-tight drop-shadow">
          Bold Flavors &amp; Signature Grills at{" "}
          <span className="text-amber-400">RoseChops</span>.
        </h1>

        {/* Subheadline */}
        <p className="text-stone-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed drop-shadow">
          From firewood-smoked classics to freshly charred platters, every dish at 
          RoseChops is cooked to order with rich local spices and warm hospitality.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="#menu"
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold px-8 py-3.5 rounded-lg transition shadow-lg"
          >
            Explore Our Menu
          </Link>
          <Link
            href="#reserve"
            className="w-full sm:w-auto bg-stone-950/70 hover:bg-stone-900 backdrop-blur-sm border border-white/25 text-white font-semibold px-8 py-3.5 rounded-lg transition"
          >
            Reserve a Table
          </Link>
        </div>

      </div>

      {/* Icon-Only Circular Mute/Unmute Button in Bottom-Right Corner */}
      <button
        onClick={toggleSound}
        aria-label={isMuted ? "Unmute background music" : "Mute background music"}
        className="fixed bottom-6 right-6 z-40 h-11 w-11 flex items-center justify-center rounded-full bg-stone-950/80 hover:bg-amber-500 text-white hover:text-stone-950 backdrop-blur-md border border-white/20 shadow-lg transition cursor-pointer"
      >
        {isMuted ? (
          /* Muted Speaker Icon */
          <svg
            xmlns="http://w3.org"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          /* Active Volume Speaker Icon */
          <svg
            xmlns="http://w3.org"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        )}
      </button>

    </section>
  );
}
