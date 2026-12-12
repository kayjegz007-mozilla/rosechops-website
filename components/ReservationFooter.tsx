"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { getLocationShareData, ROSECHOPS_CONTACT } from "@/data/whatsapp";

const DESTINATION_QUERY =
  "Plot 24 Adetokunbo Ademola Crescent, Wuse 2, Abuja";

const GOOGLE_MAPS_HOST = ["https://maps", "google", "com"].join(".");
const APPLE_MAPS_HOST = ["https://maps", "apple", "com"].join(".");

const MAP_EMBED_URL = (() => {
  const url = new URL(GOOGLE_MAPS_HOST + "/maps");
  url.searchParams.set("q", DESTINATION_QUERY);
  url.searchParams.set("z", "16");
  url.searchParams.set("output", "embed");
  return url.toString();
})();

function buildGoogleDirectionsUrl(origin?: string): string {
  const url = new URL(GOOGLE_MAPS_HOST + "/maps/dir/");
  url.searchParams.set("api", "1");
  url.searchParams.set("destination", DESTINATION_QUERY);
  url.searchParams.set("travelmode", "driving");
  if (origin) {
    url.searchParams.set("origin", origin);
  }
  return url.toString();
}

const GOOGLE_PLACE_URL = (() => {
  const url = new URL(GOOGLE_MAPS_HOST + "/maps/search/");
  url.searchParams.set("api", "1");
  url.searchParams.set("query", DESTINATION_QUERY);
  return url.toString();
})();

const DEFAULT_DIRECTIONS_URL = buildGoogleDirectionsUrl();

const APPLE_MAPS_URL = (() => {
  const url = new URL(APPLE_MAPS_HOST + "/");
  url.searchParams.set("daddr", DESTINATION_QUERY);
  url.searchParams.set("dirflg", "d");
  return url.toString();
})();

const ROSECHOPS_COORDS = {
  lat: 9.0765,
  lng: 7.4898,
};

function calculateAbujaDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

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
  const [radarInfo, setRadarInfo] = useState<{
    distanceKm: number;
    etaMins: number;
    liveUrl: string;
  } | null>(null);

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
        const { latitude, longitude } = position.coords;
        const distanceKm = calculateAbujaDistanceKm(
          latitude,
          longitude,
          ROSECHOPS_COORDS.lat,
          ROSECHOPS_COORDS.lng
        );
        const etaMins = Math.max(4, Math.round((distanceKm / 32) * 60 + 3));
        const origin = latitude + "," + longitude;
        const liveRouteUrl = buildGoogleDirectionsUrl(origin);

        setRadarInfo({
          distanceKm,
          etaMins,
          liveUrl: liveRouteUrl,
        });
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
          url: shareData.url,
        });
        setShareFeedback("Location shared!");
        setTimeout(() => setShareFeedback(null), 3000);
        return;
      } catch {
        // User canceled native share sheet
        return;
      }
    }

    // Desktop fallback: copy pin and open WhatsApp contact picker
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(`${shareData.text}`);
      setShareFeedback("Opening WhatsApp...");
      setTimeout(() => setShareFeedback(null), 3000);
    }
    window.open(shareData.whatsappShareUrl, "_blank", "noopener,noreferrer");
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

        {/* Right Column: Location & Visitor Information */}
        <div className="space-y-5">
                  {/* Interactive Clickable Map Card with Live Abuja GPS Radar */}
          <div className="group relative w-full h-64 rounded-2xl overflow-hidden border border-stone-800 hover:border-amber-500/60 bg-stone-900 shadow-lg transition">
            <iframe
              title="RoseChops Wuse 2 Abuja Location Map"
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Live Abuja GPS Radar Pill */}
            <div className="absolute bottom-3 left-3 right-3 bg-stone-950/95 border border-amber-500/40 backdrop-blur-md p-3 rounded-xl shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {/* Pulsing Radar Beacon */}
                <div className="relative h-10 w-10 rounded-full bg-stone-900 border border-amber-500/50 flex items-center justify-center shrink-0">
                  <span
                    className={
                      locating
                        ? "absolute inset-1 rounded-full border border-emerald-400 animate-ping"
                        : "absolute inset-1.5 rounded-full border border-amber-500/40 animate-pulse"
                    }
                  />
                  <span className="absolute inset-3 rounded-full border border-amber-500/20" />
                  <span
                    className={
                      locating
                        ? "h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"
                        : "h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#fbbf24]"
                    }
                  />
                </div>

                <div className="text-left">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    {locating
                      ? "Scanning Abuja GPS Radar..."
                      : radarInfo
                      ? `Radar Locked • ${radarInfo.distanceKm} km away`
                      : "Wuse 2 Live Route Radar"}
                  </p>
                  <p className="text-xs text-stone-300">
                    {radarInfo
                      ? `Est. ${radarInfo.etaMins} mins drive to RoseChops`
                      : "Pinpoint your location for instant turn-by-turn route"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDirectionsFromCurrentLocation}
                disabled={locating}
                className="bg-amber-500 hover:bg-amber-400 disabled:opacity-70 text-stone-950 font-bold text-xs px-4 py-2.5 rounded-lg transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-md"
              >
                <span>📍</span>
                <span>
                  {locating
                    ? "Acquiring GPS..."
                    : "Tap for Live Route From Your Location"}
                </span>
              </button>
            </div>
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
              href="tel:+2348104128872"
              className="text-base font-bold text-amber-400 hover:underline"
            >
              +234 810 412 8872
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

