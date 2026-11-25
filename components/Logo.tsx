export default function Logo({ darkText = true }: { darkText?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 group select-none">
      {/* Custom Chef Hat + Grill Ember Vector Emblem */}
      <div className="h-9 w-9 rounded-xl bg-amber-500 group-hover:bg-amber-400 flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
        <svg
          xmlns="http://w3.org"
          viewBox="0 0 32 32"
          fill="none"
          className="w-6 h-6 text-stone-950"
          aria-hidden="true"
        >
          {/* Puffed Chef Toque (Hat) Crown */}
          <path
            d="M9.5 19V16.8C7.2 16.1 5.5 14 5.5 11.5C5.5 8.6 7.8 6.2 10.7 6.2C11.3 6.2 11.9 6.3 12.4 6.5C13.3 4.9 15 3.8 17 3.8C19.2 3.8 21.1 5.1 21.9 7C22.3 6.9 22.8 6.8 23.3 6.8C26 6.8 28.2 9 28.2 11.7C28.2 14.1 26.5 16.1 24.2 16.5V19H9.5Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Chef Hat Pleat Lines */}
          <path
            d="M13.5 15.5V18.8M17 14.8V18.8M20.5 15.5V18.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Chef Hat Band */}
          <rect
            x="9.5"
            y="19"
            width="14.7"
            height="3.5"
            rx="1"
            fill="currentColor"
          />
          {/* Subtle Grill Ember Accent Below Hat */}
          <path
            d="M12.5 25.8C14.8 27.2 19 27.2 21.3 25.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Two-Tone Brand Wordmark */}
      <span
        className={`text-xl font-extrabold tracking-tight transition-colors ${
          darkText ? "text-stone-950" : "text-white"
        }`}
      >
        Rose<span className="text-amber-600">Chops</span>
      </span>
    </div>
  );
}
