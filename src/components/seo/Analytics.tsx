/**
 * Google Analytics 4 via gtag.js.
 *
 * Kept independent of the GTM container (<GoogleTagManager />) so direct GA4
 * reporting keeps working if the container is ever paused or emptied. The
 * measurement ID can be overridden with NEXT_PUBLIC_GA_MEASUREMENT_ID, or set
 * to an empty string to disable the tag.
 *
 * Loaded on first interaction rather than on load. gtag.js is ~165KB and its
 * execution was one of the longest tasks on the mobile profile, landing while
 * the hero was still settling. Waiting for a pointer/key/touch/wheel/scroll —
 * with an 8s fallback so a passive reader is still recorded — keeps the tag
 * off the critical path without losing real sessions.
 *
 * Plain <script> rather than next/script: this needs to run as written, and
 * next/script's strategies all schedule earlier than we want here.
 */
export default function Analytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-7YW359204R";

  if (!measurementId) return null;

  const bootstrap = `(function(w,d){
w.dataLayer=w.dataLayer||[];
function gtag(){w.dataLayer.push(arguments);}
w.gtag=w.gtag||gtag;
gtag('js',new Date());
gtag('config','${measurementId}');
var done=false;
var events=['pointerdown','keydown','touchstart','wheel','scroll'];
function load(){
  if(done)return; done=true;
  events.forEach(function(e){w.removeEventListener(e,load);});
  var s=d.createElement('script');
  s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id=${measurementId}';
  d.head.appendChild(s);
}
function arm(){
  events.forEach(function(e){w.addEventListener(e,load,{passive:true,once:true});});
  w.setTimeout(load,8000);
}
'complete'===d.readyState?arm():w.addEventListener('load',arm);
})(window,document);`;

  return (
    <script id="google-analytics" dangerouslySetInnerHTML={{ __html: bootstrap }} />
  );
}
