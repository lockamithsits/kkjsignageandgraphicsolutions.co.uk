import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { Crumbs, CtaBand, Faq } from "@/components/Bits";
import { site } from "@/lib/site";
import { areas, services } from "@/lib/data";
import { meta, crumbLd, faqLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => areas.map((a) => ({ area: a.slug }));

export async function generateMetadata({ params }) {
  const { area } = await params;
  const a = areas.find((x) => x.slug === area);
  if (!a) return {};
  return meta({
    title: `Signs & Vehicle Graphics in ${a.name}`,
    description: `Business signs, van graphics and vehicle wraps for customers in ${a.name}. Based in ${site.address.city}, designed, printed and fitted by one local team.`,
    path: `/areas/${a.slug}/`,
  });
}

export default async function Area({ params }) {
  const { area } = await params;
  const a = areas.find((x) => x.slug === area);
  if (!a) notFound();
  const home = a.name === site.address.city;
  const faqs = [
    [`Do you work in ${a.name}?`, home ? `Yes. Our workshop is in ${site.address.city}.` : `Yes. We are based in ${site.address.city} and regularly work with businesses in ${a.name}.`],
    [`How do I get a quote for ${a.name}?`, "Send us your details through the quote form or WhatsApp and we reply with a written quote."],
  ];
  const crumbs = [["Home", "/"], ["Areas", "/areas/oldham/"], [a.name, `/areas/${a.slug}/`]];
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={crumbLd(crumbs)} />
      <section className="hero"><div className="wrap">
        <p className="eyebrow">{a.name}</p>
        <h1>Signs, Car Signs & Vehicle Graphics in {a.name}</h1>
        <p className="lead">{home ? `We are based right here in ${a.name}.` : `We are ${site.address.city}-based and serve businesses in ${a.name} and across ${site.address.region}.`} From a business sign or shop front sign to van graphics, car signs and part wraps, we handle design, printing and fitting.</p>
        <Link className="btn" href="/contact/#quote">Get a quote</Link>
      </div></section>
      <Crumbs items={crumbs} />
      <section className="s"><div className="wrap">
        <h2>Services available in {a.name}</h2>
        <div className="grid">{services.map((s) => <Link key={s.slug} href={`/${s.slug}/`} className="card"><h3>{s.short}</h3><p className="muted">{s.highlights.join(" · ")}</p></Link>)}</div>
      </div></section>
      <section className="s alt"><div className="wrap">
        <h2>Nearby areas</h2>
        <ul className="chips">{areas.filter((x) => x.slug !== a.slug).map((x) => <li key={x.slug}><Link href={`/areas/${x.slug}/`} style={{ textDecoration: "none" }}>{x.name}</Link></li>)}</ul>
        <h2 style={{ marginTop: 40 }}>FAQ</h2><Faq faqs={faqs} />
      </div></section>
      <CtaBand />
    </>
  );
}
