"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { byGroup } from "@/lib/data";

const GROUPS = [
  { id: "signs", label: "Signs", title: "Business signs", items: byGroup("signs").map((s) => [s.short, `/${s.slug}/`]) },
  { id: "veh", label: "Vehicle graphics", title: "Vans, cars & plant", items: byGroup("vehicles").map((s) => [s.short, `/${s.slug}/`]) },
];
const LINKS = [["Our work", "/gallery/"], ["Guides", "/guides/"], ["Areas", "/areas/oldham/"], ["About", "/about/"], ["Contact", "/contact/"]];

export default function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(null);      // which dropdown is open
  const [mobile, setMobile] = useState(false); // mobile drawer
  const [stuck, setStuck] = useState(false);
  const ref = useRef(null);

  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && (setOpen(null), setMobile(false));
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(null);
    const onScroll = () => setStuck(window.scrollY > 8);
    document.addEventListener("keydown", onKey); document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); window.removeEventListener("scroll", onScroll); };
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; }, [mobile]);

  const active = (href) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/areas\/.*/, "/areas/")));
  const groupActive = (g) => g.items.some(([, h]) => path.startsWith(h));

  return (
    <header className={`hdr ${stuck ? "stuck" : ""}`} ref={ref}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap hdr-in">
        <Link href="/" className="logo logo-img" aria-label={`${site.name} home`}>
          <picture><source type="image/webp" srcSet="/brand/logo-96.webp 1x, /brand/logo-192.webp 2x" /><img src="/brand/logo-96.png" srcSet="/brand/logo-96.png 1x, /brand/logo-192.png 2x" width="195" height="96" alt={site.name} fetchPriority="high" decoding="async" /></picture>
        </Link>
        <button className="burger" aria-label="Menu" aria-expanded={mobile} aria-controls="mainnav" onClick={() => setMobile(!mobile)}>
          <span /><span /><span />
        </button>
        <nav id="mainnav" aria-label="Main" className={`nav ${mobile ? "open" : ""}`}>
          {GROUPS.map((g) => (
            <div key={g.id} className={`dd ${open === g.id ? "is-open" : ""}`} onMouseEnter={() => window.matchMedia("(hover:hover)").matches && setOpen(g.id)} onMouseLeave={() => window.matchMedia("(hover:hover)").matches && setOpen(null)}>
              <button className={`dd-btn ${groupActive(g) ? "active" : ""}`} aria-expanded={open === g.id} aria-haspopup="true" onClick={(e) => { e.stopPropagation(); setOpen(open === g.id ? null : g.id); }}>
                {g.label} <span aria-hidden="true" className="chev">▾</span>
              </button>
              <div className="dd-menu" role="menu">
                <p className="dd-h">{g.title}</p>
                {g.items.map(([t, h]) => <Link key={h} href={h} role="menuitem" className={path.startsWith(h) ? "active" : ""}>{t}</Link>)}
              </div>
            </div>
          ))}
          {LINKS.map(([t, h]) => <Link key={h} href={h} className={active(h) ? "active" : ""} aria-current={active(h) ? "page" : undefined}>{t}</Link>)}
          <div className="nav-cta">
            <a className="btn btn-ghost" href={`tel:${site.phoneTel}`}>Call {site.phone}</a>
            <a className="btn btn-ghost" href={`https://wa.me/${site.whatsapp}`} rel="noopener">WhatsApp</a>
          </div>
        </nav>
        <div className="hdr-cta">
          <a className="btn btn-ghost sm-hide" href={`tel:${site.phoneTel}`}>{site.phone}</a>
          <Link className="btn" href="/contact/#quote">Get a quote</Link>
        </div>
      </div>
    </header>
  );
}
