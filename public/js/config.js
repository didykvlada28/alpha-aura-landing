/**
 * Alpha Aura — site config
 * The Chapel, Jaffa Hotel workshops — Nov 30 & Dec 21, 2026
 */
window.ALPHA_AURA_CONFIG = {
  whatsappNumber: "972523754891",
  whatsappDisplay: "+972 52-375-4891",
  bookdayUrl: "https://bookday.io/alphaaura",
  /* Booking: same BookDay URL for now. Date-specific event links need approval when ready. */
  workshops: [
    {
      id: "2026-11-30",
      label: "November 30, 2026",
      time: "6:00 PM",
      duration: "70 minutes",
      bookUrl: "https://bookday.io/alphaaura",
    },
    {
      id: "2026-12-21",
      label: "December 21, 2026",
      time: "6:00 PM",
      duration: "70 minutes",
      bookUrl: "https://bookday.io/alphaaura",
    },
  ],
  pricing: {
    individual: 220,
    duo: 360,
    currency: "₪",
  },
  venue: {
    name: "The Chapel, Jaffa Hotel",
    area: "Old Jaffa, Tel Aviv, Israel",
    address: "2 Louis Pasteur Street, Tel Aviv–Yafo 6803602",
    mapsUrl: "https://maps.google.com/?q=The+Jaffa+Hotel+2+Louis+Pasteur+Street+Tel+Aviv",
  },
  metaPixelId: "731067880081984",
  /* Lead = messaging / WhatsApp only. Booking uses standard Schedule in main.js */
  metaConversionEvent: "Lead",
};
