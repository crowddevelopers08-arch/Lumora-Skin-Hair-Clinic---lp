import O from "./config";
import OfferLeadForm from "./OfferLeadForm";

const H = O.hero;

export default function OfferHero() {
  return (
    <section className="relative bg-[#0b0b0d] text-white overflow-hidden">
      <style>{`@keyframes offer-drift{from{background-position:0 0,0 0}to{background-position:0 180px,0 260px}}`}</style>
      {/* grid */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(#ffffff0a_1px,transparent_1px),linear-gradient(90deg,#ffffff0a_1px,transparent_1px)] bg-[size:48px_48px]" />
      {/* falling snow / sparkles */}
      <div
        aria-hidden="true"
        className="absolute inset-0 motion-safe:animate-[offer-drift_18s_linear_infinite]"
        style={{
          backgroundImage: "radial-gradient(#ffffff66 1.2px,transparent 1.6px),radial-gradient(#f6d77a77 1.6px,transparent 2px)",
          backgroundSize: "130px 180px, 210px 260px",
        }}
      />
      {/* rotating gold rings */}
      <svg aria-hidden="true" width="760" height="760" viewBox="0 0 760 760" fill="none" stroke="#e8b93c" className="absolute -right-[200px] -top-[120px] motion-safe:animate-[spin_90s_linear_infinite]">
        <circle cx="380" cy="380" r="370" strokeOpacity=".22" strokeDasharray="2 10" />
        <circle cx="380" cy="380" r="300" strokeOpacity=".3" />
        <circle cx="380" cy="380" r="232" strokeOpacity=".18" strokeDasharray="60 18" />
        <circle cx="680" cy="380" r="7" fill="#f6d77a" />
        <circle cx="230" cy="120" r="5" fill="#c9ccd3" />
      </svg>

      <div className="relative max-w-[1180px] mx-auto pt-12 pb-14 sm:pt-[72px] sm:pb-20 px-6 flex flex-wrap gap-14 items-center">
        <div className="flex-[1_1_520px] min-w-0 flex flex-col gap-6">
          <span className="self-start border border-[#8a7130] bg-[#e8b93c14] text-[#f6d77a] rounded-full py-2 px-4 text-[13px] font-bold">{H.badge}</span>
          <h1 className="m-0 font-head font-semibold text-[clamp(34px,6vw,52px)] leading-[1.14] tracking-normal">
            {H.headline} <span className="text-[#f6d77a]">{H.headlineAccent}</span>
          </h1>
          <p className="m-0 text-[18px] leading-[1.65] text-[#c9ccd3] max-w-[540px]">{H.sub}</p>

          <div className="self-start flex flex-wrap items-center gap-5 border border-[#8a7130] rounded-[20px] py-5 px-[26px] bg-[linear-gradient(120deg,#2a2210,#121216)]">
            <div className="flex flex-col gap-1">
              <span className="text-[12px] tracking-[.16em] font-bold text-[#c9ccd3]">{H.feeLabel}</span>
              <span className="text-[30px] text-[#c9ccd3] line-through leading-[1.2]">{H.feeOld}</span>
            </div>
            <span className="font-head text-[56px] sm:text-[64px] font-bold text-[#f6d77a] leading-none">{H.feeNew}</span>
            <span className="text-[14px] font-semibold leading-[1.5] text-white">{H.feeNote[0]}<br />{H.feeNote[1]}</span>
          </div>

          <div className="flex flex-wrap gap-3.5">
            <a href="#book" data-cta className="bg-[#e8b93c] text-[#0b0b0d] rounded-full py-[18px] px-[30px] no-underline font-extrabold hover:bg-[#f6d77a] hover:text-[#0b0b0d]">{H.primaryCta}</a>
            <a href={`tel:${O.clinic.phone}`} data-call className="text-white border border-[#6c6f78] rounded-full py-[17px] px-7 no-underline font-bold hover:text-white hover:border-[#c9ccd3]">Call {O.clinic.phoneDisplay}</a>
          </div>
          <div className="flex flex-wrap gap-[22px] text-[14px] text-[#c9ccd3]">
            {H.bullets.map((b) => <span key={b}>✓ {b}</span>)}
          </div>
        </div>

        <div id="book" className="flex-[1_1_340px] max-w-[440px] w-full box-border bg-white text-[#17181c] rounded-[24px] overflow-hidden shadow-[0_0_0_1px_#e8b93c,0_24px_80px_#e8b93c33]">
          <div className="bg-[#141418] text-[#f6d77a] py-3.5 px-7 text-[13px] font-extrabold tracking-[.08em] border-b-[3px] border-[#e8b93c]">{O.form.strip}</div>
          <OfferLeadForm
            id="offer-form-hero"
            className="pt-[26px] px-7 pb-7"
            title={O.form.title}
            note={O.form.note}
            button={O.form.button}
            footnote={O.form.privacy}
          />
        </div>
      </div>
    </section>
  );
}
