import O from "./config";
import { Phone, CalendarCheck, WhatsAppIcon } from "../icons";

const LINK = "py-[14px] px-1.5 flex items-center justify-center gap-1.5 font-bold text-[14px] no-underline";
const ICON = "w-[18px] h-[18px]";

/* mobile-only bottom bar (the layout already reserves 70px for it below lg) */
export default function OfferStickyBar({ base = "" }) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[60] grid grid-cols-3 bg-[#0b0b0d] border-t border-[#3a321c] shadow-[0_-6px_20px_rgba(0,0,0,.25)]">
      <a className={`${LINK} text-[#f6d77a] hover:text-[#f6d77a]`} href={`tel:${O.clinic.phone}`} data-call>
        <Phone className={ICON} aria-hidden="true" />{O.stickyBar.call}
      </a>
      <a className={`${LINK} text-[#4ade80] hover:text-[#4ade80]`} href={`https://wa.me/${O.clinic.whatsapp}?text=${encodeURIComponent(O.clinic.whatsappMsg)}`} target="_blank" rel="noopener">
        <WhatsAppIcon className={ICON} />{O.stickyBar.whatsapp}
      </a>
      <a className={`${LINK} bg-[linear-gradient(90deg,#e8b93c,#f6d77a)] text-[#0b0b0d] hover:text-[#0b0b0d] font-extrabold`} href={`${base}#book`} data-cta>
        <CalendarCheck className={ICON} aria-hidden="true" />{O.stickyBar.book}
      </a>
    </div>
  );
}
