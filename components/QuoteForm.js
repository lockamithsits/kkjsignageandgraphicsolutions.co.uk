"use client";
import { useState } from "react";
import { site } from "@/lib/site";
const TYPES = ["Business or shop front sign", "Van graphics", "Car signs or graphics", "Part wrap", "Plant machinery graphics", "Something else"];

// No backend needed: opens the visitor's email app or WhatsApp with the enquiry pre-filled.
export default function QuoteForm() {
  const [f, setF] = useState({ name: "", email: "", type: TYPES[0], details: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const body = () =>
    `Name: ${f.name}\nEmail: ${f.email}\nProject: ${f.type}\n\n${f.details}`;
  const mail = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Quote request: " + f.type)}&body=${encodeURIComponent(body())}`;
  };
  const wa = () => window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body())}`, "_blank", "noopener");
  return (
    <form className="form" onSubmit={mail} id="quote">
      <h2>Request a free quote</h2>
      <label>Name<input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
      <label>Email<input required type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
      <label>What do you need?
        <select value={f.type} onChange={set("type")}>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Details (vehicle, size, deadline)
        <textarea required rows={4} value={f.details} onChange={set("details")} />
      </label>
      <div className="row">
        <button className="btn" type="submit">Send by email</button>
        <button className="btn btn-ghost-dark" type="button" onClick={wa}>Send on WhatsApp</button>
      </div>
      <p className="muted small">This opens your email or WhatsApp app. We do not store anything on this site.</p>
    </form>
  );
}
