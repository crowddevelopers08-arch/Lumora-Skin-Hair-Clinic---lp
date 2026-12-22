import O from "./config";

const NAV = [["treatments", "Treatments"], ["why", "Why Us"], ["faq", "FAQ"]];

/* `base` = "" on the offer page itself, "/offer" on pages that link back to it */
export default function OfferHeader({ base = "" }) {
  return (
    <header className="bg-[#0b0b0d] border-b border-[#3a321c]">
      <div className="max-w-[1180px] mx-auto py-4 px-6 flex flex-wrap items-center justify-between gap-4">
        <a href={base || "#top"} className="flex flex-col gap-0.5 no-underline">
          <span className="font-head text-[22px] sm:text-[26px] tracking-[.28em] text-white leading-[1.3]">LUMORA</span>
          <span className="font-head text-[10px] sm:text-[11px] tracking-[.14em] text-[#c9ccd3] leading-[1.3]">SKIN AND HAIR CLINIC</span>
        </a>
        <nav className="hidden md:flex flex-wrap gap-7 text-[14px] font-semibold">
          {NAV.map(([id, label]) => (
            <a key={id} href={`${base}#${id}`} className="text-[#e4e6ea] no-underline py-3 hover:text-[#f6d77a]">{label}</a>
          ))}
        </nav>
        <div className="flex gap-3">
          <a href={`tel:${O.clinic.phone}`} data-call className="text-[#f6d77a] border border-[#8a7130] rounded-full py-[13px] px-[22px] no-underline font-bold text-[14px] hover:text-[#f6d77a] hover:bg-[#e8b93c14]">
            {O.header.callLabel}
          </a>
          <a href={`${base}#book`} data-cta className="bg-[#e8b93c] text-[#0b0b0d] rounded-full py-[14px] px-6 no-underline font-extrabold text-[14px] hover:bg-[#f6d77a] hover:text-[#0b0b0d]">
            {O.header.bookLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
