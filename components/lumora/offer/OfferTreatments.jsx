import O from "./config";

const T = O.treatments;

export default function OfferTreatments() {
  return (
    <section id="treatments" className="bg-[linear-gradient(180deg,#fbf6e9,#ffffff)] py-14 sm:py-20 px-6">
      <div className="max-w-[1180px] mx-auto flex flex-col gap-9">
        <div className="flex flex-col gap-3 items-center text-center">
          <span className="text-[13px] font-extrabold tracking-[.18em] text-[#7a5a0c]">{T.eyebrow}</span>
          <h2 className="m-0 font-head text-[clamp(28px,4vw,36px)] text-[#17181c]">{T.title}</h2>
          <p className="m-0 max-w-[640px] leading-[1.65] text-[#54575f]">{T.sub}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-[22px]">
          {T.items.map((t) => (
            <article key={t.title} className="border border-[#e6d9b0] rounded-[20px] bg-white p-3.5 flex flex-col gap-3">
              <img src={t.image} alt={t.title} loading="lazy" className="w-full aspect-[4/3] rounded-[12px] object-cover bg-[#ece9e0]" />
              <h3 className="m-0 font-head text-[18px] text-[#17181c]">{t.title}</h3>
              <p className="m-0 text-[14px] leading-[1.6] text-[#54575f] grow">{t.text}</p>
              <a href="#book" data-cta className="font-extrabold text-[14px] py-3 text-[#7a5a0c] underline hover:text-[#4d3906]">{T.linkLabel}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
