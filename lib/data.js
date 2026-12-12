import { site } from "./site";

const C = site.address.city;      // Oldham
const R = site.address.region;    // Greater Manchester

const P4 = ["Tell us what you need", "Approve a design visual", "We produce your order", "Professional fitting"];
const ARTWORK = ["Do you design the artwork?", "Yes. Send your logo and ideas and we prepare a visual for your approval before anything is made. A vector logo (AI, EPS, SVG or PDF) gives the best result; if you only have a JPG or PNG we can redraw it."];

/**
 * group: "signs" | "vehicles"   hub: true = pillar page of that group
 * guides: related guide slugs   related: related service slugs
 */
export const services = [
  /* ================= SIGNS CLUSTER ================= */
  {
    slug: "signs-oldham", group: "signs", hub: true, short: "Business Signs",
    title: "Business Signs in Oldham",
    meta: `Custom business signs in ${C} and ${R}: shopfront, fascia, projecting, window and internal signs. Designed, made and fitted by a local sign maker.`,
    h1: `Business Signs in ${C}`,
    intro: `If you need a sign for your business in ${C}, we design, make and fit it. From a single fascia board to a full set of external and internal signs, we help local businesses across ${R} get noticed and look professional.`,
    highlights: ["Shopfront & fascia signs", "Window, wall and internal signs", "Designed, made and fitted locally"],
    sections: [
      ["What makes a good business sign", [
        `A business sign has one job: to make the right people notice you, understand what you do and walk in or call. The best business signs in ${C} are clear from a distance, readable in seconds and consistent with the rest of your branding.`,
        "That means a simple layout, strong contrast between text and background, and a size that suits how far away people will view it. We guide you on all three before anything is made.",
      ]],
      ["Choosing the right sign for your business", [
        "The right sign depends on where your business is and how customers find you. A shop on a busy high street needs a bold fascia and a projecting sign that can be seen along the pavement. A unit on an industrial estate needs clear name signage and directions. An office or clinic often needs tidy reception and door signs.",
        "Materials matter too. External signs have to cope with rain, wind and sun, so we recommend durable panels, vinyl and fixings suited to where the sign will live.",
      ]],
      ["Designed, made and fitted by one local team", [
        `Because we handle design, production and installation together, there is one point of contact and no hand-offs. We are based in ${C}, so surveys, fitting and any later changes are straightforward for businesses across ${R}.`,
      ]],
    ],
    options: [
      ["Fascia signs", "Flat or dimensional panels sized to your shopfront, built for British weather."],
      ["Shop front signs", "Complete shopfront signage packages. See our shop front signs page."],
      ["Projecting and hanging signs", "Visible from along the street, which matters most on busy roads."],
      ["Window graphics", "Cut vinyl, frosted and printed film for branding, privacy and offers."],
      ["Internal and reception signs", "Wall lettering and wayfinding that make the inside look as good as the outside."],
      ["Banners and A-boards", "Fast, affordable promotion for openings, sales and seasonal offers."],
    ],
    process: P4,
    faqs: [
      [`Who makes business signs in ${C}?`, `We do. ${site.name} is based in ${C} and designs, makes and fits signs for businesses across ${R}.`],
      ["Do I need permission for a new business sign?", "Sometimes. Illuminated, projecting or high-level signs, and signs on listed or conservation-area buildings, can need advertisement consent from the council. See our guide on shop front sign permission, and check with Oldham Council if you are unsure."],
      ["How long does a business sign take?", "Simple vinyl and banners can be quick. Fabricated fascia signs take longer. You get a clear timescale with your quote."],
      ARTWORK,
    ],
    related: ["shop-front-signs-oldham", "sign-and-graphics-oldham", "sign-makers-manchester"],
    guides: ["how-much-do-business-signs-cost", "shop-front-sign-permission-oldham", "how-to-choose-a-sign-maker-oldham"],
  },
  {
    slug: "shop-front-signs-oldham", group: "signs", parent: "signs-oldham", short: "Shop Front Signs",
    title: "Shop Front Signs in Oldham",
    meta: `Shop front signs in ${C}: fascia, projecting, window and door signage for shops, cafes, salons and takeaways. Designed, made and fitted locally.`,
    h1: `Shop Front Signs in ${C}`,
    intro: `Your shop front is your first impression. We design, make and fit complete shop front signs in ${C}: fascia boards, projecting signs, window graphics, door vinyl and opening-hours panels, all matched to your brand.`,
    highlights: ["Fascia, projecting and window signs", "Matching, consistent branding", "Fitted by our own team"],
    sections: [
      ["Shop front signage that brings people in", [
        `Passers-by decide in seconds whether to walk into a shop. A well-planned shop front sign in ${C} tells them what you sell, looks trustworthy and stands out from the units either side of you.`,
        "We look at the whole frontage as one design: the fascia at the top, a projecting sign for approaching foot traffic, window graphics at eye level and details such as opening times and social media on the door or glass.",
      ]],
      ["Who we make shop front signs for", [
        "Cafes, takeaways, delis, barbers and salons, convenience stores, estate agents, clinics, gyms and independent retailers all need signage that works day and night. We have made shopfront and opening-times signs for local food businesses and know what good looks like.",
      ]],
      ["Planning your shop front sign", [
        "Before we design, we check the size and position of your fascia, any shutters or fixings in the way, and whether lighting or planning consent could apply. If your building is listed or in a conservation area, tell us early because stricter rules may apply.",
      ]],
    ],
    options: [
      ["Fascia boards", "The main name sign above your door, sized and finished for your frontage."],
      ["Projecting signs", "Double-sided signs that catch the eye of people walking along the street."],
      ["Window graphics", "Logos, services, offers and privacy film on the glass."],
      ["Door and opening-times signs", "Clear hours, contact details and social media where customers look."],
      ["Shutter and side signs", "Branding for roller shutters and side walls so you stand out when closed."],
      ["Refresh and replacement", "Tired or outdated signs taken down and replaced with your current branding."],
    ],
    process: P4,
    faqs: [
      [`Can you make a shop front sign in ${C} to match my logo?`, "Yes. Send your logo and we match colours and fonts exactly."],
      ["Can you replace an old shop front sign?", "Yes. We remove the old sign, repair fixings where needed and fit the new one."],
      ["Do I need permission for a shop front sign?", "It depends on size, lighting and the building. Read our permission guide, then confirm with the council."],
      ["Can you do window graphics too?", "Yes. Matching window vinyl gives a complete, professional frontage."],
    ],
    related: ["signs-oldham", "sign-and-graphics-oldham", "sign-makers-manchester"],
    guides: ["shop-front-sign-permission-oldham", "how-much-do-business-signs-cost", "artwork-files-for-signs-and-graphics"],
  },
  {
    slug: "sign-makers-manchester", group: "signs", parent: "signs-oldham", short: "Sign Makers for Manchester",
    title: "Sign Makers for Manchester & Oldham",
    meta: `Sign makers serving Manchester and ${R}, based in ${C}. Business signs, shop front signs and vehicle graphics designed, made and fitted locally.`,
    h1: `Sign Makers Serving Manchester & ${C}`,
    intro: `We are a sign maker based in ${C} and we work with businesses across Manchester and ${R}. If you are looking for sign makers in Manchester who handle design, production and installation themselves, this is what we do.`,
    highlights: ["Based in Oldham, serving all Greater Manchester", "Design, make and fit in one place", "Signs and vehicle graphics"],
    sections: [
      ["A sign maker close to Manchester", [
        `Our workshop is in ${C}, a short distance from Manchester, Rochdale, Ashton-under-Lyne, Bury and Salford. We regularly travel to customers' premises for surveys and installation, so being outside the city centre does not slow things down.`,
      ]],
      ["What we make", [
        "Our work covers external and internal business signs, shop front signs, window graphics, banners, vehicle graphics for vans and cars, part wraps and graphics for plant machinery. If you need signs and graphics for several premises or vehicles, we keep the branding consistent across all of them.",
      ]],
      ["How working with us goes", [
        "You tell us what you need. We take measurements or check your vehicle, prepare a design visual for approval, produce your order and fit it. You get a written quote before work starts.",
      ]],
    ],
    options: [
      ["Business and shop front signs", "Fascia, projecting, window and internal signage."],
      ["Vehicle graphics", "Van and car graphics with your logo and contact details."],
      ["Part wraps", "Eye-catching coverage on key areas of a vehicle."],
      ["Plant machinery graphics", "Chevron and branding for excavators and site plant."],
    ],
    process: P4,
    faqs: [
      ["Do you cover Manchester city centre?", `Yes. We are ${C}-based and work across Manchester and the rest of ${R}.`],
      ["Do you travel to install?", "Yes. We survey and fit at your premises or vehicle location where it makes sense."],
      ["Can you handle several sites?", "Yes. We can keep colours, fonts and layouts consistent across every location."],
    ],
    related: ["signs-oldham", "shop-front-signs-oldham", "vehicle-graphics"],
    guides: ["how-to-choose-a-sign-maker-oldham", "how-much-do-business-signs-cost"],
  },
  {
    slug: "sign-and-graphics-oldham", group: "signs", parent: "signs-oldham", short: "Signs & Graphics",
    title: "Sign and Graphics Company in Oldham",
    meta: `One Oldham supplier for signs and graphics: business signs, shop fronts, window graphics, van and car graphics and part wraps, all matched to your brand.`,
    h1: `Sign and Graphics in ${C}`,
    intro: `Signs and graphics work best when they match. ${site.name} supplies business signs, window and wall graphics, vehicle graphics and part wraps in ${C} and ${R}, so your shop, van and car all say the same thing.`,
    highlights: ["Signs plus graphics from one supplier", "Consistent branding everywhere", "Local design, print and fitting"],
    sections: [
      ["Why use one company for signs and graphics", [
        "When your shop sign, window graphics and vehicle graphics come from different suppliers, colours and fonts rarely match. Using one sign and graphics company in Oldham keeps everything consistent and saves you coordinating several jobs.",
      ]],
      ["Graphics and signs we supply", [
        "Fascia and projecting signs, window and door graphics, wall graphics, banners and A-boards, van and car graphics, part wraps, and chevron and branding graphics for plant machinery.",
        "Every project starts with your logo and brand colours. We build the design around them rather than forcing a template.",
      ]],
      ["Your brand, repeated where it counts", [
        "Customers recognise a business by repeated, consistent exposure. A matching shop front and branded vehicle turns one purchase of signs and graphics into advertising that runs every day.",
      ]],
    ],
    options: [
      ["External signs", "Fascia, projecting and pole signs."],
      ["Internal signs and wall graphics", "Reception, wayfinding and feature walls."],
      ["Window and glass graphics", "Branding, offers, frosting and privacy."],
      ["Vehicle graphics", "Van and car graphics with your logo."],
      ["Part wraps", "Key areas of a vehicle wrapped in printed vinyl."],
      ["Banners and A-boards", "Flexible promotion for events and offers."],
    ],
    process: P4,
    faqs: [
      ["Can you match graphics to my existing signs?", "Yes. We match colours, fonts and layout so everything looks like one brand."],
      ["Can you brand my shop and van together?", "Yes. It is one of the most cost-effective ways to build recognition."],
      ARTWORK,
    ],
    related: ["signs-oldham", "vehicle-graphics", "part-wraps-oldham"],
    guides: ["artwork-files-for-signs-and-graphics", "how-much-do-business-signs-cost"],
  },

  /* ================= VEHICLES CLUSTER ================= */
  {
    slug: "vehicle-graphics", group: "vehicles", hub: true, short: "Vehicle Graphics",
    title: "Vehicle Graphics in Oldham",
    meta: `Vehicle graphics in ${C} and ${R}: van graphics, car signs, part wraps and plant machinery graphics. Advertise your business on every journey. Request a quote.`,
    h1: `Vehicle Graphics in ${C}`,
    intro: `Your vehicle is on the road every working day. Vehicle graphics put your logo, services and phone number in front of thousands of people without a monthly advertising bill. We design, print and fit vehicle graphics for vans, cars and plant across ${C} and ${R}.`,
    highlights: ["Vans, cars and plant", "Your logo and contact details", "Single vehicle or full fleet"],
    sections: [
      ["Why vehicle graphics work", [
        "A branded vehicle is a moving advertisement that works while you drive to jobs, park outside customers and sit in traffic. For trades and local services in particular, a van that clearly shows who you are and how to reach you generates enquiries and builds trust.",
      ]],
      ["Choosing between graphics and a part wrap", [
        "Cut vinyl lettering and printed graphics are the most economical way to brand a vehicle. A part wrap covers larger areas such as the rear, sides or roof in printed vinyl for more impact. We recommend the one that suits your budget and goals. Our guide to wrap types explains the options in more detail.",
      ]],
      ["Vehicles we brand", [
        "Panel vans, crew vans, pickups, cars and delivery vehicles, plus excavators and other site plant. Whether you run one vehicle or a whole fleet, we keep the layout consistent.",
      ]],
    ],
    options: [
      ["Van graphics", "Logos, services and contact details for commercial vans."],
      ["Car signs and graphics", "Car signs for businesses, taxis, delivery and personal branding."],
      ["Part wraps", "Printed coverage on key areas for greater impact."],
      ["Roof and bonnet graphics", "Detail that makes a plain vehicle stand out."],
      ["Plant machinery graphics", "Chevron markings and company logos for excavators."],
      ["Fleet branding", "Consistent livery across every vehicle."],
    ],
    process: ["Send vehicle make, model and logo", "Approve the visual", "We print or cut your graphics", "Professional fitting"],
    faqs: [
      ["What are vehicle graphics?", "Vehicle graphics are vinyl lettering, logos and printed panels applied to a vehicle to advertise a business. They cover less area than a full wrap and cost less."],
      ["Can you do my whole fleet?", "Yes. We standardise artwork and plan fitting so each vehicle is off the road for as short a time as possible."],
      ["Will graphics damage my paintwork?", "Quality vinyl on sound factory paint removes cleanly. Repainted or damaged paint is the risk, which is why we inspect before fitting."],
      ["How should I prepare my vehicle?", "Bring it in clean and dry with no loose paint. Our preparation guide has the details."],
    ],
    related: ["car-signs-oldham", "van-graphics-oldham", "part-wraps-oldham", "plant-machinery-graphics-oldham"],
    guides: ["vehicle-wrap-types-explained", "car-signs-vs-car-wraps", "how-to-prepare-vehicle-for-graphics", "vehicle-graphics-aftercare"],
  },
  {
    slug: "car-signs-oldham", group: "vehicles", parent: "vehicle-graphics", short: "Car Signs & Graphics",
    title: "Car Signs and Car Graphics in Oldham",
    meta: `Car signs and car graphics in ${C} and ${R}: logos, door signs, stripes and part wraps for business cars, delivery cars and taxis. Designed and fitted locally.`,
    h1: `Car Signs and Car Graphics in ${C}`,
    intro: `Car signs turn an ordinary car into a business advertisement. We design and fit car signs and car graphics in ${C} for delivery drivers, takeaways, taxis, tradespeople and small businesses across ${R}.`,
    highlights: ["Logos, door signs and stripes", "Delivery and business cars", "Part wraps for more impact"],
    sections: [
      ["What are car signs?", [
        "Car signs are graphics fitted to a car to promote a business: your name or logo, what you do and how to contact you. They range from simple door lettering to larger printed graphics and part wraps.",
      ]],
      ["Car signs for businesses in Oldham", [
        "We have produced car graphics for local food and delivery businesses, including full-colour designs that cover the sides and rear of a hatchback. Designs like these make a small car recognisable from a distance, which matters when customers are looking for the right delivery.",
        "Other popular uses include mobile mechanics and valeting, cleaners, estate agents, driving instructors and sales representatives who drive a company car.",
      ]],
      ["Car stripes and styling graphics", [
        "As well as business branding, we fit stripes and accent graphics to bonnets, roofs and boots for owners who want a distinctive look.",
      ]],
    ],
    options: [
      ["Door and side signs", "Cut vinyl names, logos and phone numbers."],
      ["Rear and window graphics", "Messages for the drivers behind you."],
      ["Printed part wraps", "Full-colour designs on the sides, rear or roof."],
      ["Delivery car graphics", "Bold, recognisable designs for takeaway and courier cars."],
      ["Stripes and accents", "Bonnet, roof and boot graphics."],
      ["Magnetic alternatives", "Removable options where permanent graphics are not suitable. Ask us what fits."],
    ],
    process: ["Tell us your car and logo", "Approve the visual", "We produce your graphics", "Fitting and handover"],
    faqs: [
      ["How much do car signs cost?", "It depends on size, number of colours and whether they are cut vinyl or printed. Send your car and logo and we give a written quote."],
      ["Will car signs damage my paint?", "Quality vinyl on original paint removes cleanly. We inspect the paint before fitting."],
      ["Can you do a car sign for a leased or company car?", "Yes. Tell us it is leased so we choose materials that remove cleanly at the end of the term."],
      ["Do you do car wrapping?", "We specialise in car graphics and part wraps. See our car wrapping page for how that works."],
    ],
    related: ["part-wraps-oldham", "car-wrapping-oldham", "roof-wrapping-oldham"],
    guides: ["car-signs-vs-car-wraps", "how-to-prepare-vehicle-for-graphics", "vehicle-graphics-aftercare"],
  },
  {
    slug: "van-graphics-oldham", group: "vehicles", parent: "vehicle-graphics", short: "Van Graphics",
    title: "Van Graphics and Van Signs in Oldham",
    meta: `Van graphics and van signs in ${C} and ${R}: logos, rear doors, bonnet and window graphics for tradespeople and fleets. Designed, printed and fitted locally.`,
    h1: `Van Graphics in ${C}`,
    intro: `A branded van is one of the cheapest forms of advertising you can buy. We design, print and fit van graphics in ${C} and across ${R}: logos, services, phone numbers, QR codes and social media, placed where people actually look.`,
    highlights: ["Trades, repairs and services", "Rear doors, sides and bonnet", "Single van or fleet"],
    sections: [
      ["What to put on a van", [
        "The most effective van graphics are simple: your name or logo large, a short line saying what you do, and a phone number or website that can be read from a few metres away. Too much information makes everything harder to read.",
        "We place the key information on the rear doors and sides, because that is what other drivers and parked customers see.",
      ]],
      ["Van graphics we have made", [
        "Our recent work includes full-colour graphics for a mobile repair business, logo and contact details for paving and civils contractors, a flooring company with a QR code and services list on the rear, an interiors and build company, and bonnet and windscreen graphics for a roofing business.",
      ]],
      ["Single van or whole fleet", [
        "For fleets we agree one layout and apply it to every vehicle so your brand looks established and organised. We plan fitting around your working schedule.",
      ]],
    ],
    options: [
      ["Rear door graphics", "Logo, contact details, services and social icons."],
      ["Side panel graphics", "Large name and logo for maximum visibility."],
      ["Bonnet graphics", "Branding that faces oncoming traffic."],
      ["Windscreen and window graphics", "Phone number and website along the screen header and rear windows."],
      ["QR codes", "Send customers straight to your website or reviews."],
      ["Part wraps", "Printed designs covering key van panels."],
    ],
    process: ["Send van model and logo", "Approve the visual", "We print or cut your graphics", "Professional fitting"],
    faqs: [
      ["How long does it take to fit van graphics?", "Simple lettering is quick; larger printed graphics take longer. We confirm the time when we quote."],
      ["Can you do a QR code on my van?", "Yes. Make sure the QR code is large enough and links to a mobile-friendly page."],
      ["Do you do vans of every size?", "Yes: small vans, panel vans, crew vans and pickups."],
    ],
    related: ["vehicle-graphics", "part-wraps-oldham", "plant-machinery-graphics-oldham"],
    guides: ["how-to-prepare-vehicle-for-graphics", "vehicle-graphics-aftercare", "artwork-files-for-signs-and-graphics"],
  },
  {
    slug: "plant-machinery-graphics-oldham", group: "vehicles", parent: "vehicle-graphics", short: "Plant & Machinery Graphics",
    title: "Plant & Excavator Graphics in Oldham",
    meta: `Chevron safety graphics and company branding for excavators and site plant in ${C} and ${R}. Durable vinyl graphics designed, printed and fitted locally.`,
    h1: `Plant Machinery and Excavator Graphics in ${C}`,
    intro: `Site plant needs graphics that are tough, visible and on-brand. We design, print and fit chevron safety markings and company logos for excavators and other plant machinery in ${C} and across ${R}.`,
    highlights: ["Chevron safety graphics", "Company logos and decals", "Durable vinyl for site conditions"],
    sections: [
      ["Why brand your plant", [
        "Branded plant tells clients and passers-by who is working on site, makes machines easy to identify and shows you take care of your equipment. Chevron markings on the rear of a machine also make it more conspicuous to people nearby.",
      ]],
      ["What we have done", [
        "We have fitted black and white chevron graphics with company logos to the counterweights and rear panels of excavators, and branded decals to excavator arms, for a paving and civils contractor.",
      ]],
      ["Built for site conditions", [
        "Plant graphics face mud, vibration and cleaning. We use durable films and plan panel layouts around vents, hatches and handles so everything is fitted neatly. Surface cleanliness matters, so we prepare the area before fitting.",
      ]],
    ],
    options: [
      ["Chevron markings", "High-contrast rear graphics for visibility."],
      ["Company logos", "Your name on counterweights, doors and panels."],
      ["Boom and arm decals", "Branding and model identification on moving parts."],
      ["Fleet consistency", "Matching graphics across machines."],
      ["Replacement graphics", "Worn or damaged markings replaced."],
    ],
    process: ["Machine make, model and logo", "Approve the layout", "We produce the graphics", "Fitting on site or at our workshop"],
    faqs: [
      ["Do you fit graphics on site?", "Where practical, yes. Otherwise bring the machine to us. Tell us when you ask for a quote."],
      ["Are chevron graphics a legal requirement?", "Requirements depend on the machine and use. Check your own regulations and site rules; we make the graphics to your specification."],
      ["Will the graphics last on site?", "We choose durable films suited to outdoor and site use and explain aftercare."],
    ],
    related: ["vehicle-graphics", "van-graphics-oldham"],
    guides: ["vehicle-graphics-aftercare", "artwork-files-for-signs-and-graphics"],
  },
  {
    slug: "part-wraps-oldham", group: "vehicles", parent: "vehicle-graphics", short: "Part Wraps",
    title: "Part Wraps in Oldham for Vans and Cars",
    meta: `Part wraps in ${C} and ${R}: printed vinyl on the rear, sides, roof or bonnet of your van or car. More impact than lettering at a lower cost than a full wrap.`,
    h1: `Part Wraps in ${C}`,
    intro: `A part wrap covers the areas that matter most on your van or car, such as the rear, sides, bonnet or roof, in printed vinyl. It gives you far more impact than lettering without the cost of covering the whole vehicle. We design, print and fit part wraps across ${C} and ${R}.`,
    highlights: ["Printed full-colour designs", "Better value than a full wrap", "Designed around your vehicle"],
    sections: [
      ["What is a part wrap?", [
        "A part wrap (also called a partial wrap) covers selected panels of a vehicle with printed or coloured vinyl, leaving the rest of the paintwork visible. Because the existing paint becomes part of the design, material costs and fitting time are lower than for a full wrap.",
      ]],
      ["Why choose a part wrap", [
        "Part wraps are popular with businesses that want a professional, eye-catching vehicle on a sensible budget. A well-designed rear and side wrap can look as striking as a full wrap, particularly on a white or light-coloured van.",
      ]],
      ["How we design part wraps", [
        "We design around the shape of the vehicle: window lines, door gaps, handles and body creases. Good part wrap design uses those features to frame the artwork, so the finished vehicle looks planned rather than stuck on.",
      ]],
    ],
    options: [
      ["Rear and side wraps", "The panels most people see."],
      ["Roof wraps", "Colour or graphics on the roof. See our roof wrapping page."],
      ["Bonnet wraps", "Stripes, logos or full-colour designs on the bonnet."],
      ["Printed designs", "Photographic or detailed artwork printed at high resolution."],
      ["Colour accents", "Stripes and panels in brand colours."],
      ["Fleet part wraps", "A consistent look on every vehicle."],
    ],
    process: ["Vehicle details and goals", "Design and approval", "Print and finishing", "Fitting and handover"],
    faqs: [
      ["What is the difference between a part wrap and a full wrap?", "A part wrap covers some panels and leaves the paint visible; a full wrap covers the whole vehicle. Part wraps cost less and take less time."],
      ["Can you part wrap a car as well as a van?", "Yes. See our car signs and car wrapping pages."],
      ["How long does a part wrap last?", "It depends on the film, the vehicle's use and how it is cared for. We explain aftercare when we hand it back."],
      ARTWORK,
    ],
    related: ["car-wrapping-oldham", "roof-wrapping-oldham", "van-graphics-oldham"],
    guides: ["vehicle-wrap-types-explained", "car-signs-vs-car-wraps", "vehicle-graphics-aftercare"],
  },
  {
    slug: "car-wrapping-oldham", group: "vehicles", parent: "part-wraps-oldham", short: "Car Wrapping",
    title: "Car Wrapping in Oldham: Part Wraps",
    meta: `Car wrapping in ${C} focused on part wraps and car graphics: roof, bonnet, boot and side panels in printed or coloured vinyl. Designed and fitted locally.`,
    h1: `Car Wrapping in ${C}`,
    intro: `Thinking about car wrapping in ${C}? We specialise in part wraps and car graphics: coloured or printed vinyl on selected panels such as the roof, bonnet, boot or sides. It changes the look of your car or promotes your business without covering every panel.`,
    highlights: ["Part wraps on selected panels", "Business or styling designs", "Designed and fitted locally"],
    sections: [
      ["Our approach to car wrapping", [
        "Our focus is part wraps and graphics rather than complete colour changes. That means you choose which panels to cover and keep the rest of your paintwork, which suits business cars, delivery cars and owners who want a distinctive but cost-sensible result.",
        "If you are after something not covered here, such as a complete colour change, ask us before you book so we can tell you honestly whether it is something we do.",
      ]],
      ["Popular car wrap areas", [
        "Roof wraps in gloss or matt black, bonnet and boot stripes, side graphics, mirror caps and accent panels are the most requested. For business cars, side and rear panels carry your logo and phone number.",
      ]],
      ["What to expect", [
        "We confirm which panels you want covered, show you a visual, then print or cut the vinyl and fit it carefully around edges and curves. We also explain how to care for the wrap afterwards.",
      ]],
    ],
    options: [
      ["Roof wraps", "A contrasting roof gives a car a sportier look."],
      ["Bonnet and boot wraps", "Stripes, logos and solid colours."],
      ["Side panel graphics", "Business branding or styling lines."],
      ["Mirror and trim accents", "Small details that finish the look."],
      ["Delivery and business car wraps", "Branded designs for takeaway and service cars."],
    ],
    process: ["Choose panels and style", "Approve the visual", "We produce the vinyl", "Fitting and aftercare advice"],
    faqs: [
      ["Do you offer car wrapping in Oldham?", "Yes, as part wraps and car graphics on selected panels. We will tell you honestly if what you want falls outside that."],
      ["Does wrapping protect my paint?", "Vinyl can shield covered panels from light scratches and sun fade, but it is not a substitute for paint protection film. Ask us if that is what you need."],
      ["Can a wrap be removed?", "Yes. Vinyl on original paint removes cleanly, usually with gentle heat."],
    ],
    related: ["roof-wrapping-oldham", "part-wraps-oldham", "car-signs-oldham"],
    guides: ["car-signs-vs-car-wraps", "vehicle-wrap-types-explained", "vehicle-graphics-aftercare"],
  },
  {
    slug: "roof-wrapping-oldham", group: "vehicles", parent: "part-wraps-oldham", short: "Roof Wrapping",
    title: "Car Roof Wrapping in Oldham",
    meta: `Roof wrapping in ${C} and ${R}: gloss black, matt or coloured vinyl roof wraps for cars and vans, fitted neatly around rails, aerials and sunroofs.`,
    h1: `Roof Wrapping in ${C}`,
    intro: `A roof wrap is one of the simplest ways to change how a car looks. We fit roof wraps in ${C} and across ${R} as part of our part-wrap service, in gloss black, matt and other finishes.`,
    highlights: ["Gloss, matt and coloured finishes", "Neat edges and fitting", "Part of our part wrap service"],
    sections: [
      ["Why wrap a roof?", [
        "A contrasting roof gives a car a two-tone, sportier appearance for a fraction of the cost of a respray. On work vehicles, a wrapped roof can also carry branding that is visible from taller vehicles and upper floors.",
      ]],
      ["Roof wrapping done properly", [
        "Roofs are large, flat and exposed, so the film has to be fitted without creases and sealed neatly at the edges. We take care around roof rails, aerials, sunroofs and drip rails, and we explain what to avoid afterwards.",
      ]],
      ["Roof wraps for vans and business vehicles", [
        "A branded roof is useful for vehicles that park near taller buildings. We can also combine a roof wrap with side and rear graphics for a complete part wrap.",
      ]],
    ],
    options: [
      ["Gloss black roofs", "Panoramic-look effect on light-coloured cars."],
      ["Matt and satin finishes", "A subtle modern look."],
      ["Colour roofs", "Brand colours or contrast tones."],
      ["Roof graphics", "Logos and patterns for business vehicles."],
      ["Combined part wraps", "Roof plus bonnet, boot or side panels."],
    ],
    process: ["Tell us your car and finish", "Approve the look", "We produce the film", "Careful fitting"],
    faqs: [
      ["Do you do roof wrapping in Oldham?", "Yes. Roof wraps are part of our part wrap service."],
      ["Can you wrap a roof with a sunroof?", "In many cases yes. Tell us which car and we will advise."],
      ["Is a roof wrap removable?", "Yes. Vinyl on original paint can be removed later."],
    ],
    related: ["part-wraps-oldham", "car-wrapping-oldham", "car-signs-oldham"],
    guides: ["vehicle-wrap-types-explained", "how-to-prepare-vehicle-for-graphics", "vehicle-graphics-aftercare"],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
export const hubs = services.filter((s) => s.hub);
export const byGroup = (g) => services.filter((s) => s.group === g);
const ancestors = (s) => (s.parent ? [...ancestors(getService(s.parent)), getService(s.parent)] : []);
export const crumbsFor = (s) => [["Home", "/"], ...ancestors(s).map((x) => [x.short, `/${x.slug}/`]), [s.short, `/${s.slug}/`]];

export const areas = [
  "Oldham", "Royton", "Shaw", "Chadderton", "Failsworth", "Saddleworth", "Lees", "Hollinwood",
  "Ashton-under-Lyne", "Rochdale", "Middleton", "Manchester", "Stockport", "Bolton", "Bury", "Salford",
].map((n) => ({ slug: n.toLowerCase().replace(/[^a-z]+/g, "-"), name: n }));

export const homeFaqs = [
  [`Who makes business signs and vehicle graphics in ${C}?`, `${site.name} is based in ${C} and designs, makes and fits business signs, shop front signs, van and car graphics and part wraps across ${R}.`],
  ["What services do you offer?", "Business signs, shop front signs, window graphics, van graphics, car signs, part wraps, roof wrapping and chevron graphics for plant machinery."],
  ["Which areas do you cover?", `We are based in ${C} and work across ${R} and the wider North West of England.`],
  ["What artwork files do you need?", "A vector logo (AI, EPS, SVG or PDF) is ideal. If you only have a JPG or PNG we can redraw it."],
  ["How do I get a price?", "Use the quote form or message us on WhatsApp with your vehicle or premises and what you want. We reply with a written quote."],
  ["Do you offer aftercare advice?", "Yes. We explain how to wash and care for your graphics and signs when we hand them over."],
];

export const industries = ["Trades & builders", "Delivery & takeaways", "Shops & hospitality", "Garages & mobile repairs", "Civils & plant hire", "Offices & clinics"];
