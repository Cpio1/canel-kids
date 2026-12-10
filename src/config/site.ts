/**
 * Main kindergarten data. Edit here — all sections read from this file.
 */
export const SITE = {
  /** Production URL (used for SEO metadata). Replace when a custom domain is connected. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sanel.kz",

  phone: "+7 707 271 5633",
  phoneHref: "tel:+77072715633",
  whatsapp: "https://wa.me/77072715633",
  instagram: "https://www.instagram.com/yasli_sad_sanel/",
  instagramHandle: "@yasli_sad_sanel",

  /** 2GIS search by the address (no invented coordinates). */
  twoGis: "https://2gis.kz/search/" + encodeURIComponent("Тургень, улица Сат Момбай, 8В"),

  hours: "07:00–17:00",
  groupsCount: 5,
} as const;
