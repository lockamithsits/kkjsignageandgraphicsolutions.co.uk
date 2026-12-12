import { site } from "./site";

const C = site.address.city;

export const services = [
  {
    slug: "signs-oldham",
    short: "Shop & Business Signs",
    title: `Business & Shopfront Signs in ${C}`,
    meta: `Custom shopfront, fascia and business signs in ${C} and Greater Manchester. Design, manufacture and installation by a local workshop. Free quote.`,
    h1: `Shopfront & Business Signs in ${C}`,
    intro: `A good sign is the cheapest advertising you will ever buy: it works every hour you are open and every hour you are not. We design, make and fit external and internal signs for businesses across ${C} and Greater Manchester.`,
    highlights: ["Fascia & projecting signs", "Window & door graphics", "Fitted by our own team"],
    options: [
      ["Fascia signs", "Flat or dimensional panels sized to your shopfront and built to survive British weather."],
      ["Projecting & hanging signs", "Visible from along the street, which matters on busy high streets."],
      ["Window graphics", "Cut vinyl, frosted and printed film for branding, privacy and promotions."],
      ["Internal & reception signs", "Wall lettering and wayfinding that make the inside look as good as the outside."],
      ["Banners & A-boards", "Quick, affordable ways to promote an opening, sale or seasonal offer."],
      ["Wall wraps", "Large printed graphics that turn a blank wall into a feature."],
    ],
    process: ["Tell us what you need", "We create a visual for approval", "We produce at our workshop", "We install and check"],
    faqs: [
      ["Do I need permission for a new shop sign?", "Often yes for illuminated, projecting or listed-building signs. Contact your local council's planning team; we can supply the dimensions and drawings they ask for."],
      ["How long does a sign take?", "Simple vinyl and banners can be quick. Fabricated fascia signs take longer. We give you a firm timescale with your quote."],
      ["Can you match my existing branding?", "Yes. Send your logo, ideally as a vector file (AI, EPS or PDF), and we match colours and fonts."],
    ],
    related: ["vehicle-graphics", "vehicle-wraps"],
  },
  {
    slug: "vehicle-graphics",
    short: "Vehicle Graphics",
    title: `Van & Vehicle Graphics in ${C}`,
    meta: `Van lettering and vehicle graphics in ${C} and Greater Manchester. Cost-effective branding for one van or a whole fleet. Free quote.`,
    h1: `Vehicle Graphics & Van Lettering in ${C}`,
    intro: `Your vehicle is on the road all day. Cut vinyl lettering and printed graphics turn every journey into advertising, without the cost of a full wrap.`,
    highlights: ["Cut vinyl lettering", "Logos & contact details", "Single van or full fleet"],
    options: [
      ["Cut vinyl lettering", "Clean, durable lettering for names, numbers and services."],
      ["Printed door panels", "Full-colour logos and photos on specific areas of the vehicle."],
      ["Rear & window graphics", "High-visibility messages where following drivers will see them."],
      ["Fleet consistency", "Matching layouts across every vehicle so your brand looks established."],
      ["Reflective & safety markings", "Hi-vis and chevron options where your vehicles need them."],
      ["Removal & updates", "Old graphics taken off cleanly and replaced with your new details."],
    ],
    process: ["Send vehicle make, model and logo", "Approve the visual", "We print or cut your graphics", "Professional fitting"],
    faqs: [
      ["Graphics or a wrap: which is better?", "Graphics suit tighter budgets and simple messages. A wrap gives full-coverage impact. We will tell you honestly which fits your goals."],
      ["Will graphics damage my paintwork?", "Quality vinyl applied to sound factory paint removes cleanly. Poor or repainted surfaces are the risk, and we check before fitting."],
      ["Can you do my whole fleet?", "Yes. We can standardise artwork and schedule fitting to keep vehicles off the road for as little time as possible."],
    ],
    related: ["vehicle-wraps", "signs-oldham"],
  },
  {
    slug: "vehicle-wraps",
    short: "Part Vehicle Wraps",
    title: `Part Vehicle Wraps in ${C}`,
    meta: `Part wraps for vans and cars in ${C} and Greater Manchester. Eye-catching branding at a fraction of the cost of a full wrap. Free quote.`,
    h1: `Part Vehicle Wraps in ${C}`,
    intro: `A part wrap covers the areas that matter most, such as the rear doors, sides or bonnet, so your van or car stands out without the cost of a full wrap. We design, print and fit them for businesses across ${C} and Greater Manchester.`,
    highlights: ["Designed around your vehicle", "Better value than a full wrap", "Printed and fitted locally"],
    options: [
      ["Rear and side panels", "High-impact coverage where other drivers and pedestrians look most."],
      ["Bonnet and roof graphics", "Eye-catching details that lift a plain vehicle."],
      ["Printed full-colour designs", "Logos, photography and detailed artwork printed at high resolution."],
      ["Colour accents and stripes", "Subtle part wraps that match your brand colours."],
      ["Fleet consistency", "Matching layouts across every van or car you run."],
      ["Updating old graphics", "Old vinyl removed and replaced with your current branding."],
    ],
    process: ["Vehicle details and logo", "Design and approval", "Print and finishing", "Fitting and handover"],
    faqs: [
      ["What is a part wrap?", "A part wrap covers selected areas of a vehicle instead of every panel. It costs less than a full wrap and still carries your brand clearly."],
      ["Do you design the artwork?", "Yes. Send your logo and ideas and we prepare a visual for your approval before anything is printed."],
      ["How should I prepare my vehicle?", "Bring it in clean and free of loose or flaking paint. We check the surface before fitting."],
      ["Can you do several vehicles?", "Yes. We can match the design across your fleet and plan the fitting around your work."],
    ],
    related: ["vehicle-graphics", "signs-oldham"],
  },
];

export const areas = [
  "Oldham", "Royton", "Shaw", "Chadderton", "Failsworth", "Saddleworth", "Lees", "Hollinwood",
  "Ashton-under-Lyne", "Rochdale", "Middleton", "Manchester", "Stockport", "Bolton", "Bury", "Salford",
].map((n) => ({
  slug: n.toLowerCase().replace(/[^a-z]+/g, "-"),
  name: n,
}));

export const homeFaqs = [
  ["What do you supply?", "Vehicle and car graphics, van logos, part wraps and all types of signs, designed, made and fitted."],
  ["Which areas do you cover?", `We are based in ${C} and work across Greater Manchester and the wider North West of England.`],
  ["What artwork files do you need?", "A vector logo (AI, EPS, SVG or PDF) is ideal. If you only have a JPG or PNG, we can redraw it."],
  ["How long does a job take?", "It depends on the product and our schedule. You get a clear timescale with your quote."],
  ["How do I get a price?", "Use the quote form or message us on WhatsApp with your vehicle or premises and what you want. We reply with a written quote."],
  ["Do you offer aftercare?", "Yes. We explain how to wash and care for your graphics when you collect your vehicle."],
];

export const industries = ["Trades & builders", "Delivery & logistics", "Shops & hospitality", "Offices & clinics", "Schools & clubs", "Events & promotions"];
export const getService = (slug) => services.find((s) => s.slug === slug);
