// ─────────────────────────────────────────────────────────────
//  All site-wide settings live here.
// ─────────────────────────────────────────────────────────────

export const site = {
  // Domain (update before going live — used in canonical, sitemap, OG)
  url: "https://www.dubai-develop.org/",

  brand: "Dubai Misr · العاصمة الإدارية",
  brandShort: "Dubai Misr",
  developerAr: "دبي مصر للتطوير العقاري",
  developerEn: "Dubai Misr Developments",

  // Contact
  phone: "01131105030", // calls
  phoneIntl: "+201131105030",
  whatsapp: "201102486256", // WhatsApp (international, no +)
  whatsappDisplay: "01102486256",

  // Web3Forms access key — leave empty to fall back to WhatsApp
  web3formsKey: "84529044-60e3-4946-834f-0512baaf60c6",
  leadEmailSubject: "Lead جديد — Dubai Misr New Capital",

  // Google Ads — fill in to activate tracking
  gtagId: "", // e.g. "AW-XXXXXXXXXX"
  conversions: {
    form: "", // e.g. "AW-XXXXXXXXXX/abcDEF"
    whatsapp: "",
    call: "",
  },

  // Lead popup
  popupDelayMs: 16000,
  popupScrollRatio: 0.55,

  // Agency credit (footer)
  // Put the agency website URL here — the footer credit links to it (nofollow)
  agency: { name: "One Click", url: "" },
};

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:${site.phoneIntl}`;
