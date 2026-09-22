/**
 * GTM container bootstrap, rendered into <head>.
 *
 * Plain <script>, not next/script: with inline children, beforeInteractive
 * does not emit into <head> — Next queues the code through its __next_s
 * bootstrap array and runs it at hydration instead. GTM's "Install Google
 * Tag Manager" check fetches the raw HTML and never executes that, so the
 * container reads as not installed even though it works in a real browser.
 * Rendering the tag directly puts the snippet in the served markup, as high
 * in the head as the install instructions ask for.
 *
 * Pairs with <GoogleTagManagerNoScript />, which supplies the body iframe.
 */
export default function GoogleTagManager() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5TC6PR3D";

  if (!gtmId) return null;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`
      }}
    />
  );
}
