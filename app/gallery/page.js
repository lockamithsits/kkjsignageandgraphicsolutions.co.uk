import JsonLd from "@/components/JsonLd";
import { Crumbs, CtaBand, Photo, imgUrl } from "@/components/Bits";
import { site } from "@/lib/site";
import { meta, abs } from "@/lib/seo";

export const metadata = meta({ title: "Our Work: Signs, Van & Car Graphics Gallery", description: `Real examples of signs, van graphics, car graphics and part wraps completed by ${site.name} for businesses in ${site.address.city} and Greater Manchester.`, path: "/gallery/" });

const cats = [
  ["van", "Van graphics", "Logos, contact details and branding on commercial vans."],
  ["car", "Car graphics & wraps", "Delivery cars, stripes and colour finishes."],
  ["plant", "Plant & machinery graphics", "Chevron safety markings and branding on excavators."],
  ["sign", "Shopfront signs", "Fascia and window signage for local businesses."],
];

export default function Gallery() {
  const g = site.gallery;
  const ld = {
    "@context": "https://schema.org", "@type": "ImageGallery", name: `${site.name} project gallery`, url: abs("/gallery/"),
    image: g.map((x) => ({ "@type": "ImageObject", contentUrl: abs(imgUrl(x, x.widths[x.widths.length - 1])), name: x.cap, description: x.alt, width: x.w, height: x.h, creator: { "@id": abs("/#business") }, copyrightHolder: { "@id": abs("/#business") } })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <section className="hero"><div className="wrap"><h1>Our Work</h1><p className="lead">Real jobs for real businesses across Oldham and Greater Manchester.</p></div></section>
      <Crumbs items={[["Home", "/"], ["Gallery", "/gallery/"]]} />
      {cats.map(([c, title, desc], i) => {
        const items = g.filter((x) => x.cat === c);
        if (!items.length) return null;
        return (
          <section key={c} className={`s ${i % 2 ? "alt" : ""}`}>
            <div className="wrap">
              <h2>{title}</h2><p className="muted">{desc}</p>
              <div className="masonry">
                {items.map((x) => <figure key={x.slug} style={{ margin: 0 }}><Photo img={x} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /><figcaption className="muted small">{x.cap}</figcaption></figure>)}
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand />
    </>
  );
}
