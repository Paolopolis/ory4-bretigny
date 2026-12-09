/* ORY4 — graphiques SVG, dessinés à la main.
   Chaque graphique : une seule échelle, couleur par entité, infobulle,
   et une vue tableau équivalente pour l'accessibilité et l'impression.
   Aucune valeur sans provenance : la note de cadrage, ou « hypothèse ».

   RENDU FLUIDE (correction du 02/12/2026) — défaut critique mesuré :
   un viewBox fixe (660 à 760 unités) mis à l'échelle d'une carte de 284 px
   donnait un facteur 0,37 et un texte de 14,4 px rendu à 5,6 px.
   Ici le viewBox est calé sur la largeur réelle de la carte, en pixels CSS
   (1 unité = 1 px) : le texte garde donc TOUJOURS sa taille déclarée, et
   jamais moins de 14 px, quelle que soit la largeur d'affichage.
   Un ResizeObserver redessine le graphique quand la carte change de largeur :
   le tracé se recompose, il ne rétrécit pas. */
(function () {
  const _t = (t) => {
    const L = window.ORY4_LANG === 'en' ? 'en' : 'fr';
    const C = window.ORY4_CONTENT && window.ORY4_CONTENT[L];
    return (C && C.ui && C.ui.strings && C.ui.strings[t]) || t;
  };
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, r) => (r || document).querySelector(s);
  const C = {
    ink: '#232F3E', ink2: '#37475A', ink3: '#55606E',
    orange: '#FF9900', orangeD: '#E88B00', orangeT: '#A85E00',
    ok: '#067D62', crit: '#B12704', warn: '#8A5A00',
    blue: '#146EB4', rule: '#D9DEE4', smoke: '#F5F7F9'
  };

  function svgEl(tag, attrs) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function label(x, y, s, cls, extra) {
    const t = svgEl('text', Object.assign({ x, y, class: cls || '' }, extra || {}));
    t.textContent = s;
    return t;
  }

  /* --- mesure de texte, pour couper une phrase à la largeur de la carte --- */
  const meas = document.createElement('canvas').getContext('2d');
  function wrapLines(str, maxW, fs) {
    meas.font = fs + 'px "Archivo","Inter",system-ui,sans-serif';
    const words = String(str).split(/\s+/);
    const lines = []; let cur = '';
    for (const w of words) {
      const t = cur ? cur + ' ' + w : w;
      if (meas.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; }
      else cur = t;
    }
    if (cur) lines.push(cur);
    return lines;
  }
  /* Paragraphe SVG : des tspans, jamais une ligne qui sort de la carte. */
  function para(x, y, str, maxW, cls, fill, fs, lh) {
    fs = fs || 14.4; lh = lh || 1.4;
    const lines = wrapLines(str, maxW, fs);
    const t = svgEl('text', { x, y, class: cls || '', fill: fill || C.ink3 });
    lines.forEach((ln, i) => {
      const ts = svgEl('tspan', { x, dy: i ? fs * lh : 0 });
      ts.textContent = ln;
      t.appendChild(ts);
    });
    return t;
  }

  /* --- infobulle partagée ------------------------------------------- */
  let tip;
  function tooltip() {
    if (tip) return tip;
    tip = document.createElement('div');
    tip.className = 'viz-tip';
    tip.setAttribute('role', 'status');
    document.body.appendChild(tip);
    return tip;
  }
  function bindTip(node, html) {
    const t = tooltip();
    const show = e => {
      t.innerHTML = html;
      t.classList.add('on');
      const r = t.getBoundingClientRect();
      let x = e.clientX + 14, y = e.clientY - r.height - 12;
      if (x + r.width > innerWidth - 12) x = e.clientX - r.width - 14;
      if (y < 12) y = e.clientY + 18;
      t.style.left = x + 'px'; t.style.top = y + 'px';
    };
    node.addEventListener('pointerenter', show);
    node.addEventListener('pointermove', show);
    node.addEventListener('pointerleave', () => t.classList.remove('on'));
    node.addEventListener('focus', () => {
      const r = node.getBoundingClientRect();
      show({ clientX: r.left + r.width / 2, clientY: r.top });
    });
    node.addEventListener('blur', () => t.classList.remove('on'));
  }

  /* --- vue tableau accessible --------------------------------------- */
  function tableView(host, caption, head, rows) {
    const d = document.createElement('details');
    d.className = 'viz-table';
    d.innerHTML = '<summary>Voir les chiffres' + (caption ? ' — ' + caption : '') + '</summary>' +
      '<div class="tbl-wrap"><table><thead><tr>' +
      head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
      rows.map(r => '<tr>' + r.map((c, i) => '<td' + (i === 0 ? ' class="key"' : '') +
        (i > 0 ? ' data-label="' + head[i] + '"' : '') + '>' + c + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div>';
    host.appendChild(d);
  }

  /* ==================================================================
     Montage fluide : le SVG est redessiné à la largeur réelle de la carte.
     ================================================================== */
  function mount(host, draw) {
    const holder = document.createElement('div');
    holder.className = 'viz-holder';
    host.appendChild(holder);
    let lastW = -1, painted = false;

    const paint = () => {
      const W = Math.round(holder.clientWidth || host.clientWidth || 0);
      if (W < 180) return;
      if (painted && W === lastW) return;
      lastW = W; painted = true;
      const old = holder.querySelector('svg');
      if (old) old.remove();
      const svg = draw(W);
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      holder.appendChild(svg);
      settle(svg, W);
    };
    paint();
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => paint()).observe(holder);
    } else {
      addEventListener('resize', paint);
    }
  }

  /* Après dessin : aucun texte ne dépasse la carte, et la hauteur du viewBox
     s'ajuste au contenu réel (rien n'est rogné en bas). */
  function settle(svg, W) {
    svg.querySelectorAll('text').forEach(t => {
      let b; try { b = t.getBBox(); } catch (e) { return; }
      if (!b.width) return;
      let dx = 0;
      if (b.x < 1) dx = 1 - b.x;
      else if (b.x + b.width > W - 1) dx = (W - 1) - (b.x + b.width);
      if (dx && b.x + dx >= 0) t.setAttribute('transform', 'translate(' + dx + ',0)');
    });
    let bottom = 0;
    svg.querySelectorAll('text,rect,path,line,circle').forEach(n => {
      let b; try { b = n.getBBox(); } catch (e) { return; }
      bottom = Math.max(bottom, b.y + b.height);
    });
    const H = Math.max(120, Math.ceil(bottom + 10));
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  }

  /* ==================================================================
     1. Double validation — un chemin à quatre étages, pas quatre mesures
     Défaut critique mesuré : quatre barres à 100 % n'informent de rien.
     Le schéma est donc un flux vertical relié par des flèches ; « 100 % »
     reste une étiquette de passage, la forme dit « un seul chemin ».
     ================================================================== */
  function doubleValidation() {
    const host = $('#chart-funnel'); if (!host) return;
    const etapes = [
      { k: 'Sortie d’atelier', d: 'Montée par un binôme', v: '100 %' },
      { k: 'Checklist signée', d: 'Contrôlée et signée', v: '100 %' },
      { k: 'PV trois volets', d: 'Trois signatures', v: '100 %' },
      { k: 'Mise en service', d: 'Aucune autre entrée', v: '100 %' }
    ];

    function draw(W) {
      const H = 360;
      const svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'viz', role: 'group',
        'aria-label': 'Les quatre étages que traverse chaque table avant sa mise en service' });
      const rowH = 56, arrow = 26, top = 4;
      const boxW = W;

      etapes.forEach((e, i) => {
        const y = top + i * (rowH + arrow);
        const g = svgEl('g', { class: 'viz-col', tabindex: '0', role: 'listitem',
          'aria-label': e.k + ' : ' + e.d + ', ' + e.v });
        g.appendChild(svgEl('rect', { x: 0, y, width: boxW, height: rowH, rx: 10,
          fill: i === etapes.length - 1 ? '#E3F5F0' : C.smoke,
          stroke: i === etapes.length - 1 ? C.ok : C.rule, 'stroke-width': 1 }));
        g.appendChild(svgEl('rect', { x: 0, y: y + 8, width: 4, height: rowH - 16, rx: 2,
          fill: i === etapes.length - 1 ? C.ok : C.ink2 }));
        g.appendChild(svgEl('circle', { cx: 30, cy: y + rowH / 2, r: 12, fill: C.ink }));
        g.appendChild(label(30, y + rowH / 2 + 5, String(i + 1), 'viz-step',
          { 'text-anchor': 'middle', fill: '#fff' }));
        g.appendChild(label(52, y + 22, e.k, 'viz-key', { fill: C.ink }));
        g.appendChild(label(52, y + 42, e.d, 'viz-note', { fill: C.ink3 }));
        g.appendChild(label(W - 12, y + rowH / 2 + 5, e.v, 'viz-num',
          { 'text-anchor': 'end', fill: C.ink2 }));
        bindTip(g, '<b>' + e.k + '</b><br>' + e.d + ' — ' + e.v + ' des tables');
        svg.appendChild(g);

        if (i < etapes.length - 1) {
          const cx = 30, y1 = y + rowH, y2 = y + rowH + arrow - 4;
          g.appendChild(svgEl('path', {
            d: 'M' + cx + ' ' + (y1 + 2) + ' V ' + (y2 - 5),
            stroke: C.rule, 'stroke-width': 2, 'stroke-linecap': 'round'
          }));
          g.appendChild(svgEl('path', {
            d: 'M' + (cx - 5) + ' ' + (y2 - 6) + ' L' + cx + ' ' + y2 + ' L' + (cx + 5) + ' ' + (y2 - 6),
            fill: 'none', stroke: C.rule, 'stroke-width': 2, 'stroke-linecap': 'round',
            'stroke-linejoin': 'round'
          }));
        }
      });

      // Note de source, coupée à la largeur disponible.
      svg.appendChild(para(0, top + 4 * (rowH + arrow) + 10,
        _t('Aucun chemin ne contourne ces étages. Source : note de cadrage, phase 4 et règle 4.'),
        W, 'viz-note', C.crit, 14.4, 1.4));
      return svg;
    }

    mount(host, draw);
    tableView(host, 'double validation',
      ['Étage', 'Part des tables', 'Ce qui se passe'],
      etapes.map(e => [e.k, e.v, e.d]));
  }

  /* ==================================================================
     2. Le graphique des frictions : SUPPRIMÉ (02/12/2026).
     Défaut majeur mesuré : sept causes, toutes à n = 2, et sept couleurs
     différentes pour sept valeurs identiques — la couleur y suivait le
     rang, pas l'entité, ce que la loi du document interdit. Sa vue tableau
     disait déjà tout, et la section 04 porte déjà la liste groupée des
     frictions. Une barre de même longueur sept fois ne compare rien.
     ================================================================== */

  /* ==================================================================
     3. Jalon de bascule
     ================================================================== */
  function switchover() {
    const host = $('#chart-switch'); if (!host) return;

    function draw(W) {
      const H = 250, axisY = 112, x0 = 24, x1 = W - 16;
      const svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'viz', role: 'group',
        'aria-label': 'Le personnel change de composition au jalon de 10 à 20 tables montées' });
      const scale = v => x0 + (v / 50) * (x1 - x0);
      const zx = scale(10), zw = scale(20) - scale(10), zc = zx + zw / 2;

      // bande de décision
      /* Le cadre doit CONTENIR les trois lignes, pas les traverser.
         Mesuré : il démarrait à y=40 alors que le premier libellé est à 33,
         et finissait à 94 pendant que le troisième texte descendait à 82 —
         le trait coupait « les 2 intérimaires entrent ». On ouvre le cadre
         au-dessus du titre et on le referme sous la dernière ligne. */
      const CADRE_Y = 22, CADRE_H = 74;   // 22 → 96, les textes vivent de 33 à 82
      /* Sur une carte étroite, la zone 10→20 fait moins de 90 px alors que
         « les 2 intérimaires entrent » en demande ≈ 170 : le texte sortait
         du cadre et se lisait par-dessus le fond. Le cadre s'élargit donc
         pour contenir ses libellés (mesure : min 186 px), et deux repères
         verticaux rappellent la vraie zone 10→20 sur l'axe. */
      const labelW = 186;
      const bw2 = Math.max(zw, Math.min(labelW, W - 4));
      const bx = Math.min(Math.max(zc - bw2 / 2, 2), W - 2 - bw2);
      const bc = bx + bw2 / 2;
      svg.appendChild(svgEl('rect', { x: bx, y: CADRE_Y, width: bw2, height: CADRE_H, rx: 9,
        fill: C.orange, opacity: .12 }));
      svg.appendChild(svgEl('rect', { x: bx, y: CADRE_Y, width: bw2, height: CADRE_H, rx: 9,
        fill: 'none', stroke: C.orange, 'stroke-width': 1.5 }));
      if (bw2 > zw) {
        [10, 20].forEach(v => svg.appendChild(svgEl('line', {
          x1: scale(v), y1: CADRE_Y + CADRE_H + 2, x2: scale(v), y2: axisY - 8,
          stroke: C.orange, 'stroke-width': 1.5, 'stroke-dasharray': '3 3'
        })));
      }
      svg.appendChild(label(bc, 40, 'Fenêtre de décision', 'viz-key',
        { 'text-anchor': 'middle', fill: C.orangeT }));
      svg.appendChild(label(bc, 64, '10 → 20 tables', 'viz-mid',
        { 'text-anchor': 'middle', fill: C.ink }));
      svg.appendChild(label(bc, 86, 'les 2 intérimaires entrent', 'viz-note',
        { 'text-anchor': 'middle', fill: C.ink3 }));

      // axe
      svg.appendChild(svgEl('line', { x1: x0, y1: axisY, x2: x1, y2: axisY,
        stroke: C.rule, 'stroke-width': 2 }));
      [0, 10, 20, 30, 40, 50].forEach(v => {
        svg.appendChild(svgEl('line', { x1: scale(v), y1: axisY - 5, x2: scale(v), y2: axisY + 5,
          stroke: C.rule, 'stroke-width': 1.5 }));
        svg.appendChild(label(scale(v), axisY + 22, String(v), 'viz-tick',
          { 'text-anchor': 'middle', fill: C.ink3 }));
      });
      svg.appendChild(label(x1, axisY + 42, 'tables montées', 'viz-tick',
        { 'text-anchor': 'end', fill: C.ink3 }));

      // composition du personnel
      svg.appendChild(label(x0, 168, 'Équipe sur le montage', 'viz-note', { fill: C.ink2 }));
      svg.appendChild(svgEl('rect', { x: x0, y: 176, width: x1 - x0, height: 18, rx: 9, fill: C.ink2 }));
      svg.appendChild(label(x0 + 10, 189,
        W < 420 ? '8 personnes Marchmont' : '8 personnes Marchmont, en binômes',
        'viz-tick', { fill: '#fff' }));

      svg.appendChild(label(x0, 216, 'Équipe sur le démontage', 'viz-note', { fill: C.ink2 }));
      svg.appendChild(svgEl('rect', { x: x0, y: 224, width: Math.max(3, zx - x0), height: 9, rx: 4.5, fill: C.rule }));
      svg.appendChild(svgEl('rect', { x: zx, y: 224, width: x1 - zx, height: 9, rx: 4.5, fill: C.ok }));
      return svg;
    }

    mount(host, draw);
    tableView(host, 'composition au jalon',
      ['Phase', 'Personnel', 'Déclencheur'],
      [
        ['Avant le jalon', '8 Marchmont, montage', 'aucun'],
        ['Jalon atteint', '8 Marchmont + 2 intérimaires', '10 à 20 tables et zone disponible'],
        ['Après le jalon', 'montage et démontage en parallèle', 'revue hebdomadaire']
      ]);
  }

  /* ==================================================================
     4. Heures perdues par cause, première mission contre cible
     Sous 420 px, la cause passe au-dessus de sa barre : la barre garde
     toute la largeur et rien ne rétrécit (cible ≥ 14 px tenue par le
     rendu en pixels, le texte ne change pas de taille).
     ================================================================== */
  function heures() {
    const host = $('#chart-hours'); if (!host) return;
    const data = [
      { k: 'Accès bloqué', avant: 4.0 },
      { k: 'Contact indisponible', avant: 3.5 },
      { k: 'Pièces manquantes', avant: 3.0 },
      { k: 'Validation absente', avant: 2.5 },
      { k: 'Tests non faits', avant: 2.0 }
    ];

    function draw(W) {
      const narrow = W < 420;
      const rowH = narrow ? 50 : 44;
      const H = data.length * rowH + 120;
      const svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'viz', role: 'group',
        'aria-label': 'Heures perdues par cause lors de la première mission, et cible zéro' });
      const max = 4;

      // Légende — DEUX VALEURS D'ENCRE, jamais les couleurs de statut.
      // Une série est une donnée, pas un verdict : le rouge et le vert disent
      // « écart » et « conforme », et DESIGN.md les réserve à l'état.
      const SERIE_MESURE = '#37475A';   // encre douce : la première mission
      const SERIE_CIBLE = '#B9C2CC';    // gris froid : la cible zéro
      svg.appendChild(svgEl('rect', { x: 0, y: 2, width: 11, height: 11, rx: 2, fill: SERIE_MESURE }));
      svg.appendChild(label(16, 12, 'Première mission', 'viz-tick', { fill: C.ink2 }));
      svg.appendChild(svgEl('rect', { x: 142, y: 2, width: 11, height: 11, rx: 2, fill: SERIE_CIBLE }));
      svg.appendChild(label(158, 12, 'Cible', 'viz-tick', { fill: C.ink2 }));

      data.forEach((d, i) => {
        const y = 34 + i * rowH;
        const g = svgEl('g', { class: 'viz-row', tabindex: '0', role: 'listitem',
          'aria-label': d.k + ' : ' + d.avant + ' heures perdues, cible zéro' });
        if (narrow) {
          g.appendChild(label(0, y + 12, d.k, 'viz-key', { fill: C.ink }));
          g.appendChild(label(W, y + 12, 'cible 0 h', 'viz-tick',
            { 'text-anchor': 'end', fill: C.ink3 }));
          const bw = (d.avant / max) * (W - 62);
          g.appendChild(svgEl('rect', { x: 0, y: y + 22, width: Math.max(2, bw), height: 14, rx: 4,
            fill: SERIE_MESURE, opacity: .9 }));
          g.appendChild(label(bw + 8, y + 33, d.avant + ' h', 'viz-num', { fill: C.ink2 }));
        } else {
          const barX = 176, barMax = W - barX - 64;
          g.appendChild(label(0, y + 14, d.k, 'viz-key', { fill: C.ink }));
          const bw = (d.avant / max) * barMax;
          g.appendChild(svgEl('rect', { x: barX, y: y + 2, width: bw, height: 13, rx: 4,
            fill: SERIE_MESURE, opacity: .9 }));
          g.appendChild(label(barX + bw + 8, y + 13, d.avant + ' h', 'viz-num', { fill: C.ink2 }));
          g.appendChild(svgEl('rect', { x: barX, y: y + 19, width: 4, height: 12, rx: 2, fill: SERIE_CIBLE }));
          g.appendChild(label(barX + 12, y + 29, '0 h', 'viz-num', { fill: C.ink3 }));
        }
        bindTip(g, '<b>' + d.k + '</b><br>Première mission : ' + d.avant + ' h<br>Cible : 0 h');
        svg.appendChild(g);
      });

      svg.appendChild(para(0, 34 + data.length * rowH + 22,
        _t('Ordre de grandeur §2.5 de la note. Pas de mesure horodatée : hypothèse à confirmer.'),
        W, 'viz-note', C.warn, 14.4, 1.4));
      return svg;
    }

    mount(host, draw);
    tableView(host, 'heures perdues',
      ['Cause', 'Première mission', 'Cible'],
      data.map(d => [d.k, d.avant + ' h', '0 h']));
  }

  /* ==================================================================
     5. Cadence : la cible, et où l’on en est
     ================================================================== */
  function cadence() {
    const host = $('#chart-cadence'); if (!host) return;

    function draw(W) {
      const H = 260, axisY = 96, x0 = 24, x1 = W - 16;
      const svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'viz', role: 'group',
        'aria-label': 'Cible de 40 à 50 tables par semaine, comparée à deux hypothèses de démarrage' });
      const scale = v => x0 + (v / 60) * (x1 - x0);

      svg.appendChild(svgEl('rect', { x: scale(40), y: axisY - 34, width: scale(50) - scale(40),
        height: 30, rx: 8, fill: C.orange, opacity: .18 }));
      svg.appendChild(svgEl('rect', { x: scale(40), y: axisY - 34, width: scale(50) - scale(40),
        height: 30, rx: 8, fill: 'none', stroke: C.orange, 'stroke-width': 1.5 }));
      // Libellé au-dessus de la bande, jamais dessus : sur la bande, le texte
      // traversait son filet (mesuré).
      svg.appendChild(label(scale(45), axisY - 44, 'cible 40 – 50', 'viz-key',
        { 'text-anchor': 'middle', fill: C.orangeT }));

      svg.appendChild(svgEl('line', { x1: x0, y1: axisY, x2: x1, y2: axisY,
        stroke: C.rule, 'stroke-width': 2 }));
      [0, 10, 20, 30, 40, 50, 60].forEach(v => {
        svg.appendChild(svgEl('line', { x1: scale(v), y1: axisY - 5, x2: scale(v), y2: axisY + 5,
          stroke: C.rule, 'stroke-width': 1.5 }));
        svg.appendChild(label(scale(v), axisY + 22, String(v), 'viz-tick',
          { 'text-anchor': 'middle', fill: C.ink3 }));
      });

      // Points posés sans libellé attaché : deux libellés centrés sous l'axe se
      // chevauchaient (mesuré 26 px à 298 px de carte). La légende, empilée,
      // ne peut jamais entrer en collision, à aucune largeur.
      const pts = [
        { v: 45, k: 'Rythme de croisière', c: C.ok, st: 'cible de la note' },
        { v: 22, k: 'Deuxième semaine', c: C.ink3, st: 'hypothèse' },
        { v: 12, k: 'Première semaine', c: C.warn, st: 'hypothèse' }
      ];
      pts.forEach(p => {
        const g = svgEl('g', { class: 'viz-row', tabindex: '0', role: 'listitem',
          'aria-label': p.k + ' : ' + p.v + ' tables par semaine' });
        g.appendChild(svgEl('circle', { cx: scale(p.v), cy: axisY, r: 6, fill: p.c,
          stroke: '#fff', 'stroke-width': 2 }));
        bindTip(g, '<b>' + p.k + '</b><br>' + p.v + ' tables par semaine');
        svg.appendChild(g);
      });
      svg.appendChild(label(x1, axisY + 42, 'tables montées', 'viz-tick',
        { 'text-anchor': 'end', fill: C.ink3 }));

      // Légende en deux lignes par point : le nom, puis la valeur et son
      // statut. Deux colonnes sur une même ligne entraient en collision dès
      // que la carte passait sous 300 px (mesuré) ; la pile, non.
      const legendTop = axisY + 70;
      pts.forEach((p, i) => {
        const y = legendTop + i * 34;
        svg.appendChild(svgEl('circle', { cx: x0 + 5, cy: y - 4, r: 5, fill: p.c }));
        svg.appendChild(label(x0 + 16, y, p.k, 'viz-note', { fill: C.ink2 }));
        svg.appendChild(label(x0 + 16, y + 17,
          p.v + ' ' + _t('tables / sem.') + ' — ' + _t(p.st), 'viz-tick', { fill: C.ink3 }));
      });

      svg.appendChild(para(x0, legendTop + pts.length * 34 + 4,
        'Cible 40–50 : note. Les deux points de démarrage sont des hypothèses.',
        W - x0, 'viz-note', C.warn, 14.4, 1.4));
      return svg;
    }

    mount(host, draw);
    tableView(host, 'cadence',
      ['Jalon', 'Tables par semaine', 'Statut'],
      [['Première semaine', '12', 'hypothèse'],
       ['Deuxième semaine', '22', 'hypothèse'],
       ['Rythme de croisière', '40 – 50', 'cible de la note']]);
  }

  function init() {
    doubleValidation(); switchover(); heures(); cadence();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
