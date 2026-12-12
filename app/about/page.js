import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Crumbs, CtaBand, Trust } from "@/components/Bits";
import { site, fullAddress } from "@/lib/site";
import { meta, crumbLd } from "@/lib/seo";

export const metadata = meta({ title: `About ${site.name}`, description: `${site.name} is a sign maker and vehicle graphics business in ${site.address.city}, designing, making and fitting signs and graphics across Greater Manchester.`, path: "/about/" });

export default function About() {
  return (
    <>
      <JsonLd data={crumbLd([["Home", "/"], ["About", "/about/"]])} />
      <section className="hero"><div className="wrap"><h1>About {site.name}</h1><p className="lead">A local {site.address.city} business making signs and vehicle graphics for local businesses.</p></div></section>
      <Crumbs items={[["Home", "/"], ["About", "/about/"]]} />
      <section className="s"><div className="wrap two">
        <div className="prose">
          <h2>Who we are</h2>
          {/* EDIT: add owner name, years in the trade, training, equipment and memberships. Only true facts. */}
          <p>{site.name} is based in {site.address.city}. We design, print and fit business signs, shop front signs, van and car graphics and part wraps for businesses across {site.address.region} and the North West.</p>
          {site.owner && <p><strong>{site.owner.name}</strong>, {site.owner.role}</p>}
          <h2>How we work</h2>
          <p>Every job starts with your logo and what you want the sign or vehicle to achieve. We prepare a visual for your approval, make everything ourselves and fit it carefully. You get a written quote before work begins.</p>
          <h2>What we do</h2>
          <p>See our <Link href="/signs-oldham/">business signs</Link>, <Link href="/van-graphics-oldham/">van graphics</Link>, <Link href="/car-signs-oldham/">car signs</Link> and <Link href="/part-wraps-oldham/">part wrap</Link> pages, or browse <Link href="/gallery/">examples of our work</Link>.</p>
          <h2>Honest advice</h2>
          <p>We will tell you when a cheaper option would do the job and when something is outside what we offer. Read our <Link href="/guides/how-to-choose-a-sign-maker-oldham/">guide to choosing a sign maker</Link>.</p>
          <Trust />
        </div>
        <div className="card"><h3>Contact details</h3><address>{fullAddress()}<br /><a href={`tel:${site.phoneTel}`}>{site.phone}</a><br /><a href={`mailto:${site.email}`}>{site.email}</a>{site.hours && <><br />{site.hours}</>}</address></div>
      </div></section>
      <CtaBand />
    </>
  );
}
