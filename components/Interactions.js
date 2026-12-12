"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Scroll-reveal for cards/steps/figures + back-to-top button. Content stays visible without JS.
export default function Interactions() {
  const path = usePathname();
  const [top, setTop] = useState(false);
  useEffect(() => {
    document.documentElement.classList.add("js");
    const els = document.querySelectorAll(".card, .steps li, main figure, .faq details, .chips li");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => { if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("rv"); io.observe(el); } });
    return () => io.disconnect();
  }, [path]);
  useEffect(() => {
    const f = () => setTop(window.scrollY > 600);
    window.addEventListener("scroll", f, { passive: true }); f();
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <button className={`totop ${top ? "show" : ""}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>;
}
