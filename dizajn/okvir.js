// Zajednički meni za sve stranice
(function () {
  var z = document.getElementById('zg'); if (!z) return;
  var d = z.querySelector('.zg-dugme'), u = z.querySelector('.zg-usluge'), v = u.querySelector('a'), m = window.matchMedia('(max-width: 991px)');
  function meni(o) { z.classList.toggle('otvoren', o); d.setAttribute('aria-expanded', o); d.setAttribute('aria-label', o ? 'Zatvori meni' : 'Otvori meni'); if (!o) usluge(false); }
  function usluge(o) { u.classList.toggle('otvoren', o); if (m.matches) v.setAttribute('aria-expanded', o); else v.removeAttribute('aria-expanded'); }
  d.addEventListener('click', function () { meni(!z.classList.contains('otvoren')); });
  v.addEventListener('click', function (e) { if (m.matches) { e.preventDefault(); usluge(!u.classList.contains('otvoren')); } });
  z.querySelectorAll('.zg-meni a').forEach(function (a) { if (a !== v) a.addEventListener('click', function () { meni(false); a.blur(); }); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (z.classList.contains('otvoren')) { meni(false); d.focus(); } else if (u.contains(document.activeElement)) document.activeElement.blur(); });
  document.addEventListener('click', function (e) {
    if (z.classList.contains('otvoren') && !z.contains(e.target)) meni(false);
    var a = e.target.closest('a[href]'); if (!a || typeof window.gtag !== 'function') return;
    var h = a.getAttribute('href') || '', m = '';
    if (h.indexOf('tel:') === 0) m = 'phone';
    else if (h.indexOf('wa.me') !== -1) m = 'whatsapp';
    else if (h.indexOf('viber:') === 0) m = 'viber';
    else if (h.indexOf('t.me/') !== -1) m = 'telegram';
    else if (h.indexOf('mailto:') === 0) m = 'email';
    if (!m) return;
    window.gtag('event', 'contact_click', { method: m, page_path: location.pathname });
    if (m === 'phone' || m === 'whatsapp' || m === 'viber') {
      window.gtag('event', 'generate_lead', { event_category: 'direct_contact', event_label: m, page_path: location.pathname });
    }
  });
  m.addEventListener('change', function () { meni(false); });
})();
