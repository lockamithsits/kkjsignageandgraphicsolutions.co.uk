import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import { Crumbs, Faq, CtaBand, Photo } from "@/components/Bits";
import { site } from "@/lib/site";
import { services, getService, areas, crumbsFor } from "@/lib/data";
import { guides, getGuide, GUIDE_DATE } from "@/lib/guides";
import { photosFor } from "@/lib/photos";
import { meta, faqLd, crumbLd, serviceLd, webPageLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  return s ? meta({ title: s.title, description: s.meta, path: `/${s.slug}/` }) : {};
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const crumbs = crumbsFor(s);
  const { hero, more } = photosFor(s.slug);
  const children = services.filter((x) => x.parent === s.slug);
  const hub = s.hub ? s : null;
  return (
    <>
      <JsonLd data={serviceLd(s)} />
      <JsonLd data={faqLd(s.faqs)} />
      <JsonLd data={crumbLd(crumbs)} />
      <JsonLd data={webPageLd(`/${s.slug}/`, s.h1, GUIDE_DATE)} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{s.short} · {site.address.city} · {site.address.region}</p>
            <h1>{s.h1}</h1>
            <p className="lead">{s.intro}</p>
            <ul className="trust">{s.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="row">
              <Link className="btn" href="#quote">Request a quote</Link>
              <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call {site.phone}</a>
            </div>
          </div>
          <Photo img={hero} priority cover={hero && hero.w > hero.h} ratio="4/3" label={`Photo: ${s.short}`} sizes="(max-width: 860px) 100vw, 45vw" />
        </div>
      </section>
      <Crumbs items={crumbs} />

      <section className="s">
        <div className="wrap prose">
          {s.sections.map(([h, paras]) => (
            <div key={h}><h2>{h}</h2>{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
          ))}
        </div>
      </section>

      {children.length > 0 && (
        <section className="s alt"><div className="wrap">
          <h2>{s.short} services</h2>
          <div className="grid">{children.map((c) => <Link key={c.slug} href={`/${c.slug}/`} className="card"><h3>{c.short}</h3><p className="muted">{c.highlights.join(" · ")}</p></Link>)}</div>
        </div></section>
      )}

      <section className="s">
        <div className="wrap">
          <h2>What we offer</h2>
          <div className="grid">
            {s.options.map(([t, d], i) => <div className="card" key={t}><span className="n">0{i + 1}</span><h3>{t}</h3><p className="muted">{d}</p></div>)}
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="s alt"><div className="wrap">
          <h2>Examples of our work</h2>
          <div className="grid">
            {more.map((t) => <figure key={t.slug} style={{ margin: 0 }}><Photo img={t} cover ratio="4/3" sizes="(max-width: 600px) 100vw, 25vw" /><figcaption className="muted small">{t.cap}</figcaption></figure>)}
          </div>
          <p><Link href="/gallery/" className="btn btn-ghost-dark">See all projects</Link></p>
        </div></section>
      )}

      <section className="s">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="steps">{s.process.map((p) => <li key={p}><h3>{p}</h3></li>)}</ol>
        </div>
      </section>

      <section className="s alt"><div className="wrap two">
        <div><h2>{s.short} questions</h2><Faq faqs={s.faqs} /></div>
        <QuoteForm />
      </div></section>

      <section className="s"><div className="wrap cols">
        <div>
          <h2>Related services</h2>
          <ul className="links">
            {s.related.map((r) => { const x = getService(r); return <li key={r}><Link href={`/${r}/`}>{x.h1}</Link></li>; })}
            {s.parent && <li><Link href={`/${s.parent}/`}>{getService(s.parent).h1} (overview)</Link></li>}
          </ul>
        </div>
        <div>
          <h2>Helpful guides</h2>
          <ul className="links">{s.guides.map((g) => <li key={g}><Link href={`/guides/${g}/`}>{getGuide(g).title}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Areas we cover</h2>
          <ul className="chips">{areas.map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}/`} style={{ textDecoration: "none" }}>{a.name}</Link></li>)}</ul>
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
