import { Crumbs, CtaBand, Photo } from "@/components/Bits";
import { site } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = meta({ title: "Our Work: Signs & Vehicle Graphics Gallery", description: `Examples of completed signs, vehicle graphics and wraps by ${site.name} in ${site.address.city}.`, path: "/gallery/" });

export default function Gallery() {
  const items = site.gallery.length ? site.gallery : Array.from({ length: 6 }, (_, i) => ({ alt: `Project ${i + 1}`, caption: "Add your real project photo" }));
  return (
    <>
      <section className="hero"><div className="wrap"><h1>Our Work</h1><p className="lead">Real jobs from our workshop and customers across Greater Manchester.</p></div></section>
      <Crumbs items={[["Home", "/"], ["Gallery", "/gallery/"]]} />
      <section className="s"><div className="wrap grid">
        {items.map((g, i) => <figure key={i} style={{ margin: 0 }}><Photo src={g.src} alt={g.alt} /><figcaption className="muted small">{g.caption}</figcaption></figure>)}
      </div></section>
      <CtaBand />
    </>
  );
}
