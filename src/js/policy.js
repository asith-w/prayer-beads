import config from '../data/config.json';

function interpolateTemplate(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    vars[key] !== undefined ? String(vars[key]) : ''
  );
}

function buildWhatsAppUrl(text) {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

document.querySelectorAll('[data-store-name]').forEach((el) => {
  el.textContent = config.storeName;
});

document.querySelectorAll('[data-country-label]').forEach((el) => {
  el.textContent = config.countryLabel;
});

document.querySelectorAll('[data-store-tagline]').forEach((el) => {
  if (config.tagline) el.textContent = config.tagline;
});

const yearEl = document.getElementById('current-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const generalMsg = interpolateTemplate(config.generalInquiryTemplate, {
  storeName: config.storeName,
  beadCount: config.beadCount,
});
const generalHref = buildWhatsAppUrl(generalMsg);

['header-whatsapp-btn', 'footer-whatsapp-link', 'policy-whatsapp-link'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = generalHref;
});
