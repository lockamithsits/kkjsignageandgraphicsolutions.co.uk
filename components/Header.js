import Link from "next/link";
import { site } from "@/lib/site";
import { byGroup } from "@/lib/data";

const Group = ({ title, items }) => (
  <div className="dd-col">
    <p className="dd-h">{title}</p>
    {items.map((s) => <Link key={s.slug} href={`/${s.slug}/`}>{s.short}</Link>)}
  </div>
);

export default function Header() {
  return (
    <header className="hdr">
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap hdr-in">
        <Link href="/" className="logo" aria-label={`${site.name} home`}>{site.short}</Link>
        <nav aria-label="Main" className="nav">
          <details className="dd">
            <summary>Signs</summary>
            <div className="dd-menu"><Group title="Business signs" items={byGroup("signs")} /></div>
          </details>
          <details className="dd">
            <summary>Vehicle graphics</summary>
            <div className="dd-menu"><Group title="Vans, cars & plant" items={byGroup("vehicles")} /></div>
          </details>
          <Link href="/gallery/">Our work</Link>
          <Link href="/guides/">Guides</Link>
          <Link href="/areas/oldham/">Areas</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
        <div className="hdr-cta">
          <a className="btn btn-ghost sm-hide" href={`tel:${site.phoneTel}`}>{site.phone}</a>
          <Link className="btn" href="/contact/#quote">Get a quote</Link>
        </div>
      </div>
    </header>
  );
}
