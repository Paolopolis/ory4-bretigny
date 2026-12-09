/* Localisation des libellés construits dans app.js (français en dur).
   Chargé APRÈS app.js : on remplace au rendu, par clé exacte, quand une
   traduction existe. Sans traduction, rien ne bouge. */
(function () {
  'use strict';
  const L = (window.ORY4_LANG === 'en' ? 'en' : 'fr');
  const C = window.ORY4_CONTENT && window.ORY4_CONTENT[L];
  if (!C || !C.ui || !C.ui.hint) return;
  // Le moteur cherche la PLUS LONGUE clé qui commence au curseur, jamais une
  // sous-chaîne au hasard : « hypothèse » traduit dans « hypothèses » laissait
  // un mélange de langues, et « Voir le » traversait les balises.
  const H = Object.assign({}, C.ui.hint || {}, C.ui.strings || {});
  const keys = Object.keys(H).filter(k => k.length > 3);
  const cut = t => t.replace(/\s+/g, ' ').trim();

  function fix() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (w.nextNode()) {
      const t = w.currentNode;
      if (t.parentElement && /^(SCRIPT|STYLE|SVG)$/.test(t.parentElement.tagName)) continue;
      if (t.nodeValue.trim()) hits.push(t);
    }
    if (!keys.length) return;
    hits.forEach(t => {
      const src = t.nodeValue;
      // Une clé ne s'applique que si elle correspond au texte ENTIER du nœud
      // (espaces de mise en forme tolérés). Aucun remplacement partiel.
      const full = cut(src);
      if (H[full]) { t.nodeValue = src.replace(src.trim(), H[full]); return; }
    });
  }
  fix();
  window.addEventListener('load', fix);
  // après les bascules de rôle / scénario qui reconstruisent des panneaux
  document.addEventListener('click', () => setTimeout(fix, 0), true);
})();
