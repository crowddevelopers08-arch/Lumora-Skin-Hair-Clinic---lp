import O from "./config";

const P = O.process;

export default function OfferProcess() {
  return (
    <section className="py-14 sm:py-20 px-6 bg-white">
      <div className="max-w-[1180px] mx-auto flex flex-col gap-9 items-center">
        <h2 className="m-0 font-head text-[clamp(26px,4vw,34px)] text-center text-[#17181c]">{P.title}</h2>
        <div className="self-stretch grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
          {P.steps.map((s, i) => (
            <div key={s.title} className="bg-[#fbf6e9] rounded-[20px] p-6">
              <span className="font-head text-[32px] text-[#7a5a0c] leading-[1.3]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="my-2 font-[inherit] font-bold text-[18.72px] leading-[1.3] tracking-normal text-[#17181c]">{s.title}</h3>
              <p className="m-0 text-[14px] leading-[1.6] text-[#54575f]">{s.text}</p>
            </div>
          ))}
        </div>
        <a href="#book" data-cta className="bg-[#0b0b0d] text-[#f6d77a] rounded-full py-[18px] px-[30px] no-underline font-extrabold hover:bg-[#1d1b16] hover:text-[#f6d77a]">{P.cta}</a>
      </div>
    </section>
  );
}
