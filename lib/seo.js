import { site, fullAddress } from "./site";

export const abs = (p = "/") => site.url + p;

export function meta({ title, description, path = "/" }) {
  return {
    title,
    description,
    alternates: { canonical: abs(path) },
    openGraph: { title, description, url: abs(path), siteName: site.name, locale: "en_GB", type: "website" },
    twitter: { card: "summary_large_image", title, description },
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
