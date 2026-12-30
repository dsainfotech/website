(function () {
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());

  // Defer GTM download until after load + idle so it never blocks LCP or creates startup long tasks.
  function loadGtm() {
    if (window.__dsaGtmLoaded) return;
    window.__dsaGtmLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NCDNSK9C';
    document.head.appendChild(s);
  }

  function scheduleGtm() {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadGtm, { timeout: 3000 });
    } else {
      window.setTimeout(loadGtm, 1500);
    }
  }

  if (document.readyState === 'complete') {
    scheduleGtm();
  } else {
    window.addEventListener('load', scheduleGtm, { once: true });
  }
})();
