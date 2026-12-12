import JsonLd from "@/components/JsonLd";
import { Crumbs, Faq, CtaBand } from "@/components/Bits";
import { homeFaqs, services } from "@/lib/data";
import { meta, faqLd } from "@/lib/seo";

export const metadata = meta({ title: "FAQ: Signs & Vehicle Graphics", description: "Answers on artwork files, timescales, wrap types, preparation and aftercare.", path: "/faq/" });
const all = [...homeFaqs, ...services.flatMap((s) => s.faqs)];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd(all)} />
      <section className="hero"><div className="wrap"><h1>Frequently asked questions</h1></div></section>
      <Crumbs items={[["Home", "/"], ["FAQ", "/faq/"]]} />
      <section className="s"><div className="wrap"><Faq faqs={all} /></div></section>
      <CtaBand />
    </>
  );
}
