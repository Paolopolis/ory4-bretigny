/* ORY4 Brétigny — données métier du dispositif, fidèles à la note de cadrage v1.0.
   Aucune donnée inventée : les points non fournis sont marqués « à figer ». */
(function(){
  'use strict';
  // Libellés des rôles : le contenu client est chargé avant ce fichier.
  const _L = (window.ORY4_CONTENT && window.ORY4_CONTENT[(window.ORY4_LANG === 'en' ? 'en' : 'fr')]) || {};
  const _U = _L.ui || {}, _R = _L.roles || {};
  const _ui = (k, fb) => (typeof _U[k] === 'string' && _U[k]) ? _U[k] : fb;
  const _rn = (k, fb) => (_R[k] && _R[k].name) ? _R[k].name : fb;
  const ROLES = [
    { id: 'all', label: _ui('all', 'Vue globale'), short: 'Tous' },
    { id: 'top', label: _rn('top', 'Top Management Marchmont'), short: 'Top', tone: 'ink' },
    { id: 'mgr', label: _rn('mgr', 'Manager / Team Leader'), short: 'Manager', tone: 'hot' },
    { id: 'amz-sm', label: _rn('amz-sm', 'Amazon Site Manager & PM'), short: 'Site Mgr', tone: 'blue' },
    { id: 'ops', label: _rn('ops', 'Amazon Ops'), short: 'Ops', tone: 'blue' },
    { id: 'safety', label: _rn('safety', 'Amazon Safety'), short: 'Safety', tone: 'amber' },
    { id: 'it', label: _rn('it', 'Amazon IT'), short: 'IT', tone: 'violet' },
    { id: 'team', label: _rn('team', 'Équipe Marchmont / Binômes'), short: 'Binômes', tone: 'teal' },
    { id: 'temp', label: _rn('temp', 'Intérimaires Démontage'), short: 'Intérim.', tone: 'slate' }
  ];

  const STAKES = [
    { key: 'securite', t: 'Sécurité', risk: 'Équipement utilisé sans validation, risque opérateur', gain: 'Conformité sécurité, mise en service maîtrisée', m: '0 table en service sans PV' },
    { key: 'planning', t: 'Planning', risk: 'Jusqu’à ½ journée perdue par blocage d’accès ; reprise des tables', gain: 'Cible 40–50 tables / semaine atteignable', m: '40–50 / sem.' },
    { key: 'cout', t: 'Coût', risk: 'Rework, heures perdues, effectifs ajoutés sans maîtrise', gain: 'Maîtrise du coût, décision éclairée sur l’intérim', m: '0 rework' },
    { key: 'qualite', t: 'Qualité', risk: 'Câblage non conforme, tables endommagées, litiges', gain: 'Standard unique ETZ2 Metz + PV signé', m: '100 % ETZ2' }
  ];

  const DECISIONS = [
    { id: 1, t: 'Badges de mission nominatifs', d: 'Badge nominatif avec photo valable toute la mission ; à défaut badge jaune, avec procédure d’exception, registre et perte/visiteurs.', owner: 'Top Management Marchmont', amz: 'Site Manager', st: 'pending' },
    { id: 2, t: 'Nomination des contacts Ops / Safety / IT', d: 'Titulaire + backup, par créneau (matin / soir / week-end / fériés), avec email obligatoire.', owner: 'Top Management', amz: 'PM Amazon', st: 'pending' },
    { id: 3, t: 'ETZ2 Metz — référence unique de cable management', d: 'Annexe photo associée, critères vérifiables, approbation écrite IT + Ops.', owner: 'Top Management', amz: 'IT + Ops', st: 'pending' },
    { id: 4, t: 'Validation en deux étapes', d: 'Checklist interne Marchmont signée, puis PV de réception Amazon signé (Ops + Safety + IT). Aucune mise en service sans les deux.', owner: 'Top Management', amz: 'Ops / Safety / IT', st: 'pending' },
    { id: 5, t: 'Stratégie d’équipe du manager', d: 'Zones sécurisées, montage rapide de 10 à 20 tables, puis démontage par 2 intérimaires dédiés.', owner: 'Top Management', amz: '—', st: 'pending' },
    { id: 6, t: 'Rituel de revue hebdomadaire', d: 'Revue hebdo Ops + Safety + IT + Manager, compte rendu écrit sous 24 h.', owner: 'Top Management', amz: 'Ops / Safety / IT', st: 'pending' }
  ];

  const FRICTIONS = [
    { n: 1, t: 'Accès site non préparé', d: 'Intervenants absents de la base « welcoming », contact Amazon mal défini.', cost: '½ journée perdue', fix: 'Liste nominative J-7, confirmation welcoming J-1, procédure d’exception' },
    { n: 2, t: 'Badges journaliers', d: 'Pièce d’identité + welcoming vérifiés à chaque entrée.', cost: 'Perte de temps récurrente', fix: 'Badge nominatif photo valable toute la mission' },
    { n: 3, t: 'Parties prenantes non identifiées', d: 'Ops, Safety, IT sans interlocuteur clair : personne ne sait qui valide quoi.', cost: 'Blocages, arbitrages flous', fix: 'Contacts titulaire + backup nommés, RACI signé' },
    { n: 4, t: 'Contacts absents en 3x8', d: 'Aucun contact le soir, le week-end ou les jours fériés.', cost: 'Blocages hors horaires', fix: 'Annuaire par créneau + escalade vers backup' },
    { n: 5, t: 'Site non préparé', d: 'Aucune consigne à l’arrivée, aucune zone de stockage ni de montage, commandes incomplètes.', cost: 'Démarrage retardé', fix: 'Zones définies à l’avance, inventaire de complétude' },
    { n: 6, t: 'Documents sécurité non anticipés', d: 'Permis de travail, autorisations de coupe et de perçage non préparés.', cost: 'Équipe bloquée', fix: 'Permis préparés en amont, signature quotidienne' },
    { n: 7, t: 'Absence de spécifications', d: 'Cab management, distance rampe-table, emplacements, hauteurs non formalisés.', cost: 'Montage puis reprise', fix: 'Spécification Entrée/Sortie signée + photos' },
    { n: 8, t: 'Aucune validation avant mise en service', d: 'Tables terminées utilisées immédiatement par les employés Amazon.', cost: 'Usure, casse, litiges', fix: 'Double validation + signalétique « Non validé »' },
    { n: 9, t: 'Responsabilités floues', d: 'Qui fait quoi, qui garde quoi, qui jette quoi, qui commande quoi.', cost: 'Tensions, doublons', fix: 'Tableau de clarification + RACI' },
    { n: 10, t: 'Équipe et outillage non structurés', d: 'Pas de binômes fixes, pas de caisses attribuées, pas de contrôle.', cost: 'Perte d’outils, dispersion', fix: 'Binômes + caisses numérotées + contrôle quotidien' },
    { n: 11, t: 'Aucun contrôle interne', d: 'Pas de liste de tests avant demande de validation.', cost: 'Rejets Amazon', fix: 'Checklist interne signée par le manager' },
    { n: 12, t: 'Aucune stratégie d’organisation', d: 'Le manager n’avait pas de stratégie validée en amont.', cost: 'Improvisation', fix: 'Fiche stratégie approuvée par le Top Management' },
    { n: 13, t: 'Aucune revue de gouvernance', d: 'Pas de rituel récurrent avec les trois départements.', cost: 'Dérive silencieuse', fix: 'Revue hebdo + CR sous 24 h' },
    { n: 14, t: 'Aucune référence visuelle câblage', d: 'Le cable management n’avait pas de standard opposable.', cost: 'Câblage non conforme', fix: 'ETZ2 Metz = standard unique + annexe photo' }
  ];

  const PHASES = [
    { id: 0, t: 'Cadrage et gouvernance', q: 'Qui décide, qui contacte qui ?', lane: 'Gouvernance', out: 'RACI signé, contacts nommés, badges/ETZ2/stratégie/revue approuvés', gate: 'GO cadrage : RACI signé + contacts complets', esc: 'Contact manquant → escalade Site Manager' },
    { id: 1, t: 'Spécification Entrée / Sortie', q: 'Qu’est-ce qui entre, qu’est-ce qui sort ?', lane: 'Gouvernance', out: 'Tableau Entrée/Sortie signé par les deux parties', gate: 'GO spécification : chaque item a un propriétaire et un approbateur', esc: 'Item sans approbateur → arbitrage PM Amazon' },
    { id: 2, t: 'Préparation amont', q: 'Qu’est-ce qui doit être prêt avant J0 ?', lane: 'Préparation', out: 'Accès, badges, annuaire, commandes, zones, permis, binômes, standards photo', gate: 'GO préparation : accès confirmé + zones prêtes + permis signés', esc: 'Welcoming non confirmé → procédure d’exception' },
    { id: 3, t: 'Exécution terrain', q: 'Comment tenir la cadence sans casser les standards ?', lane: 'Exécution', out: '10–20 tables montées, démontage lancé, suivi au fil de l’eau', gate: 'GO bascule : 10–20 tables + zone de stockage disponible', esc: 'Retard de montage → arbitrage 5/3' },
    { id: 4, t: 'Contrôle interne puis validation', q: 'Qu’est-ce qui prouve qu’une table est bonne ?', lane: 'Preuve', out: 'Checklist Marchmont signée + PV Amazon 3 blocs', gate: 'NO-GO si un bloc manque : table « Non validé »', esc: 'Écart → correction immédiate, pas de demande' },
    { id: 5, t: 'Gouvernance hebdomadaire', q: 'Qu’est-ce qui dérive cette semaine ?', lane: 'Gouvernance', out: 'CR sous 24 h, plan d’actions daté et attribué', gate: 'GO hebdo : 6 points traités', esc: 'Blocage récurrent → Top Management' },
    { id: 6, t: 'Clôture et REX', q: 'Qu’est-ce qu’on garde pour la fois suivante ?', lane: 'Transfert', out: 'Bilan tri-départements, registres clos, standards capitalisés', gate: 'GO clôture : badges rendus + registres clos', esc: 'Litige → Site Manager' }
  ];

  const RACI = [
    { n: 1, a: 'Définir l’implantation du site', ops: 'A', safety: 'C', it: 'C', mgr: 'R', team: 'I', temp: 'I' },
    { n: 2, a: 'Définir le standard de cab management', ops: 'A', safety: 'C', it: 'C', mgr: 'R', team: 'I', temp: 'I' },
    { n: 3, a: 'Approuver le cable management ETZ2', ops: 'C', safety: 'I', it: 'A', mgr: 'R', team: 'I', temp: 'I' },
    { n: 4, a: 'Définir les exigences sécurité et permis', ops: 'C', safety: 'A', it: 'I', mgr: 'R', team: 'I', temp: 'I' },
    { n: 5, a: 'Enregistrer les intervenants (welcoming)', ops: 'A', safety: 'I', it: 'I', mgr: 'R', team: 'I', temp: 'I' },
    { n: 6, a: 'Émettre les badges de mission', ops: 'A', safety: 'C', it: 'I', mgr: 'R', team: 'I', temp: 'I' },
    { n: 7, a: 'Préparer les zones de stockage et de montage', ops: 'A', safety: 'C', it: 'I', mgr: 'R', team: 'I', temp: 'I' },
    { n: 8, a: 'Vérifier la complétude des commandes', ops: 'C', safety: 'I', it: 'C', mgr: 'A', team: 'R', temp: 'I' },
    { n: 9, a: 'Démonter les anciennes tables', ops: 'I', safety: 'C', it: 'I', mgr: 'A', team: 'R', temp: 'R' },
    { n: 10, a: 'Assembler les nouvelles tables', ops: 'I', safety: 'C', it: 'I', mgr: 'A', team: 'R', temp: 'I' },
    { n: 11, a: 'Réaliser le câblage selon ETZ2', ops: 'C', safety: 'I', it: 'A', mgr: 'R', team: 'R', temp: 'I' },
    { n: 12, a: 'Compléter la checklist de tests Marchmont', ops: 'I', safety: 'I', it: 'I', mgr: 'A', team: 'R', temp: 'I' },
    { n: 13, a: 'Signer le volet Ops du PV de réception', ops: 'A', safety: 'I', it: 'I', mgr: 'R', team: 'I', temp: 'I' },
    { n: 14, a: 'Signer le volet Safety du PV', ops: 'I', safety: 'A', it: 'I', mgr: 'R', team: 'I', temp: 'I' },
    { n: 15, a: 'Signer le volet IT du PV', ops: 'I', safety: 'I', it: 'A', mgr: 'R', team: 'I', temp: 'I' },
    { n: 16, a: 'Bloquer la mise en service si non validé', ops: 'A', safety: 'C', it: 'C', mgr: 'R', team: 'R', temp: 'I' },
    { n: 17, a: 'Animer la revue hebdomadaire', ops: 'R', safety: 'R', it: 'R', mgr: 'A', team: 'I', temp: 'I' },
    { n: 18, a: 'Suivre les KPI', ops: 'A', safety: 'C', it: 'C', mgr: 'R', team: 'I', temp: 'I' }
  ];

  const INTERACTIONS = [
    { actor: 'Manager Marchmont', trigger: 'Kick-off validé', action: 'Transmettre la liste nominative complète', deliverable: 'Liste nominative J-7', to: 'Ops', point: 'Inscription welcoming' },
    { actor: 'Ops', trigger: 'Liste reçue', action: 'Enregistrer les intervenants', deliverable: 'Confirmation welcoming J-1', to: 'Manager Marchmont', point: 'GO accès' },
    { actor: 'Ops', trigger: 'Confirmation accès', action: 'Émettre les badges nominatifs', deliverable: 'Badges + registre', to: 'Manager / Équipe', point: 'Accès sans re-vérification' },
    { actor: 'Manager Marchmont', trigger: 'Zones disponibles', action: 'Préparer stockage et montage', deliverable: 'Zones balisées', to: 'Équipe', point: 'GO préparation' },
    { actor: 'Safety', trigger: 'Demande de permis', action: 'Délivrer permis de travail et autorisations coupe/perçage', deliverable: 'Permis signés', to: 'Manager Marchmont', point: 'GO exécution' },
    { actor: 'Ops', trigger: 'Configuration à référence', action: 'Photographier le cab management sur ORY4', deliverable: 'Référence photo validée', to: 'Manager / Binômes', point: 'Standard opposable' },
    { actor: 'IT + Ops', trigger: 'Annexe ETZ2 proposée', action: 'Approuver le standard câblage', deliverable: 'Annexe 5 approuvée', to: 'Binômes', point: 'GO standard câblage' },
    { actor: 'Binôme', trigger: 'Table terminée', action: 'Remplir la checklist interne', deliverable: 'Checklist signée binôme', to: 'Manager Marchmont', point: 'Contrôle interne' },
    { actor: 'Manager Marchmont', trigger: 'Checklist reçue', action: 'Contrôler et signer', deliverable: 'Checklist contresignée', to: 'Amazon Ops/Safety/IT', point: 'Demande de PV' },
    { actor: 'Ops / Safety / IT', trigger: 'Demande de PV', action: 'Signer chacun son volet', deliverable: 'PV 3 blocs signés', to: 'Manager Marchmont', point: 'Mise en service autorisée' },
    { actor: 'Manager Marchmont', trigger: 'Blocage constaté', action: 'Escalader immédiatement', deliverable: 'Incident tracé', to: 'Contact du créneau / backup', point: 'Escalade < 1 h' },
    { actor: 'Manager Marchmont', trigger: 'Revue hebdo', action: 'Animer les 6 points', deliverable: 'CR sous 24 h', to: 'Ops / Safety / IT / Top', point: 'GO hebdo' }
  ];

  const TIMELINE = [
    { at: 'J-7', t: 'Liste nominative envoyée', owner: 'Manager', st: 'todo', role: 'mgr' },
    { at: 'J-7', t: 'Zones de stockage / montage définies', owner: 'Ops + Manager', st: 'todo', role: 'ops' },
    { at: 'J-3', t: 'Permis et autorisations coupe/perçage préparés', owner: 'Safety', st: 'todo', role: 'safety' },
    { at: 'J-1', t: 'Welcoming confirmé pour chaque intervenant', owner: 'Ops', st: 'todo', role: 'ops' },
    { at: 'J-1', t: 'Inventaire de complétude des kits', owner: 'Manager + Équipe', st: 'todo', role: 'mgr' },
    { at: 'J0', t: 'Kick-off : RACI signé, contacts nommés', owner: 'Top + Amazon', st: 'todo', role: 'top' },
    { at: 'J0', t: 'Badges remis, registre ouvert', owner: 'Ops + Manager', st: 'todo', role: 'ops' },
    { at: 'S1', t: 'Référence photo cab management validée', owner: 'Ops', st: 'todo', role: 'ops' },
    { at: 'S1', t: 'Annexe ETZ2 approuvée et distribuée', owner: 'IT + Ops', st: 'todo', role: 'it' },
    { at: 'S2', t: 'Jalon 10 à 20 tables montées', owner: 'Équipe', st: 'todo', role: 'team' },
    { at: 'S2', t: 'Décision d’appel des 2 intérimaires', owner: 'Top Management', st: 'todo', role: 'top' },
    { at: 'S3', t: 'Démontage lancé par les intérimaires', owner: 'Intérimaires', st: 'todo', role: 'temp' },
    { at: 'Chaque semaine', t: 'Revue hebdo + CR sous 24 h', owner: 'Manager', st: 'todo', role: 'mgr' },
    { at: 'Fin', t: 'Clôture : badges rendus, registres clos, REX', owner: 'Manager + Amazon', st: 'todo', role: 'mgr' }
  ];

  const SCENARIOS = [
    {
      id: 'nominal', t: 'Nominal', sub: 'De J-7 à la réception signée',
      steps: ['J-7 : liste envoyée, zones définies', 'J-1 : welcoming confirmé, badges prêts', 'J0 : kick-off, RACI signé', 'S1 : standards photo validés, binômes équipés', 'S2 : 10–20 tables montées', 'Checklist interne signée', 'PV Amazon 3 blocs signé', 'Mise en service autorisée'],
      risk: 'Aucun', proof: 'PV signé + checklist', role: 'mgr'
    },
    {
      id: 'escalade', t: 'Escalade 3x8', sub: 'Contact indisponible en horaire décalé',
      steps: ['Blocage constaté le soir / week-end / férié', 'Contact titulaire injoignable', 'Bascule immédiate sur le backup du créneau', 'Canal : Slack, talkie-walkie, email', 'Décision tracée dans le registre d’incident', 'Reprise dans la même vacation'],
      risk: 'Perte de la vacation', proof: 'Journal d’escalade horodaté', role: 'ops'
    },
    {
      id: 'blocage', t: 'Blocage', sub: 'Absent welcoming, pièce manquante, permis ou test non conforme',
      steps: ['Blocage identifié par le binôme', 'Arrêt immédiat de la tâche', 'Signalétique « Non validé — Ne pas utiliser »', 'Ouverture de la procédure d’exception', 'Correction ou demande à Amazon', 'Boucle de reprise avant nouvelle demande'],
      risk: 'Mise en service d’une table non conforme', proof: 'Registre d’incident + signalétique posée', role: 'safety'
    },
    {
      id: 'bascule', t: 'Bascule intérim', sub: 'Jalon 10–20 tables et zone disponible',
      steps: ['10 à 20 tables montées', 'Zone de stockage des anciennes tables disponible', 'Arbitrage Top Management : appel des 2 intérimaires', 'Option 5 montage / 3 démontage conservée', 'Démontage en parallèle du montage', 'Passation finale en clôture'],
      risk: 'Zone saturée, coût non maîtrisé', proof: 'Fiche stratégie approuvée (Annexe 8)', role: 'top'
    }
  ];

  const KPI = [
    { k: 'Cadence', v: '40–50', u: 'tables / sem.', sub: 'Terminées · validées · en attente', target: 'cible', tone: 'ok' },
    { k: 'Tables utilisées sans validation', v: '0', u: '%', sub: 'Objectif strict', target: '0 %', tone: 'crit' },
    { k: 'Conformité câblage ETZ2', v: '100', u: '%', sub: 'Contrôle par table', target: '100 %', tone: 'ok' },
    { k: 'Jalon 10–20 tables avant intérim', v: 'Oui', u: '', sub: 'Respect du déclencheur', target: 'avant appel', tone: 'ok' },
    { k: 'Blocages d’accès', v: '0', u: '/ j', sub: 'Temps d’accès et entrées bloquées', target: '0', tone: 'warn' },
    { k: 'Heures perdues', v: '0', u: 'h', sub: 'Par cause : accès, pièces, validation, contact, tests', target: '0 h', tone: 'warn' },
    { k: 'Présence revue hebdo', v: '100', u: '%', sub: 'Ops + Safety + IT + Manager', target: '4/4', tone: 'ok' },
    { k: 'CR diffusé sous 24 h', v: 'Oui', u: '', sub: 'Décisions et actions tracées', target: '24 h', tone: 'ok' },
    { k: 'Actions closes à temps', v: '100', u: '%', sub: 'Plan d’actions daté et attribué', target: '100 %', tone: 'ok' }
  ];

  const RULES = [
    { n: 1, t: 'Accès', d: 'Badge nominatif photo (ou jaune), personnel, jamais prêté, rendu en fin de mission. Procédure d’exception tracée si absent de la base.' },
    { n: 2, t: 'Outillage', d: '1 caisse numérotée par binôme, aucun prêt entre binômes, contrôle quotidien signé, signalement immédiat de tout manquant.' },
    { n: 3, t: 'Cab & cable management', d: 'Seules les deux annexes photos validées font foi : ORY4 pour le cab management, ETZ2 Metz pour le câblage. Tout écart est signalé avant validation.' },
    { n: 4, t: 'Validation', d: 'Pas de checklist Marchmont signée = pas de demande. Pas de PV Amazon 3 blocs = pas de mise en service. Signalétique « Non validé — Ne pas utiliser ».' },
    { n: 5, t: 'Communication', d: 'Slack + talkie-walkie pour le manager. Contacts joignables par créneau. Tout blocage remonté immédiatement, jamais en fin de journée.' },
    { n: 6, t: 'Gouvernance', d: 'Revue hebdomadaire obligatoire avec les 3 contacts Amazon, CR écrit sous 24 h, décisions et actions tracées.' }
  ];

  const GLOSSARY = [
    { t: 'Cab management', d: 'Implantation du cabinet/coffret électrique et de ses interfaces avec la table. Standard figé par photo sur ORY4 avec Ops. Nom anglais officiel à confirmer.' },
    { t: 'Cable management', d: 'Routage, fixation, protection, rayon de courbure, séparation puissance/signal, étiquetage, zéro câble au sol. Standard : ETZ2 Metz.' },
    { t: 'Ramp-to-desk distance', d: 'Distance entre la rampe/convoyeur et la table. Valeur exacte à relever sur site : 2 cm ou 5 cm. Terme anglais à confirmer.' },
    { t: 'Welcoming', d: 'Base d’enregistrement des intervenants sur site Amazon. Nom officiel anglais à confirmer.' },
    { t: 'Badge jaune', d: 'Badge visiteur temporaire autorisant entrée et sortie sans re-vérification quotidienne. Nom officiel à confirmer.' },
    { t: 'PV de réception', d: 'Procès-verbal Amazon par table ou par ligne, avec trois blocs de signature indépendants : Ops, Safety, IT.' },
    { t: 'Checklist Marchmont', d: 'Liste de tests internes remplie par le binôme, contrôlée et signée par le manager avant toute demande de validation.' },
    { t: 'Go / No-Go', d: 'Porte de décision : le passage à la phase suivante exige des critères explicites et une validation formelle.' },
    { t: 'RACI', d: 'R = réalise, A = approuve (exactement un par activité), C = consulté, I = informé.' },
    { t: 'REX', d: 'Retour d’expérience de clôture : incidents, stratégie, standards et rituels capitalisés.' }
  ];

  const FAQ = [
    { q: 'Que faire si un intervenant n’est pas dans la base welcoming ?', a: 'Appliquer la procédure d’exception : contacter le contact Ops du créneau, fixer un délai de résolution, tracer l’incident. Aucun contournement informel.' },
    { q: 'Puis-je utiliser une table terminée mais pas encore validée ?', a: 'Non. La table porte « Non validé — Ne pas utiliser ». L’accès opérateur reste bloqué jusqu’aux trois signatures applicables.' },
    { q: 'Qui appelle les intérimaires démontage ?', a: 'Le Top Management Marchmont, sur proposition du manager, au jalon de 10 à 20 tables montées et zone de stockage disponible.' },
    { q: 'Que faire si le contact titulaire est absent le soir ?', a: 'Basculer immédiatement sur le backup identifié pour le créneau, via Slack, talkie-walkie ou email, et tracer l’escalade.' },
    { q: 'Un changement de configuration est demandé en cours de mission ?', a: 'Re-photographier, re-valider par écrit avec Ops, puis appliquer. Aucune modification sur simple description verbale.' },
    { q: 'Quel est le standard câblage ?', a: 'ETZ2 Metz uniquement, avec l’annexe photo et ses critères vérifiables approuvés par IT et Ops.' }
  ];

  const OPEN_POINTS = [
    { t: 'Terminologie « cab management »', d: 'Confirmer « cabinet layout / cabinet management » auprès du métier Amazon ORY4.' },
    { t: 'Distance rampe-table', d: 'Figer la valeur exacte : 2 cm ou 5 cm.' },
    { t: 'Nom officiel « welcoming »', d: 'Confirmer le nom du système d’enregistrement sur site.' },
    { t: 'Nom officiel « yellow badge »', d: 'Confirmer le nom du badge visiteur temporaire.' },
    { t: 'Dates de déploiement', d: 'Aucune date fournie dans la note v1.0.' },
    { t: 'Hypothèses de montée en cadence', d: 'À définir avec le site.' },
    { t: 'Chiffrage du coût cible', d: 'Section 3.6.5 : différentiel intérim démontage / montage non chiffré.' },
    { t: 'Annexes 3 à 11', d: 'Contenu absent de la version fournie ; à joindre avant diffusion pour signature.' }
  ];

  const ANNEXES = [
    { n: 1, t: 'Matrice RACI', d: '18 activités, un seul A par ligne.', kind: 'raci' },
    { n: 2, t: 'Responsabilités Entrée / Sortie', d: 'Prérequis, livrable attendu, propriétaire, approbateur.', kind: 'io' },
    { n: 3, t: 'Annuaire des parties prenantes', d: 'Par département et créneau : matin, soir, week-end, fériés.', kind: 'directory' },
    { n: 4, t: 'Registre des badges', d: 'Émission, perte, remplacement, restitution, visiteurs.', kind: 'badges' },
    { n: 5, t: 'Cable management ETZ2 Metz', d: 'Photos de référence, points à reproduire, critères vérifiables.', kind: 'standard' },
    { n: 6, t: 'Checklist de tests interne', d: 'Contrôle binôme + signature manager avant validation.', kind: 'checklist' },
    { n: 7, t: 'PV de réception Amazon', d: 'Par table ou ligne, trois blocs de signature indépendants.', kind: 'pv' },
    { n: 8, t: 'Fiche stratégie du manager', d: 'Allocation, jalons 10/20 tables, critères de bascule, approbation.', kind: 'strategy' },
    { n: 9, t: 'Revue hebdomadaire', d: 'Ordre du jour en 6 points, modèle de compte rendu sous 24 h.', kind: 'review' },
    { n: 10, t: 'Registre des caisses à outils', d: 'Inventaire par binôme, contrôles matin/soir, anomalies.', kind: 'toolbox' },
    { n: 11, t: 'Registre des incidents et REX', d: 'Journalisation, causes, actions, capitalisation.', kind: 'incidents' }
  ];

  const CHECKLIST = [
    'Structure assemblée conformément au plan d’implantation',
    'Cab management conforme à la photo de référence ORY4',
    'Câblage conforme au standard ETZ2 Metz',
    'Distance rampe-table mesurée et conforme',
    'Hauteur des étagères conforme',
    'Alimentation et connectivité vérifiées',
    'Fixations et visserie contrôlées',
    'Aucun câble au sol',
    'Étiquetage présent',
    'Propreté et absence d’arête vive',
    'Test de montée/descente de la table',
    'Signalétique retirée après validation'
  ];

  /* Textes client : même liste, même index, champs de texte seulement. */
  function _tr(list, table) {
    if (!Array.isArray(table) || !Array.isArray(list)) return;
    table.forEach((src, i) => {
      const dst = list[i];
      if (!dst || src == null) return;
      if (typeof src === 'string') {
        const k = Object.keys(dst).find(f => typeof dst[f] === 'string' && f !== 'id' && f !== 'n' && f !== 'key');
        if (k) dst[k] = src;
        return;
      }
      if (typeof src !== 'object') return;
      Object.keys(dst).forEach(f => {
        if (typeof dst[f] === 'string' && typeof src[f] === 'string' && src[f]) dst[f] = src[f];
      });
    });
  }
  const _T = (window.ORY4_CONTENT && window.ORY4_CONTENT[(window.ORY4_LANG === 'en' ? 'en' : 'fr')] &&
              window.ORY4_CONTENT[(window.ORY4_LANG === 'en' ? 'en' : 'fr')].ui &&
              window.ORY4_CONTENT[(window.ORY4_LANG === 'en' ? 'en' : 'fr')].ui.data) || {};
  _tr(STAKES, _T.stakes);
  _tr(DECISIONS, _T.decisions);
  _tr(FRICTIONS, _T.frictions);
  _tr(PHASES, _T.phases);
  _tr(RACI, _T.raci);
  _tr(INTERACTIONS, _T.interactions);
  _tr(TIMELINE, _T.timeline);
  _tr(KPI, _T.kpi);
  _tr(RULES, _T.rules);
  _tr(GLOSSARY, _T.glossary);
  _tr(FAQ, _T.faq);
  _tr(OPEN_POINTS, _T.openPoints);
  _tr(ANNEXES, _T.annexes);
  if (Array.isArray(_T.checklist) && _T.checklist.length === CHECKLIST.length) {
    _T.checklist.forEach((t, i) => { if (typeof t === 'string' && t) CHECKLIST[i] = t; });
  }

  window.ORY4 = { ROLES, STAKES, DECISIONS, FRICTIONS, PHASES, RACI, INTERACTIONS, TIMELINE, SCENARIOS, KPI, RULES, GLOSSARY, FAQ, OPEN_POINTS, ANNEXES, CHECKLIST };
})();
