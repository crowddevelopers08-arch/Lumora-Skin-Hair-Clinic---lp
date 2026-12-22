// /offer/thank-you: offer-page forms redirect here after a successful submission
// (tracking.thankYouUrl in components/lumora/offer/config.js).
// Use this URL as the conversion URL for the Christmas & New Year campaigns.
import OfferThankYou from "@/components/lumora/offer/OfferThankYou"
import O from "@/components/lumora/offer/config"

export const metadata = {
  title: `Thank You | ${O.clinic.name}`,
  description: "Your free consultation request has been received.",
  robots: { index: false, follow: false },
}

export default function Page() {
  return <OfferThankYou />
}
