import O from "./config";
import OfferLeadForm from "./OfferLeadForm";
import { MapPin, Phone, Mail, CalendarCheck } from "../icons";

const L = O.location;

/* Same map + form + contact strip as the default page's FinalCta, in the offer's black & gold theme */
function MapEmbed() {
  const src = O.clinic.mapEmbed || `https://maps.google.com/maps?q=${encodeURIComponent(O.clinic.name + " " + O.clinic.address)}&z=15&output=embed`;
  return (
    <div className="relative rounded-[20px] overflow-hidden border border-[#e6d9b0] shadow-[0_10px_30px_rgba(15,23,42,.08)] min-h-[320px] lg:min-h-[460px] bg-[#ece9e0] order-2 lg:order-none">
      <iframe className="absolute inset-0 w-full h-full border-0 pointer-events-none" src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" tabIndex={-1} aria-hidden="true" title="Clinic location map" />
      {/* the whole map routes to the booking form instead of out to Google Maps */}
      <a href="#book" data-cta aria-label="Book your free consultation" className="absolute inset-0 z-[1]" />
    </div>
  );
}

const ITEM = "flex items-center gap-3 text-[14px] leading-[1.4]";
const ICON = "w-[40px] h-[40px] shrink-0 rounded-full bg-[#e8b93c1f] border border-[#8a7130] text-[#f6d77a] grid place-items-center";
const LABEL = "block text-[12px] text-[#c9ccd3] font-bold uppercase tracking-[.12em]";
const BTN = "inline-flex items-center justify-center gap-2 rounded-full no-underline font-extrabold text-[14px] py-3 px-6 flex-1 sm:flex-initial";

export default function OfferLocation() {
  return (
    <section id="location" className="bg-[linear-gradient(180deg,#fbf6e9,#ffffff)] py-14 sm:py-20 px-6">
      <div className="max-w-[1180px] mx-auto flex flex-col gap-9">
        <div className="flex flex-col gap-3 items-center text-center">
          <span className="text-[13px] font-extrabold tracking-[.18em] text-[#7a5a0c]">{L.eyebrow}</span>
          <h2 className="m-0 font-head text-[clamp(26px,4vw,34px)] text-[#17181c]">{L.title}</h2>
          <p className="m-0 max-w-[640px] leading-[1.65] text-[#54575f]">{L.sub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] gap-7 items-stretch">
          <MapEmbed />
          <div className="bg-white text-[#17181c] rounded-[24px] overflow-hidden shadow-[0_0_0_1px_#e8b93c,0_24px_80px_#e8b93c33] self-start w-full">
            <div className="bg-[#141418] text-[#f6d77a] py-3.5 px-7 text-[13px] font-extrabold tracking-[.08em] border-b-[3px] border-[#e8b93c]">{O.form.strip}</div>
            <OfferLeadForm
              id="offer-form-location"
              className="pt-[26px] px-7 pb-7"
              title={L.formTitle}
              note={O.form.note}
              button={L.formButton}
              footnote={O.form.privacy}
            />
          </div>
        </div>

        <div className="bg-[#111115] text-white rounded-[20px] border border-[#3d3725] p-[22px] flex flex-col items-center gap-5">
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            <div className={ITEM}>
              <span className={ICON}><MapPin className="w-5 h-5" aria-hidden="true" /></span>
              <div><b className={LABEL}>{L.visitLabel}</b><a className="text-white no-underline hover:text-[#f6d77a]" href={O.directionsUrl} target="_blank" rel="noopener">{O.clinic.address}</a></div>
            </div>
            <div className={ITEM}>
              <span className={ICON}><Phone className="w-5 h-5" aria-hidden="true" /></span>
              <div><b className={LABEL}>{L.callLabel}</b><a className="text-white no-underline hover:text-[#f6d77a]" href={`tel:${O.clinic.phone}`} data-call>{O.clinic.phoneDisplay}</a></div>
            </div>
            <div className={ITEM}>
              <span className={ICON}><Mail className="w-5 h-5" aria-hidden="true" /></span>
              <div><b className={LABEL}>{L.emailLabel}</b><a className="text-white no-underline hover:text-[#f6d77a]" href={`mailto:${O.clinic.email}`}>{O.clinic.email}</a></div>
            </div>
          </div>
          <div className="flex gap-2.5 flex-wrap justify-center w-full sm:w-auto">
            <a href={`tel:${O.clinic.phone}`} data-call className={`${BTN} bg-[#e8b93c] text-[#0b0b0d] hover:bg-[#f6d77a] hover:text-[#0b0b0d]`}>
              <Phone className="w-4 h-4" aria-hidden="true" />{L.callButton}
            </a>
            <a href="#book" data-cta className={`${BTN} text-white border border-[#6c6f78] hover:text-white hover:border-[#c9ccd3]`}>
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />{L.bookButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
