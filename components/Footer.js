import Link from "next/link";
import { site, fullAddress } from "@/lib/site";
import { byGroup, areas } from "@/lib/data";
import { guides } from "@/lib/guides";

export default function Footer() {
  const L = (items, href) => <ul>{items.map((s) => <li key={s.slug}><Link href={href(s)}>{s.short || s.name}</Link></li>)}</ul>;
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <Link href="/" className="logo-img" aria-label={`${site.name} home`}><img src="/brand/logo-96.png" srcSet="/brand/logo-96.png 1x, /brand/logo-192.png 2x" width="195" height="96" alt={site.name} loading="lazy" /></Link>
          <p className="logo">{site.name}</p>
          <p className="muted">Sign makers and vehicle graphics specialists based in {site.address.city}, serving {site.address.region} and the North West of England.</p>
          <address>
            {fullAddress()}<br />
            <a href={`tel:${site.phoneTel}`}>{site.phone}</a><br />
            <a href={`mailto:${site.email}`}>{site.email}</a><br />
            <a href={`https://wa.me/${site.whatsapp}`} rel="noopener">WhatsApp us</a>
          </address>
          {site.hours && <p className="muted">{site.hours}</p>}
        </div>
        <div><h2 className="ftr-h">Signs</h2>{L(byGroup("signs"), (s) => `/${s.slug}/`)}</div>
        <div><h2 className="ftr-h">Vehicle graphics</h2>{L(byGroup("vehicles"), (s) => `/${s.slug}/`)}</div>
        <div>
          <h2 className="ftr-h">Guides</h2>
          <ul>{guides.slice(0, 5).map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}/`}>{g.short}</Link></li>)}<li><Link href="/guides/">All guides</Link></li></ul>
        </div>
      </div>
      <div className="wrap ftr-areas">
        <h2 className="ftr-h">Areas we cover</h2>
        <p>{areas.map((a, i) => <span key={a.slug}><Link href={`/areas/${a.slug}/`}>{a.name}</Link>{i < areas.length - 1 ? " · " : ""}</span>)}</p>
      </div>
      <div className="wrap ftr-bot">
        <span>© {new Date().getFullYear()} {site.legalName}. {site.address.city}, {site.address.region}.</span>
        <span><Link href="/about/">About</Link> · <Link href="/gallery/">Our work</Link> · <Link href="/contact/">Contact</Link> · <Link href="/privacy/">Privacy</Link> · <Link href="/terms/">Terms</Link> · <a href="/llms.txt">llms.txt</a></span>
      </div>
    </footer>
  );
}
