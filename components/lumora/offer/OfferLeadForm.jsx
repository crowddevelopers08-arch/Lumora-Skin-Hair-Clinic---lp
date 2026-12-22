"use client";

import { useState } from "react";
import O from "./config";

/* Offer-styled lead form. Submits like components/lumora/LeadForm.jsx:
   POST to /api/leads with formName "Lumora Offer Leads", which sends it to
   TeleCRM and the "Lumora Offer Leads" sheet tab; fires pixel/gtag, then
   redirects to the thank-you page. */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
const FIELD =
  "h-[52px] w-full box-border border border-[#c9ccd3] rounded-[12px] px-4 text-[15px] font-[inherit] text-[#17181c] bg-white placeholder:text-[#6c6f78] focus:outline-2 focus:outline-[#e8b93c] focus:border-transparent";

export default function OfferLeadForm({ id, title, note, button, footnote, gap = "gap-3", className = "" }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ text: "", color: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f));
    if (d.company) return; // honeypot
    if (!d.name?.trim() || !/^[6-9]\d{9}$/.test(d.phone || "") || !d.concern) {
      setMsg({ color: "#b91c1c", text: "Please enter your name, a valid 10-digit mobile number and concern." });
      return;
    }
    const p = new URLSearchParams(location.search);
    const utm = {};
    UTM_KEYS.forEach((k) => { if (p.get(k)) utm[k] = p.get(k); });

    const lead = {
      name: d.name.trim(),
      phone: d.phone,
      area: d.concern,
      city: "",
      message: "",
      branch: O.clinic.name,
      source: utm.utm_source || "direct",
      medium: utm.utm_medium || "",
      campaign: utm.utm_campaign || "",
      term: utm.utm_term || "",
      content: utm.utm_content || "",
      gclid: utm.gclid || "",
      fbclid: utm.fbclid || "",
      formId: id || "",
      pageUrl: location.href,
      formName: O.tracking.formName,
    };

    setBusy(true);
    try {
      const res = await fetch(O.tracking.leadsEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      try { window.fbq && window.fbq("track", O.tracking.metaPixelEvent); } catch (_) {}
      try { window.gtag && window.gtag("event", "generate_lead"); } catch (_) {}
      setMsg({ color: "#15803d", text: "Thank you! Our team will call you shortly." });
      window.__leadDone = 1;
      try { sessionStorage.setItem("lead_done", "1"); } catch (_) {}
      window.dispatchEvent(new Event("lead:done"));
      f.reset();
      if (O.tracking.thankYouUrl) { setTimeout(() => { location.href = O.tracking.thankYouUrl; }, 400); return; }
    } catch (err) {
      setMsg({ color: "#b91c1c", text: `Something went wrong. Please call us on ${O.clinic.phoneDisplay}.` });
    }
    setBusy(false);
  }

  return (
    <form id={id} noValidate onSubmit={handleSubmit} className={`m-0 flex flex-col ${gap} ${className}`}>
      {title && <h2 className="m-0 font-head text-[23px] font-bold leading-[1.25] text-[#17181c]">{title}</h2>}
      {note && <p className="m-0 mb-1 text-[14px] text-[#54575f]">{note}</p>}
      <input className="absolute -left-[9999px]" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <input className={FIELD} name="name" aria-label="Full name" placeholder="Full Name *" required autoComplete="name" />
      <input className={FIELD} name="phone" aria-label="Mobile number" type="tel" inputMode="numeric" placeholder="Mobile Number *" required pattern="[6-9][0-9]{9}" maxLength={10} autoComplete="tel-national" />
      <select className={`${FIELD} px-3 cursor-pointer`} name="concern" aria-label="Your concern" required defaultValue="">
        <option value="">{O.concernLabel} *</option>
        {O.concerns.map((c) => <option key={c}>{c}</option>)}
      </select>
      <button
        type="submit"
        disabled={busy}
        className="h-[56px] border-0 rounded-full bg-[linear-gradient(90deg,#e8b93c,#f6d77a)] text-[#0b0b0d] text-[16px] font-extrabold font-[inherit] cursor-pointer [transition:filter_.2s] hover:brightness-105 disabled:cursor-default disabled:opacity-70"
      >
        {busy ? "Submitting…" : button}
      </button>
      {footnote && <p className="m-0 text-[12px] leading-[1.5] text-[#54575f] text-center">{footnote}</p>}
      {msg.text && <p className="m-0 text-[14px] font-semibold text-center" role="status" style={{ color: msg.color }}>{msg.text}</p>}
    </form>
  );
}
