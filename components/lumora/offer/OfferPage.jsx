import { Manrope } from "next/font/google";
import O from "./config";
import OfferBanner from "./OfferBanner";
import OfferHeader from "./OfferHeader";
import OfferHero from "./OfferHero";
import OfferTreatments from "./OfferTreatments";
import OfferWhyUs from "./OfferWhyUs";
import OfferProcess from "./OfferProcess";
import OfferFaq from "./OfferFaq";
import OfferLocation from "./OfferLocation";
import OfferFinalCta from "./OfferFinalCta";
import OfferFooter from "./OfferFooter";
import OfferStickyBar from "./OfferStickyBar";
import OfferPopup from "./OfferPopup";
import ClickTracking from "../ClickTracking";

/* body font of the offer design (headings use Cinzel, already loaded by the layout) */
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

export const metadata = {
  title: O.meta.title,
  description: O.meta.description,
};

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: O.clinic.name,
    telephone: O.clinic.phone,
    address: O.clinic.address,
    email: O.clinic.email,
    mainEntity: {
      "@type": "FAQPage",
      mainEntity: O.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function OfferPage() {
  return (
    <div id="top" className={`${manrope.className} text-[#17181c] bg-white leading-normal overflow-hidden [&_a]:[transition:color_.2s,background-color_.2s,border-color_.2s]`}>
      <OfferBanner />
      <OfferHeader />
      <main>
        <OfferHero />
        <OfferTreatments />
        <OfferWhyUs />
        <OfferProcess />
        <OfferFaq />
        <OfferLocation />
        <OfferFinalCta />
      </main>
      <OfferFooter />
      <OfferStickyBar />
      <OfferPopup />
      <JsonLd />
      <ClickTracking />
    </div>
  );
}
