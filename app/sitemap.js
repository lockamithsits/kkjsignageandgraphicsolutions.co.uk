import { site } from "@/lib/site";
import { services, areas } from "@/lib/data";
import { guides } from "@/lib/guides";
export const dynamic = "force-static";
export default function sitemap() {
  const now = new Date();
  const paths = ["/", "/gallery/", "/about/", "/contact/", "/faq/", "/services/", "/guides/", ...services.map((s) => `/${s.slug}/`), ...guides.map((g) => `/guides/${g.slug}/`), ...areas.map((a) => `/areas/${a.slug}/`)];
  const imgs = site.gallery.map((g) => `${site.url}/images/gallery/${g.slug}-${g.widths[g.widths.length - 1]}.webp`);
  return paths.map((p) => ({ url: site.url + p, lastModified: now, priority: p === "/" ? 1 : p.startsWith("/areas") ? 0.6 : 0.8, ...(p === "/gallery/" && { images: imgs }) }));
}
