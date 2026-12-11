"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { getLocationShareData, ROSECHOPS_CONTACT } from "@/data/whatsapp";

const DESTINATION_QUERY =
  "Plot 24 Adetokunbo Ademola Crescent, Wuse 2, Abuja";
const ENCODED_DESTINATION = encodeURIComponent(DESTINATION_QUERY);
const GOOGLE_PLACE_URL =
  "https://google.com" + ENCODED_DESTINATION;
const DEFAULT_DIRECTIONS_URL =
  "https://google.com" +
  ENCODED_DESTINATION +
  "&travelmode=driving";
const APPLE_MAPS_URL =
  "https://apple.com" + ENCODED_DESTINATION + "&dirflg=d";

function getAbujaKitchenStatus() {
  const now = new Date();
  const abujaFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Lagos",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });

  const parts = abujaFormatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value || "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value || 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value || 0);
  const currentMinutes = hour * 60 + minute;

  let openMinutes = 11 * 60;
  let closeMinutes = 22 * 60;
  let nextOpenText = "11:00 AM";

  if (weekday === "Fri" || weekday === "Sat") {
    closeMinutes = 23 * 60 + 30;
  } else if (weekday === "Sun") {
    openMinutes = 12 * 60;
    nextOpenText = "12:00 PM";
  }

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  if (isOpen) {
    const closeLabel =
      weekday === "Fri" || weekday === "Sat" ? "11:30 PM" : "10:00 PM";
    return {
      isOpen: true,
      label: "Kitchen Open Now",
      subtext: "Closes at " + closeLabel + " WAT",
    };
  }

  if (weekday === "Sat" && currentMinutes >= closeMinutes) {
    nextOpenText = "12:00 PM";
  }

  return {
    isOpen: false,
    label: "Kitchen Closed",
    subtext: "Opens at " + nextOpenText + " WAT",
  };
}

export default function ReservationFooter() {
  const [submitted, setSubmitted] = useState(false);
  const [locating, setLocating] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
    const [status, setStatus] = useState<{
    isOpen: boolean;
    label: string;
    subtext: string;
  }>(() => getAbujaKitchenStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getAbujaKitchenStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  function handleReserve(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleDirectionsFromCurrentLocation() {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      window.open(DEFAULT_DIRECTIONS_URL, "_blank", "noopener,noreferrer");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        const origin =
          position.coords.latitude + "," + position.coords.longitude;
        const liveRouteUrl =
          "https://google.com" +
          encodeURIComponent(origin) +
          "&destination=" +
          ENCODED_DESTINATION +
          "&travelmode=driving";
        window.open(liveRouteUrl, "_blank", "noopener,noreferrer");
      },
      () => {
        setLocating(false);
        window.open(DEFAULT_DIRECTIONS_URL, "_blank", "noopener,noreferrer");
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  }

    async function handleShareLocation() {
    const shareData = getLocationShareData();

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: shareData.title,
          text: shareData.text,
          url: GOOGLE_PLACE_URL,
        });
        setShareFeedback("Location shared!");
        setTimeout(() => setShareFeedback(null), 3000);
        return;
      } catch {
        // User canceled share sheet
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(
        `${shareData.title} — ${DESTINATION_QUERY} (${GOOGLE_PLACE_URL})`
      );
      setShareFeedback("Pin & address copied!");
      setTimeout(() => setShareFeedback(null), 3000);
    }
  }

  return (
    <footer id="reserve" className="bg-stone-950 text-white pt-20 pb-12 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 pb-16 border-b border-stone-800">
        
        {/* Left Column: Table Reservation Form */}
        <div>
          <p className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-2">
            Skip the Wait
          </p>
          <h2 className="text-3xl font-bold mb-4">Reserve a Table</h2>
          <p className="text-stone-400 text-sm mb-6">
            Planning dinner with friends or family? Book your spot at RoseChops in seconds.
          </p>

          {submitted ? (
            <div className="bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 p-6 rounded-xl space-y-2">
              <p className="font-bold text-lg">Table Request Confirmed!</p>
              <p className="text-sm text-emerald-300">
                Thank you for choosing RoseChops. We have saved your reservation and will send a confirmation SMS shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs underline text-amber-400 hover:text-amber-300 cursor-pointer"
              >
                Make another booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleReserve} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <select
                  aria-label="Number of Guests"
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option>2 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests</option>
                  <option>8+ Guests</option>
                </select>
                <input
                  type="date"
                  required
                  aria-label="Reservation Date"
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                />
                <input
                  type="time"
                  required
                  defaultValue="19:00"
                  aria-label="Reservation Time"
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 rounded-lg transition cursor-pointer"
              >
                Confirm Reservation
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Live Status, Quick Directions & Shareable Map */}
        <div id="location" className="space-y-5 lg:pl-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-amber-400 font-semibold text-sm uppercase tracking-wider mb-1">
                Visit Us in Abuja
              </p>
              <h3 className="text-2xl font-bold">RoseChops Kitchen &amp; Grill</h3>
              <p className="text-stone-400 text-sm mt-1">
                Plot 24 Adetokunbo Ademola Crescent, Wuse 2, Abuja
              </p>
            </div>

            {status && (
              <div
                className={
                  status.isOpen
                    ? "inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-semibold"
                    : "inline-flex items-center gap-2 bg-amber-950/70 border border-amber-500/40 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-semibold"
                }
              >
                <span
                  className={
                    status.isOpen
                      ? "h-2 w-2 rounded-full bg-emerald-400 animate-pulse"
                      : "h-2 w-2 rounded-full bg-amber-400"
                  }
                />
                <span>{status.label}</span>
                <span className="text-stone-400 font-normal">({status.subtext})</span>
              </div>
            )}
          </div>

          {/* Interactive Clickable Map Card */}
          <div className="group relative w-full h-56 rounded-2xl overflow-hidden border border-stone-800 hover:border-amber-500/60 bg-stone-900 shadow-lg transition">
            <iframe
              title="RoseChops Wuse 2 Abuja Location Map"
              src="https://google.com"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Quick-Launch Map Pill */}
            <button
              type="button"
              onClick={handleDirectionsFromCurrentLocation}
              className="absolute bottom-3 left-3 right-3 sm:right-auto bg-stone-950/90 hover:bg-amber-500 text-white hover:text-stone-950 border border-white/15 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xl transition cursor-pointer"
            >
              <span>📍</span>
              <span>
                {locating
                  ? "Finding your Abuja location..."
                  : "Tap for Live Route From Your Location"}
              </span>
            </button>
          </div>

          {/* Primary Navigation & Share Action Bar */}
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleDirectionsFromCurrentLocation}
              className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span>🧭</span>
              <span>
                {locating ? "Locating..." : "Directions From My Location"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleShareLocation}
              className="w-full bg-stone-900 hover:bg-stone-800 text-white border border-stone-700 font-bold text-xs py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>📤</span>
              <span>{shareFeedback || "Share Pin to WhatsApp / Apps"}</span>
            </button>
          </div>

          {/* Secondary App Links (Apple Maps & Direct WhatsApp Pin) */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-stone-400 bg-stone-900/70 border border-stone-800/80 rounded-xl px-4 py-3">
            <span>Prefer another navigation app?</span>
            <div className="flex items-center gap-4 font-semibold">
              <a
                  href={getLocationShareData().whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3.5 py-2.5 rounded-lg transition"
                >
                  Share Pin to WhatsApp ↗
                </a>
                <button
                  type="button"
                  onClick={handleShareLocation}
                  className="inline-flex items-center justify-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-amber-400 border border-stone-700 font-bold text-xs px-3.5 py-2.5 rounded-lg transition cursor-pointer"
                >
                  {shareFeedback || "Share via App"}
                </button>
              <a
                href={DEFAULT_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:underline"
              >
                Google Maps ↗
              </a>
              <a
                href={APPLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-200 hover:text-amber-400 hover:underline"
              >
                Apple Maps ↗
              </a>
              <a
                href={
                  "https://wa.me" +
                  encodeURIComponent(
                    "RoseChops Kitchen & Grill (Plot 24 Adetokunbo Ademola Crescent, Wuse 2, Abuja): " +
                      GOOGLE_PLACE_URL
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline"
              >
                WhatsApp Pin ↗
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-2 text-sm pt-1">
            <p className="font-semibold text-white">Opening Hours (WAT)</p>
            <div className="flex justify-between text-stone-400 border-b border-stone-900 pb-1.5">
              <span>Monday – Thursday</span>
              <span>11:00 AM – 10:00 PM</span>
            </div>
            <div className="flex justify-between text-stone-400 border-b border-stone-900 pb-1.5">
              <span>Friday – Saturday</span>
              <span>11:00 AM – 11:30 PM</span>
            </div>
            <div className="flex justify-between text-stone-400">
              <span>Sunday</span>
              <span>12:00 PM – 10:00 PM</span>
            </div>
          </div>

          {/* Direct Line */}
          <div className="pt-1">
            <p className="text-xs text-stone-500 uppercase tracking-wider mb-0.5">
              Direct Line
            </p>
            <a
              href="tel:+2348007673246"
              className="text-base font-bold text-amber-400 hover:underline"
            >
              +234 800 ROSECHOPS
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Branding & Copyright Bar */}
      <div className="max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
        <Logo darkText={false} />
        <p>
          &copy; {new Date().getFullYear()} RoseChops Restaurant Abuja. Rated 4.5 ★ by our local community.
        </p>
      </div>
    </footer>
  );
}

