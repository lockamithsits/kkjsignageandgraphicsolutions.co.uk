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

// Shows a real photo when provided, else a clearly marked placeholder.
export function Photo({ src, alt, label = "Add your real photo here", ratio = "16/10" }) {
  if (src) return <img src={src} alt={alt} loading="lazy" style={{ aspectRatio: ratio }} className="photo" />;
  return <div className="photo ph" role="img" aria-label={alt} style={{ aspectRatio: ratio }}><span>{label}</span></div>;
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
