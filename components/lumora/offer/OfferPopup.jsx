"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import O from "./config";
import OfferLeadForm from "./OfferLeadForm";

const P = O.popupCopy;

/* Offer popup (design: "Offer popup"). Opens after N seconds and on exit intent
   (desktop mouse-out / mobile back button), once per session, never after a lead. */
export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  const close = useCallback(() => {
    openRef.current = false;
    setOpen(false);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    if (O.popup.enabled === false) return;
    const mem = {};
    const ss = {
      get: (k) => { try { return sessionStorage.getItem(k) || mem[k] || null; } catch (_) { return mem[k] || null; } },
      set: (k) => { mem[k] = "1"; try { sessionStorage.setItem(k, "1"); } catch (_) {} },
    };
    const show = (key) => {
      if (window.__leadDone || ss.get("lead_done") || ss.get(key) || openRef.current) return;
      ss.set(key);
      openRef.current = true;
      setOpen(true);
      document.body.style.overflow = "hidden";
    };

    const timer = setTimeout(() => show("offer_pop_timer"), (O.popup.delaySeconds ?? 20) * 1000);
    const t0 = Date.now();
    const exit = () => { if (Date.now() - t0 >= 5000) show("offer_pop_exit"); };

    const onMouseLeave = (e) => { if (e.clientY <= 0) exit(); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const onPop = () => { if (!ss.get("offer_pop_exit") && !ss.get("lead_done")) { exit(); history.pushState(history.state, ""); } };
    let closeTimer;
    const onLead = () => { closeTimer = setTimeout(close, 2200); };

    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    addEventListener("keydown", onKey);
    addEventListener("lead:done", onLead);
    try { history.pushState(history.state, ""); addEventListener("popstate", onPop); } catch (_) {}

    return () => {
      clearTimeout(timer);
      clearTimeout(closeTimer);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      removeEventListener("keydown", onKey);
      removeEventListener("lead:done", onLead);
      removeEventListener("popstate", onPop);
    };
  }, [close]);

  if (O.popup.enabled === false) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-popup-title"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      className={`fixed inset-0 z-[100] bg-[rgba(7,7,8,.72)] items-center justify-center p-4 ${open ? "flex animate-fade" : "hidden"}`}
    >
      <div className="w-full max-w-[420px] max-h-[92vh] overflow-auto box-border bg-white border-2 border-[#e8b93c] rounded-[24px] text-[#17181c] animate-pop">
        <div className="relative bg-[radial-gradient(circle_at_50%_0%,#3a2e10,#0b0b0d_75%)] text-white text-center pt-[30px] px-6 pb-6">
          <button type="button" aria-label="Close" onClick={close} className="absolute top-2 right-2 w-11 h-11 border-0 bg-transparent text-white text-[24px] leading-none cursor-pointer hover:text-[#f6d77a]">×</button>
          <div className="text-[12px] font-extrabold tracking-[.16em] text-[#f6d77a]">{P.eyebrow}</div>
          <h2 id="offer-popup-title" className="mt-3 mb-1.5 font-head text-[30px] leading-[1.25]">{P.title}</h2>
          <div className="text-[16px] text-[#c9ccd3]"><span className="line-through">{P.old}</span> · <strong className="text-[#f6d77a]">{P.now}</strong></div>
        </div>
        <OfferLeadForm id="offer-form-popup" className="p-6" gap="gap-[14px]" button={P.button} footnote={P.note} />
      </div>
    </div>
  );
}
