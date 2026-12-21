// Keep the existing analytics provider on the public domain only.
if (['gruheshkurra.com', 'www.gruheshkurra.com'].includes(window.location.hostname)) {
  const analytics = document.createElement('script');
  analytics.defer = true;
  analytics.dataset.domain = 'gruheshkurra.com';
  analytics.src = 'https://plausible.io/js/script.js';
  document.head.append(analytics);
}

const certDialog = document.createElement('dialog');
certDialog.className = 'cert-dialog';
certDialog.innerHTML = '<button class="cert-close" aria-label="Close">×</button><img alt=""><p></p>';
document.body.append(certDialog);
const certImg = certDialog.querySelector('img');
const certCaption = certDialog.querySelector('p');
document.querySelectorAll('a[href*="certificates/"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    certImg.src = link.getAttribute('href');
    const name = link.querySelector('.cert-name');
    certCaption.textContent = name ? name.textContent : 'Certificate of Presentation — IEEE NEPCON 2026';
    certImg.alt = certCaption.textContent;
    certDialog.showModal();
  });
});
certDialog.addEventListener('click', (event) => {
  if (event.target === certDialog || event.target.classList.contains('cert-close')) certDialog.close();
});
