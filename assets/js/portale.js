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

  // sfondo: colonne di lettere solo contorno, tracciate e cancellate da un tratto sottile
  const NS = 'http://www.w3.org/2000/svg';
  const PAROLA = 'STRUCTURAD';
  const INVERSA = PAROLA.split('').reverse().join('');
  const PASSO = 118;
  const svgColonna = (parola) => {
    const lettere = (parola + parola + parola).split('');
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 100 ${lettere.length * PASSO}`);
    svg.setAttribute('class', 'firma-svg');
    lettere.forEach((c, k) => {
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', '50');
      t.setAttribute('y', String((k + 1) * PASSO - 24));
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('class', `firma-lettera onda-${k % 10}`);
      t.textContent = c;
      svg.appendChild(t);
    });
    return svg;
  };
  document.querySelectorAll('[data-sfondo-firma]').forEach((box) => {
    const colonne = [];
    for (let i = 0; i < 8; i++) {
      const col = document.createElement('div');
      col.className = `firma-colonna ${i % 2 ? 'sale' : 'scende'} velocita-${i % 3} sfasata-${i % 4}`;
      const parola = i % 2 ? INVERSA : PAROLA;
      col.append(svgColonna(parola), svgColonna(parola));
      colonne.push(col);
    }
    box.replaceChildren(...colonne);
  });
}());
