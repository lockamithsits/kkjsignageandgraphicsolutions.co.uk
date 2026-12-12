import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import { Crumbs, Faq, CtaBand, Photo } from "@/components/Bits";
import { site } from "@/lib/site";
import { services, getService, areas } from "@/lib/data";
import { meta, faqLd, crumbLd, serviceLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return meta({ title: s.title, description: s.meta, path: `/${s.slug}/` });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const crumbs = [["Home", "/"], ["Services", "/#services"], [s.short, `/${s.slug}/`]];
  const photos = site.gallery.filter((g) => g.service === s.slug);
  return (
    <>
      <JsonLd data={serviceLd(s)} />
      <JsonLd data={faqLd(s.faqs)} />
      <JsonLd data={crumbLd(crumbs.map(([n, p]) => [n, p]))} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{s.short} · {site.address.city}</p>
            <h1>{s.h1}</h1>
            <p className="lead">{s.intro}</p>
            <ul className="trust">{s.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="row">
              <Link className="btn" href="#quote">Request a quote</Link>
              <Link className="btn btn-ghost" href="/gallery/">View completed work</Link>
            </div>
          </div>
          <Photo src={photos[0]?.src} alt={photos[0]?.alt || s.h1} label={`Photo: ${s.short}`} ratio="4/3" />
        </div>
      </section>
      <Crumbs items={crumbs} />
      <section className="s">
        <div className="wrap">
          <h2>Options</h2>
          <div className="grid">
            {s.options.map(([t, d], i) => (
              <div className="card" key={t}><span className="n">0{i + 1}</span><h3>{t}</h3><p className="muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="s alt">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="steps">{s.process.map((p) => <li key={p}><h3>{p}</h3></li>)}</ol>
        </div>
      </section>
      <section className="s">
        <div className="wrap">
          <h2>{s.short} across Greater Manchester</h2>
          <ul className="chips">{areas.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}/`} style={{ textDecoration: "none" }}>{a.name}</Link></li>)}</ul>
        </div>
      </section>
      <section className="s alt">
        <div className="wrap two">
          <div><h2>{s.short} FAQ</h2><Faq faqs={s.faqs} /></div>
          <QuoteForm />
        </div>
      </section>
      <section className="s">
        <div className="wrap">
          <h2>Related services</h2>
          <div className="grid">
            {s.related.map((r) => { const x = getService(r); return <Link key={r} href={`/${r}/`} className="card"><h3>{x.short}</h3><p className="muted">{x.highlights.join(" · ")}</p></Link>; })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
