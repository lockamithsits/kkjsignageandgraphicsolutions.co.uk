import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import { Faq, CtaBand, Photo, Trust } from "@/components/Bits";
import { site } from "@/lib/site";
import { byGroup, areas, homeFaqs, industries, getService } from "@/lib/data";
import { guides } from "@/lib/guides";
import { bySlug } from "@/lib/photos";
import { meta, faqLd } from "@/lib/seo";

const C = site.address.city;
export const metadata = meta({
  title: { absolute: `Sign & Graphics in ${C} | ${site.name}` },
  description: `Sign and graphics in ${C}: business signs, shop front signs, car signs, van graphics and part wraps across ${site.address.region}. Designed, printed and fitted locally.`,
});

export default function Home() {
  const hero = bySlug("mcr-smart-repairs-van-graphics-oldham");
  const teaser = ["rjc-flooring-services-van-side-graphics", "boss-pizza-red-car-graphics-side", "park-deli-shopfront-sign-oldham", "excavator-rear-chevron-graphics-rdb-paving"].map(bySlug).filter(Boolean);
  return (
    <>
      <JsonLd data={faqLd(homeFaqs)} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{C} · {site.address.region} · North West England</p>
            <h1>Sign and Graphics in {C}: Business Signs, Car Signs and Vehicle Graphics</h1>
            <p className="lead">{site.name} designs, prints and fits signs and graphics for businesses across {site.address.region}: shop front and business signs, van graphics, car signs and part wraps.</p>
            <Trust />
            <div className="row">
              <Link className="btn" href="/contact/#quote">Get a quote</Link>
              <Link className="btn btn-ghost" href="/gallery/">View our work</Link>
            </div>
          </div>
          <Photo img={hero} priority cover ratio="4/3" sizes="(max-width: 860px) 100vw, 45vw" />
        </div>
      </section>

      <section className="s" id="services">
        <div className="wrap">
          <h2>Signs and graphics for your business</h2>
          <p className="muted">Everything is designed, produced and fitted by one local team, so your shop, van and car all carry the same brand.</p>
          <div className="cols">
            <div>
              <h3>Signs</h3>
              <ul className="links">{byGroup("signs").map((s) => <li key={s.slug}><Link href={`/${s.slug}/`}>{s.h1}</Link></li>)}</ul>
            </div>
            <div>
              <h3>Vehicle graphics and part wraps</h3>
              <ul className="links">{byGroup("vehicles").map((s) => <li key={s.slug}><Link href={`/${s.slug}/`}>{s.h1}</Link></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="s alt">
        <div className="wrap">
          <h2>Recent work</h2>
          <div className="grid">
            {teaser.map((t) => <figure key={t.slug} style={{ margin: 0 }}><Photo img={t} cover ratio="4/3" sizes="(max-width: 600px) 100vw, 25vw" /><figcaption className="muted small">{t.cap}</figcaption></figure>)}
          </div>
          <p><Link href="/gallery/" className="btn btn-ghost-dark">See the full gallery</Link></p>
        </div>
      </section>

      <section className="s">
        <div className="wrap two">
          <div className="prose">
            <h2>Why vehicle graphics are great value advertising</h2>
            <p>A branded van or car works every time it is on the road. Unlike online ads, there is no monthly bill. Choose the level that fits your budget:</p>
            <p>Read more in our guides to <Link href="/guides/car-signs-vs-car-wraps/">car signs vs car wraps</Link> and <Link href="/guides/vehicle-wrap-types-explained/">vehicle wrap types</Link>.</p>
          </div>
          <div className="tw">
            <table>
              <thead><tr><th>Option</th><th>Coverage</th><th>Best for</th></tr></thead>
              <tbody>
                <tr><td><Link href="/car-signs-oldham/">Car signs</Link></td><td>Lettering and logos</td><td>Tight budgets, clear message</td></tr>
                <tr><td><Link href="/van-graphics-oldham/">Van graphics</Link></td><td>Doors, sides, bonnet</td><td>Trades and services</td></tr>
                <tr><td><Link href="/part-wraps-oldham/">Part wrap</Link></td><td>Key panels in printed vinyl</td><td>Strong look at moderate cost</td></tr>
                <tr><td><Link href="/roof-wrapping-oldham/">Roof wrap</Link></td><td>Roof only</td><td>Quick style upgrade</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="s alt">
        <div className="wrap">
          <h2>From idea to installation</h2>
          <ol className="steps">
            <li><h3>Tell us what you need</h3><p className="muted">Send your logo, vehicle or premises details.</p></li>
            <li><h3>Approve the design</h3><p className="muted">You see a visual before anything is made.</p></li>
            <li><h3>We produce it</h3><p className="muted">Printed, cut and finished by our team.</p></li>
            <li><h3>We fit it</h3><p className="muted">Installed carefully, then checked with you.</p></li>
          </ol>
        </div>
      </section>

      {site.reviews.length > 0 && (
        <section className="s">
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
            <h2 style={{ marginTop: 32 }}>Sign makers for {site.address.region}</h2>
            <p>Based in {C}, we also serve Manchester and surrounding towns. See <Link href="/sign-makers-manchester/">sign makers for Manchester</Link>.</p>
          </div>
          <div>
            <h2>Areas we cover</h2>
            <ul className="chips">{areas.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}/`} style={{ textDecoration: "none" }}>{a.name}</Link></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="s alt">
        <div className="wrap">
          <h2>Guides</h2>
          <div className="grid">{guides.slice(0, 6).map((g) => <Link key={g.slug} href={`/guides/${g.slug}/`} className="card"><h3>{g.title}</h3></Link>)}</div>
        </div>
      </section>

      <section className="s">
        <div className="wrap two">
          <div><h2>Common questions</h2><Faq faqs={homeFaqs} /></div>
          <QuoteForm />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
