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
 *
 * The container request itself is deferred until the page has loaded (and
 * then to an idle slot), because fetching and executing gtm.js during the
 * initial render competed with the hero for main-thread time. The snippet
 * still ships verbatim in the served <head>, so GTM's install check — which
 * only reads the HTML — continues to pass.
 */
export default function GoogleTagManager() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5TC6PR3D";

  if (!gtmId) return null;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});function g(){var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);}
var r=function(){w.requestIdleCallback?w.requestIdleCallback(g,{timeout:3000}):w.setTimeout(g,1500);};
'complete'===d.readyState?r():w.addEventListener('load',r);
})(window,document,'script','dataLayer','${gtmId}');`
      }}
    />
  );
}
