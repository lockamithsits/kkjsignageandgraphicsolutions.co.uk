import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Interactions from "@/components/Interactions";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { localBusinessLd, websiteLd, abs } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Sign & Graphics Company in ${site.address.city} | ${site.name}`, template: `%s | ${site.titleBrand}` },
  description: `Business signs, shop front signs, car signs, van graphics and part wraps in ${site.address.city} and ${site.address.region}. Designed, printed and fitted locally.`,
  alternates: { canonical: abs("/") },
  robots: { index: true, follow: true },
  openGraph: { images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} van graphics in Oldham` }] },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }] },
  manifest: "/site.webmanifest",
  verification: { google: "phMxg3ZDLlrp8zdYLkBx2UL_xBfJnPKs-bFbLfl29Ek" },
};
export const viewport = { themeColor: "#0b0b0d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-M2JZPVX6');` }} />
      </head>
      <body>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M2JZPVX6" height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="gtm" /></noscript>
        <JsonLd data={localBusinessLd()} />
        <JsonLd data={websiteLd()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Interactions />
        <div className="sticky-call">
          <a className="btn" href={`tel:${site.phoneTel}`}>Call</a>
          <a className="btn btn-ghost" href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a>
        </div>
      </body>
    </html>
  );
}
