import { site, fullAddress } from "./site";

export const abs = (p = "/") => site.url + p;

const trim = (d, n = 158) => {
  if (d.length <= n) return d;
  const cut = d.slice(0, n - 1);
  const sent = cut.lastIndexOf(". ");
  if (sent > 90) return cut.slice(0, sent + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;]?\s*(and|or|the|a|to|for|in|with)$/i, "") + ".";
};

export function meta({ title, description, path = "/" }) {
  description = trim(description);
  return {
    title,
    description,
    alternates: { canonical: abs(path) },
    openGraph: { title, description, url: abs(path), siteName: site.name, locale: "en_GB", type: "website", images: [{ url: abs("/og-image.jpg"), width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [abs("/og-image.jpg")] },
  };
}

export function localBusinessLd() {
  const s = site;
  const ld = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": abs("/#business"),
    name: s.name,
    url: abs("/"),
    image: abs("/og-image.jpg"),
    logo: { "@type": "ImageObject", url: abs("/logo-512.png"), width: 512, height: 512 },
    telephone: s.phone,
    email: s.email,
    description: `Signs, vehicle and car graphics and part wraps in ${s.address.city}, ${s.address.region}.`,
    address: {
      "@type": "PostalAddress",
      ...(s.address.street && { streetAddress: s.address.street }),
      addressLocality: s.address.city,
      addressRegion: s.address.region,
      ...(s.address.postcode && { postalCode: s.address.postcode }),
      addressCountry: s.address.country,
    },
    ...(s.geo && { geo: { "@type": "GeoCoordinates", latitude: s.geo.lat, longitude: s.geo.lng } }),
    areaServed: [{ "@type": "AdministrativeArea", name: s.address.region }, { "@type": "City", name: s.address.city }, { "@type": "AdministrativeArea", name: "North West England" }],
    ...(s.hoursSchema.length && { openingHoursSpecification: s.hoursSchema.map((h) => ({
      "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes,
    })) }),
    sameAs: [s.social.instagram, s.social.facebook, s.social.google].filter(Boolean),
    hasMapOrFullAddress: fullAddress(),
  };
  delete ld.hasMapOrFullAddress;
  if (s.foundedYear) ld.foundingDate = String(s.foundedYear);
  if (s.owner) ld.founder = { "@type": "Person", name: s.owner.name, jobTitle: s.owner.role };
  if (s.reviews.length) {
    const avg = s.reviews.reduce((a, r) => a + r.rating, 0) / s.reviews.length;
    ld.aggregateRating = { "@type": "AggregateRating", ratingValue: avg.toFixed(1), reviewCount: s.reviews.length };
    ld.review = s.reviews.map((r) => ({
      "@type": "Review", author: { "@type": "Person", name: r.name },
      reviewRating: { "@type": "Rating", ratingValue: r.rating }, reviewBody: r.text, datePublished: r.date,
    }));
  }
  return ld;
}

export const faqLd = (faqs) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const crumbLd = (items) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export const serviceLd = (svc) => ({
  "@context": "https://schema.org", "@type": "Service",
  name: svc.h1, serviceType: svc.short, description: svc.meta,
  provider: { "@id": abs("/#business") },
  areaServed: { "@type": "AdministrativeArea", name: site.address.region },
  url: abs(`/${svc.slug}/`),
});

export const webPageLd = (path, name, modified) => ({
  "@context": "https://schema.org", "@type": "WebPage", "@id": abs(path), url: abs(path), name,
  isPartOf: { "@id": abs("/#website") }, about: { "@id": abs("/#business") },
  dateModified: modified, inLanguage: "en-GB",
});

export const articleLd = (g, date) => ({
  "@context": "https://schema.org", "@type": "Article", headline: g.h1, description: g.meta,
  datePublished: date, dateModified: date, mainEntityOfPage: abs(`/guides/${g.slug}/`),
  image: abs("/og-image.jpg"), inLanguage: "en-GB",
  author: site.owner ? { "@type": "Person", name: site.owner.name, jobTitle: site.owner.role, worksFor: { "@id": abs("/#business") } } : { "@type": "Organization", "@id": abs("/#business"), name: site.name },
  publisher: { "@id": abs("/#business") },
});

export const websiteLd = () => ({
  "@context": "https://schema.org", "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: site.name, inLanguage: "en-GB",
  publisher: { "@id": abs("/#business") },
});
