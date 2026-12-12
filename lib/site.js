import gallery from "./gallery.json";
// ============ EDIT THIS FILE: your real business details ============
export const site = {
  name: "KKJ Signage & Graphic Solutions",
  short: "KKJ Signage & Graphics",
  titleBrand: "KKJ Signage",            // <-- apna brand name
  legalName: "KKJ Signage & Graphic Solutions",
  url: "https://kkjsignageandgraphicsolutions.co.uk", // <-- final domain (no trailing slash)
  phone: "07425 431626",            // <-- display format
  phoneTel: "+447425431626",           // <-- tel: format
  whatsapp: "447425431626",            // <-- digits only, with country code
  email: "kkjgrafix@gmail.com",
  address: {
    street: "",
    city: "Oldham",
    region: "Greater Manchester",
    postcode: "",
    country: "GB",
  },
  geo: null, // add { lat, lng } of your workshop if customers visit
  hours: "",                           // e.g. "Mon-Fri 08:30-17:30" (empty = hidden)
  hoursSchema: [],                     // fill if you want opening hours in Google schema
  foundedYear: null,                   // e.g. 1995 -> "since 1995" dikhega. null = hide
  yearsExperience: null,               // e.g. 30 -> "30+ years". null = hide (sirf sach likhein)
  owner: null,                         // e.g. { name: "Full Name", role: "Founder" } E-E-A-T ke liye best
  social: {                            // empty string = hide
    instagram: "", facebook: "", google: "", mapEmbed: "",
  },
  // Sirf ASLI reviews daalein. Khaali = reviews section aur schema hide rahega.
  reviews: [
    // { name: "Customer Name", text: "Review text", rating: 5, date: "2026-01-15" }
  ],
  // Photos: scripts/optimize-images.py se lib/gallery.json banta hai
  gallery: gallery,
};
export const fullAddress = () =>
  [site.address.street, site.address.city, site.address.region, site.address.postcode].filter(Boolean).join(", ");
