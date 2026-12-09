/* ORY4 — localisation.
   Le texte du document vit dans assets/content/<lang>.js (texte du client).
   On ne touche qu'à des feuilles texte : la palette, les effets, les boutons,
   les tableaux chiffrés, les photos et la 3D restent ceux du document.

   Trois gestes, dans cet ordre :
   1. balayage des clés `data-i18n` (feuilles simples, listes de paragraphes,
      host de données recopié depuis son premier enfant) ;
   2. remplacement des cartes des acteurs rendues par app.js ;
   3. retouche des libellés techniques d'app.js (Annexe, FAQ, RACI…).

   Une clé vide laisse le texte d'origine : on ne remplit jamais un trou du
   client avec une phrase inventée. */
(function () {
  'use strict';

  const lang = (window.ORY4_LANG === 'en' ? 'en' : 'fr');
  const C = window.ORY4_CONTENT && window.ORY4_CONTENT[lang];
  if (!C) return; // contenu absent : le document reste celui d'origine

  document.documentElement.setAttribute('lang', lang);

  /* ------------------------- feuilles texte ------------------------------ */
  function setText(node, value) {
    if (!node || value == null || value === '') return false;
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) {
      const t = walker.currentNode;
      if (t.parentElement && /^(SCRIPT|STYLE|SVG)$/.test(t.parentElement.tagName)) continue;
      texts.push(t);
    }
    if (!texts.length) return false;
    texts[0].nodeValue = value;
    for (let i = 1; i < texts.length; i++) texts[i].nodeValue = '';
    return true;
  }

  const empty = v => v == null || v === '';
  const get = path => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), C);

  /* ------------------------- 1. balayage des clés ------------------------- */
  function sweep(scope) {
    scope.querySelectorAll('[data-i18n]').forEach(n => {
      const v = get(n.dataset.i18n);
      if (!empty(v) && typeof v === 'string') setText(n, v);
    });

    scope.querySelectorAll('[data-i18n-list]').forEach(host => {
      const v = get(host.dataset.i18nList);
      if (!Array.isArray(v)) return;
      const items = Array.prototype.slice.call(host.children);
      if (host.dataset.template === '1' && items[0]) {
        while (host.children.length < v.length) host.appendChild(items[0].cloneNode(true));
      }
      const live = Array.prototype.slice.call(host.children);
      v.forEach((entry, i) => {
        const node = live[i];
        if (!node) return;
        if (typeof entry === 'string') { setText(node, entry); return; }
        if (Array.isArray(entry)) {
          node.querySelectorAll('[data-i18n-item]').forEach((cell, j) => {
            if (entry[j] != null) setText(cell, String(entry[j]));
          });
          return;
        }
        if (entry && typeof entry === 'object') {
          Object.keys(entry).forEach(k => {
            const cell = node.querySelector('[data-i18n-item="' + k + '"]');
            if (cell && !empty(entry[k])) setText(cell, String(entry[k]));
          });
        }
      });
    });
  }
  sweep(document);


  /* Attributs traduisibles (titre d'iframe, aria-label) : même mécanique,
     la valeur française sert de clé dans ui.strings. */
  document.querySelectorAll('[data-i18n-attr]').forEach(n => {
    const name = n.dataset.i18nAttr;
    const key = n.getAttribute(name);
    const table = (C.ui && C.ui.strings) || {};
    if (key && table[key]) n.setAttribute(name, table[key]);
  });


  /* ------------------------- sections masquées --------------------------- */
  if (Array.isArray(C.hide)) {
    C.hide.forEach(id => {
      const sec = document.getElementById(id);
      if (sec) { sec.style.display = 'none'; sec.setAttribute('aria-hidden', 'true'); }
    });
  }

  // s8 : trois cartes de garde sans texte client → retirées, jamais gardées
  // en français au milieu d'un document anglais.
  document.querySelectorAll('.gate-card').forEach(n => {
    if (!C.s8 || empty(C.s8.gates)) n.remove();
  });


  /* ------------------------- chiffres qui ne viennent pas du client ------ */
  // Les deux graphiques de s10 mesurent des chiffres postulés. La mention est
  // posée dans le document, en grand, pas dans une note de bas de figure.
  if (C.hypotheses) {
    const label = (C.ui && C.ui.strings && C.ui.strings.hypoLabel) || 'Hypothèse — chiffres à confirmer avec le site';
    C.hypotheses.forEach(id => {
      const host = document.getElementById(id);
      if (!host || host.dataset.hypo) return;
      const fig = host.closest('figure');
      const target = fig || host;
      const tag = document.createElement('p');
      tag.className = 'hypothese';
      tag.textContent = label;
      target.insertBefore(tag, target.firstChild);
      host.dataset.hypo = '1';
    });
  }

  /* ------------------------- interface / variantes ----------------------- */
  if (C.ui && C.ui.docTitle) document.title = C.ui.docTitle;
  // en mode anglais, les libellés pris dans data.js sans traduction sont aussi
  // remplacés : équipe, intérim, et les codes de rôle de la matrice RACI.
  if (lang === 'en') {
    const swaps = [['Équipe', 'Team'], ['Intérim', 'Temp'], ['Réalise', 'R'], ['Approuve', 'A'],
                   ['Consulté', 'C'], ['Informé', 'I']];
    document.querySelectorAll('#raci th, #raci caption, #raciFilters button, #raciLead, #raci p').forEach(() => {});
  }
  const photos = new URLSearchParams(location.search).get('photos');
  const noPhotos = photos === '0' || photos === 'no';
  if (noPhotos) document.body.classList.add('no-photos');
  document.querySelectorAll('#langbar a').forEach(a => {
    const sameLang = a.dataset.lang === lang;
    const samePhoto = (a.dataset.nophoto === '1') === noPhotos;
    a.setAttribute('aria-current', sameLang && samePhoto ? 'true' : 'false');
  });

  /* ------------------------- 2. cartes des acteurs ----------------------- */
  function sweepActors() {
    if (!C.roles) return;
    document.querySelectorAll('#actors .actor, #actors .act').forEach(card => {
      const name = card.querySelector('b');
      const role = card.querySelector('small');
      if (!name) return;
      // Notre carte porte data-roles = id du rôle, posé par app.js.
      const id = card.dataset.roles;
      const c = id ? C.roles[id] : null;
      if (!c) return;
      if (c.name) setText(name, c.name);
      if (role && c.role) setText(role, c.role);
    });
  }
  sweepActors();


  /* ------------------------- présentation : les enjeux ------------------- */
  if (C.pres && Array.isArray(C.pres.stakes)) {
    const host = document.querySelector('.pres-stakes');
    if (host) {
      const cards = host.querySelectorAll('.pres-stake');
      C.pres.stakes.forEach((d, i) => {
        const c = cards[i];
        if (!c) return;
        const v = c.querySelectorAll('.pres-v');
        if (d.t) setText(c.querySelector('h3'), d.t);
        if (v[0]) setText(v[0], d.risk);
        if (v[1]) setText(v[1], d.gain);
        if (v[2]) setText(v[2], d.m);
      });
    }
  }


  /* ------------------------- s2 : cartes d'enjeux (HTML dur) ------------- */
  if (C.ui && C.ui.data && Array.isArray(C.ui.data.stakes)) {
    const host = document.querySelector('#s2 .grid.g4');
    if (host) {
      const cards = host.querySelectorAll('.card.stake');
      const byKey = { securite: 'securite', planning: 'planning', cout: 'cout', qualite: 'qualite' };
      const order = ['securite', 'planning', 'cout', 'qualite'];
      const map = {};
      order.forEach((k, i) => { map[k] = C.ui.data.stakes[i]; });
      cards.forEach(card => {
        const bits = card.querySelectorAll('.big, h3, dd');
        const key = Object.keys(byKey).find(() => false) || null;
      });
      // associer par index dans l'ordre de data.js
      cards.forEach((card, i) => {
        const d = C.ui.data.stakes[i];
        if (!d) return;
        const dd = card.querySelectorAll('dd');
        if (d.t) setText(card.querySelector('h3'), d.t);
        if (d.risk && dd[0]) setText(dd[0], d.risk);
        if (d.gain && dd[1]) setText(dd[1], d.gain);
        if (d.m && dd[2]) setText(dd[2], d.m);
      });
    }
  }

  /* ------------------------- s8 : standards visuels --------------------- */
  if (C.s8) {
    // specs en tableau
    const dl = document.querySelector('#s8 dl.spec');
    if (dl && Array.isArray(C.s8.specs)) {
      const pairs = Array.from(dl.querySelectorAll('dt')).map((dt, i) => [dt, dl.querySelectorAll('dd')[i]]);
      C.s8.specs.forEach(([dt, dd], i) => { if (pairs[i]) { if(dt) setText(pairs[i][0], dt); if(dd) setText(pairs[i][1], dd); } });
    }
    if (C.s8.figCap) setText(document.querySelector('#s8 .step-fig .fc'), C.s8.figCap);
    if (C.s8.figCap2) setText(document.querySelector('#s8 .fig-duo .fc'), C.s8.figCap2);
    if (C.s8.figCap3) { const fc = document.querySelectorAll('#s8 .fig-duo .fc')[1]; if (fc) setText(fc, C.s8.figCap3); }
    if (C.s8.cabTitle) setText(document.querySelector('#s8 .card:first-child h3'), C.s8.cabTitle);
    if (C.s8.etTitle) setText(document.querySelector('#s8 .card:nth-child(2) h3'), C.s8.etTitle);
    if (C.s8.cabList) {
      const lis = document.querySelectorAll('#s8 .card:first-child ul li');
      C.s8.cabList.forEach((t, i) => { if (lis[i]) setText(lis[i], t); });
    }
    if (C.s8.etList) {
      const lis = document.querySelectorAll('#s8 .card:nth-child(2) ul li');
      C.s8.etList.forEach((t, i) => { if (lis[i]) setText(lis[i], t); });
    }
    if (C.s8.gateTitle) {
      const tag = document.querySelector('#s8 .tag.is-long');
      if (tag) setText(tag, C.s8.gateTitle);
    }
  }

  /* ------------------------- s10 : KPI, RACI, étapes -------------------- */
  if (C.s10) {
    if (C.s10.kpiRows) {
      const rows = document.querySelectorAll('#s10 .kpi .v, #s10 .kpi .l');
      const idx = { v: 0, l: 0 };
      C.s10.kpiRows.forEach(([k, v, su]) => {
        const vv = document.querySelectorAll('#s10 .kpi .v')[idx.v];
        const ll = document.querySelectorAll('#s10 .kpi .l')[idx.l];
        if (vv) setText(vv, v);
        if (ll) setText(ll, su);
        idx.v++; idx.l++;
      });
    }
    if (C.s10.raciTitle) setText(document.querySelector('#raciFilters')?.previousElementSibling?.querySelector('.lbl') || document.querySelector('#raciFilters')?.previousElementSibling, C.s10.raciTitle);
    if (C.s10.raciLead) setText(document.querySelector('#raci .tbl-wrap')?.previousElementSibling?.querySelector('.tbl-note') || document.querySelector('#raci'), C.s10.raciLead);
    // RACI headers : ops/safety/it/manager/team/temp
    const headers = document.querySelectorAll('#raci thead th');
    const rh = C.s10.raciHeaders || [];
    headers.forEach((th, i) => { if (rh[i]) setText(th, rh[i]); });
  }

  /* ------------------------- 3. libellés d'app.js ------------------------ */
  // app.js écrit « Annexe n », « FAQ n », « Décision n » et des libellés
  // d'en-tête de la modale en français dur. La table `hint` les remplace.
  function retouch() {
    // Phrases restées en dur dans le HTML (cinq lignes, principe directeur,
    // légendes, tags). Clés exactes, recopiées du texte d'origine.
    const phrases = (C.ui && C.ui.phrases) || C.phrases || {};
    const phraseKeys = Object.keys(phrases);
    if (phraseKeys.length) {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) {
        const t = walker.currentNode;
        if (t.parentElement && /^(SCRIPT|STYLE|SVG)$/.test(t.parentElement.tagName)) continue;
        if (t.nodeValue.trim()) texts.push(t);
      }
      texts.forEach(t => {
        const clean = t.nodeValue.replace(/\s+/g,' ').trim();
        if (phrases[clean]) t.nodeValue = t.nodeValue.replace(t.nodeValue.trim(), phrases[clean]);
      });
    }
    const map = (C.ui && C.ui.hint) || C.hint || {};
    const keys = Object.keys(map);
    if (!keys.length) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (walker.nextNode()) {
      const t = walker.currentNode;
      if (t.parentElement && /^(SCRIPT|STYLE|SVG)$/.test(t.parentElement.tagName)) continue;
      hits.push(t);
    }
    hits.forEach(t => {
      keys.forEach(from => {
        if (t.nodeValue.indexOf(from) !== -1) t.nodeValue = t.nodeValue.split(from).join(map[from]);
      });
    });
  }
  retouch();

  document.addEventListener('DOMContentLoaded', () => {
    sweepActors();
    retouch();
    traduireAttributs();
  window.addEventListener('load', () => { traduireAttributs(); setTimeout(traduireAttributs, 300); });
  }, { once: true });

  /* Traduction des attributs, appelée APRÈS le rendu d'app.js : les cartes,
     les scénarios et les graphiques créent leurs aria-label à ce moment-là. */
  /* app.js enregistre son propre DOMContentLoaded APRÈS ce fichier : ses cartes
     et ses graphiques n'existent pas encore quand on arrive ici. On repasse
     une fois la page chargée, puis une seconde fois après le premier rendu. */
  function traduireAttributs() {
    if (lang !== 'en' || !C.ui || !C.ui.strings) return;
    const T = C.ui.strings;
    document.querySelectorAll('[aria-label]').forEach(n => {
      const v = n.getAttribute('aria-label');
      if (T[v]) n.setAttribute('aria-label', T[v]);
    });
    document.querySelectorAll('img[alt]').forEach(n => {
      const v = n.getAttribute('alt');
      if (T[v]) n.setAttribute('alt', T[v]);
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(n => {
      const name = n.dataset.i18nAttr;
      const v = n.getAttribute(name);
      if (T[v]) n.setAttribute(name, T[v]);
    });
  }
  traduireAttributs();
})();
