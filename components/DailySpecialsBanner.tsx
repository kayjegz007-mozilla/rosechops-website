"use client";

import { useEffect, useState } from "react";

interface DailyPromo {
  dayKey: string;
  dayLabel: string;
  badge: string;
  title: string;
  offer: string;
  hours: string;
  priceTag: string;
}

const WEEKLY_PROMOS: DailyPromo[] = [
  {
    dayKey: "Mon",
    dayLabel: "Monday",
    badge: "Monday Kickstart",
    title: "Wuse 2 Express Jollof & Chicken Box",
    offer:
      "Smoky firewood Jollof rice, quarter peppered chicken, sweet dodo, and chilled Hibiscus Zobo.",
    hours: "12:00 PM – 4:00 PM WAT",
    priceTag: "₦6,500",
  },
  {
    dayKey: "Tue",
    dayLabel: "Tuesday",
    badge: "Two-for-Tuesday",
    title: "Buy 1 Get 1 Half-Off Beef Suya Platter",
    offer:
      "Order any full Wuse 2 Beef Suya Platter and get a second skewer portion at 50% off for dine-in or pickup.",
    hours: "4:00 PM – 9:30 PM WAT",
    priceTag: "Save ₦3,500",
  },
  {
    dayKey: "Wed",
    dayLabel: "Wednesday",
    badge: "Midweek Grill Feast",
    title: "Charcoal Croaker & Plantain Pairing",
    offer:
      "Whole spiced Atlantic croaker flame-grilled to order with complimentary roasted plantain and fresh pepper sauce.",
    hours: "1:00 PM – 9:30 PM WAT",
    priceTag: "₦12,500",
  },
  {
    dayKey: "Thu",
    dayLabel: "Thursday",
    badge: "Thirsty Thursday",
    title: "Happy Hour Chapman & Gizdodo Pitcher",
    offer:
      "Free pitcher of signature RoseChops Chapman with any Ultimate Grill Platter ordered by groups of 3 or more.",
    hours: "5:00 PM – 10:00 PM WAT",
    priceTag: "Free Pitcher",
  },
  {
    dayKey: "Fri",
    dayLabel: "Friday",
    badge: "Abuja Friday Happy Hour",
    title: "25% Off All Mocktails, Zobo & Grill Skewers",
    offer:
      "Unwind after work in Wuse 2 with live afrobeats lounge vibes, sizzling Suya, and 25% off drinks & skewers.",
    hours: "5:00 PM – 8:30 PM WAT",
    priceTag: "25% OFF",
  },
  {
    dayKey: "Sat",
    dayLabel: "Saturday",
    badge: "Weekend Grill Session",
    title: "Family Weekend Feast Platter (Feeds 4)",
    offer:
      "Whole grilled croaker, 6 suya skewers, peppered gizzard, smoky Jollof, and 4 chilled Zobo bottles.",
    hours: "12:00 PM – 11:00 PM WAT",
    priceTag: "₦32,000",
  },
  {
    dayKey: "Sun",
    dayLabel: "Sunday",
    badge: "Sunday Family Table",
    title: "Complimentary Puff-Puff & Caramel Dip",
    offer:
      "Every family table dining in on Sunday receives a warm basket of spiced Nigerian Puff-Puff on the house.",
    hours: "12:00 PM – 9:00 PM WAT",
    priceTag: "Free Dessert",
  },
];

function getAbujaWeekdayShort(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Lagos",
    weekday: "short",
  }).formatToParts(new Date());

  return parts.find((p) => p.type === "weekday")?.value || "Wed";
}

export default function DailySpecialsBanner() {
  const [todayKey, setTodayKey] = useState<string>("Wed");
  const [selectedDay, setSelectedDay] = useState<string>("Wed");

  useEffect(() => {
    const abujaDay = getAbujaWeekdayShort();
    setTodayKey(abujaDay);
    setSelectedDay(abujaDay);
  }, []);

  const activePromo =
    WEEKLY_PROMOS.find((p) => p.dayKey === selectedDay) || WEEKLY_PROMOS[2];
  const isToday = activePromo.dayKey === todayKey;

  const whatsappClaimUrl =
    "https://wa.me" +
    encodeURIComponent(
      "Hello RoseChops! I'd like to claim the " +
        activePromo.dayLabel +
        " Special: " +
        activePromo.title +
        " (" +
        activePromo.priceTag +
        ")."
    );

  return (
    <section
      id="specials"
      className="py-12 px-6 bg-stone-950 text-white border-b border-stone-800"
    >
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Top Day-of-Week Selector Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse" />
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
              Daily Specials &amp; Wuse 2 Happy Hour
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {WEEKLY_PROMOS.map((promo) => {
              const isSelected = promo.dayKey === selectedDay;
              const isCurrentDay = promo.dayKey === todayKey;
              return (
                <button
                  type="button"
                  key={promo.dayKey}
                  onClick={() => setSelectedDay(promo.dayKey)}
                  className={
                    isSelected
                      ? "px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500 text-stone-950 transition cursor-pointer"
                      : "px-3 py-1.5 rounded-full text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 transition cursor-pointer"
                  }
                >
                  {promo.dayKey}
                  {isCurrentDay ? " • Today" : ""}
                </button>
              );
            })}
          </div>
        </div>

        {/* Highlighted Promo Card */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-900 to-amber-950/40 border border-amber-500/40 rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold px-3 py-1 rounded-full">
                {isToday
                  ? "Today's Active Deal • " + activePromo.badge
                  : activePromo.dayLabel + " • " + activePromo.badge}
              </span>
              <span className="text-xs font-semibold text-stone-400">
                ⏰ {activePromo.hours}
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {activePromo.title}
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed">
              {activePromo.offer}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
            <div className="bg-stone-950 border border-amber-500/40 px-4 py-2 rounded-xl text-right">
              <p className="text-[10px] uppercase tracking-wider text-stone-400">
                Promo Offer
              </p>
              <p className="text-xl font-extrabold text-amber-400">
                {activePromo.priceTag}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={whatsappClaimUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-5 py-3 rounded-xl transition shadow-md"
              >
                Claim Deal on WhatsApp ↗
              </a>
              <a
                href="#reserve"
                className="bg-stone-800 hover:bg-stone-700 text-white font-semibold text-xs px-4 py-3 rounded-xl transition"
              >
                Book Table
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
