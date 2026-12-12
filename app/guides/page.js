import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Crumbs, CtaBand } from "@/components/Bits";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";
import { meta, crumbLd, abs } from "@/lib/seo";

export const metadata = meta({ title: "Sign & Vehicle Graphics Guides", description: `Practical guides on business signs, shop front sign permission, car signs, part wraps, vehicle graphics aftercare and artwork files, from ${site.name} in ${site.address.city}.`, path: "/guides/" });

export default function Guides() {
  return (
    <>
      <JsonLd data={crumbLd([["Home", "/"], ["Guides", "/guides/"]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Sign and vehicle graphics guides", url: abs("/guides/"), hasPart: guides.map((g) => ({ "@type": "Article", headline: g.h1, url: abs(`/guides/${g.slug}/`) })) }} />
      <section className="hero"><div className="wrap"><h1>Guides to Signs & Vehicle Graphics</h1><p className="lead">Plain-English advice from a working sign and graphics business in {site.address.city}.</p></div></section>
      <Crumbs items={[["Home", "/"], ["Guides", "/guides/"]]} />
      <section className="s"><div className="wrap grid">
        {guides.map((g) => <Link key={g.slug} className="card" href={`/guides/${g.slug}/`}><h3>{g.title}</h3><p className="muted">{g.meta}</p></Link>)}
      </div></section>
      <CtaBand />
    </>
  );
}
