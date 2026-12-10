// StructuRad — portale: logo animato e sfondo con «STRUCTURAD» tracciato.
(function () {
  'use strict';

  // logo SVG inserito nella pagina (serve per animarne il tratto)
  fetch('assets/img/structurad-logo.svg')
    .then((r) => r.text())
    .then((testo) => {
      const doc = new DOMParser().parseFromString(testo, 'image/svg+xml');
      const svg = doc.documentElement;
      if (!svg || svg.nodeName.toLowerCase() !== 'svg') return;
      document.querySelectorAll('[data-logo]').forEach((el) => {
        const copia = document.importNode(svg, true);
        copia.removeAttribute('width');
        copia.removeAttribute('height');
        copia.setAttribute('aria-hidden', 'true');
        if (el.hasAttribute('data-disegna')) {
          copia.classList.add('logo-disegna');
          copia.querySelectorAll('path, circle, rect, line, polyline, polygon, ellipse').forEach((p) => p.setAttribute('pathLength', '1'));
        }
        el.replaceChildren(copia);
      });
    })
    .catch(() => {});

  // sfondo: griglia fitta di colonne «STRUCTURAD» (alternate al contrario); ogni lettera
  // si accende e si spegne con una dissolvenza lenta, a scacchiera rispetto alle vicine
  const PAROLA = 'STRUCTURAD';
  const LARGHEZZA = () => (window.innerWidth <= 520 ? 36 : 50);   // px per colonna
  const ALTEZZA = () => (window.innerWidth <= 520 ? 28 : 34);     // px per riga
  const riempi = (box) => {
    const colonne = Math.max(6, Math.ceil(window.innerWidth / LARGHEZZA()));
    const righe = Math.max(8, Math.ceil(window.innerHeight / ALTEZZA()));
    if (box.dataset.misura === `${colonne}x${righe}`) return;
    box.dataset.misura = `${colonne}x${righe}`;
    box.style.setProperty('--colonne', colonne);
    box.style.setProperty('--righe', righe);
    const frammento = document.createDocumentFragment();
    for (let c = 0; c < colonne; c++) {
      const parola = c % 2 ? PAROLA.split('').reverse().join('') : PAROLA;
      const inizio = (c * 3) % PAROLA.length;            // colonne sfalsate: le parole non si allineano
      for (let r = 0; r < righe; r++) {
        const s = document.createElement('span');
        s.className = `firma-lettera${(c + r) % 2 ? ' pari' : ''}${c % 3 === 2 ? ' chiara' : ''}`;
        s.textContent = parola[(inizio + r) % PAROLA.length];
        // ritardo e durata un po' diversi per lettera: il respiro non è mai sincrono
        s.style.animationDelay = `${-(Math.random() * 9).toFixed(2)}s`;
        s.style.animationDuration = `${(8 + Math.random() * 4).toFixed(2)}s`;
        frammento.appendChild(s);
      }
    }
    box.replaceChildren(frammento);
  };
  document.querySelectorAll('[data-sfondo-firma]').forEach((box) => {
    riempi(box);
    let attesa = 0;
    window.addEventListener('resize', () => { clearTimeout(attesa); attesa = setTimeout(() => riempi(box), 200); });
  });
}());
