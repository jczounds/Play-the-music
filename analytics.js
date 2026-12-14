// Replace the empty value with your GA4 measurement ID (G-...).
const measurementId = '';
if (/^G-[A-Z0-9]+$/.test(measurementId)) {
 window.dataLayer=window.dataLayer||[]; window.gtag=function(){window.dataLayer.push(arguments)};
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(measurementId);document.head.append(s);
 gtag('js',new Date());gtag('config',measurementId);
}
