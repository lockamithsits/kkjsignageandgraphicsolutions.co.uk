import Link from "next/link";
import { site, fullAddress } from "@/lib/site";
import { services, areas } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <p className="logo">{site.name}</p>
          <p className="muted">Signs, vehicle graphics and wraps for businesses in {site.address.city} and {site.address.region}.</p>
          <address>
            {fullAddress()}<br />
            <a href={`tel:${site.phoneTel}`}>{site.phone}</a><br />
            <a href={`mailto:${site.email}`}>{site.email}</a><br />
            <a href={`https://wa.me/${site.whatsapp}`} rel="noopener">WhatsApp us</a>
          </address>
          {site.hours && <p className="muted">{site.hours}</p>}
        </div>
        <div>
          <h2 className="ftr-h">Services</h2>
          <ul>{services.map((s) => <li key={s.slug}><Link href={`/${s.slug}/`}>{s.short}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="ftr-h">Areas we cover</h2>
          <ul>{areas.slice(0, 8).map((a) => <li key={a.slug}><Link href={`/areas/${a.slug}/`}>{a.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="ftr-h">Company</h2>
          <ul>
            <li><Link href="/about/">About</Link></li>
            <li><Link href="/gallery/">Gallery</Link></li>
            <li><Link href="/faq/">FAQ</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
            <li><Link href="/privacy/">Privacy</Link></li>
            <li><Link href="/terms/">Terms</Link></li>
            <li><a href="/llms.txt">llms.txt</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap ftr-bot">© {new Date().getFullYear()} {site.legalName}. All rights reserved.</div>
    </footer>
  );
}
