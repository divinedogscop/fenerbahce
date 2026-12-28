// Mevki filtresi
document.querySelectorAll('[data-filtre]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-filtre]').forEach(x => x.classList.toggle('active', x === b));
  document.querySelectorAll('[data-mevki]').forEach(k => k.classList.toggle('d-none', b.dataset.filtre !== 'hepsi' && k.dataset.mevki !== b.dataset.filtre));
}));
// Oyuncu penceresi
document.getElementById('oyuncuModal').addEventListener('show.bs.modal', e => {
  const d = e.relatedTarget.dataset;
  document.getElementById('mAd').textContent = d.ad;
  document.getElementById('mBilgi').textContent = d.bilgi;
  const r = document.getElementById('mResim');
  r.src = d.resim;
  r.alt = d.ad + ' fotoğrafı';
});
// Form doğrulama
const form = document.getElementById('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  form.reset();
  form.classList.remove('was-validated');
  document.getElementById('basari').classList.remove('d-none');
});

// Belirme efekti: bölüm ekranda görünmeye başlayınca "gorundu" sınıfı eklenir
document.documentElement.classList.add('js');
const gozcu = new IntersectionObserver(liste => liste.forEach(o => {
  if (o.isIntersecting) {
    o.target.classList.add('gorundu');
    gozcu.unobserve(o.target);
  }
}));
document.querySelectorAll('.belir').forEach(b => gozcu.observe(b));
// Telefonda menüden bir bağlantı seçilince menü kapanır
document.querySelectorAll('#linkler .nav-link').forEach(a => a.addEventListener('click', () => {
  const m = document.getElementById('linkler');
  if (m.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(m).hide();
}));