import { site } from "@/lib/site";
import { meta } from "@/lib/seo";
export const metadata = { ...meta({ title: "Privacy Policy", description: "Privacy Policy for " + site.name, path: "/privacy/" }), robots: { index: false, follow: true } };
export default function P() {
  return (<section className="s"><div className="wrap" style={{ maxWidth: 760 }}>
    <h1>Privacy Policy</h1>
    {/* EDIT: replace with your real Privacy Policy text (have it checked by a professional) */}
    <p>{site.name} ({site.address.city}). Contact: {site.email}.</p>
    <p className="muted">Placeholder: add your full Privacy Policy here.</p>
  </div></section>);
}
