import { site } from "@/lib/site";
import { services, areas } from "@/lib/data";
export const dynamic = "force-static";
export default function sitemap() {
  const now = new Date();
  const paths = ["/", "/gallery/", "/about/", "/contact/", "/faq/", ...services.map((s) => `/${s.slug}/`), ...areas.map((a) => `/areas/${a.slug}/`)];
  return paths.map((p) => ({ url: site.url + p, lastModified: now, priority: p === "/" ? 1 : p.startsWith("/areas") ? 0.6 : 0.8 }));
}
