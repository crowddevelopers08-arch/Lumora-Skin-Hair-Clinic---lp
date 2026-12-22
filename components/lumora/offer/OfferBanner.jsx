import O from "./config";

export default function OfferBanner() {
  return (
    <div className="bg-[linear-gradient(90deg,#c9962a,#f6d77a,#c9962a)] text-[#0b0b0d] text-center py-2.5 px-4 text-[14px] font-extrabold tracking-[.04em]">
      {O.banner.text} <span className="line-through font-semibold">{O.banner.strike}</span>
    </div>
  );
}
