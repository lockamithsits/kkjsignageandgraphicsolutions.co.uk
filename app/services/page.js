import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Crumbs, CtaBand } from "@/components/Bits";
import { byGroup } from "@/lib/data";
import { site } from "@/lib/site";
import { meta, crumbLd } from "@/lib/seo";

export const metadata = meta({ title: "Signs & Vehicle Graphics Services", description: `All services from ${site.name}: business signs, shop front signs, van graphics, car signs, part wraps, roof wrapping and plant machinery graphics in ${site.address.city}.`, path: "/services/" });

export default function Services() {
  const G = [["Signs", "signs"], ["Vehicle graphics & part wraps", "vehicles"]];
  return (
    <>
      <JsonLd data={crumbLd([["Home", "/"], ["Services", "/services/"]])} />
      <section className="hero"><div className="wrap"><h1>Our Services</h1><p className="lead">Signs and vehicle graphics, designed, made and fitted in {site.address.city}.</p></div></section>
      <Crumbs items={[["Home", "/"], ["Services", "/services/"]]} />
      {G.map(([t, g], i) => (
        <section key={g} className={`s ${i ? "alt" : ""}`}><div className="wrap">
          <h2>{t}</h2>
          <div className="grid">{byGroup(g).map((s) => <Link key={s.slug} href={`/${s.slug}/`} className="card"><h3>{s.h1}</h3><p className="muted">{s.highlights.join(" · ")}</p></Link>)}</div>
        </div></section>
      ))}
      <CtaBand />
    </>
  );
}
