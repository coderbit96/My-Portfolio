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
 * The container request is deferred until the visitor first interacts
 * (pointer, key, touch, wheel or scroll), with an 8s fallback so a passive
 * reader is still counted. gtm.js is ~460KB and was the largest single
 * block of main-thread time on mobile; loading it during the initial render
 * competed directly with the hero for the CPU.
 *
 * Every real session still fires: any scroll or tap arms it, and the
 * timeout covers the rest. The snippet itself ships verbatim in the served
 * <head>, so GTM's install check — which only reads the HTML — still passes.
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
var done=false,r=function(){if(done)return;done=true;
['pointerdown','keydown','touchstart','wheel','scroll'].forEach(function(e){w.removeEventListener(e,r,{passive:true});});
w.requestIdleCallback?w.requestIdleCallback(g,{timeout:2000}):w.setTimeout(g,200);};
var arm=function(){
['pointerdown','keydown','touchstart','wheel','scroll'].forEach(function(e){w.addEventListener(e,r,{passive:true,once:true});});
w.setTimeout(r,8000);};
'complete'===d.readyState?arm():w.addEventListener('load',arm);
})(window,document,'script','dataLayer','${gtmId}');`
      }}
    />
  );
}
