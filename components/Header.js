import Link from "next/link";
import { site } from "@/lib/site";
import { services } from "@/lib/data";

export default function Header() {
  return (
    <header className="hdr">
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap hdr-in">
        <Link href="/" className="logo" aria-label={`${site.name} home`}>{site.name}</Link>
        <nav aria-label="Main" className="nav">
          <details className="dd">
            <summary>Services</summary>
            <div className="dd-menu">
              {services.map((s) => <Link key={s.slug} href={`/${s.slug}/`}>{s.short}</Link>)}
            </div>
          </details>
          <Link href="/gallery/">Gallery</Link>
          <Link href="/areas/oldham/">Areas</Link>
          <Link href="/about/">About</Link>
          <Link href="/faq/">FAQ</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
        <div className="hdr-cta">
          <a className="btn btn-ghost sm-hide" href={`tel:${site.phoneTel}`}>Call {site.phone}</a>
          <Link className="btn" href="/contact/#quote">Get a quote</Link>
        </div>
      </div>
    </header>
  );
}
