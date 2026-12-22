import O from "./config";

const F = O.faq;

export default function OfferFaq() {
  return (
    <section id="faq" className="px-6 pb-14 sm:pb-20">
      <div className="max-w-[820px] mx-auto flex flex-col gap-3">
        <h2 className="mt-0 mb-4 font-head text-[clamp(26px,4vw,34px)] text-center text-[#17181c]">{F.title}</h2>
        {F.items.map((f) => (
          <details key={f.q} className="group border border-[#e6d9b0] rounded-[14px] py-1.5 px-5">
            <summary className="list-none cursor-pointer min-h-[44px] flex items-center justify-between gap-4 font-bold">
              {f.q}
              <span aria-hidden="true" className="text-[#7a5a0c] text-[20px] leading-none [transition:transform_.2s] group-open:rotate-45">+</span>
            </summary>
            <p className="my-4 leading-[1.65] text-[#54575f]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
