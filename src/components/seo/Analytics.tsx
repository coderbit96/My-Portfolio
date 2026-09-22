import Script from "next/script";

/**
 * Google Analytics 4 via gtag.js.
 *
 * Kept independent of the GTM container (<GoogleTagManager />) so direct GA4
 * reporting keeps working if the container is ever paused or emptied. The
 * measurement ID can be overridden with NEXT_PUBLIC_GA_MEASUREMENT_ID, or set
 * to an empty string to disable the tag.
 */
export default function Analytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-7YW359204R";

  if (!measurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${measurementId}');`}
      </Script>
    </>
  );
}
