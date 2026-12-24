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
  document.addEventListener('click', function (e) { if (z.classList.contains('otvoren') && !z.contains(e.target)) meni(false); });
  m.addEventListener('change', function () { meni(false); });
})();
