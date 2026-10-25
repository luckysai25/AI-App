// Business identity constants — the facts that must stay true to the real company.
export const SITE = {
  name: "Trimurti Food Products",
  tagline: "Where Flavor Meets Tradition",
  phoneDisplay: "+91-6393375545",
  phoneHref: "tel:+916393375545",
  email: "info@trimurtifoodproducts.com",
  website: "www.trimurtifoodproducts.com",
  address:
    "Shree Krishna Nagar, Shop No. 11, Pipe Line, Andheri-Kurla Road, Sakinaka, Mumbai - 400072, Maharashtra, India",
  addressShort: "Sakinaka, Andheri-Kurla Road, Mumbai - 400072",
  whatsapp: (text?: string) =>
    `https://wa.me/916393375545${text ? `?text=${encodeURIComponent(text)}` : ""}`,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shree+Krishna+Nagar+Shop+11+Pipe+Line+Andheri-Kurla+Road+Sakinaka+Mumbai+400072",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Sakinaka%2C%20Andheri-Kurla%20Road%2C%20Mumbai%20400072&output=embed",
  fssai: "11526007000231",
  udyam: "UDYAM-MH-18-0307218",
};

export const WHATSAPP_GREETING = "Hello Trimurti Food Products, I have a spice requirement.";

/** Statutory registrations — shown in the footer, and on the About & Contact pages. */
export const REGISTRATIONS = [
  { label: "FSSAI Licence No.", value: SITE.fssai, note: "Food Safety and Standards Authority of India" },
  { label: "Udyam Registration No.", value: SITE.udyam, note: "Ministry of MSME, Government of India" },
];

export const INQUIRY_OPTIONS = [
  "Purchase Spices",
  "Wholesale Requirement",
  "Retail Requirement",
  "Job Enquiry",
  "Other Reason",
];

export type CategoryId = "whole-spices" | "ground-powders" | "blended-masalas" | "salts";

export const CATEGORIES: { id: "all" | CategoryId; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "whole-spices", label: "Whole Spices (Seeds)" },
  { id: "ground-powders", label: "Ground Powders" },
  { id: "blended-masalas", label: "Blended Masalas" },
  { id: "salts", label: "Rock & Mineral Salts" },
];

export const DEFAULT_DESCRIPTION =
  "Trimurti Food Products — premium Indian spices, blended masalas and rock salts from Sakinaka, Mumbai. Wholesale and retail enquiries welcome.";
