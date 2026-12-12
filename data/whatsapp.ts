export const ROSECHOPS_CONTACT = {
  whatsappDigits: "2348104128872",
  displayPhone: "+234 810 412 8872",
  telHref: "tel:+2348104128872",
  locationName:
    "RoseChops Kitchen & Grill, Plot 24 Adetokunbo Ademola Crescent, Wuse 2, Abuja",
  mapsPinUrl:
    "https://google.com",
};

export interface WhatsAppOrderItem {
  name: string;
  quantity: number;
  lineTotal: string;
  options?: string[];
}

export interface WhatsAppOrderPayload {
  customerName: string;
  orderType: "Delivery" | "Pickup";
  area?: string;
  streetAddress?: string;
  paymentMethod: string;
  items: WhatsAppOrderItem[];
  subtotal: string;
  deliveryFee: string;
  grandTotal: string;
}

function createWhatsAppChatUrl(message: string): string {
  const url = new URL("https://whatsapp.com");
  url.searchParams.set("phone", ROSECHOPS_CONTACT.whatsappDigits);
  url.searchParams.set("text", message);
  return url.toString();
}

// 1. FOOD ORDER RECEIPT (Checkout Bag)
export function buildOrderWhatsAppUrl(order: WhatsAppOrderPayload): string {
  const itemLines = order.items.map((item, idx) => {
    const opts =
      item.options && item.options.length > 0
        ? ` _(${item.options.join(", ")})_`
        : "";
    return `${idx + 1}. *${item.quantity}x* ${item.name}${opts} — ${item.lineTotal}`;
  });

  const lines = [
    "🔥 *NEW ROSECHOPS FOOD ORDER*",
    "━━━━━━━━━━━━━━━━━━━━",
    `👤 *Customer:* ${order.customerName.trim() || "Walk-in / Web Guest"}`,
    `🛵 *Mode:* ${
      order.orderType === "Delivery"
        ? `Abuja Delivery (${order.area || "Wuse 2"})`
        : "Pickup (Wuse 2 Kitchen)"
    }`,
  ];

  if (order.orderType === "Delivery" && order.streetAddress?.trim()) {
    lines.push(`📍 *Address:* ${order.streetAddress.trim()}`);
  }

  lines.push(
    `💳 *Payment:* ${order.paymentMethod}`,
    "",
    "🍽️ *ORDER ITEMS:*",
    ...itemLines,
    "",
    `💰 *Subtotal:* ${order.subtotal}`,
    `🚚 *Delivery Fee:* ${order.deliveryFee}`,
    `✅ *GRAND TOTAL: ${order.grandTotal}*`,
    "━━━━━━━━━━━━━━━━━━━━",
    "Please confirm availability & prep time."
  );

  return createWhatsAppChatUrl(lines.join("\n"));
}

// 2. CUSTOMER CARE / COMPLAINT / FAQ INQUIRY (FAQ Section)
export function buildFaqInquiryWhatsAppUrl(params?: {
  topic?: string;
  question?: string;
}): string {
  const isComplaint = params?.topic === "Complaint / Order Issue";
  const header = isComplaint
    ? "⚠️ *ROSECHOPS PRIORITY COMPLAINT*"
    : "💬 *ROSECHOPS CUSTOMER CARE & INQUIRY*";

  const lines = [
    header,
    "━━━━━━━━━━━━━━━━━━━━",
    `🏷️ *Category:* ${params?.topic || "General Question"}`,
    "",
    "📝 *Customer Message:*",
    params?.question?.trim() ||
      "Hello RoseChops Customer Care, I have a question from your website:",
    "━━━━━━━━━━━━━━━━━━━━",
    "Sent via RoseChops Customer Care",
  ];

  return createWhatsAppChatUrl(lines.join("\n"));
}

// 3. CATERING / CUSTOM MENU QUOTE (Catering Section)
export function buildCateringQuoteWhatsAppUrl(params: {
  eventType?: string;
  guestCount?: string;
  eventDate?: string;
  notes?: string;
}): string {
  const lines = [
    "🎉 *ROSECHOPS CATERING & EVENT QUOTE*",
    "━━━━━━━━━━━━━━━━━━━━",
    `🎪 *Event Type:* ${params.eventType || "Private / Corporate Event"}`,
    `👥 *Estimated Guests:* ${params.guestCount || "Not specified"}`,
    `📅 *Event Date:* ${params.eventDate || "Flexible"}`,
    "",
    "📋 *Custom Menu Notes:*",
    params.notes?.trim() ||
      "Please share your Abuja event catering menu & pricing.",
    "━━━━━━━━━━━━━━━━━━━━",
    "Sent via RoseChops Catering Desk",
  ];

  return createWhatsAppChatUrl(lines.join("\n"));
}

// 4. SHARE ABUJA PIN TO CONTACTS / WHATSAPP / ANY APP (Footer Map)
export function getLocationShareData() {
  const shareText = `📍 *${ROSECHOPS_CONTACT.locationName}*\nCome join me at RoseChops in Wuse 2, Abuja!\n\nGoogle Maps Pin: ${ROSECHOPS_CONTACT.mapsPinUrl}`;
  const shareUrl = new URL("https://whatsapp.com");
  shareUrl.searchParams.set("text", shareText);

  return {
    title: ROSECHOPS_CONTACT.locationName,
    text: shareText,
    url: ROSECHOPS_CONTACT.mapsPinUrl,
    whatsappShareUrl: shareUrl.toString(),
  };
}
