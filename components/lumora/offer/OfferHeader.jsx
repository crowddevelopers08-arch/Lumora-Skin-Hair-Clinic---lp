import O from "./config";

const NAV = [["treatments", "Treatments"], ["why", "Why Us"], ["faq", "FAQ"]];

/* `base` = "" on the offer page itself, "/offer" on pages that link back to it */
export default function OfferHeader({ base = "" }) {
  return (
    <header className="bg-[#0b0b0d] border-b border-[#3a321c]">
      <div className="max-w-[1180px] mx-auto py-4 px-6 flex flex-wrap items-center justify-between gap-4">
        {/* same logo as the default page; it has a white background, so it sits on a white badge */}
        <a href={base || "#top"} className="inline-flex items-center bg-white rounded-[14px] py-1.5 px-3 shadow-[0_0_0_1px_#8a7130] no-underline">
          <img src={O.clinic.logo} alt={O.clinic.name} className="h-[46px] sm:h-[56px] w-auto" />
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
