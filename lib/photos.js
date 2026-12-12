import { site } from "./site";
const g = site.gallery;
const veh = (x) => ["van", "car", "plant"].includes(x.cat);
const rules = {
  "signs-oldham": (x) => x.cat === "sign",
  "shop-front-signs-oldham": (x) => x.cat === "sign",
  "sign-and-graphics-oldham": (x) => x.cat === "sign" || x.cat === "van",
  "sign-makers-manchester": (x) => x.cat === "sign" || x.cat === "van",
  "vehicle-graphics": veh,
  "car-signs-oldham": (x) => x.cat === "car" && x.svc === "vehicle-graphics",
  "van-graphics-oldham": (x) => x.cat === "van",
  "plant-machinery-graphics-oldham": (x) => x.cat === "plant",
  "part-wraps-oldham": (x) => x.svc === "part-wraps-oldham" || x.cat === "van",
  "car-wrapping-oldham": (x) => x.svc === "part-wraps-oldham",
  "roof-wrapping-oldham": (x) => x.svc === "part-wraps-oldham",
};
export function photosFor(slug) {
  const list = g.filter(rules[slug] || (() => false));
  const hero = list.find((x) => x.w > x.h) || list[0];
  return { hero, more: list.filter((x) => x !== hero).slice(0, 6) };
}
export const bySlug = (s) => g.find((x) => x.slug === s);
