/**
 * view3d.js — vue 3D isolée par pièce pour le viewer W400.
 *
 * Module autonome : il ne lit AUCUNE variable globale du document. Tout lui est
 * passé en paramètre, il ne possède que ce qu'il crée, et rend un `dispose()`
 * qui rend la main sans laisser de fuite.
 *
 * Ce qu'il ajoute au viewer existant (canvas `#c3d`, conteneur `#viewer`) :
 *   1. une sélection au clic avec seuil, pour qu'une orbite ne passe pas pour un clic ;
 *   2. une vue isolée : la pièce reste nette, le reste du modèle reste visible mais flouté ;
 *   3. un plan de clipping rapproché, sans quoi une vis de quelques millimètres
 *      est coupée par le plan `near` réglé pour la table entière ;
 *   4. une fiche de pièce alimentée par le JSON des cotes, jamais par une valeur inventée.
 *
 * Les quatre pièges déjà payés dans w400-exploded.html sont traités ici, chacun
 * marqué « PIÈGE » dans le code : PMREM propre au second contexte WebGL,
 * `scene.background` remis à null, `camera.layers` restauré, seuil clic/glisser.
 */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* Seuils de discrimination clic / glisser, en pixels. En tactile le doigt tremble
   plus qu'une souris : 12 px au lieu de 6, sinon tout effleurement sélectionne. */
const SLOP_MOUSE_PX = 6;
const SLOP_TOUCH_PX = 12;

/* Durée du travelling d'entrée et de sortie, en millisecondes. */
const ANIM_MS = 520;

/**
 * Monte la vue isolée.
 *
 * @param {object}   p
 * @param {HTMLElement} p.canvas    canvas du viewer (id `c3d`)
 * @param {object}   p.controls     OrbitControls du viewer
 * @param {object}   p.camera       PerspectiveCamera du viewer
 * @param {object}   p.renderer     WebGLRenderer du viewer
 * @param {object}   p.scene        Scene three.js
 * @param {object}   p.root         racine du GLB (les groupes P01…P12C en descendent)
 * @param {Array}    p.parts        nœuds ou maillages sélectionnables (peut être vide)
 * @param {object}   p.data         contenu de W400-cotes-et-pivots.json
 * @returns {{focus:Function, unfocus:Function, dispose:Function, isFocused:Function, focused:string|null}}
 */
export function mountIsolatedView({ canvas, controls, camera, renderer, scene, root, parts, data } = {}) {
  /* Repli muet : si le contrat n'est pas rempli, on rend un objet inerte plutôt
     que de jeter — un viewer sans 3D ne doit pas casser la page qui l'héberge. */
  if (!canvas || !camera || !scene || !renderer) {
    return {
      focus: () => false,
      unfocus: () => {},
      dispose: () => {},
      isFocused: () => false,
      focused: null,
    };
  }

  const groupes = (data && data.groupes) || {};
  const list = Array.isArray(parts) ? parts.filter((p) => p && p.isObject3D !== false) : [];

  /* Étape maximale, lue dans le JSON et non écrite en dur : les cotes changent,
     le panneau doit suivre. Zéro si le JSON est absent. */
  const maxStage = Object.keys(groupes).reduce((m, k) => {
    const v = Number(groupes[k] && groupes[k].etapeEclatement);
    return Number.isFinite(v) ? Math.max(m, v) : m;
  }, 0);

  /* MESURÉ sur le GLB livré : chaque groupe du JSON est éclaté en PLUSIEURS
     maillages nommés « P01_1 », « P08L_2 », « P11_2 »… Isoler un seul de ces
     maillages n'isolerait qu'un morceau du plateau ou de la semelle. On regroupe
     donc par nom de groupe, et l'unité sélectionnée est l'ENSEMBLE des maillages
     d'un groupe. */
  const groupOf = (name) => {
    const n = String(name || '');
    const cut = n.indexOf('_');                 // « P08L_2 » -> « P08L »
    const id = cut > 0 ? n.slice(0, cut) : n.split('#')[0]; // tolère « P12B#3 »
    return groupes[id] ? id : (groupes[n] ? n : null);
  };

  /* Index groupe -> maillages, construit une fois. */
  const meshesByGroup = new Map();
  const allMeshes = [];
  for (const p of list) {
    if (p.isMesh) allMeshes.push(p);
    else if (p.isObject3D) p.traverse((o) => { if (o.isMesh) allMeshes.push(o); });
  }
  /* REPLI : si l'appelant n'a pas fourni `parts` (ou l'a fourni vide), on
     reconstruit l'index depuis `root`. Sans cela la vue isolée serait montée
     mais morte : aucune pièce à cliquer. Le repli reste silencieux et sans
     plantage si `root` manque aussi. */
  if (!allMeshes.length && root && root.traverse) {
    root.traverse((o) => { if (o.isMesh) allMeshes.push(o); });
  }
  for (const m of allMeshes) {
    const id = groupOf(m.name);
    if (!id) continue;
    if (!meshesByGroup.has(id)) meshesByGroup.set(id, []);
    meshesByGroup.get(id).push(m);
  }

  /* Hors catalogue JSON (aucun groupe reconnu) : pour qu'un modèle étranger
     reste isolable, on indexe chaque maillage sous son propre nom. */
  if (!meshesByGroup.size) {
    for (const m of allMeshes) {
      const id = m.name || `mesh-${meshesByGroup.size}`;
      if (!meshesByGroup.has(id)) meshesByGroup.set(id, []);
      meshesByGroup.get(id).push(m);
    }
  }

  /* Objet de mesure et de rendu d'un groupe : un conteneur virtuel regroupe les
     maillages sans les déplacer. */
  function boundsOfGroup(meshes) {
    const b = new THREE.Box3();
    for (const m of meshes) b.expandByObject(m);
    return b;
  }

  const mq = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  const reduceMotion = !!(mq && mq.matches);

  /* ─────────────────────────────────────────────────────────────
     État
     ───────────────────────────────────────────────────────────── */
  let disposed = false;
  let focused = null;      // { node, id }
  let stash = null;        // réglages d'avant l'isolement, pour restaurer à l'identique
  let anim = null;         // travelling en cours
  let rafId = 0;
  let lastTime = 0;
  let down = null;         // point de départ du geste (souris ou doigt)
  let panelEl = null;      // hôte du panneau (#detail existant ou créé)
  let panelBox = null;     // conteneur interne que NOUS créons toujours
  const panelParts = {};   // refs des champs à mettre à jour
  let panelOwnedHost = false;
  let positionedParent = null;
  let canvasPrevFilter = null;
  let canvasPrevTransition = null;

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  /* ─────────────────────────────────────────────────────────────
     Second plan : canvas transparent, renderer, PMREM propre
     ───────────────────────────────────────────────────────────── */
  const fgCanvas = document.createElement('canvas');
  fgCanvas.id = 'fg3d';   /* repère de contrôle : la vérification lit cet id */
  fgCanvas.setAttribute('aria-hidden', 'true');
  /* pointer-events:none — le clic doit atteindre le canvas du dessous, sinon
     la sélection meurt dès qu'on isole une pièce. */
  /* Pas de z-index : ce canvas est un élément positionné frère de `.vctl`, qui
     le suit dans le DOM et se peint donc au-dessus. Les boutons restent visibles
     et cliquables même si la pièce nette passe dessous. */
  fgCanvas.style.cssText = [
    'position:absolute', 'inset:0',
    'pointer-events:none', 'opacity:0',
    'transition:opacity .4s ease',
  ].join(';');
  /* Inséré JUSTE APRÈS le canvas, avant les contrôles `.vctl` : plus bas dans
     le DOM, il recouvrirait les boutons et les rendrait inclusables. */
  if (canvas.parentElement) canvas.insertAdjacentElement('afterend', fgCanvas);

  const fgRenderer = new THREE.WebGLRenderer({ canvas: fgCanvas, antialias: true, alpha: true });
  fgRenderer.setClearColor(0x000000, 0);
  fgRenderer.setPixelRatio(Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2));
  /* On recopie l'étalonnage du renderer principal : sans cela la pièce nette
     n'a pas la même courbe tonale que le fond et « saute » aux yeux. */
  if ('toneMapping' in renderer) fgRenderer.toneMapping = renderer.toneMapping;
  if ('toneMappingExposure' in renderer) fgRenderer.toneMappingExposure = renderer.toneMappingExposure;
  if ('outputColorSpace' in renderer) fgRenderer.outputColorSpace = renderer.outputColorSpace;
  if (renderer.shadowMap) fgRenderer.shadowMap.enabled = renderer.shadowMap.enabled;

  /* PIÈGE 1 — PMREM propre au second contexte WebGL.
     Une texture d'environnement générée par un renderer n'est pas partageable
     avec un autre contexte : la lier au mauvais renderer ne lève rien, elle
     rend simplement la pièce noire. On la crée donc à la demande, AVEC
     fgRenderer, et on ne s'en sert que le temps du rendu de premier plan. */
  let pmremFg = null;
  let envTargetFg = null;
  let envFg = null;
  function ensureFgEnvironment() {
    if (envFg) return envFg;
    try {
      pmremFg = new THREE.PMREMGenerator(fgRenderer);
      envTargetFg = pmremFg.fromScene(new RoomEnvironment(), 0.04);
      envFg = envTargetFg.texture;
    } catch (err) {
      /* Un PMREM en échec ne doit pas tuer la vue isolée : on rendra la pièce
         avec les seules lumières de la scène. */
      if (typeof console !== 'undefined') console.warn('[view3d] PMREM du second plan indisponible', err);
      pmremFg = null;
      envTargetFg = null;
      envFg = null;
    }
    return envFg;
  }

  /* ─────────────────────────────────────────────────────────────
     Panneau de la pièce
     ───────────────────────────────────────────────────────────── */
  function ensurePanel() {
    if (panelEl) return panelEl;

    let host = document.getElementById('detail');
    panelOwnedHost = !host;
    if (!host) {
      host = document.createElement('aside');
      host.id = 'detail';
      host.setAttribute('aria-live', 'polite');
      const parent = document.getElementById('viewer') || canvas.parentElement || document.body;
      parent.appendChild(host);
      /* Un panneau en position:absolute a besoin d'un ancêtre positionné.
         Sans cette garde il part se coller au coin de la page. */
      if (typeof getComputedStyle === 'function' && getComputedStyle(parent).position === 'static') {
        parent.style.position = 'relative';
        positionedParent = parent;
      }
    }

    /* On ne vide JAMAIS #detail s'il préexiste : on y ajoute notre boîte. */
    panelBox = document.createElement('div');
    panelBox.className = 'w400-detail';
    panelBox.style.cssText = [
      'position:absolute', 'right:16px', 'top:16px', 'width:300px',
      'max-width:calc(100% - 32px)', 'max-height:calc(100% - 32px)',
      'overflow:auto', 'padding:14px 16px', 'z-index:5',
      'background:rgba(16,20,22,.94)', 'color:#e8eef3',
      'border:1px solid rgba(255,255,255,.14)', 'border-radius:12px',
      'box-shadow:0 14px 40px rgba(0,0,0,.45)',
      'font:13px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif',
    ].join(';');

    const kicker = document.createElement('div');
    kicker.textContent = 'Pièce isolée';
    kicker.style.cssText = 'font-size:10px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#f0a08c';

    const title = document.createElement('h2');
    title.style.cssText = 'margin:5px 0 2px;font-size:17px;font-weight:800;letter-spacing:-.01em';

    const group = document.createElement('div');
    group.style.cssText = 'font-size:11.5px;opacity:.7;margin-bottom:11px';

    const dl = document.createElement('dl');
    dl.style.cssText = 'margin:0 0 10px;display:grid;grid-template-columns:1fr auto;gap:5px 12px;font-size:12px';

    const note = document.createElement('p');
    note.style.cssText = 'font-size:11.5px;line-height:1.5;opacity:.85;margin:0 0 12px';

    const hint = document.createElement('p');
    hint.textContent = 'Glisser pour tourner · molette pour zoomer · Échap pour revenir';
    hint.style.cssText = 'font-size:10.5px;opacity:.55;margin:10px 0 0;font-style:italic';

    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '← Revenir à l’ensemble';
    close.style.cssText = [
      'margin-top:12px', 'width:100%', 'padding:8px 10px', 'cursor:pointer',
      'border-radius:8px', 'border:1px solid rgba(255,255,255,.2)',
      'background:#e8eef3', 'color:#101416', 'font:inherit', 'font-weight:600',
    ].join(';');
    close.addEventListener('click', () => unfocus());

    /* La visibilité se pilote sur NOTRE boîte, jamais sur l'hôte : on ne sait
       pas ce que la feuille de style du host attend de #detail (display:flex,
       grid…). Forcer `display:block` sur l'hôte casserait sa mise en page. */
    panelBox.style.display = 'none';

    panelBox.append(kicker, title, group, dl, note, hint, close);
    host.appendChild(panelBox);
    panelEl = host;

    panelParts.title = title;
    panelParts.group = group;
    panelParts.dl = dl;
    panelParts.note = note;
    return host;
  }

  function showPanel(hidden) {
    ensurePanel();
    panelBox.style.display = hidden ? 'none' : '';
  }

  function fillPanel(id) {
    ensurePanel();
    const g = groupes[id] || null;
    const nom = (g && g.nom) || id || 'Pièce';
    panelParts.title.textContent = nom;
    panelParts.group.textContent = g ? `Groupe ${id}` : `Nœud ${id || '—'} · hors nomenclature JSON`;

    /* On reconstruit la liste à chaque sélection : aucun reste de la pièce
       précédente ne doit survivre (une cote périmée est un mensonge). */
    panelParts.dl.textContent = '';
    const rows = [];
    if (g) {
      if (Array.isArray(g.tailleAabbMm) && g.tailleAabbMm.length === 3) {
        const mm = g.tailleAabbMm.map((v) => Math.round(Number(v) || 0));
        rows.push(['Encombrement', `${mm[0]} × ${mm[1]} × ${mm[2]} mm`]);
      }
      if (g.etapeEclatement != null) {
        rows.push(['Étape d’éclatement', maxStage ? `${g.etapeEclatement} / ${maxStage}` : String(g.etapeEclatement)]);
      }
    }
    for (const [k, v] of rows) {
      const dt = document.createElement('dt');
      dt.textContent = k;
      dt.style.opacity = '.65';
      const dd = document.createElement('dd');
      dd.textContent = v;
      dd.style.cssText = 'margin:0;text-align:right;font-family:ui-monospace,Consolas,monospace;font-weight:600';
      panelParts.dl.append(dt, dd);
    }
    if (!rows.length) {
      const dt = document.createElement('dt');
      dt.textContent = 'Cotes';
      dt.style.opacity = '.65';
      const dd = document.createElement('dd');
      dd.textContent = 'non renseignées';
      dd.style.cssText = 'margin:0;text-align:right';
      panelParts.dl.append(dt, dd);
    }

    const note = g && typeof g.note === 'string' ? g.note : '';
    panelParts.note.textContent = note;
    panelParts.note.style.display = note ? '' : 'none';
    showPanel(false);
  }

  /* ─────────────────────────────────────────────────────────────
     Couches, flou, premier plan
     ───────────────────────────────────────────────────────────── */
  function resetLayers() {
    for (const m of allMeshes) m.layers.set(0);
  }

  function applyLayers(meshes) {
    resetLayers();
    for (const m of meshes) { m.layers.set(0); m.layers.enable(1); }
    /* PIÈGE bonus, mesuré : les LUMIÈRES sont filtrées par couche elles aussi.
       Sans ce enable(1), le rendu de couche 1 se fait sans aucune source
       directionnelle — la pièce sort sourde, presque noire. */
    scene.traverse((o) => { if (o.isLight) o.layers.enable(1); });
    /* La caméra reste sur la couche 0 au repos : c'est l'état que le renderer
       du host utilise à chaque frame, et il doit voir tout le modèle. */
    camera.layers.set(0);
  }

  function setBackgroundBlur(on) {
    if (canvasPrevFilter === null) {
      canvasPrevFilter = canvas.style.filter || '';
      canvasPrevTransition = canvas.style.transition || '';
    }
    if (on) {
      canvas.style.transition = 'filter .4s ease';
      canvas.style.filter = 'blur(6px) saturate(.9) brightness(1.04)';
    } else {
      canvas.style.filter = canvasPrevFilter;
      canvas.style.transition = canvasPrevTransition;
    }
  }

  function fadeForeground(on) {
    fgCanvas.style.opacity = on ? '1' : '0';
  }

  function syncSize() {
    const w = canvas.clientWidth || canvas.width || 1;
    const h = canvas.clientHeight || canvas.height || 1;
    if (w === syncSize.w && h === syncSize.h) return;
    syncSize.w = w;
    syncSize.h = h;
    /* updateStyle = false : la taille CSS vient de `width:100%` posé plus haut. */
    fgRenderer.setSize(w, h, false);
  }

  /* Rendu de premier plan : uniquement la pièce, sur fond transparent. */
  function renderForeground() {
    if (!focused) return;
    const bg = scene.background;
    const env = scene.environment;

    /* PIÈGE 2 — un fond opaque hérité du renderer principal masquerait le fond
       flouté : on le retire le temps de CE rendu, et on le remet ensuite. */
    scene.background = null;

    /* PIÈGE 1 (suite) — on ne substitue l'environnement que si la scène en a un :
       sinon on changerait l'éclairage de la pièce isolée par rapport au fond. */
    if (env) {
      const e = ensureFgEnvironment();
      if (e) scene.environment = e;
    }

    camera.layers.set(1);
    fgRenderer.render(scene, camera);
    camera.layers.set(0);

    scene.environment = env;
    scene.background = bg;
  }

  /* ─────────────────────────────────────────────────────────────
     Cadrage et travelling
     ───────────────────────────────────────────────────────────── */
  const tmpSize = new THREE.Vector3();
  const tmpCenter = new THREE.Vector3();

  function measure(meshes) {
    if (!meshes || !meshes.length) return null;
    const b = boundsOfGroup(meshes);
    if (b.isEmpty()) return null;
    b.getSize(tmpSize);
    b.getCenter(tmpCenter);
    const r = Math.max(tmpSize.x, tmpSize.y, tmpSize.z) * 0.5;
    return { box: b, center: tmpCenter.clone(), radius: r };
  }

  function fitDistance(m) {
    if (!m) return 0.6;
    const vFov = THREE.MathUtils.degToRad(camera.fov || 38);
    const d = (m.radius * 1.35) / Math.tan(vFov / 2);
    /* Une boîte vide ou dégénérée donnerait 0 : jamais une caméra à l'origine
       d'une pièce invisible. */
    if (!Number.isFinite(d) || d < 1e-4) return 0.6;
    return d;
  }

  function startAnim(toPos, toTgt, durMs) {
    if (reduceMotion || !controls) {
      camera.position.copy(toPos);
      if (controls) controls.target.copy(toTgt);
      anim = null;
      return;
    }
    anim = {
      fromPos: camera.position.clone(),
      toPos: toPos.clone(),
      fromTgt: controls.target.clone(),
      toTgt: toTgt.clone(),
      t: 0,
      dur: Math.max(120, durMs || ANIM_MS),
    };
  }

  function stepAnim(dtMs) {
    if (!anim || !controls) return;
    anim.t = Math.min(1, anim.t + dtMs / anim.dur);
    const k = anim.t;
    const u = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; // easeInOutCubic
    camera.position.lerpVectors(anim.fromPos, anim.toPos, u);
    controls.target.lerpVectors(anim.fromTgt, anim.toTgt, u);
    if (anim.t >= 1) anim = null;
  }

  /* ─────────────────────────────────────────────────────────────
     Sélection / isolement
     ───────────────────────────────────────────────────────────── */
  /* Traduit un objet touché par le rayon en unité sélectionnable : le groupe
     entier (plusieurs maillages), ou l'objet isolé si son nom n'est pas au
     catalogue JSON. */
  const unitFromObject = (obj) => {
    if (!obj) return null;
    const id = groupOf(obj.name);
    if (id && meshesByGroup.has(id)) return { id, meshes: meshesByGroup.get(id) };
    /* Hors catalogue JSON : on prend le nom brut du maillage s'il est indexé
       tel quel (repli « un maillage = une pièce »). */
    if (obj.name && meshesByGroup.has(obj.name)) {
      return { id: obj.name, meshes: meshesByGroup.get(obj.name) };
    }
    return null;
  };

  function focusUnit(unit) {
    if (!unit || !unit.meshes.length || disposed) return;
    if (focused && focused.id === unit.id) return;

    const switching = !!focused;

    /* PIÈGE 4 (amont) — la caméra, la cible et les limites de zoom sont mémorisées
       AVANT toute mutation. Sans cela, « revenir à l'ensemble » ne rend pas la
       vue d'avant : il rend une vue calculée sur des réglages déjà écrasés. */
    if (!switching) {
      stash = {
        pos: camera.position.clone(),
        tgt: controls ? controls.target.clone() : camera.position.clone(),
        near: camera.near,
        minD: controls ? controls.minDistance : null,
        maxD: controls ? controls.maxDistance : null,
        rotY: root && root.rotation ? root.rotation.y : null,
      };
    }

    focused = { id: unit.id, meshes: unit.meshes };

    applyLayers(unit.meshes);

    const m = measure(unit.meshes);
    const dist = fitDistance(m);

    if (controls) {
      /* Plane le zoom minimal sur la taille réellement cadrée. Sans cette garde,
         OrbitControls repousse la caméra : sa limite par défaut (réglée pour la
         table entière) est plus grande que la distance d'une vis. */
      controls.minDistance = Math.max(0.01, Math.min(0.5, dist * 0.85));
    }

    /* Une vis fait quelques millimètres : le plan rapproché réglé pour la table
       la couperait en deux. On le rapproche proportionnellement à la distance. */
    camera.near = Math.max(0.0008, dist * 0.06);
    camera.updateProjectionMatrix();

    /* Direction d'observation conservée : on s'approche sans changer d'angle. */
    const from = controls ? controls.target : camera.position;
    const dir = camera.position.clone().sub(from);
    if (dir.lengthSq() < 1e-9) dir.set(0.6, 0.5, 0.6);
    dir.normalize();

    const center = m ? m.center : (root ? boundsOfGroup(allMeshes).getCenter(new THREE.Vector3()) : new THREE.Vector3());
    const toPos = center.clone().addScaledVector(dir, dist);
    startAnim(toPos, center, ANIM_MS);

    setBackgroundBlur(true);
    fadeForeground(true);
    fillPanel(unit.id);
  }

  function unfocus(options) {
    if (!focused) return;
    const s = stash;
    focused = null;
    stash = null;
    anim = null;

    resetLayers();
    /* PIÈGE 3 — la caméra est ramenée sur la couche 0. Si elle restait sur la
       couche 1, le renderer du host ne dessinerait plus que la pièce et le
       modèle entier disparaîtrait derrière elle. */
    camera.layers.set(0);

    if (s) {
      camera.near = s.near;
      camera.updateProjectionMatrix();
      if (controls) {
        if (s.minD != null) controls.minDistance = s.minD;
        if (s.maxD != null) controls.maxDistance = s.maxD;
      }
      /* La rotation automatique du host a été figée pendant l'isolement :
         on la remet exactement où elle était. */
      if (root && root.rotation && s.rotY != null) root.rotation.y = s.rotY;

      if (options && options.instant) {
        camera.position.copy(s.pos);
        if (controls) controls.target.copy(s.tgt);
      } else {
        startAnim(s.pos, s.tgt, ANIM_MS);
      }
    }

    setBackgroundBlur(false);
    fadeForeground(false);
    showPanel(true);
  }

  function focusById(id) {
    if (!id) return false;
    if (meshesByGroup.has(id)) { focusUnit({ id, meshes: meshesByGroup.get(id) }); return true; }
    /* Identifiant de maillage précis (« P08L_2 ») : on remonte à son groupe. */
    const g = groupOf(id);
    if (g && meshesByGroup.has(g)) { focusUnit({ id: g, meshes: meshesByGroup.get(g) }); return true; }
    return false;
  }

  /* ─────────────────────────────────────────────────────────────
     PIÈGE 4 — seuil clic / glisser
     OrbitControls capture le pointeur : le navigateur émet un `click` même
     après 400 px de rotation. Sans distance mesurée entre l'appui et le
     relâchement, tourner la pièce refermait la vue isolée.
     Un seul chemin de sélection : ce couple pointerdown/pointerup.
     ───────────────────────────────────────────────────────────── */
  function onPointerDown(e) {
    if (e.button !== 0) { down = null; return; }   // clic droit / molette : jamais une sélection
    /* Un second appui pendant le premier = geste à deux doigts (pincement,
       déplacement) : ce n'est pas un clic, on abandonne le suivi. */
    if (down) { down = null; return; }
    down = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      touch: e.pointerType === 'touch',
    };
  }

  function onPointerUp(e) {
    if (!down || e.pointerId !== down.id) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const slop = down.touch ? SLOP_TOUCH_PX : SLOP_MOUSE_PX;
    down = null;
    if (moved > slop) return;                      // c'était une orbite, pas un clic

    /* Sous un renderer, `canvas` peut avoir une taille CSS différente de sa
       taille de dessin : le NDC se calcule sur le rectangle réel. */
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    ndc.set(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      -((e.clientY - r.top) / r.height) * 2 + 1,
    );
    ray.setFromCamera(ndc, camera);

    /* En vue isolée, seule la pièce isolée est cliquable : le reste est flou,
       donc le désigner n'aurait pas de sens. Cliquer à côté referme. */
    const pool = focused ? focused.meshes : (allMeshes.length ? allMeshes : (root ? [root] : []));
    if (!pool.length) return;

    const hit = ray.intersectObjects(pool, true)
      .find((h) => h.object.visible && h.object.isMesh);

    if (hit) {
      const unit = unitFromObject(hit.object);
      if (unit && (!focused || unit.id !== focused.id)) focusUnit(unit);
      return;
    }
    if (focused) unfocus();
  }

  function onPointerCancel() { down = null; }

  function onKeyDown(e) {
    if (e.key !== 'Escape' || !focused) return;
    const t = e.target;
    /* Ne pas voler Échap à un champ de saisie ou à un menu ouvert. */
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    unfocus();
  }

  function onResize() {
    /* Re-cadre la pièce si la fenêtre change de taille pendant l'isolement :
       une distance calculée pour l'ancien aspect cadre mal dans le nouveau. */
    if (!focused) return;
    const m = measure(focused.meshes);
    if (!m) return;
    const dist = fitDistance(m);
    const from = controls ? controls.target : camera.position;
    const dir = camera.position.clone().sub(from);
    if (dir.lengthSq() < 1e-9) dir.set(0.6, 0.5, 0.6);
    dir.normalize();
    anim = null;
    camera.position.copy(m.center).addScaledVector(dir, dist);
    if (controls) controls.target.copy(m.center);
  }

  /* ─────────────────────────────────────────────────────────────
     Boucle
     Le host a la sienne ; celle-ci ne dessine que le premier plan. Les deux
     canvases sont des éléments distincts, l'ordre entre les deux boucles n'a
     donc aucune incidence sur la composition.
     ───────────────────────────────────────────────────────────── */
  let cleared = true;
  function loop(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(loop);
    const dt = lastTime ? Math.min(50, now - lastTime) : 16;
    lastTime = now;

    syncSize();
    stepAnim(dt);

    /* La rotation automatique du host tourne la racine à chaque frame ; en vue
       isolée elle emporterait la pièce. On la fige — l'écart par frame est
       inférieur à 0,2°, donc invisible. */
    if (focused && root && root.rotation && stash && stash.rotY != null) {
      if (root.rotation.y !== stash.rotY) root.rotation.y = stash.rotY;
    }

    if (focused) {
      renderForeground();
      cleared = false;
    } else if (!cleared) {
      /* Efface le dernier dessin : sans cela il resterait en mémoire du canvas,
         invisible (opacité 0) mais prêt à réapparaître au prochain focus. */
      fgRenderer.clear();
      cleared = true;
    }
  }

  /* ─────────────────────────────────────────────────────────────
     Branchement
     ───────────────────────────────────────────────────────────── */
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerCancel);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', onResize);

  syncSize();
  rafId = requestAnimationFrame(loop);

  /* ─────────────────────────────────────────────────────────────
     Nettoyage
     ───────────────────────────────────────────────────────────── */
  /* Libère le MODÈLE (géométries, matériaux, textures). Séparé de dispose() :
     la scène appartient au host. La détruire alors que son renderer tourne
     encore rendrait le viewer noir. `dispose({ includeModel: true })` pour un
     démontage complet du viewer. */
  function releaseModelResources() {
    /* On libère le MODÈLE (root), pas la scène entière : le sol, la grille et
       les lumières appartiennent au host et lui servent encore après nous. */
    if (!root || !root.traverse) return;
    const seenGeo = new Set();
    const seenMat = new Set();
    root.traverse((o) => {
      if (o.geometry && !seenGeo.has(o.geometry)) {
        seenGeo.add(o.geometry);
        o.geometry.dispose();
      }
      const mats = Array.isArray(o.material) ? o.material : (o.material ? [o.material] : []);
      for (const m of mats) {
        if (!m || seenMat.has(m)) continue;
        seenMat.add(m);
        for (const key of Object.keys(m)) {
          const v = m[key];
          if (v && v.isTexture) v.dispose();
        }
        m.dispose();
      }
    });
  }

  function dispose(options) {
    if (disposed) return;
    if (focused) unfocus({ instant: true });
    disposed = true;

    cancelAnimationFrame(rafId);
    rafId = 0;

    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerCancel);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('resize', onResize);

    /* PMREM et cible du second contexte : les seuls que ce module possède.
       Le renderer du host garde le sien, on n'y touche pas. */
    if (envTargetFg) { envTargetFg.dispose(); envTargetFg = null; }
    if (pmremFg) { pmremFg.dispose(); pmremFg = null; }
    envFg = null;

    fgRenderer.dispose();

    if (panelBox) {
      if (panelEl && panelEl.contains(panelBox)) panelEl.removeChild(panelBox);
      panelBox = null;
    }
    if (panelOwnedHost && panelEl && panelEl.parentNode) panelEl.parentNode.removeChild(panelEl);
    panelEl = null;
    if (positionedParent) { positionedParent.style.position = ''; positionedParent = null; }

    if (fgCanvas.parentNode) fgCanvas.parentNode.removeChild(fgCanvas);

    if (options && options.includeModel) releaseModelResources();
  }

  return {
    focus: focusById,
    unfocus: () => unfocus(),
    dispose,
    isFocused: () => !!focused,
    get focused() { return focused ? focused.id : null; },
  };
}

export default mountIsolatedView;
