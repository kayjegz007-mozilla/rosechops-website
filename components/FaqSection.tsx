"use client";

import { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Is secure parking available at your Wuse 2 location?",
    answer:
      "Yes. We provide dedicated, uniformed security-monitored parking right in front of our restaurant at Plot 24 Adetokunbo Ademola Crescent, Wuse 2, with overflow valet assistance during busy Friday and weekend evenings.",
  },
  {
    id: "faq-2",
    question: "Are your meats and poultry Halal-certified?",
    answer:
      "All our beef, goat meat, chicken, turkey, and lamb are 100% Halal certified and sourced daily from trusted local suppliers. Every dish on our menu also displays clear Halal, Vegetarian, Vegan, and Allergen badges.",
  },
  {
    id: "faq-3",
    question: "Which neighborhoods in Abuja do you deliver to, and how long does it take?",
    answer:
      "We deliver hot, freshly packed meals across Wuse 2, Maitama, Garki, Asokoro, Guzape, Jabi, Utako, Katampe, and Gwarinpa. Average delivery time is 30 to 45 minutes depending on your district and traffic.",
  },
  {
    id: "faq-4",
    question: "Do I need a reservation for dinner or weekend visits?",
    answer:
      "Walk-ins are always welcome, especially for lunch. However, Friday through Sunday evenings fill up quickly—we recommend using the Reserve a Table form below or messaging us on WhatsApp at least 2 hours ahead for groups of 4 or more.",
  },
  {
    id: "faq-5",
    question: "Can we host a birthday dinner or corporate lunch at RoseChops?",
    answer:
      "Absolutely. Our private Wuse 2 lounge wing accommodates up to 60 seated guests with zero venue rental fee when you meet a minimum food and drink spend. We also deliver branded corporate meal boxes across Abuja.",
  },
  {
    id: "faq-6",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major Nigerian bank transfers, POS debit/credit cards, USSD, and cash for dine-in, pickup, and delivery orders.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  function toggleFaq(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      className="py-20 px-6 bg-stone-50 text-stone-900 border-t border-stone-200"
    >
      <div className="max-w-3xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12 space-y-2">
          <p className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
            Good to Know
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-600 text-sm md:text-base">
            Quick answers about dining in Wuse 2, Abuja delivery, dietary standards, and group bookings.
          </p>
        </div>

        {/* Interactive Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={
                  isOpen
                    ? "bg-white rounded-2xl border border-amber-400 shadow-sm overflow-hidden transition"
                    : "bg-white rounded-2xl border border-stone-200 hover:border-stone-300 overflow-hidden transition"
                }
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-bold text-base text-stone-900 leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={
                      isOpen
                        ? "h-7 w-7 rounded-full bg-amber-500 text-stone-950 font-extrabold text-sm flex items-center justify-center shrink-0 transition"
                        : "h-7 w-7 rounded-full bg-stone-100 text-stone-700 font-bold text-sm flex items-center justify-center shrink-0 transition"
                    }
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-stone-600 leading-relaxed border-t border-stone-100">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Prompt */}
        <div className="mt-10 text-center bg-white border border-stone-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <p className="font-bold text-stone-900 text-sm">
              Have a special dietary or event question?
            </p>
            <p className="text-xs text-stone-500">
              Our Wuse 2 front-of-house team replies within minutes on WhatsApp.
            </p>
          </div>
          <a
            href="https://wa.me."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-3 rounded-lg transition shrink-0"
          >
            Ask on WhatsApp ↗
          </a>
        </div>

      </div>
    </section>
  );
}
