import O from "./config";

const W = O.why;

/* line icons from the offer design (24×24, gold stroke) */
const ICONS = {
  cross: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  stethoscope: <><path d="M6 3v6a5 5 0 0 0 10 0V3M11 14v2a5 5 0 0 0 9 0v-2" /><circle cx="20" cy="11" r="2" /></>,
  dna: <path d="M7 3c0 6 10 12 10 18M17 3c0 6-10 12-10 18M8 6h8M9 10h6M9 14h6M8 18h8" />,
  shield: <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5" />,
  calendar: <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4" />,
};

export default function OfferWhyUs() {
  return (
    <section id="why" className="bg-[#111115] text-white py-14 sm:py-20 px-6">
      <div className="max-w-[1180px] mx-auto flex flex-col gap-9">
        <div className="flex flex-col gap-3 items-center text-center">
          <span className="text-[13px] font-extrabold tracking-[.18em] text-[#f6d77a]">{W.eyebrow}</span>
          <h2 className="m-0 font-head text-[clamp(28px,4vw,36px)]">{W.title}</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
          {W.items.map((it) => (
            <div key={it.title} className="border border-[#3d3725] rounded-[20px] p-[26px] bg-[linear-gradient(160deg,#1d1b16,#141418)]">
              <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f6d77a" strokeWidth="1.6">{ICONS[it.icon]}</svg>
              <h3 className="mt-4 mb-2 font-[inherit] font-bold text-[18px] leading-[1.3] tracking-normal">{it.title}</h3>
              <p className="m-0 leading-[1.6] text-[14px] text-[#c9ccd3]">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
