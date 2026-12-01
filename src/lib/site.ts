/**
 * Central configuration for company + site details.
 * Update placeholder contact values (email / phone / address line)
 * once final business details are confirmed.
 */

export const site = {
  company: {
    legalName: "DOUBLE TWIN SERVICES SDN. BHD.",
    shortName: "Double Twin Services",
    registrationNumber: "202501027611 (1629023-A)",
    country: "Malaysia",
    tagline: "Trusted E-Commerce & Retail Distribution in Malaysia",
    foundedYear: 2025,
  },
  contact: {
    // Business email (active on the company domain via Zoho Mail).
    email: "admin@doubletwinservices.com",
    // Same number as the Meta Business portfolio (business verification).
    phone: "+60 11-1516 8556",
    phoneHref: "+601115168556",
    whatsapp: "+60 17-930 8556",
    whatsappHref: "https://wa.me/60179308556",
    addressLine1: "No. 56A, Tingkat 1, Jalan Bahagia",
    addressLine2: "Pekan Sekinchan",
    city: "Sekinchan",
    postcode: "45400",
    state: "Selangor",
    country: "Malaysia",
    hours: "Monday – Friday, 9:00 AM – 6:00 PM (MYT)",
  },
  // Used for canonical URLs, sitemap, robots, Open Graph.
  // Production domain (apex). www redirects to this in Vercel.
  url: "https://doubletwinservices.com",
  businessActivities: [
    "E-commerce",
    "Online retail",
    "Commission sales",
    "Consumer products distribution",
  ],
} as const;

export const fullAddress = [
  site.contact.addressLine1,
  site.contact.addressLine2,
  `${site.contact.postcode} ${site.contact.city}`,
  `${site.contact.state}, ${site.contact.country}`,
].join(", ");
