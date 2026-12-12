import Link from "next/link";
import { site } from "@/lib/site";
import { abs } from "@/lib/seo";

export function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs wrap">
      {items.map(([n, p], i) => (
        <span key={p}>{i < items.length - 1 ? <Link href={p}>{n}</Link> : <span aria-current="page">{n}</span>}{i < items.length - 1 && " / "}</span>
      ))}
    </nav>
  );
}

export function Faq({ faqs }) {
  return (
    <div className="faq">
      {faqs.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Ready to get your brand seen?" }) {
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <h2>{title}</h2>
        <div className="row">
          <Link className="btn" href="/contact/#quote">Get a free quote</Link>
          <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}

// Responsive, optimised photo: AVIF + WebP, srcset, explicit width/height (no layout shift).
export const imgUrl = (g, w, ext = "webp") => `/images/gallery/${g.slug}-${w}.${ext}`;
export function Photo({ img, alt, label = "Add your real photo here", ratio = "4/3", priority = false, sizes = "(max-width: 860px) 100vw, 50vw", cover = false }) {
  if (!img) return <div className="photo ph" role="img" aria-label={alt} style={{ aspectRatio: ratio }}><span>{label}</span></div>;
  const set = (ext) => img.widths.map((w) => `${imgUrl(img, w, ext)} ${w}w`).join(", ");
  const big = img.widths[img.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={imgUrl(img, big)} srcSet={set("webp")} sizes={sizes} width={img.w} height={img.h} alt={alt || img.alt}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async"
        className="photo" style={cover ? { aspectRatio: ratio, objectFit: "cover" } : { height: "auto" }} />
    </picture>
  );
}

export function Trust() {
  const s = site;
  const items = [
    s.yearsExperience && `${s.yearsExperience}+ years of experience`,
    s.foundedYear && !s.yearsExperience && `Trading since ${s.foundedYear}`,
    `Local workshop in ${s.address.city}`,
    "Design, print and fitting in-house",
    "Written quote before work starts",
  ].filter(Boolean);
  return <ul className="trust">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}
