"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function closeMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-stone-50/85 backdrop-blur-md border-b border-stone-900/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Restaurant Brand Name & Chef Hat Logo */}
        <Link href="/" onClick={closeMenu} aria-label="RoseChops Home">
          <Logo darkText={true} />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-900">
          <Link href="#menu" className="hover:text-amber-600 transition">
            Menu
          </Link>
          <Link href="#catering" className="hover:text-amber-600 transition">
            Catering
          </Link>
          <Link href="#gallery" className="hover:text-amber-600 transition">
            Gallery
          </Link>
          <Link href="#reviews" className="hover:text-amber-600 transition">
            Reviews (4.5 ★)
          </Link>
          <Link href="#location" className="hover:text-amber-600 transition">
            Location &amp; Hours
          </Link>
        </nav>

        {/* Right Side: Desktop Book a Table CTA + Mobile Hamburger Button */}
        <div className="flex items-center gap-3">
          <Link
            href="#reserve"
            onClick={closeMenu}
            className="hidden sm:inline-block bg-amber-500 hover:bg-amber-600 text-stone-950 font-semibold text-sm px-4 py-2 rounded-lg transition shadow-sm"
          >
            Book a Table
          </Link>

          {/* Mobile Hamburger / Close Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden h-10 w-10 flex items-center justify-center rounded-lg border border-stone-900/15 bg-white/80 hover:bg-amber-500 text-stone-950 transition cursor-pointer"
          >
            {mobileMenuOpen ? (
              /* Close (X) SVG Icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              /* Hamburger Menu SVG Icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-50/95 backdrop-blur-lg border-b border-stone-200 px-6 py-5 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-3 text-base font-semibold text-stone-900">
            <Link
              href="#menu"
              onClick={closeMenu}
              className="py-1.5 hover:text-amber-600 transition"
            >
              Menu
            </Link>
            <Link
              href="#reviews"
              onClick={closeMenu}
              className="py-1.5 hover:text-amber-600 transition"
            >
              Reviews (4.5 ★)
            </Link>
            <Link href="#catering" onClick={closeMenu} className="py-1.5 hover:text-amber-600 transition">
              Catering
            </Link>
            <Link
              href="#location"
              onClick={closeMenu}
              className="py-1.5 hover:text-amber-600 transition"
            >
              Location &amp; Hours
            </Link>
          </nav>

          <div className="pt-2 border-t border-stone-200">
            <Link
              href="#reserve"
              onClick={closeMenu}
              className="block w-full text-center bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-sm py-3 rounded-lg transition shadow-sm"
            >
              Book a Table
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
