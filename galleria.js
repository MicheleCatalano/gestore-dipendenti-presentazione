/* Apre le schermate sopra la pagina. Senza JavaScript i link portano all'immagine. */
(() => {
  const link = [...document.querySelectorAll('a.apri')];
  if (!link.length || !window.HTMLDialogElement) return;
  const d = document.createElement('dialog');
  d.className = 'galleria';
  d.setAttribute('aria-label', 'Schermata ingrandita');
  d.innerHTML = '<div class="g-alto"><p aria-live="polite"></p><button type="button" class="g-chiudi" autofocus>Chiudi ✕</button></div>'
    + '<div class="g-area"><img alt=""></div>'
    + '<button type="button" class="g-freccia g-prec" aria-label="Schermata precedente">‹</button>'
    + '<button type="button" class="g-freccia g-succ" aria-label="Schermata successiva">›</button>';
  document.body.append(d);
  const img = d.querySelector('img'), testo = d.querySelector('p'), area = d.querySelector('.g-area');
  let n = 0;
  const mostra = i => {
    n = (i + link.length) % link.length;
    const o = link[n].querySelector('img'), t = link[n].closest('figure')?.querySelector('figcaption b');
    area.classList.remove('grande');
    img.width = o.getAttribute('width'); img.height = o.getAttribute('height');
    img.src = link[n].href; img.alt = o.alt;
    testo.textContent = (t ? t.textContent : o.alt) + ' · ' + (n + 1) + ' di ' + link.length;
  };
  // Chiudere passa sempre dalla cronologia: così il tasto Indietro chiude l'immagine e non lascia la pagina.
  const chiudi = () => { if (d.open) history.back(); };
  link.forEach((a, i) => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    mostra(i); d.showModal(); document.documentElement.classList.add('ferma');
    history.pushState({ galleria: true }, '');
  }));
  addEventListener('popstate', () => { if (d.open) d.close(); });
  d.addEventListener('close', () => {
    document.documentElement.classList.remove('ferma');
    link[n].focus({ preventScroll: true }); link[n].scrollIntoView({ block: 'nearest' });
  });
  d.addEventListener('cancel', e => { e.preventDefault(); chiudi(); });
  d.querySelector('.g-chiudi').addEventListener('click', chiudi);
  d.querySelector('.g-prec').addEventListener('click', () => mostra(n - 1));
  d.querySelector('.g-succ').addEventListener('click', () => mostra(n + 1));
  area.addEventListener('click', e => { if (e.target === img) area.classList.toggle('grande'); else chiudi(); });
  d.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') mostra(n - 1);
    if (e.key === 'ArrowRight') mostra(n + 1);
  });
})();
