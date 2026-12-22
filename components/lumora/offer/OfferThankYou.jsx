import O from "./config";
import OfferBanner from "./OfferBanner";
import OfferHeader from "./OfferHeader";
import OfferFooter from "./OfferFooter";
import OfferStickyBar from "./OfferStickyBar";
import ClickTracking from "../ClickTracking";
import { manrope } from "./font";
import { CheckCircle2, Phone, ArrowRight, WhatsAppIcon } from "../icons";

const T = O.thankYou;

/* Shown after any offer-page form submits (config tracking.thankYouUrl).
   Use /offer/thank-you as the conversion URL for the offer campaigns. */
export default function OfferThankYou() {
  return (
    <div className={`${manrope.className} text-[#17181c] bg-white leading-normal overflow-hidden`}>
      <OfferBanner />
      <OfferHeader base="/offer" />
      <main>
        <section className="relative bg-[radial-gradient(circle_at_50%_0%,#3a2e10,#0b0b0d_70%)] text-white py-14 sm:py-20 px-6">
          {/* soft sparkle texture, as on the offer hero */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage: "radial-gradient(#ffffff55 1.2px,transparent 1.6px),radial-gradient(#f6d77a66 1.6px,transparent 2px)",
              backgroundSize: "130px 180px, 210px 260px",
            }}
          />
          <div className="relative max-w-[680px] mx-auto text-center flex flex-col items-center gap-5">
            <span className="grid h-[76px] w-[76px] place-items-center rounded-full bg-[linear-gradient(135deg,#e8b93c,#f6d77a)] text-[#0b0b0d] shadow-[0_0_0_6px_#e8b93c26,0_18px_50px_#e8b93c40]">
              <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
            </span>
            <h1 className="m-0 font-head font-semibold text-[clamp(34px,6vw,48px)] leading-[1.14] tracking-normal">{T.title}</h1>
            <p className="m-0 text-[18px] leading-[1.65] text-[#c9ccd3]">
              {T.sub} <span className="text-white font-semibold">{T.note}</span>
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-5 border border-[#8a7130] rounded-[20px] py-5 px-[26px] bg-[linear-gradient(120deg,#2a2210,#121216)]">
              <div className="flex flex-col gap-1 text-left">
                <span className="text-[12px] tracking-[.16em] font-bold text-[#c9ccd3]">{T.offerLabel}</span>
                <span className="text-[26px] text-[#c9ccd3] line-through leading-[1.2]">{T.offerOld}</span>
              </div>
              <span className="font-head text-[52px] font-bold text-[#f6d77a] leading-none">{T.offerNew}</span>
              <span className="text-[14px] font-semibold leading-[1.5] text-white max-w-[180px] text-left">{T.offerText}</span>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16 px-6 bg-[linear-gradient(180deg,#fbf6e9,#ffffff)]">
          <div className="max-w-[560px] mx-auto flex flex-col items-center gap-6 text-center">
            <h2 className="m-0 font-head text-[clamp(24px,4vw,30px)] text-[#17181c]">{T.stepsTitle}</h2>
            <ol className="m-0 p-0 list-none w-full grid gap-3 text-left">
              {T.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4 bg-white border border-[#e6d9b0] rounded-[14px] p-4">
                  <span className="font-head text-[22px] text-[#7a5a0c] leading-[1.2] shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] leading-[1.6] text-[#17181c] pt-0.5">{s}</span>
                </li>
              ))}
            </ol>

            <p className="m-0 mt-2 text-[#54575f]">{T.soonerText}</p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <a href={`tel:${O.clinic.phone}`} data-call className="inline-flex items-center gap-2 bg-[#e8b93c] text-[#0b0b0d] rounded-full py-[16px] px-7 no-underline font-extrabold hover:bg-[#f6d77a] hover:text-[#0b0b0d]">
                <Phone className="w-[18px] h-[18px]" aria-hidden="true" />Call {O.clinic.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${O.clinic.whatsapp}?text=${encodeURIComponent(O.clinic.whatsappMsg)}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 bg-[#0b0b0d] text-[#f6d77a] rounded-full py-[16px] px-7 no-underline font-extrabold hover:bg-[#1d1b16] hover:text-[#f6d77a]"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />WhatsApp Us
              </a>
            </div>

            <p className="m-0 text-[14px] leading-[1.7] text-[#54575f]">{O.clinic.address}</p>

            <a href="/offer" className="inline-flex items-center gap-1.5 font-extrabold text-[#7a5a0c] underline underline-offset-4 hover:text-[#4d3906]">
              {T.back}<ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <OfferFooter />
      <OfferStickyBar base="/offer" />
      <ClickTracking />
    </div>
  );
}
