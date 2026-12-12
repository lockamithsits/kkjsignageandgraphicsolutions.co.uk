import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { Crumbs, Faq, CtaBand } from "@/components/Bits";
import { guides, getGuide, GUIDE_DATE } from "@/lib/guides";
import { getService } from "@/lib/data";
import { site } from "@/lib/site";
import { meta, faqLd, crumbLd, articleLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params; const g = getGuide(slug);
  return g ? { ...meta({ title: g.title, description: g.meta, path: `/guides/${g.slug}/` }), openGraph: { ...meta({ title: g.title, description: g.meta, path: `/guides/${g.slug}/` }).openGraph, type: "article" } } : {};
}
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const pretty = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function GuidePage({ params }) {
  const { slug } = await params; const g = getGuide(slug); if (!g) notFound();
  const crumbs = [["Home", "/"], ["Guides", "/guides/"], [g.short, `/guides/${g.slug}/`]];
  const author = site.owner ? `${site.owner.name}, ${site.owner.role}` : `${site.name} team`;
  return (
    <>
      <JsonLd data={articleLd(g, GUIDE_DATE)} />
      <JsonLd data={faqLd(g.faqs)} />
      <JsonLd data={crumbLd(crumbs)} />
      <section className="hero"><div className="wrap" style={{ maxWidth: 860 }}>
        <p className="eyebrow">Guide</p>
        <h1>{g.h1}</h1>
        <p className="lead">{g.intro}</p>
        <div className="byline"><span>By {author}</span><span>Updated <time dateTime={GUIDE_DATE}>{pretty(GUIDE_DATE)}</time></span><span>{site.address.city}, {site.address.region}</span></div>
      </div></section>
      <Crumbs items={crumbs} />
      <article className="s"><div className="wrap prose">
        <nav className="toc" aria-label="Contents"><strong>In this guide</strong>
          <ol>{g.sections.map(([h]) => <li key={h}><a href={`#${slugify(h)}`}>{h}</a></li>)}<li><a href="#faq">FAQ</a></li></ol>
        </nav>
        {g.sections.map(([h, paras]) => <section key={h}><h2 id={slugify(h)}>{h}</h2>{paras.map((p, i) => <p key={i}>{p}</p>)}</section>)}
        <h2 id="faq">Frequently asked questions</h2>
        <Faq faqs={g.faqs} />
        <div className="note"><strong>Need help with your project?</strong> {site.name} designs, makes and fits signs and vehicle graphics in {site.address.city}. <Link href="/contact/#quote">Request a quote</Link> or call <a href={`tel:${site.phoneTel}`}>{site.phone}</a>.</div>
      </div></article>
      <section className="s alt"><div className="wrap cols">
        <div><h2>Related services</h2><ul className="links">{g.related.map((r) => { const x = getService(r); return <li key={r}><Link href={`/${r}/`}>{x.h1}</Link></li>; })}</ul></div>
        <div><h2>More guides</h2><ul className="links">{g.more.map((m) => { const x = getGuide(m); return <li key={m}><Link href={`/guides/${m}/`}>{x.title}</Link></li>; })}</ul></div>
      </div></section>
      <CtaBand />
    </>
  );
}
