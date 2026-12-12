import { Crumbs, CtaBand, Trust } from "@/components/Bits";
import { site, fullAddress } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = meta({ title: `About ${site.name}`, description: `Meet ${site.name}, a ${site.address.city} sign and vehicle wrap workshop serving Greater Manchester.`, path: "/about/" });

export default function About() {
  return (
    <>
      <section className="hero"><div className="wrap"><h1>About {site.name}</h1></div></section>
      <Crumbs items={[["Home", "/"], ["About", "/about/"]]} />
      <section className="s"><div className="wrap two">
        <div>
          <h2>A local workshop you can visit</h2>
          {/* EDIT: write your real story: who you are, experience, equipment, certifications */}
          <p>{site.name} is based in {site.address.city}. We design, print and fit signs and vehicle graphics for local businesses.</p>
          {site.owner && <p><strong>{site.owner.name}</strong>, {site.owner.role}</p>}
          <Trust />
        </div>
        <div className="card"><h3>Find us</h3><address>{fullAddress()}<br />{site.phone}<br />{site.email}{site.hours && <><br />{site.hours}</>}</address></div>
      </div></section>
      <CtaBand />
    </>
  );
}
