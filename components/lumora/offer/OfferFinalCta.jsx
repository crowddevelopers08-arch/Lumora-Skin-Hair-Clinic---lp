import O from "./config";

const F = O.finalCta;

export default function OfferFinalCta() {
  return (
    <section className="bg-[radial-gradient(circle_at_50%_0%,#3a2e10,#0b0b0d_65%)] text-white text-center py-14 sm:py-[76px] px-6 flex flex-col gap-5 items-center border-t-[3px] border-[#e8b93c]">
      <h2 className="m-0 font-head text-[clamp(28px,4.4vw,38px)] leading-[1.25]">
        {F.headline} <span className="text-[#f6d77a]">{F.headlineAccent}</span>
      </h2>
      <p className="m-0 text-[18px] text-[#c9ccd3]"><span className="line-through">{F.strike}</span> · {F.sub}</p>
      <div className="flex flex-wrap justify-center gap-3.5">
        <a href="#book" data-cta className="bg-[#e8b93c] text-[#0b0b0d] rounded-full py-[18px] px-[30px] no-underline font-extrabold hover:bg-[#f6d77a] hover:text-[#0b0b0d]">{F.primary}</a>
        <a href={O.directionsUrl} target="_blank" rel="noopener" className="text-white border border-[#6c6f78] rounded-full py-[17px] px-7 no-underline font-bold hover:text-white hover:border-[#c9ccd3]">{F.secondary}</a>
      </div>
      <p className="mt-2 mb-0 text-[14px] leading-[1.7] text-[#c9ccd3]">
        {F.addressShort}<br />
        <a href={`tel:${O.clinic.phone}`} data-call className="text-[#c9ccd3] no-underline hover:text-[#f6d77a]">{O.clinic.phoneDisplay}</a>
        {" · "}
        <a href={`mailto:${O.clinic.email}`} className="text-[#c9ccd3] no-underline hover:text-[#f6d77a]">{O.clinic.email}</a>
      </p>
    </section>
  );
}
