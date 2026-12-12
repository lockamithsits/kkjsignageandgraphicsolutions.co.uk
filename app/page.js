import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import { Faq, CtaBand, Photo, Trust } from "@/components/Bits";
import { site } from "@/lib/site";
import { services, areas, homeFaqs, industries } from "@/lib/data";
import { meta, faqLd } from "@/lib/seo";

export const metadata = meta({
  title: `Signs, Vehicle Graphics & Part Wraps in ${site.address.city} | ${site.name}`,
  description: `${site.name}: all types of signs, van and car graphics and part wraps in ${site.address.city} and Greater Manchester. Free quote.`,
});

export default function Home() {
  const g = site.gallery;
  return (
    <>
      <JsonLd data={faqLd(homeFaqs)} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{site.address.city} · {site.address.region}</p>
            <h1>Signs and vehicle graphics that make your business impossible to miss.</h1>
            <p className="lead">We design, print and fit signs, van and car graphics and part wraps from our {site.address.city} workshop.</p>
            <Trust />
            <div className="row">
              <Link className="btn" href="/contact/#quote">Get a free quote</Link>
              <Link className="btn btn-ghost" href="/gallery/">View our work</Link>
            </div>
          </div>
          <Photo src={g[0]?.src} alt={g[0]?.alt || "Branded van wrap"} label="Hero photo: your best van wrap" ratio="4/3" />
        </div>
      </section>

      <section className="s" id="services">
        <div className="wrap">
          <h2>What we do</h2>
          <p className="muted">Everything is designed, produced and fitted by one local team.</p>
          <div className="grid">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/${s.slug}/`} className="card">
                <span className="n">0{i + 1}</span>
                <h3>{s.short}</h3>
                <p className="muted">{s.highlights.join(" · ")}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="s alt">
        <div className="wrap two">
          <div>
            <h2>Your vehicle is your biggest billboard</h2>
            <p>A branded van is seen by thousands of people every week, with no ongoing media cost. A one-off investment keeps working every journey.</p>
            <p>Choose the level that fits your budget:</p>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>Option</th><th>Coverage</th><th>Best for</th></tr></thead>
              <tbody>
                <tr><td>Vehicle graphics</td><td>Lettering and panels</td><td>Tight budgets, simple message</td></tr>
                <tr><td>Part wrap</td><td>Key areas of the vehicle</td><td>Strong look at moderate cost</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <h2>From idea to installation</h2>
          <ol className="steps">
            <li><h3>Tell us what you need</h3><p className="muted">Send your logo, vehicle or premises details.</p></li>
            <li><h3>Approve the design</h3><p className="muted">You see a visual before anything is printed.</p></li>
            <li><h3>We produce it</h3><p className="muted">Printed and finished at our workshop.</p></li>
            <li><h3>We fit it</h3><p className="muted">Installed carefully, then checked with you.</p></li>
          </ol>
        </div>
      </section>

      {site.reviews.length > 0 && (
        <section className="s alt">
          <div className="wrap">
            <h2>What customers say</h2>
            <div className="grid">
              {site.reviews.map((r) => (
                <figure key={r.name} className="card review" style={{ margin: 0 }}>
                  <blockquote style={{ margin: 0 }}>{r.text}</blockquote>
                  <figcaption className="muted">{"★".repeat(r.rating)} {r.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="s">
        <div className="wrap two">
          <div>
            <h2>Who we work with</h2>
            <ul className="chips">{industries.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div>
            <h2>Areas we cover</h2>
            <ul className="chips">{areas.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}/`} style={{ textDecoration: "none" }}>{a.name}</Link></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="s alt">
        <div className="wrap two">
          <div><h2>Common questions</h2><Faq faqs={homeFaqs} /></div>
          <QuoteForm />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
