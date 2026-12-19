// Keep the existing analytics provider on the public domain only.
if (['gruheshkurra.com', 'www.gruheshkurra.com'].includes(window.location.hostname)) {
  const analytics = document.createElement('script');
  analytics.defer = true;
  analytics.dataset.domain = 'gruheshkurra.com';
  analytics.src = 'https://plausible.io/js/script.js';
  document.head.append(analytics);
}
