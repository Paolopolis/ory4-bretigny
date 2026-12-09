/* ORY4 Brétigny — DUI : rendu, rôles, scénarios, RACI, 3D. */
(function () {
  'use strict';
  const D = window.ORY4;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Contenu client de la langue courante (chargé avant ce fichier). */
  const _loc = (function () {
    const L = window.ORY4_CONTENT && window.ORY4_CONTENT[(window.ORY4_LANG === 'en' ? 'en' : 'fr')];
    return L || {};
  })();

  /* ---------------- rôles ---------------- */
  const ROLE_KEYS = ['top', 'mgr', 'amz-sm', 'ops', 'safety', 'it', 'team', 'temp'];
  const ACTORS = [
    { id: 'top', tone: 'ink', ini: 'TM', name: 'Top Management Marchmont', role: 'Arbitre et approuve',
      slot: 'Sur sollicitation', trig: 'Stratégie proposée, coût cible, jalon atteint', act: 'Approuver les 6 décisions, le coût et l’appel des intérimaires',
      deliv: 'Fiche stratégie signée (Annexe 8)', to: 'Manager Marchmont', ch: 'Réunion + décision écrite' },
    { id: 'mgr', tone: 'hot', ini: 'MG', name: 'Manager / Team Leader Marchmont', role: 'Point de contact unique, pilote terrain',
      slot: '3x8, joignable par annuaire', trig: 'Kick-off, blocage, table terminée, revue', act: 'Orchestrer, contrôler, signer la checklist, escalader',
      deliv: 'Checklist signée, CR sous 24 h, registres', to: 'Amazon Ops/Safety/IT + Top', ch: 'Slack + talkie-walkie + email' },
    { id: 'amz-sm', tone: 'blue', ini: 'SM', name: 'Amazon Site Manager & PM', role: 'Décideur final côté Amazon, interface projet',
      slot: 'Matin / soir selon créneaux', trig: 'Arbitrage bloquant, escalade', act: 'Trancher, valider les principes, débloquer',
      deliv: 'Décision Amazon', to: 'Health de toutes les parties', ch: 'Réunion, email' },
    { id: 'ops', tone: 'blue', ini: 'OP', name: 'Amazon Ops', role: 'Implantation, cab management, distances, hauteurs',
      slot: 'Titulaire + backup : matin, soir, WE, fériés', trig: 'Liste nominative, photo cab, demande de PV', act: 'Enregistrer, photographier le standard, signer le volet Ops',
      deliv: 'Confirmation welcoming, photo de référence, PV Ops', to: 'Manager Marchmont', ch: 'Email obligatoire' },
    { id: 'safety', tone: 'amber', ini: 'SF', name: 'Amazon Safety', role: 'Permis de travail, documents et autorisations',
      slot: 'Titulaire + backup par créneau', trig: 'Demande de permis, coupe/perçage', act: 'Délivrer permis et autorisations, signer le volet Safety',
      deliv: 'Permis signés, PV Safety', to: 'Manager Marchmont', ch: 'Email obligatoire' },
    { id: 'it', tone: 'violet', ini: 'IT', name: 'Amazon IT', role: 'Alimentation, câblage, connectivité, standard cable',
      slot: 'Titulaire + backup par créneau', trig: 'Annexe ETZ2 proposée, câblage réalisé', act: 'Approuver le standard ETZ2, signer le volet IT',
      deliv: 'Approbation ETZ2, PV IT', to: 'Manager + binômes', ch: 'Email obligatoire' },
    { id: 'team', tone: 'teal', ini: 'B', name: 'Équipe Marchmont / Binômes', role: '7 opérateurs en binômes, une caisse numérotée par binôme',
      slot: 'Poste de travail', trig: 'Table à monter, table terminée', act: 'Monter, câbler, tester, remplir la checklist',
      deliv: 'Table conforme, checklist binôme', to: 'Manager Marchmont', ch: 'Remise directe + checklist' },
    { id: 'temp', tone: 'slate', ini: 'IN', name: 'Intérimaires Démontage', role: '2 personnes dédiées au démontage',
      slot: 'Appelés au jalon 10–20 tables', trig: 'Décision Top Management', act: 'Démonter les anciennes tables et stocker',
      deliv: 'Anciennes tables démontées et stockées', to: 'Manager Marchmont', ch: 'Briefing d’accueil' }
  ];

  /* Traduction des titres et libellés du document, par liste et par index. */
  (function TRADUIRE() {
    const T = (_loc.ui && _loc.ui.data) || null;
    if (!T || !window.ORY4) return;
    const keys = ['STAKES', 'DECISIONS', 'FRICTIONS', 'PHASES', 'RACI', 'INTERACTIONS',
                  'TIMELINE', 'KPI', 'RULES', 'GLOSSARY', 'FAQ', 'OPEN_POINTS', 'ANNEXES'];
    keys.forEach(name => {
      const list = window.ORY4[name], table = T[name.toLowerCase()];
      if (!Array.isArray(list) || !Array.isArray(table)) return;
      table.forEach((src, i) => {
        const dst = list[i];
        if (!dst || !src || typeof src !== 'object') return;
        Object.keys(dst).forEach(k => {
          if (typeof dst[k] === 'string' && typeof src[k] === 'string' && src[k]) dst[k] = src[k];
        });
      });
    });
    if (Array.isArray(T.checklist) && Array.isArray(window.ORY4.CHECKLIST) &&
        T.checklist.length === window.ORY4.CHECKLIST.length) {
      T.checklist.forEach((t, i) => { if (typeof t === 'string' && t) window.ORY4.CHECKLIST[i] = t; });
    }
  })();

  /* Traduction des acteurs, par index, quand la langue n'est pas le français. */
  (function ACTORS_TRADUITS() {
    const T = (_loc.ui && _loc.ui.data && _loc.ui.data.actors) || null;
    if (!T) return;
    ACTORS.forEach((a, i) => { Object.assign(a, T[i] || {}); });
  })();

  /* ---------------- rendu acteurs ---------------- */
  function renderActors() {
    const host = $('#actors');
    ACTORS.forEach(a => {
      const b = el('button', 'card actor hotspot');
      b.type = 'button';
      b.dataset.tone = a.tone;
      b.dataset.roles = a.id;
      b.setAttribute('aria-label', 'Fiche ' + a.name);
      b.innerHTML = '<span class="ini">' + a.ini + '</span><span><b>' + a.name + '</b><small>' + a.role + '</small></span><span class="dot"></span>';
      b.addEventListener('click', () => openActor(a));
      host.appendChild(b);
    });
  }

  function openActor(a) {
    $('#mt').textContent = a.name;
    $('#mr').textContent = a.role;
    const fields = [['Créneau', a.slot], ['Déclencheur', a.trig], ['Action clé', a.act], ['Livrable', a.deliv], ['Destinataire', a.to], ['Canal', a.ch]];
    $('#md').innerHTML = fields.map(f => '<dt>' + f[0] + '</dt><dd>' + f[1] + '</dd>').join('');
    const m = $('#modal'); m.classList.add('on'); m.setAttribute('aria-hidden', 'false');
    $('.x', m).focus();
  }
  function closeModal() { const m = $('#modal'); m.classList.remove('on'); m.setAttribute('aria-hidden', 'true'); }
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ---------------- frictions ---------------- */
  /* Un seul tableau, trois colonnes : ce qui s'est passé, pourquoi, ce qui
     le règle. Quatorze lignes d'affilée restent un mur, donc chaque famille
     de cause est un bloc qu'on ouvre, dans l'ordre du parcours. */
  const FRIC_FAMILLES = (function () {
    const T = _loc.ui && _loc.ui.data && _loc.ui.data.fricFamilies;
    const base = [
      { t: 'Accès et présence sur site', de: 0, a: 2 },
      { t: 'Personnes et relais', de: 2, a: 5 },
      { t: 'Site et moyens', de: 5, a: 7 },
      { t: 'Standard et validation', de: 7, a: 9 },
      { t: 'Équipe et gouvernance', de: 9, a: 14 }
    ];
    if (Array.isArray(T)) T.forEach((t, k) => { if (base[k] && t) base[k].t = t; });
    return base;
  })();
  function renderFrictions() {
    const host = $('#frictions');
    host.innerHTML = FRIC_FAMILLES.map((f, i) => {
      const lignes = D.FRICTIONS.slice(f.de, f.a);
      return '<details class="fric-fam"' + (i === 0 ? ' open' : '') + '>' +
        '<summary><span class="ff-n">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="ff-t">' + f.t + '</span>' +
        '<span class="ff-c">' + lignes.length + ' friction' + (lignes.length > 1 ? 's' : '') + '</span>' +
        '</summary><div class="ff-body">' +
        lignes.map(l =>
          '<div class="fr">' +
            '<div class="fr-what"><span class="fr-n">' + String(l.n).padStart(2, '0') + '</span>' +
              '<b>' + l.t + '</b><p>' + l.d + '</p>' +
              '<span class="fr-cost">' + l.cost + '</span></div>' +
            '<div class="fr-fix"><span class="fr-lbl">' + ((_loc.ui && _loc.ui.hint && _loc.ui.hint['Réponse']) || 'Réponse') + '</span><p>' + l.fix + '</p></div>' +
          '</div>').join('') +
        '</div></details>';
    }).join('');
  }

  /* ---------------- swimlanes ---------------- */
  const LANES = (function () {
    const T = _loc.ui && _loc.ui.data && _loc.ui.data.lanes;
    const base = [
      { id: 'Gouvernance', tone: '', nodes: [
        { ph: 'P0', t: 'Kick-off · RACI signé', cls: 'hand' },
        { ph: 'P1', t: 'Spécification Entrée/Sortie', cls: '' },
        { ph: 'P5', t: 'Revue hebdo · CR < 24 h', cls: 'hand' },
        { ph: 'P6', t: 'Clôture · REX', cls: '' } ] },
      { id: 'Préparation', tone: '', nodes: [
        { ph: 'P2', t: 'Liste J-7 · welcoming J-1', cls: '' },
        { ph: 'P2', t: 'Badges · annuaire · zones', cls: 'hand' },
        { ph: 'P2', t: 'Permis Safety · inventaire kits', cls: '' },
        { ph: 'GO', t: 'Accès confirmé + zones prêtes', cls: 'gate' } ] },
      { id: 'Exécution', tone: '', nodes: [
        { ph: 'P3', t: 'Monter 10–20 tables', cls: 'hand' },
        { ph: 'GO', t: 'Zone de stockage libre', cls: 'gate' },
        { ph: 'P3', t: 'Démontage par 2 intérimaires', cls: '' },
        { ph: 'P3', t: 'Câblage ETZ2 · cab ORY4', cls: 'hand' } ] },
      { id: 'Preuve', tone: '', nodes: [
        { ph: 'P4.1', t: 'Checklist Marchmont signée', cls: '' },
        { ph: 'P4.2', t: 'PV Amazon Ops + Safety + IT', cls: '' },
        { ph: 'NO-GO', t: 'Bloc manquant', cls: 'gate nogo' },
        { ph: 'GO', t: 'Mise en service', cls: 'gate' } ] }
    ];
    if (T && Array.isArray(T.names)) T.names.forEach((t, k) => { if (base[k] && t) base[k].id = t; });
    if (T && Array.isArray(T.nodes)) T.nodes.forEach((list, k) => {
      if (!base[k] || !Array.isArray(list)) return;
      list.forEach((t, m) => { if (base[k].nodes[m] && t) base[k].nodes[m].t = t; });
    });
    return base;
  })();
  function renderLanes() {
    const host = $('#lanes');
    LANES.forEach(l => {
      const row = el('div', 'lane');
      const ln = el('div', 'ln', l.id);
      const lc = el('div', 'lc');
      l.nodes.forEach(n => {
        const c = el('div', 'node ' + n.cls);
        c.innerHTML = '<span class="ph">' + n.ph + '</span>' + n.t;
        lc.appendChild(c);
      });
      row.appendChild(ln); row.appendChild(lc); host.appendChild(row);
    });
  }

  /* ---------------- checklist kick-off ---------------- */
  /* Texte client d'une liste, par index. Français si absente. */
  const _d = (k) => (_loc.ui && _loc.ui.data && _loc.ui.data[k]) || null;
  const _i = (list, table, k) => (Array.isArray(table) && table[k]) ? table[k] : list[k];
  const _frag = (s) => (_loc.ui && _loc.ui.strings && _loc.ui.strings[s]) || s;

  const KICK = ['Contacts Ops / Safety / IT nommés (titulaire + backup, par créneau)', 'Emails de chaque contact collectés et vérifiés', 'RACI signé par les deux parties', 'Badges de mission approuvés', 'ETZ2 Metz approuvé comme référence unique', 'Stratégie d’équipe approuvée', 'Revue hebdomadaire et CR sous 24 h approuvés', 'Slack et talkie-walkie attribués au manager'];

  const KICK_T = _d('kick');
  function checkboxList(host, items, prefix) {
    const wrap = el('div', 'ck');
    wrap.id = prefix;
    items.forEach((t, i) => {
      const id = prefix + '-c' + i;
      const l = el('label', '');
      const tt = KICK_T && items === KICK ? KICK_T[i] : t;
      l.innerHTML = '<input type="checkbox" id="' + id + '"><span>' + tt + '</span>';
      wrap.appendChild(l);
    });
    host.appendChild(wrap);
    return wrap;
  }

  /* ---------------- IO table ---------------- */
  const IO = [
    ['Lignes de production', 'Liste des lignes, plan d’implantation', 'Lignes équipées et conformes', 'Ops (exigence) / Marchmont (exécution)', 'Amazon / Marchmont'],
    ['Rôle de chaque partie', 'Qui fait quoi, qui fournit quoi', 'RACI signé', 'Les deux', 'Les deux'],
    ['Tables (démontage / montage)', 'Quelles tables, quelles pièces, quoi garder', 'Tables montées, anciennes retirées ou stockées', 'Marchmont', 'Amazon'],
    ['Éléments à garder / jeter', 'Liste des pièces et visserie réutilisables', 'Éléments conservés et tracés', 'Marchmont, sur décision Amazon', 'Amazon'],
    ['Outillage et équipements', 'Qui fournit quoi (périmètre Marchmont / Amazon)', 'Outils disponibles et conformes', 'Les deux', 'Les deux'],
    ['Cab management', 'Photo de référence ORY4 confirmée par Ops', 'Table conforme', 'Ops / Marchmont', 'Amazon Ops'],
    ['Cable management', 'Référence ETZ2 Metz + photos', 'Câblage conforme ETZ2', 'IT / Marchmont', 'IT + Ops'],
    ['Distance rampe-table', 'Valeur à relever sur site (2 cm ou 5 cm)', 'Mesure conforme', 'Ops / Marchmont', 'Amazon'],
    ['Emplacements des tables', 'Plan d’implantation', 'Tables aux emplacements approuvés', 'Ops / Marchmont', 'Amazon'],
    ['Hauteurs d’étagères', 'Valeur attendue', 'Étagères conformes', 'Ops / Marchmont', 'Amazon'],
    ['Alimentation / IT', 'Points et raccordements définis', 'Alimentation et connectivité vérifiées', 'IT / Marchmont', 'IT'],
    ['Sécurité / permis', 'Permis et autorisations préparés', 'Permis signés, postes tracés', 'Safety / Marchmont', 'Safety'],
    ['Accès / badges', 'Liste nominative + welcoming', 'Badges remis et registre ouvert', 'Ops / Marchmont', 'Ops'],
    ['Validation des tables', 'Checklist interne + PV', 'PV 3 volets signés', 'Marchmont / Amazon', 'Amazon']
  ];
  /* Le tableau Entrée/Sortie fait 14 lignes : d'un seul tenant c'est un mur,
     et personne ne le lit. On le découpe en quatre familles — accès, standard,
     outillage, preuve — chaque famille étant un bloc qu'on ouvre à la demande.
     Le contenu ne change pas, seule la lecture est séquencée. */
  (function () {
    const T = _d('io');
    if (Array.isArray(T)) T.forEach((r, i) => { if (IO[i] && Array.isArray(r)) IO[i] = r; });
  })();
  const IO_T = _d('ioFamilies');
  const IO_H = _d('ioHeaders');
  const IO_FAMILLES = [
    { t: 'Accès et gouvernance', d: 'Qui entre, sous quel badge, avec quel interlocuteur.', de: 0, a: 2 },
    { t: 'Standards visuels', d: 'Cab management, câblage ETZ2, distances, hauteurs, emplacements.', de: 5, a: 9 },
    { t: 'Outillage et moyen', d: 'Qui fournit quoi, ce qu’on garde, ce qu’on jette.', de: 2, a: 5 },
    { t: 'Preuve et clôture', d: 'Permis, validation, mise en service.', de: 9, a: 14 }
  ];
  function renderIO() {
    const host = $('#io');
    host.innerHTML = IO_FAMILLES.map((f, i) => {
      const lignes = IO.slice(f.de, f.a);
      const detail = i === 0 ? ' open' : '';
      return '<details class="io-fam"' + detail + '>' +
        '<summary><span class="io-n">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="io-t">' + ((IO_T && IO_T[i] && IO_T[i].t) || f.t) + '</span>' +
        '<span class="io-d">' + ((IO_T && IO_T[i] && IO_T[i].d) || f.d) + '</span>' +
        '<span class="io-c">' + lignes.length + '</span></summary>' +
        '<div class="tbl-wrap"><table><thead><tr>' +
        (IO_H || ['Item', 'Prérequis en entrée', 'Livrable attendu', 'Propriétaire', 'Approbateur']).map(h => '<th>' + h + '</th>').join('') +
        '</tr></thead><tbody>' +
        lignes.map(r => '<tr>' + r.map((c, k) => '<td' + (k === 0 ? ' class="key"' : '') + '>' + c + '</td>').join('') + '</tr>').join('') +
        '</tbody></table></div></details>';
    }).join('');
    labelsAll(host);
  }

  /* ---------------- timeline ---------------- */
  function renderTimeline() {
    const host = $('#timeline');
    D.TIMELINE.forEach(e => {
      const n = el('div', 'ev');
      n.dataset.roles = e.role;
      n.innerHTML = '<span class="at">' + e.at + '</span><b>' + e.t + '</b><small>' + e.owner + '</small>';
      host.appendChild(n);
    });
  }

  /* ---------------- décisions ---------------- */
  function renderDecisions() {
    const host = $('#decisions');
    const wrap = el('div', 'ck'); wrap.id = 'decisions-ck';
    D.DECISIONS.forEach(d => {
      const l = el('label', '');
      l.style.alignItems = 'flex-start';
      l.style.border = '1px solid var(--line)';
      l.style.borderRadius = '9px';
      l.style.padding = '11px 12px';
      l.innerHTML = '<input type="checkbox" aria-label="Décision ' + d.id + '"><span><b style="font-size:.86rem">Décision ' + d.id + ' — ' + d.t + '</b><span style="display:block;color:var(--ink-2);font-size:.78rem;margin-top:2px">' + d.d + '</span><span style="display:block;color:var(--ink-3);font-size:.74rem;margin-top:4px;font-family:var(--mono);text-transform:uppercase;letter-spacing:.06em">' + d.owner + ' · ' + d.amz + '</span></span>';
      wrap.appendChild(l);
    });
    host.appendChild(wrap);
  }

  /* ---------------- règles / points ouverts / glossaire / FAQ ---------------- */
  function renderRules() {
    const host = $('#rules');
    D.RULES.forEach(r => {
      const n = el('div', 'fric');
      n.innerHTML = '<span class="n">R' + r.n + '</span><div><b>' + r.t + '</b><p>' + r.d + '</p></div>';
      host.appendChild(n);
    });
  }
  function renderOpenPoints() {
    /* Le bloc « Points à figer » a été retiré à la demande du client : sans
       conteneur, la fonction ne fait rien plutôt que de casser tout le rendu. */
    const host = $('#openPoints');
    if (!host) return;
    const wrap = el('div', 'ck'); wrap.id = 'open-ck';
    D.OPEN_POINTS.forEach(p => {
      const l = el('label', '');
      l.style.borderBottom = '1px solid var(--line)';
      l.style.borderRadius = '0';
      l.innerHTML = '<input type="checkbox" aria-label="' + p.t + '"><span><b style="font-size:.86rem">' + p.t + '</b><span style="display:block;color:var(--ink-2);font-size:.78rem">' + p.d + '</span></span>';
      wrap.appendChild(l);
    });
    host.appendChild(wrap);
  }
  /* Le glossaire en tableau à deux colonnes est une liste de définitions
     déguisée : on le rend comme tel, une entrée dépliable par terme. */
  function renderGlossary() {
    $('#glossary').innerHTML = D.GLOSSARY.map(g =>
      '<div class="gloss"><dt>' + g.t + '</dt><dd>' + g.d + '</dd></div>').join('');
  }
  function renderFAQ() {
    const host = $('#faq');
    D.FAQ.forEach((f, i) => {
      const d = document.createElement('details');
      d.className = 'annex';
      d.style.marginBottom = '8px';
      d.innerHTML = '<summary><span class="an">FAQ ' + (i + 1) + '</span>' + f.q + '<span class="ar">›</span></summary><div class="abody"><p>' + f.a + '</p></div>';
      host.appendChild(d);
    });
  }


  /* Chaque cellule reçoit son libellé de colonne : sur mobile le tableau se
     replie en cartes sans jamais perdre le sens de la donnée. */
  function dataLabels(table) {
    const heads = Array.prototype.map.call(
      table.querySelectorAll('thead th'), th => th.textContent.trim());
    if (!heads.length) return;
    Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), tr => {
      Array.prototype.forEach.call(tr.children, (td, i) => {
        if (heads[i]) td.setAttribute('data-label', heads[i]);
      });
    });
  }
  function labelsAll(root) {
    Array.prototype.forEach.call(root.querySelectorAll('table'), dataLabels);
    // les tableaux d'annexe sont construits dans un <details> : on les labellise aussi
    Array.prototype.forEach.call(root.querySelectorAll('.abody table'), dataLabels);
  }
  /* filet de sécurité : une passe globale après le rendu complet */
  function labelsEverywhere() {
    Array.prototype.forEach.call(document.querySelectorAll('table'), dataLabels);
  }

  /* ---------------- annexes ---------------- */
  /* Textes des annexes : traduction quand elle existe, sinon le français. */
  function _anc(key, fallback) {
    const t = _loc.ui && _loc.ui.strings;
    return (t && t[fallback]) || fallback;
  }
  function annexBody(kind) {
    switch (kind) {
      case 'raci': return '<p>Voir la <a href="#s10" style="text-decoration:underline">matrice RACI dynamique</a> — 18 activités, un seul A par ligne.</p>';
      case 'io': return '<p>Voir le <a href="#s6" style="text-decoration:underline">tableau Entrée/Sortie</a> — 14 items, propriétaire et approbateur pour chacun.</p>';
      case 'directory': return '<table style="min-width:0"><thead><tr><th>Département</th><th>Titulaire</th><th>Backup</th><th>Créneau</th></tr></thead><tbody><tr><td>Ops</td><td>à nommer</td><td>à nommer</td><td>matin</td></tr><tr><td>Ops</td><td>à nommer</td><td>à nommer</td><td>soir</td></tr><tr><td>Ops</td><td>à nommer</td><td>à nommer</td><td>WE / fériés</td></tr><tr><td>Safety</td><td>à nommer</td><td>à nommer</td><td>matin · soir · WE</td></tr><tr><td>IT</td><td>à nommer</td><td>à nommer</td><td>matin · soir · WE</td></tr></tbody></table><p style="margin-top:8px">Email obligatoire pour chaque personne. Modèle prêt à remplir.</p>';
      case 'badges': return '<table style="min-width:0"><thead><tr><th>Nom</th><th>N° badge</th><th>Remise</th><th>Retour</th><th>Statut</th></tr></thead><tbody><tr><td>—</td><td>—</td><td>—</td><td>—</td><td>remis / perdu / remplacé</td></tr></tbody></table><p style="margin-top:8px">Procédure perte/remplacement et visiteurs occasionnels à compléter avec Amazon.</p>';
      case 'standard': return '<p><b>ETZ2 Metz</b> ' + _anc('standard1', '— critères vérifiables sur site :') + '</p><ul><li>Routage</li><li>Fixation</li><li>Protection</li><li>Rayon de courbure</li><li>Séparation puissance / signal</li><li>Étiquetage</li><li>Zéro câble au sol</li><li>Propreté</li></ul><p style="margin-top:8px"><b>Cab management ORY4</b> : jeu de photos de référence à joindre, confirmé par écrit par Ops.</p>';
      case 'checklist': {
        const t = s => (_loc.ui && _loc.ui.strings && _loc.ui.strings[s]) || s;
        return '<p>' + _anc('checklist1', '12 points de contrôle') + ' : ' + t('voir la') + ' <a href="#s10" style="text-decoration:underline">' + t('checklist interactive') + '</a>. ' + t('Signature binôme puis contresignature manager obligatoire.') + '</p>';
      }
      case 'pv': return '<table style="min-width:0"><thead><tr><th>Volet</th><th>Signataire Accountable</th><th>Date / heure</th></tr></thead><tbody><tr><td>Ops</td><td>contact Ops</td><td>—</td></tr><tr><td>Safety</td><td>contact Safety</td><td>—</td></tr><tr><td>IT</td><td>contact IT</td><td>—</td></tr></tbody></table><p style="margin-top:8px">PV par table ou par ligne. Aucune mise en service tant qu’un volet applicable manque.</p>';
      case 'strategy': return '<p>Jalon : 10 à 20 tables montées → 2 intérimaires démontage. Répartition optionnelle 5/3. Bloc d’approbation Top Management à signer.</p>';
      case 'review': return '<ol style="padding-left:16px"><li>Avancement vs cible 40–50 / semaine</li><li>Respect des standards ETZ2, cab, distances, hauteurs</li><li>Points bloquants</li><li>Décisions et arbitrages</li><li>Satisfaction des parties</li><li>Plan d’actions daté et attribué</li></ol><p style="margin-top:8px">CR écrit diffusé sous 24 h.</p>';
      case 'toolbox': return '<table style="min-width:0"><thead><tr><th>Binôme</th><th>Caisse</th><th>Contrôle matin</th><th>Contrôle soir</th><th>Anomalie</th></tr></thead><tbody><tr><td>B1</td><td>01</td><td>—</td><td>—</td><td>—</td></tr><tr><td>B2</td><td>02</td><td>—</td><td>—</td><td>—</td></tr><tr><td>B3</td><td>03</td><td>—</td><td>—</td><td>—</td></tr><tr><td>B4</td><td>04</td><td>—</td><td>—</td><td>—</td></tr></tbody></table>';
      case 'incidents': return '<table style="min-width:0"><thead><tr><th>Date</th><th>Type</th><th>Cause</th><th>Action</th><th>Statut</th></tr></thead><tbody><tr><td>—</td><td>accès / badge / pièce / validation / câblage</td><td>—</td><td>—</td><td>ouvert / clos</td></tr></tbody></table><p style="margin-top:8px">Registre alimenté en continu, exploité en REX.</p>';
      default: return '';
    }
  }
  function renderAnnexes() {
    const host = $('#annexes');
    D.ANNEXES.forEach(a => {
      const d = document.createElement('details');
      d.className = 'annex';
      d.innerHTML = '<summary><span class="an">Annexe ' + a.n + '</span>' + a.t + '<span class="ar">›</span></summary><div class="abody">' + annexBody(a.kind) + '</div>';
      host.appendChild(d);
      labelsAll(d);
    });
  }

  /* ---------------- scénarios ---------------- */
  function renderScenarios() {
    const tabs = $('#scTabs'); const panels = $('#scPanels');
    D.SCENARIOS.forEach((s, i) => {
      const b = el('button', '');
      b.type = 'button'; b.textContent = s.t; b.id = 'tab-' + s.id;
      b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      b.setAttribute('aria-controls', 'panel-' + s.id);
      b.addEventListener('click', () => selectScenario(s.id));
      tabs.appendChild(b);

      const p = el('div', 'sc-panel' + (i === 0 ? ' on' : ''));
      p.id = 'panel-' + s.id; p.setAttribute('role', 'tabpanel');
      p.innerHTML = '<p style="font-size:.86rem;color:var(--ink-3);margin-bottom:12px">' + s.sub + '</p>' +
        '<ol class="sc-steps">' + s.steps.map(x => '<li>' + x + '</li>').join('') + '</ol>' +
        '<div class="grid g2" style="margin-top:12px"><div class="note warn"><b>Risque couvert.</b> ' + s.risk + '</div><div class="note"><b>Preuve attendue.</b> ' + s.proof + '</div></div>';
      panels.appendChild(p);
    });
  }
  function selectScenario(id) {
    D.SCENARIOS.forEach(s => {
      const on = s.id === id;
      $('#tab-' + s.id).setAttribute('aria-selected', on ? 'true' : 'false');
      $('#panel-' + s.id).classList.toggle('on', on);
    });
  }

  /* ---------------- KPI ---------------- */
  function renderKPI() {
    const host = $('#kpi');
    D.KPI.forEach(k => {
      const n = el('div', 'k ' + k.tone);
      n.innerHTML = '<div class="top"><span class="lbl">' + k.k + '</span></div><div class="val">' + k.v + '<span>' + k.u + '</span></div><div class="sub">' + k.sub + '</div><div class="bar"><i></i></div>';
      host.appendChild(n);
      requestAnimationFrame(() => { setTimeout(() => { $('.bar i', n).style.width = (k.tone === 'crit' || k.tone === 'warn') ? '100%' : '100%'; }, 60); });
    });
  }

  /* ---------------- RACI ---------------- */
  const RACI_COLS = [['ops', 'Ops'], ['safety', 'Safety'], ['it', 'IT'], ['mgr', 'Manager'], ['team', 'Team'], ['temp', 'Temp']];
  /* Dix-huit activités d'affilée ne se lisent pas : personne ne sait où
     commence une famille. On les découpe en quatre blocs, sans changer une
     seule donnée — seule la façon de parcourir le tableau change. */
  const RACI_FAMILLES = (function () {
    const T = _loc.ui && _loc.ui.data && _loc.ui.data.raciFamilies;
    const base = [
      { t: 'Cadrer le site et ses standards', de: 0, a: 4 },
      { t: 'Préparer les accès et les moyens', de: 4, a: 8 },
      { t: 'Exécuter et contrôler', de: 8, a: 12 },
      { t: 'Prouver et gouverner', de: 12, a: 18 }
    ];
    if (Array.isArray(T)) T.forEach((t, k) => { if (base[k] && t) base[k].t = t; });
    return base;
  })();
  function renderRACI(filter) {
    const host = $('#raci');
    const role = filter && filter !== 'all' ? filter : null;
    const cols = role ? RACI_COLS.filter(c => c[0] === role) : RACI_COLS;
    const span = 2 + cols.length;              // # + activité + rôles visibles
    let h = '<table class="raci"><thead><tr><th class="num">#</th><th>Activité</th>' + cols.map(c => '<th style="text-align:center">' + c[1] + '</th>').join('') + '</tr></thead><tbody>';
    RACI_FAMILLES.forEach(f => {
      const rows = D.RACI.slice(f.de, f.a);
      /* Un filtre de rôle ne supprime jamais une famille : si aucune activité
         du bloc ne concerne ce rôle, le bloc le dit en clair plutôt que de
         disparaître sans laisser de trace. */
      const shown = role ? rows.filter(r => { const v = r[role]; return v && v !== 'I'; }) : rows;
      h += '<tr class="raci-fam"><td colspan="' + span + '">' + f.t +
        '<span class="raci-count">' + rows.length + ' activités</span></td></tr>';
      if (!shown.length) {
        h += '<tr class="raci-none"><td colspan="' + span + '">' +
          '<span class="raci-empty">Aucune activité pour ce rôle dans cette famille.</span></td></tr>';
      } else {
        shown.forEach(r => {
          h += '<tr><td class="num">' + r.n + '</td><td class="act">' + r.a + '</td>' + cols.map(c => {
            const v = r[c[0]]; return '<td class="c' + (v && v !== 'I' ? ' ' + v : '') + '">' + (v || '—') + '</td>';
          }).join('') + '</tr>';
        });
      }
    });
    h += '</tbody></table>';
    host.innerHTML = h;
    labelsAll(host);
    /* les en-têtes de famille ne sont pas des cellules de données : sans cela,
       le repli mobile leur collerait un libellé de colonne (« # ») */
    $$('.raci-fam td, .raci-none td', host).forEach(td => td.removeAttribute('data-label'));
  }
  function renderRACIFilters() {
    const host = $('#raciFilters');
    const opts = [['all', 'All']].concat(RACI_COLS.map(c => [c[0], c[1]]));
    opts.forEach((o, i) => {
      const b = el('button', ''); b.type = 'button'; b.textContent = o[1];
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', () => {
        $$('#raciFilters button').forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        renderRACI(o[0]);
      });
      host.appendChild(b);
    });
  }

  /* ---------------- interactions ---------------- */
  /* Douze relais à la suite font un mur de tableau. Chacun devient une carte
     de parcours : qui déclenche, ce qui se passe, ce qui sort, vers qui.
     L'ordre est celui du déroulé réel, pas un tri arbitraire. */
  function renderInteractions() {
    const host = $('#interactions');
    host.innerHTML = '<div class="handoffs">' + D.INTERACTIONS.map((r, i) =>
      '<article class="handoff">' +
        '<div class="ho-step">' + String(i + 1).padStart(2, '0') + '</div>' +
        '<div class="ho-body">' +
          '<div class="ho-actor">' + r.actor + '</div>' +
          '<p class="ho-act">' + r.action + '</p>' +
          '<dl class="ho-meta">' +
            '<dt>Déclencheur</dt><dd>' + r.trigger + '</dd>' +
            '<dt>Livrable</dt><dd>' + r.deliverable + '</dd>' +
            '<dt>Vers</dt><dd>' + r.to + '</dd>' +
          '</dl>' +
          '<div class="ho-point">' + r.point + '</div>' +
        '</div>' +
      '</article>').join('') + '</div>';
    labelsAll(host);
  }

  /* ---------------- mouvement ---------------- */
  function initMotion() {
    if (reduce) return;

    /* Les photographies du site ne sont jamais rognées, ni zoomées, ni animées. */

    /* ⛔ UN SEUL MOMENT SIGNÉ.
       Le titre de séquence est l'élément qui porte la voix du document. Il se
       révèle mot à mot quand la section entre dans le champ. Tout le reste —
       cartes, chiffres, barres, images — est déjà visible. Un document lu en
       réunion ne supporte pas six animations concurrentes : une entrée
       dispersée empêche de savoir où l'œil doit aller. */
    $$('h2.seq-t').forEach(h => {
      const walk = node => {
        Array.prototype.slice.call(node.childNodes).forEach(n => {
          if (n.nodeType === 3 && n.textContent.trim()) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(tok => {
              if (!tok) return;
              if (!tok.trim()) { frag.appendChild(document.createTextNode(tok)); return; }
              const w = document.createElement('span');
              w.className = 'w'; w.textContent = tok;
              frag.appendChild(w);
            });
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) walk(n);
        });
      };
      walk(h);
      const words = h.querySelectorAll('.w');
      words.forEach((w, i) => { w.style.transitionDelay = Math.min(i, 14) * 28 + 'ms'; });
      h.classList.add('split');
      new IntersectionObserver((es, o) => es.forEach(e => {
        if (e.isIntersecting) { h.classList.add('in'); o.disconnect(); }
      }), { threshold: 0.2 }).observe(h);
    });

    /* ── Le panneau d'étape ──────────────────────────────────────────
       Le lecteur doit savoir où il en est sans compter les sections.
       On lit la section qui occupe le haut de la fenêtre, on affiche son
       numéro et son titre, et la barre de progression suit la lecture.
       Rien ici n'anime : c'est de l'information d'état. */
    const seqs = $$('section.seq');
    if (seqs.length) {
      const num = $('#sb-num'), ttl = $('#sb-title'), fill = $('#sb-fill'), cnt = $('#sb-count');
      const titres = seqs.map(s => {
        const t = s.querySelector('h2.seq-t');
        return (t ? t.textContent : s.id).replace(/\s+/g, ' ').trim();
      });
      document.body.classList.add('steps-ready');
      let raf = 0;
      const maj = () => {
        raf = 0;
        const repere = window.scrollY + window.innerHeight * 0.32;
        let idx = 0;
        for (let i = 0; i < seqs.length; i++) {
          if (seqs[i].offsetTop <= repere) idx = i;
        }
        const sec = seqs[idx];
        const p = Math.min(1, Math.max(0, (window.scrollY - sec.offsetTop + window.innerHeight * 0.32)
          / Math.max(1, sec.offsetHeight)));
        num.textContent = String(idx + 1).padStart(2, '0');
        ttl.textContent = titres[idx].slice(0, 64);
        cnt.textContent = (idx + 1) + ' / ' + seqs.length;
        fill.style.width = Math.round(p * 100) + '%';
      };
      addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(maj); }, { passive: true });
      addEventListener('resize', maj);
      maj();
    }

    /* Les barres KPI sont remplies d'emblée : elles informent, elles n'animent pas. */
    $$('#kpi .k').forEach(k => {
      const b = k.querySelector('.bar i');
      if (b) b.style.width = '100%';
    });

    /* trait sous le logo qui suit le scroll */
    const prog = $('#progress');
    addEventListener('scroll', () => {
      const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
      prog.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
    }, { passive: true });
  }

  /* ---------------- rôles : filtre ---------------- */
  function renderRolebar() {
    const bar = $('#rolebar');
    D.ROLES.forEach((r, i) => {
      const b = el('button', 'rl'); b.type = 'button';
      const u = (window.ORY4_CONTENT && window.ORY4_CONTENT[(window.ORY4_LANG === 'en' ? 'en' : 'fr')].ui) || {};
      b.textContent = u[r.id] || r.label;
      b.dataset.role = r.id;
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      /* Le bouton fait DEUX choses : il filtre, et il emmène là où ce rôle
         a quelque chose à lire. Un menu qui ne mène nulle part n'est pas
         un menu. */
      b.addEventListener('click', () => {
        setRole(r.id);
        const cible = ciblePourRole(r.id);
        if (cible) allerA(cible);
      });
      bar.appendChild(b);
    });
  }

  /* Où mène chaque rôle : la section où il a le plus à faire. */
  const CIBLES_ROLE = {
    top: 's9', 'amz-sm': 's3', ops: 's6', safety: 's6', it: 's8',
    mgr: 's10', team: 's10', temp: 's11', all: 's1'
  };
  function ciblePourRole(id) { return CIBLES_ROLE[id] || null; }
  function allerA(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 118;
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }

  function setRole(id) {
    $$('#rolebar .rl').forEach(b => b.setAttribute('aria-pressed', b.dataset.role === id ? 'true' : 'false'));
    document.body.classList.toggle('role-on', id !== 'all');
    $$('[data-roles]').forEach(n => {
      const roles = (n.dataset.roles || '').split(/\s+/);
      const mine = id === 'all' || roles.indexOf(id) !== -1;
      n.classList.toggle('dim', !mine);
      n.classList.toggle('mine', mine && id !== 'all');
    });
    const summary = id === 'all' ? '' : (' | Focus : ' + (D.ROLES.find(r => r.id === id) || {}).label);
    document.title = 'ORY4 Brétigny — Décision & coopération' + summary;
  }

  /* ---------------- modes ---------------- */
  function setMode(mode) {
    const exec = mode === 'exec';
    document.body.classList.toggle('presentation', exec);
    $('#m-exec').setAttribute('aria-pressed', exec ? 'true' : 'false');
    $('#m-work').setAttribute('aria-pressed', exec ? 'false' : 'true');
    $('.modes').dataset.i = exec ? '0' : '1';
    try { localStorage.setItem('ory4-mode', mode); } catch (e) {}
  }

  /* ---------------- progression + reveal ---------------- */
  function initScroll() {
    const bar = $('#progress'); const hdr = $('#hdr');
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
      hdr.classList.toggle('stuck', h.scrollTop > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (!('IntersectionObserver' in window) || reduce) {
      $$('.reveal').forEach(n => n.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$('.reveal').forEach(n => io.observe(n));
  }

  /* ---------------- 3D ---------------- */
  function init3D() {
    const canvas = $('#c3d');
    if (!canvas) return;
    const small = window.matchMedia('(max-width: 767px)').matches;
    if (small || reduce) {
      const box = $('#viewer');
      canvas.style.display = 'none';
      const f = el('div', 'fallback', 'Vue 3D désactivée sur cet appareil.<br><br>Référence : WFI W400 — plateau 1 600 × 600 × 24 mm, 400 kg, hauteur réglable, plage exacte à relever sur site.<br><br>La vue interactive est disponible sur écran large.');
      box.insertBefore(f, box.querySelector('.vctl'));
      return;
    }
    Promise.all([
      import('three'),
      import('three/addons/loaders/GLTFLoader.js'),
      import('three/addons/controls/OrbitControls.js')
    ]).then(([THREE, GLTF, ORB]) => {
        /* LA RECETTE DE LA VUE QUI FONCTIONNE — reprise telle quelle du W400
           livré, pas réinventée : ACES, environnement PMREM, trois lumières
           directionnelles et des ombres douces. C'est ce qui sépare un rendu
           de studio d'un aplat gris. */
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.0;
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#eaeef2');
        scene.fog = new THREE.Fog('#eaeef2', 7, 18);

        const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 40);
        camera.layers.enableAll();
        const controls = new ORB.OrbitControls(camera, canvas);
        controls.enableDamping = true; controls.dampingFactor = 0.075;
        controls.minDistance = 0.5; controls.maxDistance = 10;
        controls.maxPolarAngle = Math.PI * 0.52;

        /* Un environnement PMREM rend les métaux crédibles : sans lui, l'acier
           se lit comme du plastique gris. Il est propre à CE contexte WebGL. */
        Promise.all([import('three/addons/environments/RoomEnvironment.js')])
          .then(([ENV]) => {
            const pmrem = new THREE.PMREMGenerator(renderer);
            scene.environment = pmrem.fromScene(new ENV.RoomEnvironment(), 0.04).texture;
          })
          .catch(() => {});

        const key = new THREE.DirectionalLight('#ffffff', 2.6);
        key.position.set(2.4, 4.2, 2.0);
        key.castShadow = true;
        key.shadow.mapSize.set(2048, 2048);
        key.shadow.camera.left = -1.8; key.shadow.camera.right = 1.8;
        key.shadow.camera.top = 1.8; key.shadow.camera.bottom = -1.8;
        key.shadow.camera.near = 0.4; key.shadow.camera.far = 10;
        key.shadow.bias = -0.0005;
        key.shadow.normalBias = 0.012;
        scene.add(key);

        const fill = new THREE.DirectionalLight('#e2ebf4', 1.0);
        fill.position.set(-2.8, 1.8, 1.4); scene.add(fill);
        const rim = new THREE.DirectionalLight('#fff3e6', 0.8);
        rim.position.set(-0.4, 1.2, -2.8); scene.add(rim);

        const loader = new GLTF.GLTFLoader();
        let root = null, parts = [], box = null, base = null, auto = true, target = 0, cur = 0, isolated = null;

        const resize = () => {
          const w = canvas.clientWidth, h = canvas.clientHeight;
          renderer.setSize(w, h, false);
          camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix();
        };

        loader.load('assets/W400-assemblage.glb', gltf => {
          root = gltf.scene;
          scene.add(root);
          box = new THREE.Box3().setFromObject(root);
          const size = new THREE.Vector3(), center = new THREE.Vector3();
          box.getSize(size); box.getCenter(center);
          const m = new THREE.Mesh(
            new THREE.BoxGeometry(1, 1, 1),
            new THREE.MeshStandardMaterial({ color: 0x2A3238, roughness: .92, metalness: .05 })
          );
          m.scale.set(Math.max(size.x, 1.1), 0.012, Math.max(size.z, .7));
          m.position.set(center.x, box.min.y - 0.012, center.z);
          scene.add(m);
          scene.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });

          parts = [];
          root.traverse(o => { if (o.isMesh && o !== root) parts.push(o); });

          // explode vectors : per mesh, from model centre direction
          parts.forEach(p => {
            const c = new THREE.Box3().setFromObject(p).getCenter(new THREE.Vector3());
            const dir = c.clone().sub(center);
            if (dir.lengthSq() < 1e-6) dir.set(0, 1, 0);
            p.userData.home = p.position.clone();
            p.userData.dir = dir.normalize().multiplyScalar(size.length() * 0.55);
          });

          const radius = size.length();
          camera.position.set(center.x + radius * 1.05, center.y + radius * 0.55, center.z + radius * 1.15);
          controls.target.copy(center); controls.update();
          camera.near = radius * 0.005; camera.far = radius * 12; camera.updateProjectionMatrix();
          base = { center, radius };
          resize();
          canvas.style.opacity = '0'; canvas.style.transition = 'opacity .5s';
          requestAnimationFrame(() => { canvas.style.opacity = '1'; });
          tick();

          /* Vue isolée par pièce et sélection au clic : le module sépare les
             responsabilités, on lui passe la scène déjà montée. Il lit ses
             cotes dans le JSON du modèle et ne fabrique aucune valeur.
             Une erreur ici ne doit jamais casser le viewer : on la confine. */
          fetch('assets/W400-cotes-et-pivots.json')
            .then(r => r.json())
            /* MESURÉ : un import dynamique depuis un script classique se
               résout relativement à l'URL DU SCRIPT (…/raw/assets/app.js),
               pas à celle de la page. Le chemin relatif du voisin est donc
               simplement « ./view3d.js ». Écrire « ./assets/view3d.js »
               produit …/raw/assets/assets/view3d.js et un 404. */
            .then(data => import('./view3d.js')
              .then(mod => mod.mountIsolatedView({
                canvas, controls, camera, renderer, scene, root, parts, data
              }))
              .then(node => {
                isolated = node;
                /* trace de contrôle : la vérification lit ce drapeau */
                window.__ory4Isolated = isolated && isolated.isFocused ? 'mounted' : 'inert';
              })
              .catch(e => { window.__ory4Isolated = 'error:' + (e && e.message || e); }))
            .catch(e => { window.__ory4Isolated = 'json:' + (e && e.message || e); });
        }, undefined, err => {
          const boxEl = $('#viewer');
          canvas.style.display = 'none';
          boxEl.insertBefore(el('div', 'fallback', 'Le modèle 3D n’a pas pu être chargé.<br>Le serveur doit être lancé en HTTP (pas en file://).<br><br>Référence : WFI W400 — 1 600 × 600 × 24 mm, 400 kg.'), boxEl.querySelector('.vctl'));
        });

        function tick() {
          requestAnimationFrame(tick);
          if (!root) return;
          cur += (target - cur) * 0.12;
          parts.forEach(p => {
            p.position.copy(p.userData.home).addScaledVector(p.userData.dir, cur * 1.6);
          });
          if (auto) { root.rotation.y += 0.0035; }
          controls.update();
          renderer.render(scene, camera);
        }

        window.addEventListener('resize', resize);
        setTimeout(resize, 60);
        const rng = $('#v-range');
        rng.addEventListener('input', () => {
          target = parseFloat(rng.value) / 100;
          rng.style.setProperty('--p', rng.value + '%');
        });
        $('#v-reset').addEventListener('click', () => { target = 0; rng.value = 0; rng.style.setProperty('--p', '0%'); if (root) root.rotation.y = 0; });
        $('#v-explode').addEventListener('click', () => { target = 1; rng.value = 100; rng.style.setProperty('--p', '100%'); });
        $('#v-auto').addEventListener('click', e => { auto = !auto; e.currentTarget.style.opacity = auto ? '1' : '.55'; e.currentTarget.textContent = auto ? 'Rotation auto' : 'Rotation figée'; });
    }).catch(() => fail3D());

    function fail3D() {
      const boxEl = $('#viewer'); canvas.style.display = 'none';
      if (!boxEl.querySelector('.fallback')) boxEl.insertBefore(el('div', 'fallback', 'Vue 3D indisponible hors connexion.<br><br>Référence : WFI W400 — plateau 1 600 × 600 × 24 mm, 400 kg, hauteur réglable, plage exacte à relever sur site.'), boxEl.querySelector('.vctl'));
    }
  }

  /* ---------------- init ---------------- */
  function init() {
    renderRolebar();
    renderActors();
    renderFrictions();
    renderLanes();
    renderIO();
    renderTimeline();
    renderDecisions();
    renderRules();
    renderOpenPoints();
    renderGlossary();
    renderFAQ();
    renderAnnexes();
    renderScenarios();
    renderKPI();
    renderRACIFilters();
    renderRACI('all');
    renderInteractions();

    // kickoff checklist
    const kickHost = $('#kick');
    checkboxList(kickHost, KICK, 'kick');

    // checklist
    const ck = $('#checklist');
    D.CHECKLIST.forEach((t, i) => {
      const l = el('label', '');
      l.innerHTML = '<input type="checkbox" data-ck="' + i + '"><span>' + t + '</span>';
      ck.appendChild(l);
    });
    const total = $('#ckTotal');
    const updateCk = () => {
      const all = $$('#checklist input');
      const done = all.filter(i => i.checked).length;
      total.innerHTML = '<b>' + done + '</b> / ' + all.length + ' points contrôlés' + (done === all.length ? ' — checklist complète, contresignature manager requise' : '');
    };
    ck.addEventListener('change', updateCk); updateCk();

    // passation
    const PASS = ['Toutes les tables livrées et validées', 'Badges rendus et registre clos', 'Caisses à outils inventoriées et rangées', 'Registre des incidents clos', 'Bilan tri-départements tenu', 'Standards photo et câblage capitalisés', 'Stratégie manager documentée', 'REX diffusé'];
    const pck = $('#passation');
    PASS.forEach((t, i) => {
      const l = el('label', '');
      l.innerHTML = '<input type="checkbox" data-pass="' + i + '"><span>' + t + '</span>';
      pck.appendChild(l);
    });
    const pTotal = $('#passationTotal');
    const updatePass = () => {
      const all = $$('#passation input');
      const done = all.filter(i => i.checked).length;
      pTotal.innerHTML = '<b>' + done + '</b> / ' + all.length + ' étapes de clôture' + (done === all.length ? ' — prêt à clôturer' : '');
    };
    pck.addEventListener('change', updatePass); updatePass();

    $('#m-exec').addEventListener('click', () => setMode('exec'));
    $('#m-work').addEventListener('click', () => setMode('work'));
    let saved = 'work'; try { saved = localStorage.getItem('ory4-mode') || 'work'; } catch (e) {}
    setMode(saved);

    labelsEverywhere();
    initScroll();
    init3D();
    initMotion();

    // reveal
    $$('.seq > *').forEach(n => { if (n.matches('h2,.lede,.grid,.lanes,.tbl-wrap,.cmp,.tl,.note,.viewer,.tabs,#scPanels,.kpi,#raciFilters,#interactions,#annexes,#faq,#glossary,#kick,#io,#decisions,#rules,#openPoints')) n.classList.add('reveal'); });
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
      $$('.reveal').forEach(n => io.observe(n));
    } else { $$('.reveal').forEach(n => n.classList.add('in')); }
  }


  /* Impression : sans défilement préalable, `loading="lazy"` laissait des
     cadres vides à la place des photos (mesuré : 3 images sur 9). On force
     le chargement et on attend la décode avant de rendre la main. */
  function preparerImpression() {
    const images = Array.prototype.slice.call(document.images);
    images.forEach(i => { i.loading = 'eager'; });
    return Promise.all(images.map(i => (i.decode ? i.decode().catch(() => {}) : Promise.resolve())));
  }
  window.addEventListener('beforeprint', preparerImpression);
  if (window.matchMedia) {
    const mq = window.matchMedia('print');
    if (mq.addEventListener) mq.addEventListener('change', e => { if (e.matches) preparerImpression(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
