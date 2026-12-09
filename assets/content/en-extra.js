/* ORY4 — compléments de traduction ANGLAISE.
   Chargé après content/en.js : il ajoute les libellés restés en français,
   sans toucher au fichier principal. Le moteur remplace un nœud de texte
   entier, donc chaque clé est le texte exact d'un nœud. */
(function () {
  'use strict';
  const C = window.ORY4_CONTENT = window.ORY4_CONTENT || {};
  const EN = C.en = C.en || {};
  const UI = EN.ui = EN.ui || {};
  const S = UI.strings = UI.strings || {};

  Object.assign(S, {
    /* bandeau de chiffres des frictions */
    'roulement matin, soir,': 'rota covering morning, evening,',
    'week-end et fériés': 'weekend and public holidays',
    'frictions recensées': 'frictions recorded',
    'sur la première mission': 'on the first mission',
    'journée perdue': 'day lost',
    'par blocage d’accès': 'per access blockage',
    'standard visuel': 'visual standard',
    'opposable au départ': 'enforceable at the start',

    /* coûts des frictions (data.js) */
    '½ journée perdue': 'half a day lost',
    'Perte de temps récurrente': 'Recurring time loss',
    'Démarrage retardé': 'Delayed start',
    'Dérive silencieuse': 'Silent drift',
    'Blocages, arbitrages flous': 'Blockages, unclear arbitration',
    'Tables utilisées non conformes': 'Tables used non-compliant',
    'Rework et reprise des tests': 'Rework and repeated testing',
    'Attente et relance': 'Waiting and chasing',
    'Perte de la vacation': 'Shift lost',
    'Risque sécurité': 'Safety risk',
    'Contrôle impossible': 'No possible check',
    'Litige à la réception': 'Dispute at acceptance',
    'Perte de traçabilité': 'Lost traceability',
    'Boucle de correction': 'Correction loop',

    /* frise */
    'Chaque semaine': 'Every week',

    /* décisions */
    'Décision 1 — Named mission badges': 'Decision 1 — Named mission badges',
    'Décision 2 — Naming Ops / Safety / IT contacts': 'Decision 2 — Naming Ops / Safety / IT contacts',
    'Décision 3 — ETZ2 Metz: single cable management reference': 'Decision 3 — ETZ2 Metz: single cable management reference',
    'Décision 4 — Two-step validation': 'Decision 4 — Two-step validation',
    'Décision 5 — Manager team strategy': 'Decision 5 — Manager team strategy',
    'Décision 6 — Weekly review ritual': 'Decision 6 — Weekly review ritual',

    /* graphiques : textes SVG */
    '8 personnes Marchmont, en binômes': '8 Marchmont people, in pairs',
    '8 Marchmont + 2 intérimaires': '8 Marchmont + 2 temporary staff',
    'Aucun chemin ne contourne ces étages. Source : note de cadrage, phase 4 et règle 4.':
      'No path bypasses these stages. Source: framing note, phase 4 and rule 4.',
    'Le jalon de bascule et la composition du personnel': 'The switch milestone and the staffing composition',
    'Heures perdues par cause — situation initiale et cible': 'Hours lost by cause: initial situation and target',

    /* checklist et simulateur */
    '/ 12 points contrôlés': '/ 12 control points',
    'points contrôlés': 'control points',
    'J-7 : liste envoyée, zones définies': 'D-7: list sent, zones defined',
    'J-1 : welcoming confirmé, badges prêts': 'D-1: welcoming confirmed, badges ready',
    'J0 : kick-off, RACI signé': 'D-0: kick-off, RACI signed',
    'S1 : standards photo validés, binômes équipés': 'W1: photo standards approved, pairs equipped',
    'S2 : 10–20 tables montées': 'W2: 10 to 20 tables assembled',
    'Checklist interne signée': 'Internal checklist signed',
    'PV Amazon 3 blocs signé': 'Amazon acceptance record, three sections signed',
    'Mise en service autorisée': 'Commissioning authorized',
    'Aucun': 'None',
    'PV signé + checklist': 'Signed acceptance record + checklist',
    'Contact indisponible en horaire décalé': 'Contact unavailable outside standard hours',
    'Blocage constaté le soir / week-end / férié': 'Blockage found in the evening, weekend or on a public holiday',
    'Bascule immédiate sur le backup du créneau': 'Immediate switch to the backup for that shift',
    'Décision tracée dans le registre d’incident': 'Decision logged in the incident register',
    'Reprise dans la même vacation': 'Resume within the same shift',
    'Journal d’escalade horodaté': 'Timestamped escalation log',
    'Absent welcoming, pièce manquante, permis ou test non conforme': 'Missing welcoming entry, missing part, non-compliant permit or test',
    'Blocage identifié par le binôme': 'Blockage identified by the pair',
    'Arrêt immédiat de la tâche': 'Immediate stop of the task',
    'Signalétique « Non validé — Ne pas utiliser »': 'Sign “Not validated: do not use”',
    'Ouverture de la procédure d’exception': 'Exception procedure opened',
    'Correction ou demande à Amazon': 'Correction or request to Amazon',

    /* scénario blocage */
    'Boucle de reprise avant nouvelle demande': 'Loop before any new request',
    'Mise en service d’une table non conforme': 'Non-compliant table put into service',
    'Registre d’incident + signalétique posée': 'Incident register + sign placed',
    'Boucle de correction avant nouvelle demande': 'Correction loop before any new request',

    /* scénario bascule */
    '10 à 20 tables montées': '10 to 20 tables assembled',
    'Zone de stockage des anciennes tables disponible': 'Storage zone for old tables available',
    'Arbitrage Top Management : appel des 2 intérimaires': 'Top Management decision: call in the 2 temporary staff',
    'Option 5 montage / 3 démontage conservée': 'Option 5 assembly / 3 dismantling kept',
    'Démontage en parallèle du montage': 'Dismantling in parallel with assembly',
    'Passation finale en clôture': 'Final handover at closure',
    'Zone saturée, coût non maîtrisé': 'Zone saturated, cost not controlled',
    'Fiche stratégie approuvée (Annexe 8)': 'Approved strategy sheet (Annex 8)',

    /* compteurs */
    '4 activités': '4 activities',
    '6 activités': '6 activities',
    '3 activités': '3 activities',
    '5 activités': '5 activities',
    '/ 8 étapes de clôture': '/ 8 closure steps',
    'étapes de clôture': 'closure steps',

    /* annexe ETZ2, critères un par un */
    'Routage': 'Routing',
    'Fixation': 'Fixing',
    'Protection': 'Protection',
    'Rayon de courbure': 'Bend radius',
    'Séparation puissance / signal': 'Power / signal separation',
    'Étiquetage': 'Labelling',
    'Zéro câble au sol': 'No cable on the floor',
    'Propreté': 'Cleanliness',
    'Cab management ORY4': 'ORY4 cab management',

    'La distance rampe-table n’est pas encore décidée (2 cm ou 5 cm). Tant qu’elle ne l’est pas, aucun binôme ne doit appliquer une valeur « au jugé » : le tableau est signé item par item.':
      'The ramp-to-table distance is not decided yet (2 cm or 5 cm). Until it is, no pair may apply a guessed value: the table is signed item by item.',
    'Sur le poste.': 'On the workstation.'
,

    'Tant qu’elle ne l’est pas, aucun binôme ne doit appliquer une valeur « au jugé » : le tableau est signé item par item.':
      'Until it is decided, no pair may apply a guessed value: the table is signed item by item.'
,

    'Arrêter les valeurs encore ouvertes': 'Settle the values still open',
    'À arbitrer.': 'To be decided.',
    'La distance rampe-table n’est pas encore décidée (2 cm ou 5 cm).':
      'The ramp-to-table distance is not decided yet (2 cm or 5 cm).'
,

    /* restes signalés par la revue desktop */
    'Oui': 'Yes',
    '/ j': '/ day',
    'Escalade 3x8': '3-shift escalation',
    'Blocage': 'Blockage',
    'Blocages hors horaires': 'Blockages outside hours',
    '10 à 20 tables et zone disponible': '10 to 20 tables and zone available',
    'Vue 3D interactive de la table élévatrice WFI W400 : éclatement, pièces, visserie':
      'Interactive 3D view of the WFI W400 lifting table: exploded parts and fasteners',
    'Workbench réglable en hauteur': 'Height-adjustable workbench'
,

    '12 points de contrôle': '12 control points',
    ': jeu de photos de référence à joindre, confirmé par écrit par Ops.':
      ': reference photo set to attach, confirmed in writing by Ops.',
    'jeu de photos de référence à joindre, confirmé par écrit par Ops.':
      'reference photo set to attach, confirmed in writing by Ops.'


  });
})();
