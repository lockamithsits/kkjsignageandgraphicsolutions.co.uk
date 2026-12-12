import QuoteForm from "@/components/QuoteForm";
import { Crumbs } from "@/components/Bits";
import { site, fullAddress } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = meta({ title: "Contact & Free Quote", description: `Contact ${site.name} in ${site.address.city} for a free signs or vehicle wrap quote.`, path: "/contact/" });

export default function Contact() {
  const q = encodeURIComponent(fullAddress());
  return (
    <>
      <section className="hero"><div className="wrap"><h1>Contact us</h1><p className="lead">Tell us about your project and we will send a written quote.</p></div></section>
      <Crumbs items={[["Home", "/"], ["Contact", "/contact/"]]} />
      <section className="s"><div className="wrap two">
        <QuoteForm />
        <div>
          <address>
            <strong>{site.name}</strong><br />{fullAddress()}<br />
            <a href={`tel:${site.phoneTel}`}>{site.phone}</a><br />
            <a href={`mailto:${site.email}`}>{site.email}</a><br />
            <a href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a>{site.hours && <><br />{site.hours}</>}
          </address>
          <iframe title="Map" loading="lazy" className="photo" style={{ border: 0, height: 320, marginTop: 20 }} src={site.social.mapEmbed || `https://www.google.com/maps?q=${q}&output=embed`} />
        </div>
      </div></section>
    </>
  );
}
