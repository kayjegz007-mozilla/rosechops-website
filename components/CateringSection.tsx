"use client";

import { useRef, useState } from "react";

const CATERING_PACKAGES = [
  {
    id: "corporate",
    eventTypeValue: "Corporate / Office Lunch",
    title: "Abuja Corporate & Office Boxes",
    subtitle: "Starting from ₦5,500 / guest • Min. 15 guests",
    description:
      "Individually packed smoky Jollof, grilled chicken or croaker, plantain, and chilled Zobo delivered hot to offices across Wuse 2, Maitama, and Central Area.",
    highlights: [
      "Branded eco-friendly meal boxes",
      "Punctual morning or lunch delivery",
      "Vegetarian & Halal options included",
    ],
  },
  {
    id: "party",
    eventTypeValue: "Wedding / Owambe Catering",
    title: "Live Grill & Owambe Event Catering",
    subtitle: "Starting from ₦8,500 / guest • Min. 40 guests",
    description:
      "Full-service buffet and live charcoal Suya & Croaker grill station staffed by RoseChops chefs for weddings, birthdays, and housewarmings in Abuja.",
    highlights: [
      "On-site Suya & Croaker grill masters",
      "Chafing dishes & serving staff provided",
      "Custom menu tasting prior to event",
    ],
  },
  {
    id: "lounge",
    eventTypeValue: "Private Wuse 2 Lounge Booking",
    title: "Private Wuse 2 Lounge Buyout",
    subtitle: "Up to 60 seated guests • Evening & Weekend slots",
    description:
      "Reserve our private dining wing on Adetokunbo Ademola Crescent for intimate dinners, bridal showers, and executive mixers with curated set menus.",
    highlights: [
      "Dedicated sound system & ambient lighting",
      "Custom welcome Chapman & mocktail bar",
      "No venue fee with minimum food spend",
    ],
  },
];

export default function CateringSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("25–50 Guests");
  const [eventType, setEventType] = useState("Corporate / Office Lunch");
  const [locationArea, setLocationArea] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function buildWhatsAppQuoteUrl(): string {
    const lines = [
      "Hello RoseChops Events Team! I'd like to request a catering/event quote:",
      "",
      "Name: " + (fullName.trim() || "Guest"),
      "Phone: " + (phone.trim() || "Not provided"),
      "Event Type: " + eventType,
      "Estimated Guests: " + guestCount,
      "Event Date: " + (eventDate || "Flexible"),
      "Abuja Venue / Area: " + (locationArea.trim() || "RoseChops Wuse 2 Lounge"),
    ];

    if (notes.trim()) {
      lines.push("Menu / Special Requests: " + notes.trim());
    }

    return (
      "https://wa.me" +
      encodeURIComponent(lines.join("\n"))
    );
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  const [hasChosenPackage, setHasChosenPackage] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const selectedPackageObj =
    CATERING_PACKAGES.find((p) => p.eventTypeValue === eventType) ||
    CATERING_PACKAGES[0];

  function handleSelectPackage(pkgEventType: string) {
    setEventType(pkgEventType);
    setHasChosenPackage(true);
    setSubmitted(false);

    const formEl = document.getElementById("catering-quote-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }

    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 500);
  }

  return (
    <section
      id="catering"
      className="py-20 px-6 bg-stone-900 text-white border-t border-stone-800"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
            Events &amp; Bulk Orders
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Bring RoseChops to Your Next Event
          </h2>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed">
            From executive boardroom lunches in Central Area to live charcoal Suya stations across Abuja, our team handles every detail.
          </p>
        </div>

        {/* 3 Catering & Event Packages */}
        <div className="grid md:grid-cols-3 gap-6">
          {CATERING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-stone-950/90 border border-stone-800 hover:border-amber-500/60 rounded-2xl p-6 flex flex-col justify-between space-y-6 transition"
            >
              <div className="space-y-3">
                <span className="inline-block text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                  {pkg.subtitle}
                </span>
                <h3 className="text-xl font-bold text-white">{pkg.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              <ul className="space-y-2 border-t border-stone-800 pt-4 text-xs text-stone-300">
                {pkg.highlights.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

                {/* Guided Next-Step Banner After Event Selection */}
        {hasChosenPackage && (
          <div className="bg-amber-500/15 border border-amber-500/50 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Step 2 of 2 • Lock In Your Date
              </p>
              <p className="text-sm md:text-base font-semibold text-white">
                You chose{" "}
                <span className="text-amber-300 underline decoration-amber-500/60">
                  {selectedPackageObj.title}
                </span>
                . Fill in your details below or message us on WhatsApp to confirm availability.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => nameInputRef.current?.focus()}
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-4 py-2.5 rounded-lg transition cursor-pointer"
              >
                Start Booking Form ↓
              </button>
              <a
                href={buildWhatsAppQuoteUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition"
              >
                Book on WhatsApp ↗
              </a>
            </div>
          </div>
        )}

        {/* Custom Quote & Event Inquiry Form */}
        <div className="bg-stone-950 border border-stone-800 rounded-2xl p-6 md:p-10 grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2 space-y-4">
            <p className="text-amber-400 font-semibold text-xs uppercase tracking-wider">
              Fast Response Within 2 Hours
            </p>
            <h3 className="text-2xl md:text-3xl font-bold">
              Request a Custom Menu Quote
            </h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              Tell us your event date, headcount, and favorite RoseChops dishes. Submit the form below or send your inquiry directly to our Abuja events coordinator on WhatsApp.
            </p>
            <div className="pt-2 space-y-1 text-xs text-stone-400">
              <p>
                <span className="text-white font-semibold">Catering Hotline:</span>{" "}
                +234 800 ROSECHOPS
              </p>
              <p>
                <span className="text-white font-semibold">Service Area:</span>{" "}
                All Abuja Districts (FCT)
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 p-6 rounded-xl space-y-3">
                <p className="font-bold text-lg">Event Inquiry Received!</p>
                <p className="text-sm text-emerald-300">
                  Thank you, {fullName || "Guest"}. Our RoseChops events coordinator will contact you shortly with a tailored menu proposal.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppQuoteUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition"
                  >
                    Also Send via WhatsApp ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs underline text-amber-400 hover:text-amber-300 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    ref={nameInputRef}
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number"
                    className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                  <select
                    aria-label="Event Type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3.5 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    <option>Corporate / Office Lunch</option>
                    <option>Birthday / House Party</option>
                    <option>Wedding / Owambe Catering</option>
                    <option>Private Wuse 2 Lounge Booking</option>
                  </select>

                  <select
                    aria-label="Estimated Guest Count"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3.5 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    <option>15–25 Guests</option>
                    <option>25–50 Guests</option>
                    <option>50–100 Guests</option>
                    <option>100+ Guests</option>
                  </select>

                  <input
                    type="date"
                    required
                    aria-label="Event Date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3.5 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <input
                  type="text"
                  value={locationArea}
                  onChange={(e) => setLocationArea(e.target.value)}
                  placeholder="Event Neighborhood in Abuja (e.g., Maitama, Wuse 2, Gwarinpa) or At RoseChops"
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />

                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred dishes (e.g., Party Jollof, Live Suya Grill, Croaker Fish, Zobo) or dietary notes..."
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                />

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 rounded-lg text-sm transition cursor-pointer"
                  >
                    Request Catering Quote
                  </button>
                  <a
                    href={buildWhatsAppQuoteUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-lg text-sm text-center transition"
                  >
                    Instant Quote on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}