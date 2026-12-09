window.ORY4_CONTENT = window.ORY4_CONTENT || {};
window.ORY4_CONTENT.fr = {

  /* ------------------------------------------------------------------ */
  pres: {
    eyebrow: 'Amazon ORY4 · Brétigny',
    title: 'Remplacer les tables de préparation par des tables élévatrices W400',
    sub: 'Note de cadrage v1.0 · décision à prendre',
    msg: [
      { k: 'De quoi s’agit-il', t: 'Remplacer les tables de préparation par des tables élévatrices W400, plus confortables et plus sûres pour les opérateurs.' },
      { k: 'Pourquoi maintenant', t: 'La première mission a échoué sur l’organisation, pas sur la technique : 14 frictions, une seule cause.' },
      { k: 'Ce qui change', t: 'Ce dispositif pose le cadre qui manquait : gouvernance nommée, accès préparé, standards opposables, double validation.' },
      { k: 'Ce qu’on demande', t: 'Approuver six décisions et arbitrer cinq points de stratégie d’équipe avant le premier jour.' },
      { k: 'Ce que ça vaut', t: 'Une cadence de 40 à 50 tables par semaine, zéro table en service sans PV signé.' }
    ],
    fig: [
      { n: '40–50', l: 'tables / semaine, terminées et validées' },
      { n: '8', l: 'personnes Marchmont en binômes, Team Leader inclus' },
      { n: '2', l: 'intérimaires démontage, appelés au jalon' },
      { n: '6 + 5', l: 'décisions à approuver · points à arbitrer' }
    ],
    kpiTitle: 'Neuf indicateurs de suivi',
    kpiCols: ['Indicateur', 'Cible', 'Suivi'],
    stakesTitle: 'Quatre enjeux, quatre risques si on ne fait rien',
    askKicker: 'Décision attendue',
    askTitle: 'Ce qu’on vous demande aujourd’hui',
    askBody: 'Approuver six décisions et arbitrer cinq points de stratégie d’équipe avant le premier jour. Le détail de chaque point est dans l’onglet Dossier complet.',
    toWork: 'Passer à l’outil de travail'
  },

  /* ------------------------------------------------------------------ */
  s1: {
    title: 'La mission',
    lead: 'Refondre le processus multi-acteurs ORY4 en sept phases décisionnelles, de la Phase 0 à la Phase 6. Remplacer les tables de préparation par des tables élévatrices W400 réglables en hauteur, plus confortables et plus sûres pour les opérateurs.',
    lead2: 'Tout se joue avant le premier jour, pas après.',
    stats: [
      { tag: 'Cadence cible', big: '40–50', p: 'tables / semaine, terminées et validées' },
      { tag: 'Équipe Marchmont', big: '8', p: 'personnes, Team Leader inclus, en binômes' },
      { tag: 'Renfort', big: '2', p: 'intérimaires dédiés au démontage, appelés au jalon' }
    ],
    decisionTag: 'Votre décision',
    decisionBig: '6', decisionSuffix: ' + 5',
    decisionP: 'Décisions à approuver, points à arbitrer avant le jour J.',
    decisionGo: 'Voir ce qui est demandé',
    figCap: 'La table réelle',
    figCapB: 'Plateau stratifié 1 600 × 600 × 24 mm, montée en hauteur, charge 400 kg.'
  },

  s2: {
    title: 'Contexte et enjeux',
    lead: 'Quatre enjeux, quatre risques si on ne fait rien.',
    stakes: [
      { t: 'Sécurité', risk: 'Table utilisée sans validation, risque pour l’opérateur.', gain: 'Mise en service maîtrisée.', m: '0 table en service sans PV.' },
      { t: 'Planning', risk: 'Jusqu’à ½ journée perdue par blocage d’accès.', gain: 'Cible 40–50 tables / semaine tenue.', m: 'Cadence hebdomadaire.' },
      { t: 'Coût', risk: 'Rework, heures perdues, effectifs non maîtrisés.', gain: 'Démontage intérim moins coûteux que le montage.', m: '0 rework.' },
      { t: 'Qualité', risk: 'Câblage non conforme, tables endommagées, litiges.', gain: 'Standard unique ETZ2 Metz, PV signé.', m: 'Mesure par table.' }
    ],
    scopeTitle: '',
    scope: []
  },

  s3: {
    title: 'Acteurs',
    lead: 'Chaque acteur a un déclencheur, une action clé, un livrable et un destinataire.'
  },

  s4: {
    title: 'Ce qui a échoué — 14 frictions',
    lead: 'Le travail technique n’était pas en cause. Le cadre manquait : personne n’avait défini qui décide, qui fournit, qui valide.',
    groups: [
      { t: 'Accès et présence (2)', d: 'Accès site non préparé ; badges journaliers.', r: 'Liste nominative J-7, confirmation welcoming J-1, badge photo valable toute la mission.' },
      { t: 'Personnes et relais (3)', d: 'Parties prenantes non identifiées ; contacts absents sur le roulement 3×8 ; site non préparé.', r: 'Contacts titulaire + backup, annuaire par créneau, zones définies à l’avance.' },
      { t: 'Site et moyens', d: 'Documents sécurité non anticipés, commandes incomplètes, standard absent.', r: 'Permis préparés, inventaire de complétude, standard ETZ2 opposable.' }
    ],
    more: 'Le détail des 14 frictions, leur cause et leur réponse figure dans le texte intégral.'
  },

  s5: {
    title: 'Le processus cible',
    lead: 'Sept phases, quatre couloirs, des relais explicites, des portes Go/No-Go et des boucles de retour.'
  },

  s6: {
    title: '',
    lead: '',
    kickTitle: '',
    ioTitle: '',
    noteTitle: '',
    note: ''
  },

  s7: {
    title: 'Les six règles de fonctionnement',
    lead: 'Règle · ce qu’elle impose.',
    headers: ['Règle', 'Ce qu’elle impose'],
    rules: [
      'Badge nominatif avec photo, personnel, jamais prêté, rendu en fin de mission.',
      'Une caisse numérotée par binôme, contrôle quotidien signé.',
      'Annexes photos ORY4 (cab) et ETZ2 Metz (câblage) comme références opposables.',
      'Pas de checklist signée = pas de demande ; pas de PV Amazon (3 blocs) = pas de mise en service.',
      'Slack + talkie-walkie manager, contacts par créneau, tout blocage remonté immédiatement.',
      'Revue hebdomadaire obligatoire avec les 3 contacts Amazon, CR écrit sous 24 h.'
    ]
  },

  s8: {
    title: 'Standards visuels et référence 3D',
    lead: 'Table W400 : table de travail réglable en hauteur, plateau stratifié, montée en hauteur. Le fournisseur propose une vue éclatée interactive : on tourne, on zoome, on clique une pièce pour ouvrir sa fiche.',
    specsTitle: 'Fiche technique',
    specs: [
      ['Modèle', 'W400'],
      ['Type', 'Table de travail réglable en hauteur'],
      ['Vue éclatée', 'WFI 400-16060-01'],
      ['Plateau', '1 600 × 600 × 24 mm'],
      ['Charge', '400 kg'],
      ['Fabricant', 'WFI AB · Gnosjö (SE)']
    ],
    specsNote: 'Hauteur réglable ; plage exacte et implantation à relever sur site. Ce visuel illustre la table, il ne vaut pas plan contractuel.',
    cardCabTitle: 'Table W400',
    cardCabList: [
      'Modèle : W400 — table de travail réglable en hauteur (WFI AB, Gnosjö, SE). Vue éclatée : WFI 400-16060-01.',
      'Plateau 1 600 × 600 × 24 mm, charge 400 kg (source : vue 3D du fournisseur, absente de la note v1.0).',
      'Hauteur réglable ; plage exacte et implantation à relever sur site.'
    ],
    cardETZTitle: 'Câblage ETZ2 Metz — critères vérifiables sur site',
    cardETZList: [
      'Routage · Fixation · Protection',
      'Rayon de courbure',
      'Séparation puissance / signal',
      'Étiquetage · Zéro câble au sol · Propreté'
    ],
    cabNote: 'Cab management ORY4 : jeu de photos de référence à joindre, confirmé par écrit par Ops.',
    view3dLabel: 'Référence 3D',
    view3dTitle: 'WFI W400 — table de travail réglable en hauteur',
    view3dTag: 'W400 · 400-16060-01',
    view3dHelp: 'Glisser pour tourner, molette pour zoomer, cliquer une pièce pour ouvrir sa fiche.',
    view3dOpen: 'Ouvrir la vue 3D du fournisseur',
    view3dNote: 'Accès protégé par code fournisseur.',
    gate: { cab: ['', '', ''], etz: ['', '', ''], dist: ['', '', ''] }
  },

  s9: {
    title: 'Arbitrage — décisions et stratégie d’équipe',
    lead: 'Six décisions à approuver, et cinq points d’arbitrage sur la stratégie d’équipe. Rien ne démarre sans ces cases cochées.',
    decisionsTitle: 'Six décisions à approuver',
    decHeaders: ['#', 'Décision', 'Contenu', 'Valideur'],
    decisions: [
      { t: 'Badges nominatifs', d: 'Badge photo valable toute la mission ; badge jaune en exception.', v: 'Top mgmt → Manager' },
      { t: 'Contacts Ops/Safety/IT', d: 'Titulaire + backup par créneau, email obligatoire.', v: 'Top mgmt → PM Amazon' },
      { t: 'ETZ2 Metz', d: 'Référence unique de câblage, approbation écrite IT + Ops.', v: 'Top mgmt → IT + Ops' },
      { t: 'Validation en deux étapes', d: 'Checklist Marchmont puis PV Amazon ; aucune mise en service sans les deux.', v: 'Top mgmt → Ops/Safety/IT' },
      { t: 'Stratégie d’équipe', d: 'Zones sécurisées, 10–20 tables, puis 2 intérimaires démontage.', v: 'Top mgmt' },
      { t: 'Revue hebdomadaire', d: 'Ops + Safety + IT + Manager, CR sous 24 h.', v: 'Top mgmt → Ops/Safety/IT' }
    ],
    arbTitle: 'Cinq points à arbitrer',
    arbHeaders: ['Point', 'Options', 'Attendu'],
    arbRows: [
      ['Déclencheur d’appel des intérimaires', 'Dès 10 tables / dès 20 tables', 'À approuver'],
      ['Nombre d’intérimaires', 'A : 2 dédiés au démontage · B : 1 à 2 de l’équipe si très performante', 'À approuver'],
      ['Répartition avant leur arrivée', '4 montage / 4 démontage, puis 5 / 3', 'À approuver'],
      ['Critère de bascule', 'Tables montées + espace de stockage', 'À approuver'],
      ['Coût cible', 'Intérim démontage < intérim montage', 'À confirmer']
    ],
    chartCap: 'Le jalon de bascule et la composition du personnel',
    note: '',
    note2: ''
  },

  s10: {
    title: 'Exécution et preuve — KPI et RACI',
    lead: 'Aucune table n’est validée sur parole.',
    lead2: 'Deux étages obligatoires : la checklist interne signée, puis le PV Amazon signé sur ses trois volets.',
    workflowTag: 'Workflow bloquant',
    step1: { q: 'Étape 1 — Contrôle interne Marchmont', crit: 'Binôme remplit la checklist · Manager contrôle et signe', nogo: 'NO-GO si non conforme → correction immédiate, aucune demande' },
    step2: { q: 'Étape 2 — Validation Amazon', crit: 'PV Ops + Safety + IT, chacun son volet', nogo: 'NO-GO si un bloc manque → table « Non validé — Ne pas utiliser »' },
    kpiTitle: 'Neuf indicateurs',
    kpiHeaders: ['Indicateur', 'Cible', 'Suivi'],
    kpiRows: [
      ['Cadence hebdomadaire', '40–50 / sem.', 'Terminées, validées, en attente'],
      ['Conformité câblage ETZ2', '100 %', 'Contrôle par table'],
      ['Tables utilisées sans validation', '0 %', 'Critique'],
      ['Blocages d’accès / temps d’accès', '0 / jour', 'Quotidien'],
      ['Heures perdues par cause', '0 h', 'Quotidien'],
      ['Revues hebdo et actions closes', '100 %', 'Hebdo'],
      ['Jalon 10–20 tables avant intérim', 'Respecté', 'Critique']
    ],
    raciTitle: 'Matrice RACI — 18 activités, un seul A par ligne',
    raciLead: 'R = Réalise · A = Approuve · C = Consulté · I = Informé. La note liste 15 activités, dont deux portaient plusieurs A (PV de réception, blocage de mise en service) ; elles sont scindées ici pour garantir un seul A par ligne.',
    raciHeaders: ['#', 'Activité', 'Ops', 'Safety', 'IT', 'Manager', 'Équipe', 'Intérim'],
    hoursCap: 'Heures perdues par cause — situation initiale et cible',
    cadenceCap: 'Cadence cible et points de mesure'
  },

  s11: {
    title: '',
    lead: '',
    capsTitle: '',
    capped: []
  },

  s12: {
    title: 'Décisions, règles de site et annexes',
    lead: 'Les règles de site opposables, les annexes utiles au terrain, le glossaire et les réponses aux questions courantes.',
    freezeTitle: 'Points à figer avant signature',
    freeze: [
      { t: 'Terminologie « cab management »', d: 'Confirmer « cabinet layout / cabinet management » auprès du métier Amazon ORY4.' },
      { t: 'Distance rampe-table', d: 'Figer la valeur exacte : 2 cm ou 5 cm.' },
      { t: 'Nom officiel « welcoming » et nom officiel « yellow badge »', d: '' },
      { t: 'Dates de déploiement', d: 'Aucune date fournie dans la note v1.0.' },
      { t: 'Hypothèses de montée en cadence', d: 'À définir avec le site.' },
      { t: 'Chiffrage du coût cible', d: 'Différentiel intérim démontage / montage non chiffré (section 3.6.5).' },
      { t: 'Annexes 3 à 11', d: 'Trames pré-remplies ; versions définitives à joindre avant diffusion pour signature.' }
    ],
    rulesTitle: '',
    annexesTitle: 'Les outils à disposition (11 annexes)',
    annexesHeaders: ['Annexe', 'Contenu', 'Utilisateur'],
    annexes: [
      ['1 — Matrice RACI', 'Qui contacte qui, pour quoi', 'Tous'],
      ['2 — Responsabilités Entrée / Sortie', 'Propriétaire et approbateur par item', 'Tous'],
      ['3 — Annuaire des parties prenantes', 'Titulaire, backup, créneau', 'Manager'],
      ['4 — Registre des badges', 'Remise, retour, statut', 'Manager'],
      ['5 — Cable management ETZ2 Metz', 'Critères vérifiables', 'Équipe, IT'],
      ['6 — Checklist de tests interne', '12 points de contrôle', 'Équipe, Manager'],
      ['7 — PV de réception Amazon', '3 volets signés', 'Manager, Amazon'],
      ['8 — Fiche stratégie du manager', 'Cadence, jalon, bascule', 'Manager'],
      ['9 — Plan de communication', 'Canaux, relais', 'Tous'],
      ['10 — Registre des décisions', 'Décisions et arbitrages', 'Top mgmt'],
      ['11 — Registre des incidents', 'Traçage et capitalisation', 'Manager']
    ],
    rememberTitle: 'Ce que chacun doit retenir',
    remember: [
      { t: 'Manager Marchmont', d: 'Interface unique avec Amazon ; propose la stratégie d’équipe et la fait valider par le top management ; 10 à 20 tables puis 2 intérimaires démontage ; signe les checklists ; tient le point hebdo et le CR.' },
      { t: 'Amazon (Ops, Safety, IT)', d: 'Référent principal + suppléant joignables ; valident les PV dans leurs domaines ; participent au point hebdo ; valident le standard ETZ2 ; fournissent les prérequis et valident les livrables.' },
      { t: 'Top management Marchmont', d: 'Valide la stratégie d’équipe ; arbitre l’appel des intérimaires et le coût cible ; suit l’objectif 40–50 tables/sem. et les jalons ; valide les décisions structurantes.' },
      { t: 'Intérimaires', d: 'Interviennent au démontage dès 10–20 tables construites et zone disponible ; respectent accès, sécurité, validation ; jamais sur une table non validée ; signalent tout blocage.' }
    ],
    source: 'Source : note de cadrage ORY4 v1.0 (texte intégral corrigé et sourcé). Référence 3D : vue éclatée WFI 400-16060-01, fournisseur WFI AB.',
    glossaryTitle: '',
    faqTitle: ''
  },

  /* ------------------------------------------------------------------ */
  roles: {
    top:      { name: 'Top Management Marchmont', role: 'Arbitre et approuve', short: 'Top mgmt', abbr: 'TM' },
    mgr:      { name: 'Manager / Team Leader', role: 'Point de contact unique, pilote terrain', short: 'Manager', abbr: 'MG' },
    'amz-sm': { name: 'Amazon Site Manager & PM', role: 'Décideur final côté Amazon', short: 'Site Mgr', abbr: 'SM' },
    ops:      { name: 'Amazon Ops', role: 'Implantation, cab, distances, hauteurs', short: 'Ops', abbr: 'OP' },
    safety:   { name: 'Amazon Safety', role: 'Permis, documents, autorisations', short: 'Safety', abbr: 'SF' },
    it:       { name: 'Amazon IT', role: 'Alimentation, câblage, connectivité', short: 'IT', abbr: 'IT' },
    team:     { name: 'Équipe Marchmont', role: '8 personnes, binômes, caisse par binôme', short: 'Équipe', abbr: 'B' },
    temp:     { name: 'Intérimaires démontage', role: '2 personnes dédiées au démontage', short: 'Intérim.', abbr: 'IN' }
  },

  /* ------------------------------------------------------------------ */
  hide:[],
  hypotheses:['chart-hours','chart-cadence'],
  ui: {
    strings: { "hypoLabel": "Hypothèse — chiffres à confirmer avec le site" },
    brand: 'ORY4 · Brétigny',
    brandSub: 'Marchmont × Amazon — tables élévatrices W400',
    modeGroup: 'Mode d’affichage',
    presentation: 'Présentation',
    work: 'Dossier complet',
    rolebarLabel: 'Lecture',
    all: 'Tout le monde',
    top: 'Top management',
    mgr: 'Manager terrain',
    'amz-sm': 'Amazon Site Manager & PM',
    amz: 'Amazon Ops/Safety/IT',
    ops: 'Amazon Ops',
    safety: 'Amazon Safety',
    it: 'Amazon IT',
    team: 'Équipe & intérim',
    temp: 'Intérimaires démontage',
    footer: 'ORY4 Brétigny — tables élévatrices W400. Dossier de décision préparé pour le top management Marchmont. Deux lectures : synthèse décideur et dossier complet. Document local, non destiné à publication.'
  }
};
