/* Giro guidato: schermate con il punto da toccare. L'indirizzo (#ferie) apre direttamente un percorso. */
(() => {
  const passi = JSON.parse(document.getElementById('t-dati').textContent);
  const scelte = [...document.querySelectorAll('[data-giro]')], nomi = scelte.map(b => b.dataset.giro);
  const el = id => document.getElementById('t-' + id), area = document.querySelector('.t-area'), foto = document.querySelector('.t-foto');
  let giro = nomi.includes(location.hash.slice(1)) ? location.hash.slice(1) : nomi[0], i = 0;
  const lista = () => passi.filter(p => p.giro === giro);
  const mostra = () => {
    const l = lista(), p = l[i], ultimo = i === l.length - 1, punto = el('punto'), img = el('img');
    scelte.forEach(b => b.setAttribute('aria-pressed', b.dataset.giro === giro));
    foto.classList.toggle('tel', p.tel); foto.classList.toggle('pc', !p.tel);
    img.width = p.w; img.height = p.h; img.src = 'img/' + p.img + '.webp'; img.alt = p.titolo;
    el('chi').textContent = p.chi; el('passo').textContent = 'passo ' + (i + 1) + ' di ' + l.length;
    el('titolo').textContent = p.titolo; el('descr').textContent = p.testo;
    punto.hidden = !p.box || ultimo;
    if (!punto.hidden) {
      const [x, y, w, h] = p.box;
      Object.assign(punto.style, { left: x + '%', top: y + '%', width: w + '%', height: h + '%' });
      punto.setAttribute('aria-label', 'Vai avanti: ' + l[i + 1].titolo);
    }
    el('indietro').disabled = i === 0;
    const k = nomi.indexOf(giro);
    el('avanti').textContent = !ultimo ? 'Avanti' : k < nomi.length - 1 ? 'Prossimo: ' + scelte[k + 1].querySelector('b').textContent : 'Ricomincia';
    // Su schermi stretti le pagine da computer scorrono: si porta in vista il punto da toccare.
    area.scrollLeft = p.box ? (p.box[0] + p.box[2] / 2) / 100 * foto.offsetWidth - area.clientWidth / 2 : 0;
    const succ = l[i + 1]; if (succ) new Image().src = 'img/' + succ.img + '.webp';
  };
  const scegli = g => { giro = g; i = 0; history.replaceState(null, '', '#' + g); mostra(); };
  const avanti = () => { if (i < lista().length - 1) { i++; mostra(); } else scegli(nomi[(nomi.indexOf(giro) + 1) % nomi.length]); };
  const indietro = () => { if (i > 0) { i--; mostra(); } };
  scelte.forEach(b => b.addEventListener('click', () => scegli(b.dataset.giro)));
  el('avanti').addEventListener('click', avanti); el('punto').addEventListener('click', avanti); el('indietro').addEventListener('click', indietro);
  document.addEventListener('keydown', e => { if (e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === 'ArrowRight') avanti(); if (e.key === 'ArrowLeft') indietro(); });
  mostra();
})();
