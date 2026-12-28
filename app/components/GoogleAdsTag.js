import Script from "next/script";

// Google tag from Ads account 5962245788. Loaded once in the root layout.
// Page views go to this tag only. The Contact conversion fires on WhatsApp
// and call clicks in GoogleAdsConversion, not on page load.
const GOOGLE_TAG_ID = "GTM-NJJLDTBG";

export default function GoogleAdsTag() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-gtag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);};
          window.gtag('js', new Date());
          window.gtag('config', '${GOOGLE_TAG_ID}');
        `}
      </Script>
    </>
  );
}
