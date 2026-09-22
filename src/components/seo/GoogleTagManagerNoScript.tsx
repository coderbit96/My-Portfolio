/**
 * The GTM <noscript> fallback, which must be the first thing inside <body>.
 *
 * It is split out from <Analytics /> because that component renders the head
 * scripts; this iframe has to sit in the body, so the two cannot share a
 * single mount point. Plain markup rather than next/script: an <iframe> in
 * <noscript> is inert for anyone running JavaScript, which is every real
 * visitor and every modern crawler.
 */
export default function GoogleTagManagerNoScript() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5TC6PR3D";

  if (!gtmId) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
