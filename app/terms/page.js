import { site } from "@/lib/site";
import { meta } from "@/lib/seo";
export const metadata = { ...meta({ title: "Terms", description: "Terms for " + site.name, path: "/terms/" }), robots: { index: false, follow: true } };
export default function P() {
  return (<section className="s"><div className="wrap" style={{ maxWidth: 760 }}>
    <h1>Terms</h1>
    {/* EDIT: replace with your real Terms text (have it checked by a professional) */}
    <p>{site.name} ({site.address.city}). Contact: {site.email}.</p>
    <p className="muted">Placeholder: add your full Terms here.</p>
  </div></section>);
}
