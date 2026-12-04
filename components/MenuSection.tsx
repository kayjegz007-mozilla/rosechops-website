"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { MENU_ITEMS, MenuCategory, MenuItem } from "@/data/restaurantData";

type DietaryTag = "Vegetarian" | "Vegan" | "Gluten-Free" | "Spicy" | "Halal";

interface BagItem {
  bagKey: string;
  dish: MenuItem;
  unitPrice: number;
  quantity: number;
  selectedOptions: string[];
}

const ITEMS_PER_PAGE = 6;

const CATEGORIES: ("All" | MenuCategory)[] = [
  "All",
  "Starters",
  "Mains",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Grills",
  "Coffee",
  "Drinks",
  "Desserts",
];

const DIETARY_FILTERS: ("All" | DietaryTag)[] = [
  "All",
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Spicy",
  "Halal",
];

const ABUJA_AREAS = [
  { name: "Wuse 2 / Wuse Zone 1-7", fee: 1500 },
  { name: "Maitama / Ministers Hill", fee: 2000 },
  { name: "Garki / Area 1-11", fee: 2000 },
  { name: "Asokoro / Guzape", fee: 2500 },
  { name: "Jabi / Utako / Katampe", fee: 2500 },
  { name: "Gwarinpa / Life Camp", fee: 3500 },
];

const PAYMENT_METHODS = [
  "Bank Transfer",
  "Card / Online",
  "Pay on Delivery (POS / Cash)",
  "USSD",
] as const;

type PaymentMethod = (typeof PAYMENT_METHODS)[number];

interface PastOrderRecord {
  id: string;
  date: string;
  items: BagItem[];
  total: number;
}

function parseNairaPrice(priceStr: string): number {
  const digits = priceStr.replace(/[^0-9]/g, "");
  return digits ? Number(digits) : 0;
}

function formatNaira(amount: number): string {
  return "₦" + amount.toLocaleString("en-NG");
}

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function MenuSection() {
  const isClient = useIsClient();

  const [activeCategory, setActiveCategory] = useState<"All" | MenuCategory>("All");
  const [activeDietary, setActiveDietary] = useState<"All" | DietaryTag>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [chosenOptions, setChosenOptions] = useState<string[]>([]);

  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);
  const [orderType, setOrderType] = useState<"Delivery" | "Pickup">("Delivery");
  const [selectedArea, setSelectedArea] = useState<string>(ABUJA_AREAS[0].name);
  const [streetAddress, setStreetAddress] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");

  const [isUpsellExpanded, setIsUpsellExpanded] = useState<boolean>(false);
  const [upsellTab, setUpsellTab] = useState<"menu" | "favorites" | "history">( "menu");

  // 1. Load saved cart, payment preference, favorites & order history on mount
      const [bag, setBag] = useState<BagItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("rosechops_bag");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(() => {
    if (typeof window === "undefined") return "Bank Transfer";
    return (
      (localStorage.getItem("rosechops_payment") as PaymentMethod) ||
      "Bank Transfer"
    );
  });

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("rosechops_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orderHistory, setOrderHistory] = useState<PastOrderRecord[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("rosechops_history");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist changes to localStorage whenever cart or preferences update
  useEffect(() => {
    try {
      localStorage.setItem("rosechops_bag", JSON.stringify(bag));
      localStorage.setItem("rosechops_payment", paymentMethod);
      localStorage.setItem("rosechops_favorites", JSON.stringify(favoriteIds));
      localStorage.setItem("rosechops_history", JSON.stringify(orderHistory));
    } catch {
      // Ignore quota errors
    }
  }, [bag, paymentMethod, favoriteIds, orderHistory]);



  function toggleFavorite(dishId: string) {
    setFavoriteIds((prev) =>
      prev.includes(dishId)
        ? prev.filter((id) => id !== dishId)
        : [...prev, dishId]
    );
  }

  function recordOrderToHistory() {
    if (bag.length === 0) return;
    const newRecord: PastOrderRecord = {
      id: "ord-" + Date.now(),
      date: new Date().toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      items: bag,
      total: grandTotal,
    };
    setOrderHistory((prev) => [newRecord, ...prev].slice(0, 10));
  }


  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesDietary =
      activeDietary === "All" || item.dietary.includes(activeDietary);
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesDietary && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  
  function goToPage(page: number) {
    const target = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(target);
    const menuEl = document.getElementById("menu");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  function toggleOption(option: string) {
    setChosenOptions((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    );
  }

  function addToBag(dish: MenuItem, options: string[]) {
    const sortedOpts = [...options].sort();
    const bagKey = dish.id + "::" + sortedOpts.join("|");
    const unitPrice = parseNairaPrice(dish.price);

    setBag((prev) => {
      const existing = prev.find((item) => item.bagKey === bagKey);
      if (existing) {
        return prev.map((item) =>
          item.bagKey === bagKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          bagKey,
          dish,
          unitPrice,
          quantity: 1,
          selectedOptions: sortedOpts,
        },
      ];
    });
  }

  function updateQuantity(bagKey: string, delta: number) {
    setBag((prev) =>
      prev
        .map((item) =>
          item.bagKey === bagKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  const totalItemsCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = bag.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const areaObj =
    ABUJA_AREAS.find((a) => a.name === selectedArea) || ABUJA_AREAS[0];
  const deliveryFee = orderType === "Delivery" && bag.length > 0 ? areaObj.fee : 0;
  const grandTotal = subtotal + deliveryFee;

  function buildWhatsAppCheckoutUrl(): string {
    const lines: string[] = [
      "Hello RoseChops! I would like to place an order:",
      "",
    ];

    bag.forEach((item, index) => {
      const lineTotal = formatNaira(item.unitPrice * item.quantity);
      lines.push(
        index + 1 + ". " + item.quantity + "x " + item.dish.name + " - " + lineTotal
      );
      if (item.selectedOptions.length > 0) {
        lines.push("   Options: " + item.selectedOptions.join(", "));
      }
    });

    lines.push("");
    lines.push("Subtotal: " + formatNaira(subtotal));
    if (orderType === "Delivery") {
      lines.push(
        "Delivery (" + areaObj.name + "): " + formatNaira(deliveryFee)
      );
      if (streetAddress.trim()) {
        lines.push("Address: " + streetAddress.trim());
      }
    } else {
      lines.push("Order Type: Pickup at Wuse 2");
    }
    lines.push("Payment Method: " + paymentMethod);
    lines.push("Total: " + formatNaira(grandTotal));

    if (customerName.trim()) {
      lines.push("Customer: " + customerName.trim());
    }

    return (
      "https://wa.me" +
      encodeURIComponent(lines.join("\n"))
    );
  }

  return (
    <section id="menu" className="py-20 px-6 bg-stone-50 text-stone-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-amber-600 font-semibold text-sm uppercase tracking-wider mb-2">
              Authentic Nigerian &amp; Continental Kitchen
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">RoseChops Menu</h2>
            <p className="text-stone-600 mt-2 max-w-xl">
              Explore our full day-to-night menu. Add multiple dishes to your bag and checkout in one tap via WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="inline-flex items-center gap-2 bg-stone-950 hover:bg-stone-800 text-amber-400 font-semibold text-sm px-4 py-2.5 rounded-lg transition shadow-sm cursor-pointer"
            >
              <span>Order Bag</span>
              <span className="bg-amber-500 text-stone-950 text-xs font-extrabold px-2 py-0.5 rounded-full">
                {isClient ? totalItemsCount : 0}

              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 font-semibold text-sm px-4 py-2.5 rounded-lg transition shadow-sm cursor-pointer"
            >
              <span>Save / Print PDF</span>
            </button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search dishes, ingredients (e.g., Jollof, Croaker, Suya, Zobo)..."
              className="flex-grow bg-stone-50 border border-stone-200 rounded-lg px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-500"
            />

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-stone-500 uppercase mr-1">
                Dietary:
              </span>
              {DIETARY_FILTERS.map((diet) => (
                <button
                  type="button"
                  key={diet}
                  onClick={() => {
                    setActiveDietary(diet);
                    setCurrentPage(1);
                  }}
                  className={
                    activeDietary === diet
                      ? "px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer bg-emerald-700 text-white"
                      : "px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setCurrentPage(1);
                  }}
                  className={
                    isSelected
                      ? "px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer bg-stone-950 text-amber-400 shadow-sm"
                      : "px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results & Page Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-6">
          <p>
            Showing{" "}
            <span className="font-bold text-stone-800">
              {filteredItems.length === 0 ? 0 : startIndex + 1}–
              {Math.min(startIndex + ITEMS_PER_PAGE, filteredItems.length)}
            </span>{" "}
            of <span className="font-bold text-stone-800">{filteredItems.length}</span> dishes
          </p>
          {filteredItems.length > 0 && (
            <p className="font-semibold text-stone-600">
              Page {safePage} of {totalPages}
            </p>
          )}
        </div>

        {/* 6-Card Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-600 font-medium">
              No dishes match your current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setActiveDietary("All");
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="mt-3 text-sm font-semibold text-amber-600 hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedItems.map((item) => {
                  const isFav = isClient && favoriteIds.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col justify-between"
                  >
                    <div className="relative h-48 w-full bg-stone-200">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                      
                      <button
                        type="button"
                        onClick={() => toggleFavorite(item.id)}
                        aria-label={
                          isFav
                            ? `Remove ${item.name} from favorites`
                            : `Save ${item.name} to favorites`
                        }
                        className="absolute top-3 right-3 h-9 w-9 rounded-full bg-stone-950/75 hover:bg-stone-950 backdrop-blur-sm border border-white/15 flex items-center justify-center text-base transition cursor-pointer shadow-md"
                      >
                        <span
                          className={
                            isFav
                              ? "text-rose-500 scale-110 transition-transform"
                              : "text-white/90 hover:text-rose-400 transition-colors"
                          }
                        >
                          ♥
                        </span>
                      </button>
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.popular && (
                        <span className="bg-stone-950/90 text-amber-400 text-xs font-semibold px-2.5 py-1 rounded-full">
                          ★ Bestseller
                        </span>
                      )}
                      {item.seasonal && (
                        <span className="bg-amber-500 text-stone-950 text-xs font-bold px-2.5 py-1 rounded-full">
                          Seasonal Special
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="text-lg font-bold text-stone-900 leading-snug">
                          {item.name}
                        </h3>
                        <span className="font-bold text-amber-600 whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>

                      <p className="text-stone-600 text-sm leading-relaxed mb-3">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {item.dietary.map((tag) => (
                          <span
                            key={tag}
                            className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-stone-400">
                        <span className="font-semibold text-stone-500">Allergens:</span>{" "}
                        {item.allergens.join(", ")}
                      </p>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => addToBag(item, [])}
                        className="flex-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs py-2.5 rounded-lg transition cursor-pointer"
                      >
                        + Add to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDish(item);
                          setChosenOptions([]);
                        }}
                        className="px-3 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs py-2.5 rounded-lg transition cursor-pointer"
                      >
                        Customize
                      </button>
                    </div>
                  </div>
                </div>
              );
              })}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 1}
                  className={
                    safePage === 1
                      ? "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-stone-200 text-stone-300 cursor-not-allowed"
                      : "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-stone-300 text-stone-900 hover:bg-amber-500 hover:border-amber-500 transition cursor-pointer"
                  }
                >
                  <span>←</span>
                  <span>Previous</span>
                </button>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (pageNum) => {
                      const isCurrent = pageNum === safePage;
                      return (
                        <button
                          type="button"
                          key={pageNum}
                          onClick={() => goToPage(pageNum)}
                          aria-label={"Go to page " + pageNum}
                          aria-current={isCurrent ? "page" : undefined}
                          className={
                            isCurrent
                              ? "h-9 w-9 rounded-lg bg-stone-950 text-amber-400 font-bold text-sm shadow-sm transition cursor-pointer"
                              : "h-9 w-9 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-sm transition cursor-pointer"
                          }
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages}
                  className={
                    safePage === totalPages
                      ? "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-stone-200 text-stone-300 cursor-not-allowed"
                      : "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-stone-300 text-stone-900 hover:bg-amber-500 hover:border-amber-500 transition cursor-pointer"
                  }
                >
                  <span>Next</span>
                  <span>→</span>
                </button>
              </div>
            )}
          </>
        )}

          {/* Floating Bottom-Left Order Bag Pill */}
        {isClient && totalItemsCount > 0 && !isBagOpen && (

          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            className="fixed bottom-6 left-6 z-40 flex items-center gap-3 bg-stone-950 hover:bg-stone-900 text-white border border-amber-500/50 px-5 py-3.5 rounded-full shadow-2xl transition cursor-pointer"
          >
            <span className="bg-amber-500 text-stone-950 text-xs font-extrabold h-6 w-6 rounded-full flex items-center justify-center">
              {totalItemsCount}
            </span>
            <span className="text-sm font-bold">View Order Bag</span>
            <span className="text-sm font-bold text-amber-400">
              {formatNaira(subtotal)}
            </span>
          </button>
        )}

        {/* Dish Customization Modal */}
        {selectedDish && (
          <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
              <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase text-amber-600">
                    Customize Your Dish
                  </span>
                  <h3 className="text-xl font-bold text-stone-900 mt-0.5">
                    {selectedDish.name}
                  </h3>
                  <p className="text-sm font-semibold text-stone-500">
                    {selectedDish.price}
                  </p>
                </div>
                <button
                  type="button"
                                    onClick={() => setSelectedDish(null)}
                  className="text-stone-400 hover:text-stone-900 font-bold text-lg cursor-pointer"
                >
                  X
                </button>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-stone-500 uppercase">
                  Select Preferences &amp; Add-Ons:
                </p>
                {selectedDish.customizations.map((opt) => {
                  const checked = chosenOptions.includes(opt);
                  return (
                    <label
                      key={opt}
                      className={
                        checked
                          ? "flex items-center gap-3 p-3 rounded-xl border text-sm cursor-pointer transition border-amber-500 bg-amber-50/60 font-semibold"
                          : "flex items-center gap-3 p-3 rounded-xl border text-sm cursor-pointer transition border-stone-200 hover:border-stone-300"
                      }
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleOption(opt)}
                        className="accent-amber-500 h-4 w-4"
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold py-3 rounded-lg text-sm transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addToBag(selectedDish, chosenOptions);
                    setSelectedDish(null);
                    setIsBagOpen(true);
                  }}
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 rounded-lg text-sm transition cursor-pointer"
                >
                  Add to Order Bag
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Slide-Over Multi-Dish Order Bag Drawer */} {isBagOpen && (
          <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex justify-end">
            <div className="bg-white w-full max-w-md h-[100dvh] max-h-[100dvh] flex flex-col justify-between shadow-2xl overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-white shrink-0">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-stone-950">
                    Your RoseChops Bag
                  </h3>
                  <p className="text-xs text-stone-500">
                    {totalItemsCount}{" "}
                    {totalItemsCount === 1 ? "item" : "items"} selected
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBagOpen(false)}
                  className="h-9 w-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-sm cursor-pointer"
                >
                  X
                </button>
              </div>

              <div className="p-4 sm:p-6 space-y-5 flex-1 min-h-0 overflow-y-auto overscroll-contain">
                {bag.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <p className="text-stone-500 text-sm">
                      Your order bag is currently empty.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsBagOpen(false)}
                      className="text-sm font-bold text-amber-600 hover:underline cursor-pointer"
                    >
                      Browse Menu Dishes
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {bag.map((item) => (
                        <div
                          key={item.bagKey}
                          className="flex items-start justify-between gap-3 border-b border-stone-100 pb-4"
                        >
                          <div className="space-y-1">
                            <p className="font-bold text-sm text-stone-900">
                              {item.dish.name}
                            </p>
                            {item.selectedOptions.length > 0 && (
                              <p className="text-xs text-amber-700">
                                + {item.selectedOptions.join(", ")}
                              </p>
                            )}
                            <p className="text-xs font-semibold text-stone-500">
                              {formatNaira(item.unitPrice * item.quantity)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 bg-stone-100 rounded-lg p-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.bagKey, -1)}
                              className="h-7 w-7 rounded bg-white text-stone-900 font-bold text-sm hover:bg-stone-200 cursor-pointer"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.bagKey, 1)}
                              className="h-7 w-7 rounded bg-white text-stone-900 font-bold text-sm hover:bg-stone-200 cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 pt-2">
                      <p className="text-xs font-bold uppercase text-stone-500">
                        Order Method
                      </p>
                      <div className="grid grid-cols-2 gap-2 bg-stone-100 p-1 rounded-xl">
                        <button
                          type="button"
                          onClick={() => setOrderType("Delivery")}
                          className={
                            orderType === "Delivery"
                              ? "py-2 rounded-lg text-xs font-bold bg-stone-950 text-amber-400 shadow-sm cursor-pointer"
                              : "py-2 rounded-lg text-xs font-semibold text-stone-600 cursor-pointer"
                          }
                        >
                          Abuja Delivery
                        </button>
                        <button
                          type="button"
                          onClick={() => setOrderType("Pickup")}
                          className={
                            orderType === "Pickup"
                              ? "py-2 rounded-lg text-xs font-bold bg-stone-950 text-amber-400 shadow-sm cursor-pointer"
                              : "py-2 rounded-lg text-xs font-semibold text-stone-600 cursor-pointer"
                          }
                        >
                          Pickup (Wuse 2)
                        </button>
                      </div>

                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-amber-500"
                      />

                      {orderType === "Delivery" && (
                        <div className="space-y-2.5">
                          <select
                            aria-label="Abuja Delivery Neighborhood"
                            value={selectedArea}
                            onChange={(e) => setSelectedArea(e.target.value)}
                            className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-amber-500"
                          >
                            {ABUJA_AREAS.map((area) => (
                              <option key={area.name} value={area.name}>
                                {area.name} (+{formatNaira(area.fee)})
                              </option>
                            ))}
                          </select>

                          <input
                            type="text"
                            value={streetAddress}
                            onChange={(e) => setStreetAddress(e.target.value)}
                            placeholder="House / Street Address & Landmark"
                            className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-amber-500"
                          />
                        </div>
                      )}

                      {/* Preferred Payment Method */}
                      <div className="space-y-2 pt-2">
                        <p className="text-xs font-bold uppercase text-stone-500">
                          Preferred Payment Method
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {PAYMENT_METHODS.map((method) => {
                            const active = paymentMethod === method;
                            return (
                              <button
                                type="button"
                                key={method}
                                onClick={() => setPaymentMethod(method)}
                                className={
                                  active
                                    ? "py-2 px-2.5 rounded-lg border text-left text-xs font-bold border-amber-500 bg-amber-50 text-stone-950 transition cursor-pointer"
                                    : "py-2 px-2.5 rounded-lg border text-left text-xs font-medium border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 transition cursor-pointer"
                                }
                              >
                                {method}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      
                      {/* Expandable Base Shelf: Add More Items / Favorites / History */}
                    <div className="pt-3 border-t border-stone-200">
                      <button
                        type="button"
                        onClick={() => setIsUpsellExpanded((prev) => !prev)}
                        className="w-full flex items-center justify-between py-2.5 px-3.5 rounded-xl bg-stone-100 hover:bg-amber-50 border border-stone-200 hover:border-amber-400 text-xs font-bold text-stone-900 transition cursor-pointer"
                      >
                        <span>+ Add More Items, Favorites &amp; Past Orders</span>
                        <span className="text-amber-600">
                          {isUpsellExpanded ? "Hide ▲" : "Browse ▼"}
                        </span>
                      </button>

                      {isUpsellExpanded && (
                        <div className="mt-3 space-y-3 bg-stone-50 border border-stone-200 rounded-xl p-3">
                          {/* Shelf Switcher Tabs */}
                          <div className="flex gap-1.5 border-b border-stone-200 pb-2">
                            <button
                              type="button"
                              onClick={() => setUpsellTab("menu")}
                              className={
                                upsellTab === "menu"
                                  ? "px-2.5 py-1 rounded-md text-[11px] font-bold bg-stone-950 text-amber-400 cursor-pointer"
                                  : "px-2.5 py-1 rounded-md text-[11px] font-semibold text-stone-600 hover:bg-stone-200 cursor-pointer"
                              }
                            >
                              Quick Menu
                            </button>
                            <button
                              type="button"
                              onClick={() => setUpsellTab("favorites")}
                              className={
                                upsellTab === "favorites"
                                  ? "px-2.5 py-1 rounded-md text-[11px] font-bold bg-stone-950 text-amber-400 cursor-pointer"
                                  : "px-2.5 py-1 rounded-md text-[11px] font-semibold text-stone-600 hover:bg-stone-200 cursor-pointer"
                              }
                            >
                              Favorites ({favoriteIds.length})
                            </button>
                            <button
                              type="button"
                              onClick={() => setUpsellTab("history")}
                              className={
                                upsellTab === "history"
                                  ? "px-2.5 py-1 rounded-md text-[11px] font-bold bg-stone-950 text-amber-400 cursor-pointer"
                                  : "px-2.5 py-1 rounded-md text-[11px] font-semibold text-stone-600 hover:bg-stone-200 cursor-pointer"
                              }
                            >
                              Past Orders ({orderHistory.length})
                            </button>
                          </div>

                          {/* Tab 1: Horizontal 7-Dish Carousel + 8th "Shop From Menu" Card */}
                          {upsellTab === "menu" && (
                            <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
                              {MENU_ITEMS.slice(0, 7).map((dish) => {
                                const isFav = favoriteIds.includes(dish.id);
                                return (
                                  <div
                                    key={dish.id}
                                    className="min-w-[155px] max-w-[155px] snap-start bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col justify-between shrink-0 shadow-xs"
                                  >
                                    <div className="relative h-24 w-full bg-stone-200">
                                      <Image
                                        src={dish.image}
                                        alt={dish.name}
                                        fill
                                        className="object-cover"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => toggleFavorite(dish.id)}
                                        aria-label="Save to favorites"
                                        className="absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-stone-950/75 text-xs flex items-center justify-center cursor-pointer"
                                      >
                                        <span
                                          className={
                                            isFav
                                              ? "text-rose-400"
                                              : "text-white"
                                          }
                                        >
                                          ♥
                                        </span>
                                      </button>
                                    </div>

                                    <div className="p-2.5 flex-grow flex flex-col justify-between space-y-2">
                                      <div>
                                        <p className="text-xs font-bold text-stone-900 line-clamp-1">
                                          {dish.name}
                                        </p>
                                        <p className="text-[11px] font-semibold text-amber-600">
                                          {dish.price}
                                        </p>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => addToBag(dish, [])}
                                        className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-[11px] py-1.5 rounded-md transition cursor-pointer"
                                      >
                                        + Add
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}

                              {/* 8th Card: Shop From Full Menu CTA */}
                              <button
                                type="button"
                                onClick={() => {
                                  setIsBagOpen(false);
                                  const menuEl =
                                    document.getElementById("menu");
                                  if (menuEl) {
                                    menuEl.scrollIntoView({
                                      behavior: "smooth",
                                    });
                                  }
                                }}
                                className="min-w-[155px] max-w-[155px] snap-start bg-stone-950 hover:bg-stone-900 text-white rounded-xl border border-amber-500/50 p-4 flex flex-col items-center justify-center text-center space-y-2 shrink-0 cursor-pointer transition"
                              >
                                <span className="h-9 w-9 rounded-full bg-amber-500 text-stone-950 font-extrabold text-base flex items-center justify-center">
                                  →
                                </span>
                                <p className="text-xs font-bold text-amber-400">
                                  Shop From Menu
                                </p>
                                <p className="text-[10px] text-stone-300 leading-snug">
                                  Browse all {MENU_ITEMS.length} RoseChops dishes &amp; drinks
                                </p>
                              </button>
                            </div>
                          )}

                          {/* Tab 2: Client Favorite Orders */}
                          {upsellTab === "favorites" && (
                            <div className="space-y-2 max-h-44 overflow-y-auto">
                              {favoriteIds.length === 0 ? (
                                <p className="text-xs text-stone-500 text-center py-4">
                                  Tap ♥ on any dish to save your favorites here.
                                </p>
                              ) : (
                                MENU_ITEMS.filter((d) =>
                                  favoriteIds.includes(d.id)
                                ).map((favDish) => (
                                  <div
                                    key={favDish.id}
                                    className="flex items-center justify-between gap-2 bg-white p-2 rounded-lg border border-stone-200"
                                  >
                                    <div>
                                      <p className="text-xs font-bold text-stone-900">
                                        {favDish.name}
                                      </p>
                                      <p className="text-[11px] text-amber-600 font-semibold">
                                        {favDish.price}
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => addToBag(favDish, [])}
                                      className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-[11px] px-2.5 py-1.5 rounded-md cursor-pointer"
                                    >
                                      + Add
                                    </button>
                                  </div>
                                ))
                              )}
                            </div>
                          )}

                          {/* Tab 3: Order History Re-Order */}
                          {upsellTab === "history" && (
                            <div className="space-y-2 max-h-44 overflow-y-auto">
                              {orderHistory.length === 0 ? (
                                <p className="text-xs text-stone-500 text-center py-4">
                                  Your past WhatsApp orders will appear here for 1-tap re-ordering.
                                </p>
                              ) : (
                                orderHistory.map((past) => (
                                  <div
                                    key={past.id}
                                    className="bg-white p-2.5 rounded-lg border border-stone-200 flex items-center justify-between gap-2"
                                  >
                                    <div>
                                      <p className="text-[11px] font-bold text-stone-800">
                                        {past.date} • {past.items.length} item(s)
                                      </p>
                                      <p className="text-[11px] text-stone-500 line-clamp-1">
                                        {past.items
                                          .map((i) => i.dish.name)
                                          .join(", ")}
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        past.items.forEach((item) =>
                                          addToBag(
                                            item.dish,
                                            item.selectedOptions
                                          )
                                        );
                                      }}
                                      className="bg-stone-950 hover:bg-stone-800 text-amber-400 font-bold text-[11px] px-2.5 py-1.5 rounded-md shrink-0 cursor-pointer"
                                    >
                                      Re-order
                                    </button>
                                  </div>
                                ))
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                                </div>
                              </>
                            )}
                          </div>

                          {bag.length > 0 && (
                            <div className="p-6 border-t border-stone-200 bg-stone-50 space-y-4 sticky bottom-0">
                              <div className="space-y-1.5 text-sm">
                                <div className="flex justify-between text-stone-600">
                                  <span>Subtotal</span>
                                  <span>{formatNaira(subtotal)}</span>
                                </div>
                                {orderType === "Delivery" && (
                                  <div className="flex justify-between text-stone-600">
                                    <span>Delivery ({areaObj.name.split("/")[0].trim()})</span>
                                    <span>{formatNaira(deliveryFee)}</span>
                                  </div>
                                )}
                                <div className="flex justify-between text-base font-extrabold text-stone-950 pt-2 border-t border-stone-200">
                                  <span>Total</span>
                                  <span className="text-amber-600">
                                    {formatNaira(grandTotal)}
                                  </span>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => setBag([])}
                                  className="px-3.5 py-3 rounded-lg border border-stone-300 text-xs font-semibold text-stone-600 hover:bg-stone-200 transition cursor-pointer"
                                >
                                  Clear
                                </button>
                                <a
                                  href={buildWhatsAppCheckoutUrl()}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg text-sm text-center transition shadow-md"
                                >
                                  Send Order via WhatsApp
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}


      </div>
    </section>
  );
}
