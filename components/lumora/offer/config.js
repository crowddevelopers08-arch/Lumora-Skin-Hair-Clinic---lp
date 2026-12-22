/* =====================================================================
   OFFER CONFIG: copy for the Christmas & New Year offer page (/offer).
   Clinic details (phone, address, map, email) come from the main
   config so both pages stay in sync.
   ===================================================================== */
import C from "../config";
import { LUMORA_OFFER_FORM } from "../../../lib/forms";

const OFFER = {
  meta: {
    title: "Christmas & New Year Offer: Free Consultation | Lumora Skin and Hair",
    description:
      "Start 2027 with personalised skin and hair care at Lumora Skin and Hair, Viluppuram. Consultation FREE (₹300) this Christmas & New Year.",
  },

  clinic: C.clinic,
  directionsUrl: "https://maps.google.com/?cid=1618596451615079355",

  /* lead form: same API as the main landing page, but its own form name → its own
     Google Sheet tab ("Lumora Offer Leads") and TeleCRM FormName, and its own
     thank-you page (/offer/thank-you, app/(lumora)/offer/thank-you/page.tsx) */
  tracking: { ...C.tracking, formName: LUMORA_OFFER_FORM, thankYouUrl: "/offer/thank-you" },
  concerns: C.form.concerns,
  concernLabel: C.form.concernLabel,

  popup: { enabled: true, delaySeconds: C.popup?.delaySeconds ?? 20 },

  banner: { text: "Christmas & New Year Offer: Consultation FREE", strike: "₹300" },

  header: { callLabel: "Call", bookLabel: "Claim Offer" },

  hero: {
    badge: "Festive Season Offer · Skin & Hair Clinic, Viluppuram",
    headline: "New Year. Healthier Skin.",
    headlineAccent: "Stronger Hair.",
    sub: "Start 2027 with personalised skin and hair care guided by your concerns, needs and treatment goals.",
    feeLabel: "CONSULTATION FEE",
    feeOld: "₹300",
    feeNew: "FREE",
    feeNote: ["This Christmas", "& New Year"],
    primaryCta: "Book Free Consultation",
    bullets: ["Skin and hair care under one roof", "Personalised treatment plans"],
  },

  form: {
    strip: "FREE CONSULTATION · SAVE ₹300",
    title: "Claim Your Free Consultation",
    note: "Our team will call you within 30 minutes.",
    button: "Book My Free Consultation →",
    privacy: "Your details are handled with care and used to respond to your enquiry.",
  },

  treatments: {
    eyebrow: "START WITH A FREE CONSULTATION",
    title: "Our Skin & Hair Services",
    sub: "Explore treatment options for a range of skin and hair concerns, with recommendations based on individual assessment.",
    linkLabel: "Book free consultation →",
    items: [
      { title: "PRP Skin Treatment", text: "Uses platelet-rich plasma derived from your blood to support skin rejuvenation.", image: "/images/treatments/prp-skin-treatment.webp" },
      { title: "Glutathione IV", text: "A doctor-supervised IV treatment that may be considered for selected skin-related concerns after medical evaluation.", image: "/images/treatments/glutathione-iv.webp" },
      { title: "Oxygeno Facial", text: "A facial treatment designed to refresh the skin and improve its appearance.", image: "/images/treatments/oxygeno-facial.webp" },
      { title: "Double Chin Reduction", text: "Treatment options to address under-chin fullness and improve facial contour, based on individual suitability.", image: "/images/treatments/double-chin-reduction.webp" },
      { title: "Botox & Fillers", text: "Injectable treatments that soften certain facial lines or restore volume, based on an appropriate assessment.", image: "/images/treatments/botox-and-fillers.webp" },
      { title: "Microdermabrasion", text: "A skin exfoliation treatment that helps improve surface texture and skin smoothness.", image: "/images/treatments/microdermabrasion.webp" },
      { title: "Anti-Acne Treatments", text: "Targeted treatment options to manage acne and address concerns such as post-acne marks.", image: "/images/treatments/anti-acne-treatments.webp" },
      { title: "MNRF & Meso Glow", text: "Skin treatment options to improve selected concerns related to skin texture, appearance and radiance.", image: "/images/treatments/mnrf-meso-glow.webp" },
    ],
  },

  why: {
    eyebrow: "WHY LUMORA",
    title: "Care That Feels Personal",
    items: [
      { icon: "cross", title: "Skin & Hair Care Under One Roof", text: "Skin and hair treatment options at one clinic." },
      { icon: "target", title: "Treatment Plans Built Around You", text: "Recommendations based on your concerns and assessment rather than a one-size-fits-all approach." },
      { icon: "stethoscope", title: "Consultation Before Treatment", text: "We begin by understanding your concerns and suitability before considering treatment." },
      { icon: "dna", title: "A Range of Treatment Options", text: "PRP, GFC, laser treatments and microneedling RF, depending on your individual needs." },
      { icon: "shield", title: "Hygiene and Patient Comfort", text: "A clean, comfortable environment with attention to hygiene throughout your visit." },
      { icon: "calendar", title: "Convenient Appointment Booking", text: "Reach our team via the booking form, phone or WhatsApp to enquire about appointments." },
    ],
  },

  process: {
    title: "Your Journey to Personalised Care",
    cta: "Book Free Consultation",
    steps: [
      { title: "Book", text: "Claim your free consultation through the form, phone or WhatsApp." },
      { title: "Consult", text: "Discuss your skin or hair concerns with the dermatologist." },
      { title: "Plan", text: "Understand the recommended treatment options, expected costs and next steps." },
      { title: "Treat & Review", text: "Proceed with suitable treatment and follow-up reviews." },
    ],
  },

  faq: {
    title: "Frequently Asked Questions",
    items: [
      { q: "What treatments do you offer for skin and hair?", a: "Lumora Skin and Hair offers a range of treatment options, including acne and pigmentation care, PRP, laser treatments, hair fall management, scalp treatments and hair transplantation." },
      { q: "Do I need a consultation before booking a treatment?", a: "A consultation is recommended before proceeding with treatment. It helps the treating professional understand your concerns, assess suitability and explain the available options." },
      { q: "How soon can I see results?", a: "Results vary depending on the concern being treated, the chosen procedure, individual response and the number of sessions required." },
      { q: "Are the treatments safe?", a: "Every treatment has its own suitability criteria, potential risks and limitations. An appropriate assessment helps determine whether a treatment is suitable for you. Discuss your medical history and any concerns with the treating professional before proceeding." },
      { q: "Where is the clinic?", a: "No. 46, Second Floor, above Glam Studios, KK Road, Viluppuram, Tamil Nadu 605602." },
    ],
  },

  location: {
    eyebrow: "VISIT US",
    title: "Find Our Clinic",
    sub: "Visit Lumora Skin and Hair on KK Road, Viluppuram, or book your free consultation and our team will call you back.",
    formTitle: "Book Your Free Consultation",
    formButton: "Claim Free Consultation →",
    visitLabel: "Visit Us",
    callLabel: "Call",
    emailLabel: "Email",
    callButton: "Call Now",
    bookButton: "Book Now",
  },

  finalCta: {
    headline: "Begin The New Year With",
    headlineAccent: "A Free Consultation",
    strike: "₹300",
    sub: "now FREE for Christmas & New Year",
    primary: "Claim Free Consultation",
    secondary: "Get Directions",
    addressShort: "No. 46, Second Floor, above Glam Studios, KK Road, Viluppuram 605602",
  },

  popupCopy: {
    eyebrow: "CHRISTMAS & NEW YEAR OFFER",
    title: "Free Consultation",
    old: "₹300",
    now: "₹0",
    button: "Claim Free Consultation →",
    note: "Our team will call you within 30 minutes.",
  },

  thankYou: {
    title: "Thank You!",
    sub: "Your free consultation request has been received.",
    note: "Our team will call you within 30 minutes.",
    offerLabel: "YOUR FESTIVE OFFER",
    offerOld: "₹300",
    offerNew: "FREE",
    offerText: "Consultation fee waived this Christmas & New Year",
    stepsTitle: "What happens next",
    steps: [
      "Our team reviews your enquiry.",
      "We call you within 30 minutes to understand your concern.",
      "We confirm a convenient time for your free consultation.",
    ],
    soonerText: "Need to speak to us sooner?",
    back: "Back to the Offer",
  },

  stickyBar: { call: "Call", whatsapp: "WhatsApp", book: "Claim Offer" },

  footer: {
    legal:
      "The free offer applies to the consultation fee only. Information on this page is for general awareness and does not replace professional medical advice, diagnosis or treatment. Treatment suitability and results vary between individuals.",
    links: C.footer.links,
  },
};

export default OFFER;
