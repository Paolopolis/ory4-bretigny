/* ORY4 Bretigny: EN texts, English version of the client copy.
   Source: full client site content, sections S1 to S12.
   The numeric data (RACI, frictions, KPI, timeline, scenarios) come from ORY4 (data.js):
   this file only supplies titles and labels. A missing slot is left at ''. */
window.ORY4_CONTENT = window.ORY4_CONTENT || {};
window.ORY4_CONTENT.en = {

  /* ------------------------------------------------------------------ */
  pres: {
    eyebrow: 'Amazon ORY4 · Bretigny',
    title: 'Replace the preparation tables with W400 lifting tables',
    sub: 'Framing note v1.0 · decision to be made',
    msg: [
      { k: 'What it is about', t: 'Replace the preparation tables with W400 lifting tables, more comfortable and safer for operators.' },
      { k: 'Why now', t: 'The first mission failed on organization, not on technique: 14 frictions, one single cause.' },
      { k: 'What changes', t: 'This setup provides the missing frame: named governance, prepared access, enforceable standards, dual validation.' },
      { k: 'What is asked', t: 'Approve six decisions, arbitrate five team strategy points, freeze open points before signature.' },
      { k: 'What it is worth', t: 'Everything is decided before day one.' }
    ],
    fig: [
      { n: '40–50', l: 'tables / week, completed and validated' },
      { n: '8', l: 'Marchmont people in pairs, Team Leader included' },
      { n: '2', l: 'dismantling temporary staff, called at the milestone' },
      { n: '6 + 5', l: 'decisions to approve · points to arbitrate' }
    ],
    kpiTitle: 'Seven tracking indicators',
    kpiCols: ['Indicator', 'Target', 'Tracking'],
    stakesTitle: 'Four stakes, four risks if we do nothing',
    askKicker: 'Decision expected',
    askTitle: 'What we ask you today',
    askBody: 'Approve six decisions, arbitrate five team strategy points, freeze open points before signature. The detail of each point is in the Full file tab.',
    toWork: 'Switch to the work tool'
  },

  /* ------------------------------------------------------------------ */
  s1: {
    title: 'The mission',
    lead: 'Redesign the multi-actor ORY4 process into seven decision phases, from Phase 0 to Phase 6. Replace the preparation tables with automated lifting tables, more comfortable and safer for operators.',
    lead2: 'Everything is decided before the first day, not after.',
    stats: [
      { tag: 'Target pace', big: '40–50', p: 'tables / week, completed and validated' },
      { tag: 'Marchmont team', big: '8', p: 'people, Team Leader included, in pairs' },
      { tag: 'Reinforcement', big: '2', p: 'temporary staff dedicated to dismantling, called at the milestone' }
    ],
    decisionTag: 'Your decision',
    decisionBig: '6', decisionSuffix: ' + 5',
    decisionP: 'Decisions to approve, points to arbitrate before day one.',
    decisionGo: 'See what is asked',
    figCap: 'The real table',
    figCapB: 'Laminated top 1,600 × 600 × 24 mm, height adjustable, 400 kg load.'
  },

  s2: {
    title: 'Context and stakes',
    lead: 'Four stakes, four risks if we do nothing.',
    stakes: [
      { t: 'Safety', risk: 'Table used without validation, risk for the operator.', gain: 'Controlled commissioning.', m: '0 table in service without an acceptance record.' },
      { t: 'Schedule', risk: 'Up to half a day lost per access blockage.', gain: 'Target of 40–50 tables / week met.', m: 'Weekly pace.' },
      { t: 'Cost', risk: 'Rework, lost hours, uncontrolled headcount.', gain: 'Temporary dismantling cheaper than assembly.', m: '0 rework.' },
      { t: 'Quality', risk: 'Non-compliant cabling, damaged tables, disputes.', gain: 'Single ETZ2 Metz standard, signed acceptance record.', m: 'Measured per table.' }
    ],
    scopeTitle: '',
    scope: []
  },

  s3: {
    title: 'Actors',
    lead: 'Each actor has a trigger, a key action, a deliverable and a recipient.'
  },

  s4: {
    title: 'What failed: 14 frictions',
    lead: 'The technical work was not at fault. The frame was missing: nobody had defined who decides, who supplies, who validates.',
    groups: [
      { t: 'Access and presence (2)', d: 'Site access not prepared; daily badges.', r: 'Named list D-7, welcoming confirmation D-1, photo badge valid for the whole mission.' },
      { t: 'People and relays (3)', d: 'Stakeholders not identified; contacts absent on the 3×8 shift rota; site not prepared.', r: 'Primary and backup contacts, directory per shift, zones defined in advance.' },
      { t: 'Site and resources', d: 'Safety documents not anticipated, incomplete orders, missing standard.', r: 'Prepared permits, completeness inventory, enforceable ETZ2 standard.' }
    ],
    more: 'The detail of the 14 frictions, their cause and their response appears in the full text.'
  },

  s5: {
    title: 'The target process',
    lead: 'Seven phases, four lanes, explicit relays, Go/No-Go gates and feedback loops.'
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
    title: 'The six operating rules',
    lead: 'Rule · what it requires.',
    headers: ['Rule', 'What it requires'],
    rules: [
      'Personal photo badge, never lent, returned at the end of the mission.',
      'One numbered toolbox per pair, daily signed check.',
      'ORY4 photo annexes (cab) and ETZ2 Metz (cabling) as enforceable references.',
      'No signed checklist = no request; no Amazon acceptance record (3 blocks) = no commissioning.',
      'Slack + manager walkie-talkie, contacts per shift, every blockage escalated immediately.',
      'Mandatory weekly review with the 3 Amazon contacts, written minutes within 24 h.'
    ]
  },

  s8: {
    title: 'Visual standards and 3D reference',
    lead: 'W400 table: height-adjustable workbench, laminated top, height adjustment. The supplier offers an interactive exploded view: you rotate, you zoom, you click a part to open its sheet.',
    specsTitle: 'Technical sheet',
    specs: [
      ['Model', 'W400'],
      ['Type', 'Height-adjustable workbench'],
      ['Exploded view', 'WFI 400-16060-01'],
      ['Top', '1,600 × 600 × 24 mm'],
      ['Load', '400 kg'],
      ['Manufacturer', 'WFI AB · Gnosjo (SE)']
    ],
    specsNote: 'Adjustable height; exact range and layout to be measured on site. This visual illustrates the table, it is not a contractual drawing.',
    cardCabTitle: 'W400 table',
    cardCabList: [
      'Model: W400: height-adjustable workbench (WFI AB, Gnosjo, SE). Exploded view: WFI 400-16060-01.',
      'Top 1,600 × 600 × 24 mm, 400 kg load (source: supplier 3D view, absent from note v1.0).',
      'Adjustable height; exact range and layout to be measured on site.'
    ],
    cardETZTitle: 'ETZ2 Metz cabling: criteria verifiable on site',
    cardETZList: [
      'Routing · Fastening · Protection',
      'Bend radius',
      'Power / signal separation',
      'Labeling · Zero cable on the floor · Cleanliness'
    ],
    cabNote: 'ORY4 cab management: reference photo set to be attached, confirmed in writing by Ops.',
    view3dLabel: '3D reference',
    view3dTitle: 'WFI W400: Height-adjustable workbench',
    view3dTag: 'W400 · 400-16060-01',
    view3dHelp: 'Drag to rotate, scroll to zoom, click a part to open its sheet.',
    view3dOpen: 'Open the supplier 3D view',
    view3dNote: 'Access protected by supplier code.',
    gate: { cab: ['', '', ''], etz: ['', '', ''], dist: ['', '', ''] }
  },

  s9: {
    title: 'Arbitration: decisions and team strategy',
    lead: 'Six decisions to approve, and five arbitration points on team strategy. Nothing starts without these boxes ticked.',
    decisionsTitle: 'Six decisions to approve',
    decHeaders: ['#', 'Decision', 'Content', 'Approver'],
    decisions: [
      { t: 'Named badges', d: 'Photo badge valid for the whole mission; yellow badge by exception.', v: 'Top mgmt → Manager' },
      { t: 'Ops/Safety/IT contacts', d: 'Primary + backup per shift, email mandatory.', v: 'Top mgmt → Amazon PM' },
      { t: 'ETZ2 Metz', d: 'Single cabling reference, written IT + Ops approval.', v: 'Top mgmt → IT + Ops' },
      { t: 'Two-step validation', d: 'Marchmont checklist then Amazon acceptance record; no commissioning without both.', v: 'Top mgmt → Ops/Safety/IT' },
      { t: 'Team strategy', d: 'Secured zones, 10–20 tables, then 2 dismantling temporary staff.', v: 'Top mgmt' },
      { t: 'Weekly review', d: 'Ops + Safety + IT + Manager, minutes within 24 h.', v: 'Top mgmt → Ops/Safety/IT' }
    ],
    arbTitle: 'Five points to arbitrate',
    arbHeaders: ['Point', 'Options', 'Expected'],
    arbRows: [
      ['Trigger to call temporary staff', 'From 10 tables / from 20 tables', 'To be approved'],
      ['Number of temporary staff', 'A: 2 dedicated to dismantling · B: 1 to 2 from the team if highly efficient', 'To be approved'],
      ['Split before their arrival', '4 assembly / 4 dismantling, then 5 / 3', 'To be approved'],
      ['Switch criterion', 'Assembled tables + storage space', 'To be approved'],
      ['Target cost', 'Dismantling temporary staff < assembly temporary staff', 'To be confirmed']
    ],
    chartCap: 'The switch milestone and the staffing mix',
    note: '',
    note2: ''
  },

  s10: {
    title: 'Execution and proof: KPI and RACI',
    lead: 'No table is validated on word alone.',
    lead2: 'Two mandatory levels: the signed internal checklist, then the Amazon acceptance record signed on its three sections.',
    workflowTag: 'Blocking workflow',
    step1: { q: 'Step 1: Marchmont internal check', crit: 'Pair fills in the checklist · Manager checks and signs', nogo: 'NO-GO if non-compliant → immediate correction, no request' },
    step2: { q: 'Step 2: Amazon validation', crit: 'Ops + Safety + IT acceptance record, each its own section', nogo: 'NO-GO if a block is missing → table "Not validated. Do not use"' },
    kpiTitle: 'Seven indicators',
    kpiHeaders: ['Indicator', 'Target', 'Tracking'],
    kpiRows: [
      ['Weekly pace', '40–50 / wk.', 'Completed, validated, pending'],
      ['ETZ2 cabling compliance', '100%', 'Check per table'],
      ['Tables used without validation', '0%', 'Critical'],
      ['Access blockages / access time', '0 / day', 'Daily'],
      ['Hours lost by cause', '0 h', 'Daily'],
      ['Weekly reviews and closed actions', '100%', 'Weekly'],
      ['10–20 tables milestone before temporary staff', 'Met', 'Critical']
    ],
    raciTitle: 'RACI matrix: 18 activities, one single A per row',
    raciLead: 'R = Responsible · A = Accountable · C = Consulted · I = Informed. The note lists 15 activities; for two of them several people held A (acceptance record, commissioning blockage). They are split here to guarantee one single A per row.',
    raciHeaders: ['#', 'Activity', 'Ops', 'Safety', 'IT', 'Manager', 'Team', 'Temporary'],
    hoursCap: 'Hours lost by cause: initial situation and target',
    cadenceCap: 'Target pace and measurement points'
  },

  s11: {
    title: '',
    lead: '',
    capsTitle: '',
    capped: []
  },

  s12: {
    title: 'Decisions, site rules and annexes',
    lead: 'The enforceable site rules, the annexes the field team needs, the glossary and answers to common questions.',
    freezeTitle: 'Points to freeze before signature',
    freeze: [
      { t: '"Cab management" terminology', d: 'Confirm "cabinet layout / cabinet management" with the Amazon ORY4 business team.' },
      { t: 'Ramp-to-table distance', d: 'Freeze the exact value: 2 cm or 5 cm.' },
      { t: 'Official "welcoming" name and official "yellow badge" name', d: '' },
      { t: 'Deployment dates', d: 'No date provided in note v1.0.' },
      { t: 'Ramp-up assumptions', d: 'To be defined with the site.' },
      { t: 'Target cost estimate', d: 'Dismantling / assembly temporary staff differential not costed (section 3.6.5).' },
      { t: 'Annexes 3 to 11', d: 'Pre-filled templates; final versions to be attached before distribution for signature.' }
    ],
    rulesTitle: '',
    annexesTitle: 'The available tools (11 annexes)',
    annexesHeaders: ['Annex', 'Content', 'User'],
    annexes: [
      ['1: RACI matrix', 'Who contacts whom, for what', 'All'],
      ['2: Entry / Exit responsibilities', 'Owner and approver per item', 'All'],
      ['3: Stakeholder directory', 'Primary, backup, shift', 'Manager'],
      ['4: Badge register', 'Issue, return, status', 'Manager'],
      ['5: ETZ2 Metz cable management', 'Verifiable criteria', 'Team, IT'],
      ['6: Internal test checklist', '12 control points', 'Team, Manager'],
      ['7: Amazon acceptance record', '3 signed sections', 'Manager, Amazon'],
      ['8: Manager strategy sheet', 'Pace, milestone, switch', 'Manager'],
      ['9: Communication plan', 'Channels, relays', 'All'],
      ['10: Decision register', 'Decisions and arbitrations', 'Top mgmt'],
      ['11: Incident register', 'Tracking and capitalization', 'Manager']
    ],
    rememberTitle: 'What everyone must remember',
    remember: [
      { t: 'Marchmont Manager', d: 'Single interface with Amazon; proposes the team strategy and has it validated by top management. Plan: 10 to 20 tables, then 2 dismantling temporary staff. Signs the checklists, runs the weekly review and the minutes.' },
      { t: 'Amazon (Ops, Safety, IT)', d: 'Reachable primary + deputy contacts; validate acceptance records in their areas; attend the weekly review. They validate the ETZ2 standard, provide prerequisites and validate deliverables.' },
      { t: 'Marchmont top management', d: 'Validates the team strategy; arbitrates the call for temporary staff and the target cost; tracks the 40–50 tables/wk. target and the milestones; validates the structuring decisions.' },
      { t: 'Temporary staff', d: 'Step in for dismantling once 10–20 tables are built and the zone is available. They comply with access, safety and validation, never work on a non-validated table, and report any blockage.' }
    ],
    source: 'Source: ORY4 framing note v1.0 (full corrected and sourced text). 3D reference: WFI 400-16060-01 exploded view, supplier WFI AB.',
    glossaryTitle: '',
    faqTitle: ''
  },

  /* ------------------------------------------------------------------ */
  roles: {
    top:      { name: 'Marchmont Top Management', role: 'Arbitrates and approves', short: 'Top mgmt', abbr: 'TM' },
    mgr:      { name: 'Manager / Team Leader', role: 'Single point of contact, field lead', short: 'Manager', abbr: 'MG' },
    'amz-sm': { name: 'Amazon Site Manager & PM', role: 'Final decision maker on the Amazon side', short: 'Site Mgr', abbr: 'SM' },
    ops:      { name: 'Amazon Ops', role: 'Layout, cab, distances, heights', short: 'Ops', abbr: 'OP' },
    safety:   { name: 'Amazon Safety', role: 'Permits, documents, authorizations', short: 'Safety', abbr: 'SF' },
    it:       { name: 'Amazon IT', role: 'Power supply, cabling, connectivity', short: 'IT', abbr: 'IT' },
    team:     { name: 'Marchmont team', role: '8 people, pairs, one toolbox per pair', short: 'Team', abbr: 'B' },
    temp:     { name: 'Dismantling temporary staff', role: '2 people dedicated to dismantling', short: 'Temporary', abbr: 'IN' }
  },

  /* ------------------------------------------------------------------ */
  hide:[],
  hypotheses:['chart-hours','chart-cadence'],
  ui: {
    brand: 'ORY4 · Bretigny',
    brandSub: 'Marchmont × Amazon: W400 lifting tables',
    modeGroup: 'Display mode',
    presentation: 'Presentation',
    work: 'Full file',
    rolebarLabel: 'Reading',
    all: 'Everyone',
    top: 'Top management',
    mgr: 'Field manager',
    'amz-sm': 'Amazon Site Manager & PM',
    amz: 'Amazon Ops/Safety/IT',
    ops: 'Amazon Ops',
    safety: 'Amazon Safety',
    it: 'Amazon IT',
    team: 'Team & temporary staff',
    temp: 'Dismantling temporary staff',
    footer: 'ORY4 Bretigny: W400 lifting tables. Decision file prepared for Marchmont top management. Two readings: decision maker summary and full file. Local document, not for publication.'
,

    /* i18n: data.js lists and hard-coded phrases (EN) */
    data: {
  "roles": [
    "Everyone",
    "Marchmont Top Management",
    "Manager / Team Leader",
    "Amazon Site Manager & PM",
    "Amazon Ops",
    "Amazon Safety",
    "Amazon IT",
    "Marchmont team / Pairs",
    "Dismantling temporary staff"
  ],
  "stakes": [
    {
      "t": "Safety",
      "risk": "Equipment used without validation, operator risk",
      "gain": "Safety compliance, controlled commissioning",
      "m": "0 table in service without a signed acceptance record"
    },
    {
      "t": "Schedule",
      "risk": "Up to half a day lost per access blockage, tables handled again",
      "gain": "Target of 40–50 tables / week within reach",
      "m": "40–50 / wk."
    },
    {
      "t": "Cost",
      "risk": "Rework, lost hours, headcount added without control",
      "gain": "Cost control, informed decision on temporary staff",
      "m": "0 rework"
    },
    {
      "t": "Quality",
      "risk": "Non-compliant cabling, damaged tables, disputes",
      "gain": "Single ETZ2 Metz standard, signed acceptance record",
      "m": "100% ETZ2"
    }
  ],
  "decisions": [
    {
      "t": "Named mission badges",
      "d": "Personal badge with photo, valid for the whole mission. Failing that, a yellow badge with an exception procedure, a register, and a rule for loss and visitors.",
      "owner": "Marchmont Top Management",
      "amz": "Site Manager"
    },
    {
      "t": "Naming Ops / Safety / IT contacts",
      "d": "Primary plus backup, per shift (morning / evening / weekend / public holidays), email mandatory.",
      "owner": "Top Management",
      "amz": "Amazon PM"
    },
    {
      "t": "ETZ2 Metz: single cable management reference",
      "d": "Attached photo annex, verifiable criteria, written approval by IT + Ops.",
      "owner": "Top Management",
      "amz": "IT + Ops"
    },
    {
      "t": "Two-step validation",
      "d": "Signed Marchmont internal checklist, then a signed Amazon acceptance record (Ops + Safety + IT). No commissioning without both.",
      "owner": "Top Management",
      "amz": "Ops / Safety / IT"
    },
    {
      "t": "Manager team strategy",
      "d": "Secured zones, fast assembly of 10 to 20 tables, then dismantling by 2 dedicated temporary staff.",
      "owner": "Top Management",
      "amz": "—"
    },
    {
      "t": "Weekly review ritual",
      "d": "Weekly review with Ops + Safety + IT + Manager, written minutes within 24 h.",
      "owner": "Top Management",
      "amz": "Ops / Safety / IT"
    }
  ],
  "frictions": [
    {
      "t": "Site access not prepared",
      "d": "Workers missing from the welcoming database, Amazon contact poorly defined.",
      "fix": "Named list D-7, welcoming confirmation D-1, exception procedure"
    },
    {
      "t": "Daily badges",
      "d": "ID document and welcoming checked at every entry.",
      "fix": "Personal photo badge valid for the whole mission"
    },
    {
      "t": "Stakeholders not identified",
      "d": "Ops, Safety, IT had no clear contact, so nobody knew who validates what.",
      "fix": "Named primary plus backup contacts, signed RACI"
    },
    {
      "t": "Contacts absent in 3-shift operation",
      "d": "No contact in the evening, at the weekend or on public holidays.",
      "fix": "Directory per shift plus escalation to booth backup"
    },
    {
      "t": "Site not prepared",
      "d": "No instructions on arrival, no storage or assembly zone, incomplete orders.",
      "fix": "Zones defined in advance, completeness inventory"
    },
    {
      "t": "Safety documents not anticipated",
      "d": "Work permits, cutting and drilling authorizations not prepared.",
      "fix": "Permits prepared in advance, daily signature"
    },
    {
      "t": "No specifications",
      "d": "Cab management, ramp-to-table distance, locations and heights not formalized.",
      "fix": "Signed Entry/Exit specification plus photos"
    },
    {
      "t": "No validation before commissioning",
      "d": "Finished tables used immediately by Amazon employees.",
      "fix": "Dual validation plus \"Not validated\" signage"
    },
    {
      "t": "Unclear responsibilities",
      "d": "Who does what, who keeps what, who throws away what, who orders what.",
      "fix": "Clarification table plus RACI"
    },
    {
      "t": "Team and tools not structured",
      "d": "No fixed pairs, no assigned toolboxes, no checks.",
      "fix": "Pairs plus numbered toolboxes plus daily check"
    },
    {
      "t": "No internal check",
      "d": "No test list before the validation request.",
      "fix": "Internal checklist signed by the manager"
    },
    {
      "t": "No organization strategy",
      "d": "The manager had no strategy validated upstream.",
      "fix": "Strategy sheet approved by Top Management"
    },
    {
      "t": "No governance review",
      "d": "No recurring ritual with the three departments.",
      "fix": "Weekly review plus minutes within 24 h"
    },
    {
      "t": "No visual cabling reference",
      "d": "Cable management had no enforceable standard.",
      "fix": "ETZ2 Metz as the single standard plus photo annex"
    }
  ],
  "phases": [
    {
      "t": "Framing and governance",
      "q": "Who decides, who contacts whom?",
      "lane": "Governance",
      "out": "Signed RACI, named contacts, badges / ETZ2 / strategy / review approved",
      "gate": "GO framing: signed RACI plus complete contacts",
      "esc": "Missing contact → escalate to Site Manager"
    },
    {
      "t": "Entry / Exit specification",
      "q": "What comes in, what goes out?",
      "lane": "Governance",
      "out": "Entry/Exit table signed by both parties",
      "gate": "GO specification: every item has an owner and an approver",
      "esc": "Item without approver → Amazon PM arbitration"
    },
    {
      "t": "Upstream preparation",
      "q": "What must be ready before D0?",
      "lane": "Preparation",
      "out": "Access, badges, directory, orders, zones, permits, pairs, photo standards",
      "gate": "GO preparation: access confirmed plus zones ready plus permits signed",
      "esc": "Welcoming not confirmed → exception procedure"
    },
    {
      "t": "Field execution",
      "q": "How do we hold the pace without breaking the standards?",
      "lane": "Execution",
      "out": "10–20 tables assembled, dismantling started, live tracking",
      "gate": "GO switch: 10–20 tables plus storage zone available",
      "esc": "Assembly delay → 5/3 arbitration"
    },
    {
      "t": "Internal check then validation",
      "q": "What proves a table is good?",
      "lane": "Proof",
      "out": "Signed Marchmont checklist plus Amazon acceptance record, 3 blocks",
      "gate": "NO-GO if a block is missing: table \"Not validated\"",
      "esc": "Gap → immediate correction, no request"
    },
    {
      "t": "Weekly governance",
      "q": "What is drifting this week?",
      "lane": "Governance",
      "out": "Minutes within 24 h, dated and assigned action plan",
      "gate": "Weekly GO: 6 points addressed",
      "esc": "Recurring blockage → Top Management"
    },
    {
      "t": "Closure and lessons learned",
      "q": "What do we keep for next time?",
      "lane": "Transfer",
      "out": "Three-department review, registers closed, standards capitalized",
      "gate": "GO closure: badges returned plus registers closed",
      "esc": "Dispute → Site Manager"
    }
  ],
  "raciHeaders": [
    "Activity",
    "Ops",
    "Safety",
    "IT",
    "Manager",
    "Team",
    "Temporary"
  ],
  "raci": [
    "Define the site layout",
    "Define the cab management standard",
    "Approve ETZ2 cable management",
    "Define safety requirements and permits",
    "Register the workers (welcoming)",
    "Issue the mission badges",
    "Prepare the storage and assembly zones",
    "Check order completeness",
    "Dismantle the old tables",
    "Assemble the new tables",
    "Carry out cabling per ETZ2",
    "Complete the Marchmont test checklist",
    "Sign the Ops section of the acceptance record",
    "Sign the Safety section of the acceptance record",
    "Sign the IT section of the acceptance record",
    "Block commissioning if not validated",
    "Run the weekly review",
    "Track the KPIs"
  ],
  "interactions": [
    {
      "actor": "Marchmont Manager",
      "trigger": "Kick-off approved",
      "action": "Send the complete named list",
      "deliverable": "Named list D-7",
      "to": "Ops",
      "point": "Welcoming registration"
    },
    {
      "actor": "Ops",
      "trigger": "List received",
      "action": "Register the workers",
      "deliverable": "Welcoming confirmation D-1",
      "to": "Marchmont Manager",
      "point": "Access GO"
    },
    {
      "actor": "Ops",
      "trigger": "Access confirmed",
      "action": "Issue the personal badges",
      "deliverable": "Badges plus register",
      "to": "Manager / Team",
      "point": "Access without re-check"
    },
    {
      "actor": "Marchmont Manager",
      "trigger": "Zones available",
      "action": "Prepare storage and assembly",
      "deliverable": "Marked-out zones",
      "to": "Team",
      "point": "Preparation GO"
    },
    {
      "actor": "Safety",
      "trigger": "Permit request",
      "action": "Issue work permits and cutting / drilling authorizations",
      "deliverable": "Signed permits",
      "to": "Marchmont Manager",
      "point": "Execution GO"
    },
    {
      "actor": "Ops",
      "trigger": "Configuration to replicate",
      "action": "Photograph the cab management on ORY4",
      "deliverable": "Validated photo reference",
      "to": "Manager / Pairs",
      "point": "Enforceable standard"
    },
    {
      "actor": "IT + Ops",
      "trigger": "ETZ2 annex proposed",
      "action": "Approve the cabling standard",
      "deliverable": "Approved Annex 5",
      "to": "Pairs",
      "point": "Cabling standard GO"
    },
    {
      "actor": "Pair",
      "trigger": "Table finished",
      "action": "Fill in the internal checklist",
      "deliverable": "Pair-signed checklist",
      "to": "Marchmont Manager",
      "point": "Internal check"
    },
    {
      "actor": "Marchmont Manager",
      "trigger": "Checklist received",
      "action": "Check and sign",
      "deliverable": "Countersigned checklist",
      "to": "Amazon Ops/Safety/IT",
      "point": "Acceptance record request"
    },
    {
      "actor": "Ops / Safety / IT",
      "trigger": "Acceptance record request",
      "action": "Each signs its own section",
      "deliverable": "Signed 3-block acceptance record",
      "to": "Marchmont Manager",
      "point": "Commissioning authorized"
    },
    {
      "actor": "Marchmont Manager",
      "trigger": "Blockage found",
      "action": "Escalate immediately",
      "deliverable": "Logged incident",
      "to": "Shift contact / backup",
      "point": "Escalation < 1 h"
    },
    {
      "actor": "Marchmont Manager",
      "trigger": "Weekly review",
      "action": "Run the 6 points",
      "deliverable": "Minutes within 24 h",
      "to": "Ops / Safety / IT / Top",
      "point": "Weekly GO"
    }
  ],
  "timeline": [
    {
      "t": "Named list sent",
      "owner": "Manager"
    },
    {
      "t": "Storage / assembly zones defined",
      "owner": "Ops + Manager"
    },
    {
      "t": "Permits and cutting / drilling authorizations prepared",
      "owner": "Safety"
    },
    {
      "t": "Welcoming confirmed for each worker",
      "owner": "Ops"
    },
    {
      "t": "Kit completeness inventory",
      "owner": "Manager + Team"
    },
    {
      "t": "Kick-off: signed RACI, named contacts",
      "owner": "Top + Amazon"
    },
    {
      "t": "Badges issued, register opened",
      "owner": "Ops + Manager"
    },
    {
      "t": "Cab management photo reference validated",
      "owner": "Ops"
    },
    {
      "t": "ETZ2 annex approved and distributed",
      "owner": "IT + Ops"
    },
    {
      "t": "Milestone: 10 to 20 tables assembled",
      "owner": "Team"
    },
    {
      "t": "Decision to call in the 2 temporary staff",
      "owner": "Top Management"
    },
    {
      "t": "Dismantling started by the temporary staff",
      "owner": "Temporary staff"
    },
    {
      "t": "Weekly review plus minutes within 24 h",
      "owner": "Manager"
    },
    {
      "t": "Closure: badges returned, registers closed, lessons learned",
      "owner": "Manager + Amazon"
    }
  ],
  "scenarios": [
    {
      "t": "Nominal",
      "sub": "From D-7 to the signed acceptance",
      "steps": [
        "D-7: list sent, zones defined",
        "D-1: welcoming confirmed, badges ready",
        "D0: kick-off, signed RACI",
        "W1: photo standards validated, pairs equipped",
        "W2: 10–20 tables assembled",
        "Internal checklist signed",
        "Signed 3-block Amazon acceptance record",
        "Commissioning authorized"
      ],
      "risk": "None",
      "proof": "Signed acceptance record plus checklist"
    },
    {
      "t": "Escalation, 3-shift",
      "sub": "Contact unavailable on a late shift",
      "steps": [
        "Blockage found in the evening, at the weekend or on a public holiday",
        "Primary contact unreachable",
        "Immediate switch to the shift backup",
        "Channel: Slack, walkie-talkie, email",
        "Decision logged in the incident register",
        "Work resumes within the same shift"
      ],
      "risk": "Loss of the shift",
      "proof": "Time-stamped escalation log"
    },
    {
      "t": "Blockage",
      "sub": "Not in welcoming, missing part, non-compliant permit or test",
      "steps": [
        "Blockage spotted by the pair",
        "Immediate stop of the task",
        "\"Not validated. Do not use\" signage",
        "Exception procedure opened",
        "Correction or request to Amazon",
        "Re-check loop before a new request"
      ],
      "risk": "A non-compliant table going into service",
      "proof": "Incident register plus signage in place"
    },
    {
      "t": "Temporary staff switch",
      "sub": "10–20-table milestone and zone available",
      "steps": [
        "10 to 20 tables assembled",
        "Storage zone for the old tables available",
        "Top Management arbitration: call in the 2 temporary staff",
        "Option 5 assembly / 3 dismantling kept",
        "Dismantling in parallel with assembly",
        "Final handover at closure"
      ],
      "risk": "Saturated zone, uncontrolled cost",
      "proof": "Approved strategy sheet (Annex 8)"
    }
  ],
  "scenTags": {
    "risk": "Risk covered.",
    "proof": "Expected proof."
  },
  "kpi": [
    {
      "k": "Pace",
      "sub": "Completed · validated · pending"
    },
    {
      "k": "Tables used without validation",
      "sub": "Strict target"
    },
    {
      "k": "ETZ2 cabling compliance",
      "sub": "Check per table"
    },
    {
      "k": "10–20 tables milestone before temporary staff",
      "sub": "Trigger respected"
    },
    {
      "k": "Access blockages",
      "sub": "Access time and blocked entries"
    },
    {
      "k": "Hours lost",
      "sub": "By cause: access, parts, validation, contact, tests"
    },
    {
      "k": "Weekly review attendance",
      "sub": "Ops + Safety + IT + Manager"
    },
    {
      "k": "Minutes issued within 24 h",
      "sub": "Decisions and actions logged"
    },
    {
      "k": "Actions closed on time",
      "sub": "Dated and assigned action plan"
    }
  ],
  "rules": [
    {
      "t": "Access",
      "d": "Personal photo badge (or yellow badge), never lent, returned at the end of the mission. Logged exception procedure if missing from the database."
    },
    {
      "t": "Tools",
      "d": "One numbered toolbox per pair, no lending between pairs, signed daily check, any missing item reported at once."
    },
    {
      "t": "Cab & cable management",
      "d": "Only the two validated photo annexes count: ORY4 for cab management, ETZ2 Metz for cabling. Any gap is reported before validation."
    },
    {
      "t": "Validation",
      "d": "No signed Marchmont checklist means no request. No 3-block Amazon acceptance record means no commissioning. Signage: \"Not validated. Do not use\"."
    },
    {
      "t": "Communication",
      "d": "Slack plus walkie-talkie for the manager. Contacts reachable by shift. Any blockage escalated at once, never at the end of the day."
    },
    {
      "t": "Governance",
      "d": "Mandatory weekly review with the 3 Amazon contacts, written minutes within 24 h, decisions and actions logged."
    }
  ],
  "glossary": [
    {
      "t": "Cab management",
      "d": "Layout of the electrical cabinet and its interfaces with the table. Standard frozen by photo on ORY4 with Ops. Official English name to be confirmed."
    },
    {
      "t": "Cable management",
      "d": "Routing, fastening, protection, bend radius, power / signal separation, labeling, zero cable on the floor. Standard: ETZ2 Metz."
    },
    {
      "t": "Ramp-to-desk distance",
      "d": "Distance between the ramp or conveyor and the table. Exact value to freeze: 2 cm or 5 cm. English term to be confirmed."
    },
    {
      "t": "Welcoming",
      "d": "Registration system for workers at the Amazon site. Official English name to be confirmed."
    },
    {
      "t": "Yellow badge",
      "d": "Temporary visitor badge allowing entry and exit without a daily re-check. Official name to be confirmed."
    },
    {
      "t": "Acceptance record (PV)",
      "d": "Amazon acceptance record per table or per line, with three independent signature blocks: Ops, Safety, IT."
    },
    {
      "t": "Marchmont checklist",
      "d": "Internal test list filled in by the pair, checked and signed by the manager before any validation request."
    },
    {
      "t": "Go / No-Go",
      "d": "Decision gate: moving to the next phase requires explicit criteria and formal validation."
    },
    {
      "t": "RACI",
      "d": "R = Responsible, A = Accountable (exactly one per activity), C = Consulted, I = Informed."
    },
    {
      "t": "Lessons learned",
      "d": "Closure review: incidents, strategy, standards and rituals captured and reused."
    }
  ],
  "faq": [
    {
      "q": "What if a worker is not in the welcoming database?",
      "a": "Apply the exception procedure: contact the Ops contact for the shift, set a resolution deadline, log the incident. No informal workaround."
    },
    {
      "q": "Can I use a finished table that is not validated yet?",
      "a": "No. The table carries \"Not validated. Do not use\". Operator access stays blocked until all applicable signatures are in."
    },
    {
      "q": "Who calls in the dismantling temporary staff?",
      "a": "Marchmont Top Management, on the manager proposal, at the milestone of 10 to 20 tables assembled and storage zone available."
    },
    {
      "q": "What if the primary contact is away in the evening?",
      "a": "Switch at once to the backup identified for the shift, via Slack, walkie-talkie or email, and log the escalation."
    },
    {
      "q": "A configuration change is requested mid-mission?",
      "a": "Re-photograph, re-validate in writing with Ops, then apply. No change on a verbal description alone."
    },
    {
      "q": "What is the cabling standard?",
      "a": "ETZ2 Metz only, with the photo annex and its verifiable criteria approved by IT and Ops."
    }
  ],
  "openPoints": [
    {
      "t": "\"Cab management\" terminology",
      "d": "Confirm \"cabinet layout / cabinet management\" with the Amazon ORY4 business team."
    },
    {
      "t": "Ramp-to-table distance",
      "d": "Freeze the exact value: 2 cm or 5 cm."
    },
    {
      "t": "Official \"welcoming\" name",
      "d": "Confirm the name of the on-site registration system."
    },
    {
      "t": "Official \"yellow badge\" name",
      "d": "Confirm the name of the temporary visitor badge."
    },
    {
      "t": "Deployment dates",
      "d": "No date provided in note v1.0."
    },
    {
      "t": "Ramp-up assumptions",
      "d": "To be defined with the site."
    },
    {
      "t": "Target cost estimate",
      "d": "Section 3.6.5: dismantling / assembly temporary staff differential not costed."
    },
    {
      "t": "Annexes 3 to 11",
      "d": "Content missing from the provided version. To be attached before distribution for signature."
    }
  ],
  "annexes": [
    {
      "t": "RACI matrix",
      "d": "18 activities, a single A per row.",
      "u": "All"
    },
    {
      "t": "Entry / Exit responsibilities",
      "d": "Prerequisite, expected deliverable, owner, approver.",
      "u": "All"
    },
    {
      "t": "Stakeholder directory",
      "d": "By department and shift: morning, evening, weekend, public holidays.",
      "u": "Manager"
    },
    {
      "t": "Badge register",
      "d": "Issue, loss, replacement, return, visitors.",
      "u": "Manager"
    },
    {
      "t": "ETZ2 Metz cable management",
      "d": "Reference photos, points to reproduce, verifiable criteria.",
      "u": "Team, IT"
    },
    {
      "t": "Internal test checklist",
      "d": "Pair check plus manager signature before validation.",
      "u": "Team, Manager"
    },
    {
      "t": "Amazon acceptance record",
      "d": "Per table or line, three independent signature blocks.",
      "u": "Manager, Amazon"
    },
    {
      "t": "Manager strategy sheet",
      "d": "Allocation, 10/20-table milestones, switch criteria, approval.",
      "u": "Manager"
    },
    {
      "t": "Weekly review",
      "d": "Six-point agenda, minutes template within 24 h.",
      "u": "All"
    },
    {
      "t": "Toolbox register",
      "d": "Inventory per pair, morning / evening checks, anomalies.",
      "u": "Manager"
    },
    {
      "t": "Incident and lessons-learned register",
      "d": "Logging, causes, actions, capitalization.",
      "u": "Manager"
    }
  ],
  "checklist": [
    "Structure assembled per the layout drawing",
    "Cab management compliant with the ORY4 reference photo",
    "Cabling compliant with the ETZ2 Metz standard",
    "Ramp-to-table distance measured and compliant",
    "Shelf height compliant",
    "Power supply and connectivity checked",
    "Fasteners and screws checked",
    "No cable on the floor",
    "Labels in place",
    "Clean surface, no sharp edge",
    "Table up / down test",
    "Signage removed after validation"
  ],
  "actors": [
    {
      "name": "Marchmont Top Management",
      "role": "Arbitrates and approves",
      "slot": "On request",
      "trig": "Strategy proposed, target cost, milestone reached",
      "act": "Approve the 6 decisions, the cost and the call for temporary staff",
      "deliv": "Signed strategy sheet (Annex 8)",
      "to": "Marchmont Manager",
      "ch": "Meeting plus written decision"
    },
    {
      "name": "Manager / Team Leader Marchmont",
      "role": "Single point of contact, field lead",
      "slot": "3-shift, reachable via directory",
      "trig": "Kick-off, blockage, finished table, review",
      "act": "Orchestrate, check, sign the checklist, escalate",
      "deliv": "Signed checklist, minutes within 24 h, registers",
      "to": "Amazon Ops/Safety/IT + Top",
      "ch": "Slack plus walkie-talkie plus email"
    },
    {
      "name": "Amazon Site Manager & PM",
      "role": "Final decision maker on the Amazon side, project interface",
      "slot": "Morning / evening depending on shift",
      "trig": "Blocking arbitration, escalation",
      "act": "Decide, validate the principles, unblock",
      "deliv": "Amazon decision",
      "to": "All parties (health)",
      "ch": "Meeting, email"
    },
    {
      "name": "Amazon Ops",
      "role": "Layout, cab management, distances, heights",
      "slot": "Primary plus backup: morning, evening, weekend, public holidays",
      "trig": "Named list, cab photo, acceptance record request",
      "act": "Register, photograph the standard, sign the Ops section",
      "deliv": "Welcoming confirmation, reference photo, Ops acceptance record",
      "to": "Marchmont Manager",
      "ch": "Email mandatory"
    },
    {
      "name": "Amazon Safety",
      "role": "Work permits, documents and authorizations",
      "slot": "Primary plus backup per shift",
      "trig": "Permit request, cutting / drilling",
      "act": "Issue permits and authorizations, sign the Safety section",
      "deliv": "Signed permits, Safety acceptance record",
      "to": "Marchmont Manager",
      "ch": "Email mandatory"
    },
    {
      "name": "Amazon IT",
      "role": "Power supply, cabling, connectivity, cable standard",
      "slot": "Primary plus backup per shift",
      "trig": "ETZ2 annex proposed, cabling done",
      "act": "Approve the ETZ2 standard, sign the IT section",
      "deliv": "ETZ2 approval, IT acceptance record",
      "to": "Manager + pairs",
      "ch": "Email mandatory"
    },
    {
      "name": "Marchmont team / Pairs",
      "role": "7 operators in pairs, one numbered toolbox per pair",
      "slot": "Workstation",
      "trig": "Table to assemble, table finished",
      "act": "Assemble, wire, test, fill in the checklist",
      "deliv": "Compliant table, pair checklist",
      "to": "Marchmont Manager",
      "ch": "Direct handover plus checklist"
    },
    {
      "name": "Dismantling temporary staff",
      "role": "2 people dedicated to dismantling",
      "slot": "Called in at the 10–20-table milestone",
      "trig": "Top Management decision",
      "act": "Dismantle the old tables and store them",
      "deliv": "Old tables dismantled and stored",
      "to": "Marchmont Manager",
      "ch": "Onboarding briefing"
    }
  ],
  "fricFamilies": [
    "Access and site presence",
    "People and relays",
    "Site and resources",
    "Standard and validation",
    "Team and governance"
  ],
  "fricLabel": "Response",
  "lanes": {
    "names": [
      "Governance",
      "Preparation",
      "Execution",
      "Proof"
    ],
    "nodes": [
      [
        "Kick-off · signed RACI",
        "Entry/Exit specification",
        "Weekly review · minutes < 24 h",
        "Closure · lessons learned"
      ],
      [
        "List D-7 · welcoming D-1",
        "Badges · directory · zones",
        "Safety permits · kit inventory",
        "Access confirmed + zones ready"
      ],
      [
        "Assemble 10–20 tables",
        "Switch: storage zone free",
        "Dismantling by 2 temporary staff",
        "ETZ2 cabling · ORY4 cab"
      ],
      [
        "Signed Marchmont checklist",
        "Amazon acceptance record, Ops + Safety + IT",
        "Missing block → \"Not validated\"",
        "Commissioning authorized"
      ]
    ]
  },
  "kick": [
    "Ops / Safety / IT contacts named (primary + backup, per shift)",
    "Emails collected and checked for each contact",
    "RACI signed by both parties",
    "Mission badges approved",
    "ETZ2 Metz approved as the single reference",
    "Team strategy approved",
    "Weekly review and minutes within 24 h approved",
    "Slack and walkie-talkie assigned to the manager"
  ],
  "ioHeaders": [
    "Item",
    "Entry prerequisite",
    "Expected deliverable",
    "Owner",
    "Approver"
  ],
  "ioFamilies": [
    {
      "t": "Access and governance",
      "d": "Who enters, under which badge, with which contact."
    },
    {
      "t": "Visual standards",
      "d": "Cab management, ETZ2 cabling, distances, heights, locations."
    },
    {
      "t": "Tools and resources",
      "d": "Who supplies what, what we keep, what we throw away."
    },
    {
      "t": "Proof and closure",
      "d": "Permits, validation, commissioning."
    }
  ],
  "io": [
    [
      "Production lines",
      "Line list, layout drawing",
      "Equipped and compliant lines",
      "Ops (requirement) / Marchmont (execution)",
      "Amazon / Marchmont"
    ],
    [
      "Role of each party",
      "Who does what, who supplies what",
      "Signed RACI",
      "Both",
      "Both"
    ],
    [
      "Tables (dismantling / assembly)",
      "Which tables, which parts, what to keep",
      "Tables assembled, old ones removed or stored",
      "Marchmont",
      "Amazon"
    ],
    [
      "Items to keep / discard",
      "List of reusable parts and screws",
      "Items kept and logged",
      "Marchmont, on Amazon decision",
      "Amazon"
    ],
    [
      "Tools and equipment",
      "Who supplies what (Marchmont / Amazon scope)",
      "Tools available and compliant",
      "Both",
      "Both"
    ],
    [
      "Cab management",
      "ORY4 reference photo confirmed by Ops",
      "Compliant table",
      "Ops / Marchmont",
      "Amazon Ops"
    ],
    [
      "Cable management",
      "ETZ2 Metz reference plus photos",
      "Cabling compliant with ETZ2",
      "IT / Marchmont",
      "IT + Ops"
    ],
    [
      "Ramp-to-table distance",
      "Exact value to freeze (2 cm or 5 cm)",
      "Compliant measurement",
      "Ops / Marchmont",
      "Amazon"
    ],
    [
      "Table locations",
      "Layout drawing",
      "Tables at approved locations",
      "Ops / Marchmont",
      "Amazon"
    ],
    [
      "Shelf heights",
      "Expected value",
      "Compliant shelves",
      "Ops / Marchmont",
      "Amazon"
    ],
    [
      "Power / IT",
      "Points and connections defined",
      "Power and connectivity checked",
      "IT / Marchmont",
      "IT"
    ],
    [
      "Safety / permits",
      "Permits and authorizations prepared",
      "Signed permits, workstations logged",
      "Safety / Marchmont",
      "Safety"
    ],
    [
      "Access / badges",
      "Named list plus welcoming",
      "Badges issued and register opened",
      "Ops / Marchmont",
      "Ops"
    ],
    [
      "Table validation",
      "Internal checklist plus acceptance record",
      "Signed 3-section acceptance record",
      "Marchmont / Amazon",
      "Amazon"
    ]
  ],
  "raciActivity": "Activity",
  "raciCount": "activities",
  "raciEmpty": "No activity for this role in this family.",
  "raciFamilies": [
    "Frame the site and its standards",
    "Prepare access and resources",
    "Execute and check",
    "Prove and govern"
  ],
  "raciAll": "All",
  "interTags": {
    "trigger": "Trigger",
    "deliverable": "Deliverable",
    "to": "To"
  },
  "passation": [
    "All tables delivered and validated",
    "Badges returned and register closed",
    "Toolboxes inventoried and put away",
    "Incident register closed",
    "Three-department review held",
    "Photo and cabling standards capitalized",
    "Manager strategy documented",
    "Lessons learned issued"
  ],
  "ckTotal": "points checked",
  "ckTotalDone": "checklist complete, manager countersignature required",
  "passTotal": "closure steps",
  "passTotalDone": "ready to close",
  "annexSuffix": {
    "raci": "See the <a href=\"#s10\" style=\"text-decoration:underline\">dynamic RACI matrix</a>: 18 activities, a single A per row.",
    "io": "See the <a href=\"#s6\" style=\"text-decoration:underline\">Entry/Exit table</a>: 14 items, an owner and an approver for each.",
    "directory": "Email mandatory for each person. Template ready to fill in.",
    "badges": "Loss / replacement procedure and occasional visitors to be completed with Amazon.",
    "standard": "ORY4 cab management: reference photo set to be attached, confirmed in writing by Ops.",
    "checklist": "See the <a href=\"#s10\" style=\"text-decoration:underline\">interactive checklist</a>. Pair signature then mandatory manager countersignature.",
    "pv": "Acceptance record per table or per line. No commissioning while an applicable section is missing.",
    "strategy": "Milestone: 10 to 20 tables assembled → 2 dismantling temporary staff. Optional 5/3 split. Top Management approval block to sign.",
    "review": "Written minutes issued within 24 h.",
    "incidents": "Register kept up to date, used at closure."
  }
},
    phrases: {
  "Note de cadrage v1.0 · en attente d’approbation": "Framing note v1.0 · awaiting approval",
  "L’essentiel en cinq lignes": "The essentials in five lines",
  "De quoi s’agit-il": "What it is about",
  "Remplacer les tables de préparation de colis du site Amazon ORY4 de Brétigny par des tables élévatrices W400 réglables en hauteur, plus sûres et plus confortables.": "Replace the parcel preparation tables at the Amazon ORY4 site in Bretigny with automated lifting tables, safer and more comfortable.",
  "Pourquoi maintenant": "Why now",
  "La première mission a échoué sur l’organisation, pas sur la technique : 14 frictions, jusqu’à une demi-journée perdue par blocage d’accès.": "The first mission failed on organization, not on technique: 14 frictions, up to half a day lost per access blockage.",
  "Ce qui change": "What changes",
  "Une cadence de 40 à 50 tables par semaine, 8 personnes en binômes, 2 intérimaires dédiés au démontage, et un cadre écrit avec les trois départements Amazon.": "A pace of 40 to 50 tables per week, held by 8 people in pairs. Two temporary staff handle dismantling, and a written frame binds the three Amazon departments.",
  "Ce qu’on demande": "What is asked",
  "Approuver six décisions, arbitrer cinq points de stratégie d’équipe, figer les points ouverts avant signature.": "Approve six decisions, arbitrate five team strategy points, freeze open points before signature.",
  "Ce que ça vaut": "What it is worth",
  "Zéro table en service sans validation, 100 % de conformité au standard ETZ2, et un planning tenu au lieu d’être repris.": "Zero table in service without validation, 100% compliance with the ETZ2 standard, and a schedule met instead of reworked.",
  "Sécurité": "Safety",
  "Planning": "Schedule",
  "Coût": "Cost",
  "Qualité": "Quality",
  "Risque": "Risk",
  "Gain": "Gain",
  "Mesure": "Measure",
  "Table utilisée sans validation, risque pour l’opérateur.": "Table used without validation, risk for the operator.",
  "Mise en service maîtrisée.": "Controlled commissioning.",
  "0 table en service sans PV.": "0 table in service without an acceptance record.",
  "Jusqu’à ½ journée perdue par blocage d’accès.": "Up to half a day lost per access blockage.",
  "Cible 40–50 tables / semaine tenue.": "40–50 tables / week target met.",
  "Cadence hebdomadaire.": "Weekly pace.",
  "Rework, heures perdues, effectifs non maîtrisés.": "Rework, lost hours, uncontrolled headcount.",
  "Démontage intérim moins coûteux que le montage.": "Temporary dismantling cheaper than assembly.",
  "0 rework.": "0 rework.",
  "Câblage non conforme, tables endommagées, litiges.": "Non-compliant cabling, damaged tables, disputes.",
  "Standard unique ETZ2 Metz, PV signé.": "Single ETZ2 Metz standard, signed acceptance record.",
  "100 % conformité ETZ2.": "100% ETZ2 compliance.",
  "Décision attendue": "Decision expected",
  "Ce qui est demandé aujourd’hui": "What is asked today",
  "Approuver six décisions": "Approve six decisions",
  "Badges nominatifs, contacts Ops / Safety / IT, ETZ2 Metz comme référence unique, double validation, stratégie d’équipe, revue hebdomadaire avec CR sous 24 h.": "Named badges, Ops / Safety / IT contacts, ETZ2 Metz as the single reference, dual validation, team strategy, weekly review with minutes within 24 h.",
  "Arbitrer cinq points de stratégie d’équipe": "Arbitrate five team strategy points",
  "Déclencheur d’appel des intérimaires, nombre, répartition avant leur arrivée, critère de bascule, coût cible.": "When to call in temporary staff, how many, split before their arrival, switch criterion, target cost.",
  "Figer les points ouverts avant signature": "Freeze open points before signature",
  "Distance rampe-table (2 ou 5 cm), terminologie, noms officiels, dates de déploiement et coût cible.": "Ramp-to-table distance (2 or 5 cm), terminology, official names, deployment dates and target cost.",
  "Quatre chiffres clés": "Four key figures",
  "tables par semaine, terminées et validées": "tables per week, completed and validated",
  "personnes Marchmont, Team Leader inclus, en binômes": "Marchmont people, Team Leader included, in pairs",
  "intérimaires dédiés au démontage, appelés au jalon": "temporary staff dedicated to dismantling, called at the milestone",
  "départements Amazon : Ops · Safety · IT": "Amazon departments: Ops · Safety · IT",
  "Neuf indicateurs de pilotage": "Nine tracking indicators",
  "Neuf indicateurs de pilotage : cible et suivi attendus": "Nine tracking indicators: expected target and tracking",
  "Indicateur": "Indicator",
  "Cible": "Target",
  "Suivi": "Tracking",
  "Cadence hebdomadaire": "Weekly pace",
  "40–50 / sem.": "40–50 / wk.",
  "Tables utilisées sans validation": "Tables used without validation",
  "Critique": "Critical",
  "Conformité câblage ETZ2": "ETZ2 cabling compliance",
  "Jalon 10–20 tables avant intérim": "10–20 tables milestone before temporary staff",
  "Avant appel": "Before the call",
  "Blocages d’accès": "Access blockages",
  "0 / jour": "0 / day",
  "Quotidien": "Daily",
  "Heures perdues": "Hours lost",
  "Présence revue hebdo": "Weekly review attendance",
  "Hebdo": "Weekly",
  "CR diffusé sous 24 h": "Minutes issued within 24 h",
  "Actions closes à temps": "Actions closed on time",
  "Continu": "Ongoing",
  "Passer à l’outil de travail": "Switch to the work tool",
  "Refondre le processus multi-acteurs ORY4 en": "Redesign the multi-actor ORY4 process into",
  "6 séquences décisionnelles": "6 decision sequences",
  "et 6 séquences de contexte": "and 6 context sequences",
  "Remplacer les tables de préparation par des tables élévatrices W400 réglables en hauteur. Elles sont plus confortables et plus sûres pour les opérateurs. Tout se joue avant le premier jour, pas après.": "Replace the preparation tables with automated lifting tables. They are more comfortable and safer for operators. Everything is decided before the first day, not after.",
  "Cadence cible": "Target pace",
  "Équipe Marchmont": "Marchmont team",
  "Renfort démontage": "Dismantling reinforcement",
  "intérimaires dédiés, appelés au jalon": "dedicated temporary staff, called at the milestone",
  "Votre décision": "Your decision",
  "Six décisions à approuver, cinq points à arbitrer avant le jour J.": "Six decisions to approve, five points to arbitrate before day one.",
  "Voir ce qui est demandé": "See what is asked",
  "Photo du site — WFI W400": "Site photo: WFI W400",
  "La table réelle": "The real table",
  "WFI W400 — plateau stratifié 1 600 × 600 × 24 mm, montée en hauteur, 400 kg de charge.": "WFI W400: laminated top 1,600 × 600 × 24 mm, height adjustable, 400 kg load.",
  "Le message en cinq lignes": "The message in five lines",
  "Remplacer les tables de préparation par des tables élévatrices W400 réglables en hauteur, plus sûres et plus confortables pour les opérateurs.": "Replace the preparation tables with automated lifting tables, safer and more comfortable for operators.",
  "Ce dispositif pose le cadre manquant : gouvernance nommée, accès préparé, standards visuels opposables, double validation.": "This setup provides the missing frame: named governance, prepared access, enforceable visual standards, dual validation.",
  "Il reste six décisions à approuver et cinq arbitrages de stratégie d’équipe avant le premier jour.": "Six decisions to approve and five team strategy arbitrations remain before the first day.",
  "La cible est tenable : 40 à 50 tables par semaine, zéro table en service sans PV signé.": "The target is achievable: 40 to 50 tables per week, zero table in service without a signed acceptance record.",
  "Principe directeur.": "Governing principle.",
  "Rien n’est exécuté sans prérequis définis en entrée ; rien n’est mis en service sans livrable formellement validé en sortie.": "Nothing is executed without prerequisites defined on entry; nothing is commissioned without a deliverable formally validated on exit.",
  "02 · Contexte": "02 · Context",
  "04 · Tension": "04 · Tension",
  "05 · Choix": "05 · Choice",
  "10 · Exécution": "10 · Execution",
  "11 · Transfert": "11 · Transfer",
  "La table installée dans l’atelier en fonctionnement.": "The table installed in the workshop in operation.",
  "Sécuriser les": "Secure the",
  "quatre enjeux": "four stakes",
  "et cadrer le périmètre": "and frame the scope",
  "La première mission a montré que le risque principal n’est pas technique : il est organisationnel.": "The first mission showed that the main risk is organizational, not technical.",
  "Quatre enjeux structurent tout le dispositif.": "Four stakes shape the whole setup.",
  "Équipement utilisé sans validation, risque opérateur": "Equipment used without validation, operator risk",
  "Conformité et mise en service maîtrisée": "Compliance and controlled commissioning",
  "0 table en service sans PV": "0 table in service without an acceptance record",
  "Jusqu’à une demi-journée perdue par blocage d’accès ; reprise des tables": "Up to half a day lost per access blockage, tables handled again",
  "Cible 40–50 tables / semaine atteignable": "40–50 tables / week target within reach",
  "Rework, heures perdues, effectifs ajoutés non maîtrisés": "Rework, lost hours, uncontrolled added headcount",
  "Intérim démontage moins coûteux que montage": "Temporary dismantling cheaper than assembly",
  "Standard ETZ2 Metz + PV signé": "ETZ2 Metz standard + signed acceptance record",
  "100 % conformité ETZ2": "100% ETZ2 compliance",
  "Périmètre du dispositif": "Scope of the setup",
  "Partie": "Party",
  "Rôle": "Role",
  "Engagement": "Commitment",
  "Client, propriétaire du site et des exigences": "Client, owner of the site and its requirements",
  "Site Manager décideur final, PM interface, Ops / Safety / IT": "Site Manager as final decision maker, PM as interface, Ops / Safety / IT",
  "Prestataire, démontage et montage": "Provider, dismantling and assembly",
  "8 personnes, Team Leader inclus, 7 opérateurs": "8 people, Team Leader included, 7 operators",
  "Team Leader": "Team Leader",
  "Pilote l’équipe, point de contact unique": "Leads the team, single point of contact",
  "Slack + talkie-walkie, autorité terrain": "Slack + walkie-talkie, field authority",
  "Intérimaires": "Temporary staff",
  "2 dédiés au démontage": "2 dedicated to dismantling",
  "Appelés au jalon de 10 à 20 tables": "Called in at the 10 to 20 tables milestone",
  "Cartographier les rôles,": "Map the roles,",
  "déclencheurs et relais": "triggers and relays",
  "en 3x8": "across 3 shifts",
  "Chaque acteur a un déclencheur, une action clé, un livrable et un destinataire. Cliquez une fiche pour voir le détail.": "Each actor has a trigger, a key action, a deliverable and a recipient. Click a card to see the detail.",
  "Quatorze frictions,": "Fourteen frictions,",
  "une seule cause": "one single cause",
  "Le travail technique n’était pas en cause. Le cadre manquait : personne n’avait défini qui décide, qui fournit, qui valide.": "The technical work was not at fault. The frame was missing: nobody had defined who decides, who supplies, who validates.",
  "frictions recensées": "frictions logged",
  "sur la première mission": "on the first mission",
  "journée perdue": "day lost",
  "par blocage d’accès": "per access blockage",
  "départements sans": "departments without",
  "interlocuteur nommé": "a named contact",
  "standard visuel": "visual standard",
  "opposable au départ": "enforceable at the start",
  "La friction, sa cause, la réponse apportée": "The friction, its cause, the response provided",
  "Ce que ça change.": "What changes.",
  "Les quatre enjeux ne sont pas traités séparément : une seule parade supprime plusieurs frictions. Le badge nominatif règle l’accès, les badges et une partie du planning. Le RACI signé règle les contacts, les responsabilités et les validations.": "The four stakes are not handled separately: one single remedy removes several frictions. The named badge fixes access, badges and part of the schedule. The signed RACI fixes contacts, responsibilities and validations.",
  "Les caisses et les panneaux réels, sortis du kit avant montage.": "The actual toolboxes and panels, taken out of the kit before assembly.",
  "Orchestrer les flux inter-départements en": "Orchestrate cross-department flows with",
  "swimlanes séquentielles": "sequential swimlanes",
  "Sept phases, quatre couloirs, des relais explicites, des portes Go/No-Go et des boucles de retour.": "Seven phases, four lanes, explicit relays, Go/No-Go gates and feedback loops.",
  "Le gris est une porte, le rouge pointillé une boucle de correction.": "Grey marks a gate, dotted red marks a correction loop.",
  "Verrouiller la gouvernance et signer le": "Lock governance and sign the",
  "contrat Entrée/Sortie": "Entry/Exit contract",
  "Le kick-off ne se termine pas sur un tour de table : il se termine sur un RACI signé et des contacts joignables.": "The kick-off does not end on a round-table: it ends on a signed RACI and reachable contacts.",
  "Ce que le kick-off doit produire": "What the kick-off must produce",
  "Tableau Entrée / Sortie — qui fournit quoi, qui approuve": "Entry / Exit table: who supplies what, who approves",
  "Point à figer.": "Point to freeze.",
  "La distance rampe-table n’est pas encore arbitrée (2 cm ou 5 cm). Tant qu’elle ne l’est pas, aucun binôme ne doit appliquer une valeur « au jugé » : le tableau est signé item par item.": "The ramp-to-table distance is not arbitrated yet (2 cm or 5 cm). Until it is, no pair may apply a rough value: the table is signed item by item.",
  "Coordonner les contributions des départements": "Coordinate department contributions",
  "avant J0": "before D0",
  "De J-7 à J0, chaque élément a un propriétaire et une échéance. Un seul manquant bloque le démarrage.": "From D-7 to D0, each item has an owner and a deadline. One missing item blocks the start.",
  "Kits ouverts : plateaux, joues, visserie — l’inventaire de complétude avant montage": "Open kits: tops, side panels, screws. The completeness inventory before assembly",
  "Ce que la photo montre.": "What the photo shows.",
  "Une caisse numérotée par binôme, aucun prêt entre binômes, contrôle quotidien signé. Ce n’est pas un décor : c’est la règle 2 appliquée telle qu’elle doit l’être sur site.": "One numbered toolbox per pair, no lending between pairs, signed daily check. This is not a prop: it is rule 2 applied the way it must be on site.",
  "Le routage sous la table, tel qu’il doit être reproduit par chaque binôme.": "The routing under the table, as every pair must reproduce it.",
  "Figer les standards visuels": "Freeze the visual standards",
  "sur site": "on site",
  "et gérer les boucles d’écart": "and handle the gap loops",
  "Un standard verbal n’est pas un standard.": "A verbal standard is not a standard.",
  "La photo validée par écrit fait foi ; toute modification est re-photographiée et re-validée avant application.": "The photo validated in writing is the reference; any change is re-photographed and re-validated before it is applied.",
  "Implantation réelle dans l’atelier ORY4": "Actual layout: line in front of docks 164 · 165 · 166",
  "Zone de montage et environnement réel : convoyeurs, racking, circulation": "Assembly zone and real environment: conveyors, racking, traffic",
  "Cab management — ORY4 Brétigny": "Cab management: ORY4 Bretigny",
  "Référence photo du site, avec Ops présent": "Site photo reference, with Ops present",
  "Vue d’ensemble, position du coffret": "Overview, cabinet position",
  "Dégagements et fixations": "Clearances and fastenings",
  "Interface table / cabinet": "Table / cabinet interface",
  "Confirmation écrite Ops annexée Phase 1": "Written Ops confirmation attached to Phase 1",
  "Prévaut sur toute description non imagée": "Prevails over any description without pictures",
  "Cable management — ETZ2 Metz": "Cable management: ETZ2 Metz",
  "Standard unique, critères vérifiables": "Single standard, verifiable criteria",
  "Routage, fixation, protection": "Routing, fastening, protection",
  "Rayon de courbure": "Bend radius",
  "Séparation puissance / signal": "Power / signal separation",
  "Étiquetage, zéro câble au sol": "Labeling, zero cable on the floor",
  "Propreté, approbation écrite IT + Ops": "Cleanliness, written IT + Ops approval",
  "Boucle d’écart": "Gap loop",
  "Signalé": "Reported",
  "avant": "before",
  "validation": "validation",
  "NO-GO": "NO-GO",
  "si écart non signalé": "if gap not reported",
  "Changement de configuration": "Configuration change",
  "Re-photo +": "Re-photo +",
  "re-validation écrite": "written re-validation",
  "si changement verbal": "if change is verbal",
  "Distribution": "Distribution",
  "Annexes remises": "Annexes handed out",
  "à chaque binôme": "to each pair",
  "avant démarrage": "before start",
  "si binôme non formé": "if pair not trained",
  "Référence 3D": "3D reference",
  "WFI W400 — table élévatrice réelle": "WFI W400: real lifting table",
  "W400 · 400-16060-01": "W400 · 400-16060-01",
  "Glisser pour tourner, molette pour zoomer, curseur pour éclater. Cliquer une pièce ouvre sa fiche.": "Drag to rotate, scroll to zoom, slider to explode. Click a part to open its sheet.",
  "Ouvrir en plein écran": "Open full screen",
  "Modèle WFI W400 (400-16060-01)": "WFI W400 model (400-16060-01)",
  ", assemblé depuis le fichier de modélisation du dossier et les photos du site. Ce n’est pas un H400 — ne pas confondre.": ", assembled from the folder model file and the site photos. This is not an H400; do not confuse them.",
  "Cotes contractuelles uniquement : plateau 1 600 × 600 × 24 mm, charge 400 kg, hauteur réglable, plage exacte à relever sur site.": "Contractual dimensions only: top 1,600 × 600 × 24 mm, 400 kg load, height 700–1,150 mm.",
  "W400 — vue de trois quarts, colonne et semelle": "W400: three-quarter view, column and base",
  "W400 — vue de face, au niveau des lignes": "W400: front view, at line level",
  "Arbitrer les": "Arbitrate the",
  "6 décisions structurelles": "6 structural decisions",
  "et la bascule intérim": "and the temporary staff switch",
  "Six décisions à approuver, et cinq points d’arbitrage sur la stratégie d’équipe. Rien ne démarre sans ces cases cochées.": "Six decisions to approve, and five arbitration points on team strategy. Nothing starts without these boxes ticked.",
  "Points à arbitrer — stratégie d’équipe": "Points to arbitrate: team strategy",
  "Point": "Point",
  "Options": "Options",
  "Attendu": "Expected",
  "Déclencheur d’appel des intérimaires": "Trigger to call temporary staff",
  "Dès 10 tables / dès 20 tables": "From 10 tables / from 20 tables",
  "À approuver": "To be approved",
  "Nombre d’intérimaires": "Number of temporary staff",
  "Répartition avant leur arrivée": "Split before their arrival",
  "4 montage / 4 démontage, puis 5/3": "4 assembly / 4 dismantling, then 5/3",
  "Critère de bascule": "Switch criterion",
  "Tables montées + espace de stockage": "Assembled tables + storage space",
  "Coût cible": "Target cost",
  "Intérim démontage < intérim montage": "Dismantling temporary staff < assembly temporary staff",
  "À confirmer": "To be confirmed",
  "Le jalon de bascule et la composition du personnel": "The switch milestone and the staffing mix",
  "La stratégie est une proposition du manager": "The strategy is the manager proposal",
  ", pas une règle imposée.": ", not an imposed rule.",
  "Elle est ajustable selon la configuration du site, la disponibilité des zones et la performance de l’équipe — mais elle doit être approuvée avant démarrage.": "It is adjustable to the site configuration, zone availability and team performance, but it must be approved before start.",
  "Cadencer la production, imposer la": "Set the production pace, impose",
  "double validation": "dual validation",
  "et piloter les KPI": "and track the KPIs",
  "Aucune table n’est validée sur parole.": "No table is validated on word alone.",
  "Deux étages obligatoires : la checklist interne signée, puis le PV Amazon signé sur ses trois volets.": "Two mandatory levels: the signed internal checklist, then the Amazon acceptance record signed on its three sections.",
  "Workflow bloquant": "Blocking workflow",
  "Étape 1 — Contrôle interne Marchmont": "Step 1: Marchmont internal check",
  "Binôme remplit la checklist · Manager contrôle et signe": "Pair fills in the checklist · Manager checks and signs",
  "si non conforme → correction immédiate, aucune demande": "if non-compliant → immediate correction, no request",
  "Étape 2 — Validation Amazon": "Step 2: Amazon validation",
  "PV Ops + Safety + IT, chacun son volet": "Ops + Safety + IT acceptance record, each its own section",
  "si un bloc manque → table « Non validé — Ne pas utiliser »": "if a block is missing → table \"Not validated. Do not use\"",
  "Ce que chaque table traverse avant d’être mise en service": "What every table goes through before commissioning",
  "Checklist de tests interne — Annexe 6": "Internal test checklist: Annex 6",
  "Simulateur de scénarios": "Scenario simulator",
  "Pilotage — KPI de suivi": "Tracking: KPI",
  "Heures perdues par cause — situation initiale et cible": "Hours lost by cause: initial situation and target",
  "Cadence cible et points de mesure": "Target pace and measurement points",
  "Revue hebdomadaire.": "Weekly review.",
  "Ops + Safety + IT + Manager, six points, compte rendu écrit sous 24 heures, plan d’actions daté et attribué.": "Ops + Safety + IT + Manager, six points, written minutes within 24 hours, dated and assigned action plan.",
  "Règle d’or.": "Golden rule.",
  "Tout blocage est remonté immédiatement, jamais en fin de journée. Slack et talkie-walkie sont outillés, pas décoratifs.": "Every blockage is escalated at once, never at the end of the day. Slack and walkie-talkie are tools, not decoration.",
  "Matrice RACI — 18 activités, un seul Accountable par ligne": "RACI matrix: 18 activities, one single Accountable per row",
  "Matrice d’interactions": "Interaction matrix",
  "Réceptionner les lignes, clôturer les registres et": "Receive the lines, close the registers and",
  "capitaliser le REX": "capitalize the lessons learned",
  "La clôture n’est pas un constat : c’est un transfert signé, avec des registres clos et un retour d’expérience réutilisable.": "Closure is not a report: it is a signed handover, with closed registers and reusable lessons learned.",
  "Checklist de passation finale": "Final handover checklist",
  "Ce qui est capitalisé": "What is capitalized",
  "Stratégie manager": "Manager strategy",
  "Le séquencement « monter d’abord, démonter ensuite » et son critère de bascule.": "The sequence \"assemble first, dismantle next\" and its switch criterion.",
  "Standard câblage": "Cabling standard",
  "ETZ2 Metz comme référence unique, avec son annexe photo et ses critères.": "ETZ2 Metz as the single reference, with its photo annex and criteria.",
  "Rituels de gouvernance": "Governance rituals",
  "Revue hebdo à six points et compte rendu sous 24 h.": "Six-point weekly review and minutes within 24 h.",
  "Registres": "Registers",
  "Badges rendus et clos, incidents journalisés, caisses inventoriées.": "Badges returned and closed, incidents logged, toolboxes inventoried.",
  "Engager le": "Commit the",
  "plan d’actions daté": "dated action plan",
  "et lever les réserves": "and clear the reservations",
  "Ce qui reste à décider, ce qui reste à figer, et où trouver les annexes utiles au terrain.": "What remains to decide, what remains to freeze, and where to find the annexes useful in the field.",
  "Points à figer avant signature": "Points to freeze before signature",
  "Règles de site non négociables": "Non-negotiable site rules",
  "Annexes dynamiques": "Dynamic annexes",
  "Glossaire": "Glossary",
  "FAQ opérationnelle": "Operational FAQ",
  "Amazon ORY4 — Brétigny × Marchmont · Décision & coopération · v1.0 (document de travail, en attente d’approbation)": "Amazon ORY4: Bretigny × Marchmont · Decision & cooperation · v1.0 (working document, awaiting approval)",
  "Revenir en haut": "Back to top",
  "Imprimer / PDF": "Print / PDF",
  "points contrôlés": "points checked",
  "checklist complète, contresignature manager requise": "checklist complete, manager countersignature required",
  "étapes de clôture": "closure steps",
  "prêt à clôturer": "ready to close",
  "Vue 3D désactivée sur cet appareil.": "3D view disabled on this device.",
  "Référence : WFI W400 — plateau 1 600 × 600 × 24 mm, 400 kg, hauteur réglable.": "Reference: WFI W400, top 1,600 × 600 × 24 mm, 400 kg, height 700–1,150 mm.",
  "La vue interactive est disponible sur écran large.": "The interactive view is available on a large screen.",
  "Le modèle 3D n’a pas pu être chargé.": "The 3D model could not be loaded.",
  "Le serveur doit être lancé en HTTP (pas en file://).": "The server must run over HTTP (not file://).",
  "Référence : WFI W400 — 1 600 × 600 × 24 mm, 400 kg.": "Reference: WFI W400, 1,600 × 600 × 24 mm, 400 kg.",
  "Vue 3D indisponible hors connexion.": "3D view unavailable offline.",
  "Rotation auto": "Auto rotate",
  "Rotation figée": "Rotation locked",
  "ORY4 Brétigny — Décision & coopération | Marchmont × Amazon": "ORY4 Bretigny: Decision & cooperation | Marchmont × Amazon",
  "O4": "O4",
  "ORY4 · Brétigny": "ORY4 · Bretigny",
  "Marchmont × Amazon — décision & coopération": "Marchmont × Amazon: decision & cooperation",
  "Présentation": "Presentation",
  "Outil de travail": "Work tool",
  "FR": "FR",
  "EN": "EN",
  "FR sans photo": "FR no photo",
  "EN no photo": "EN no photo",
  "La mission": "The mission",
  "Amazon ORY4 · Brétigny": "Amazon ORY4 · Bretigny",
  "Remplacer les tables de préparation par des tables élévatrices": "Replace the preparation tables with lifting tables",
  "Quatre enjeux, quatre risques si on ne fait rien": "Four stakes, four risks if we do nothing",
  "0 h": "0 h",
  "24 h": "24 h",
  "0 rework": "0 rework",
  "S": "S",
  "P": "P",
  "C": "C",
  "Q": "Q",
  "Amazon": "Amazon",
  "Marchmont": "Marchmont",
  "personnes, Team Leader inclus, en binômes": "people, Team Leader included, in pairs",
  "Câblage non conforme, tables endommagées, litiges": "Non-compliant cabling, damaged tables, disputes",
  "Intérim démontage &lt; intérim montage": "Dismantling temporary staff &lt; assembly temporary staff",
  "ORY4 Brétigny — Décision & coopération": "ORY4 Bretigny: Decision & cooperation",
  "×": "×"
},
    hint: {
  "Annexe ": "Annex ",
  "FAQ ": "FAQ ",
  "Décision ": "Decision ",
  "Réponse": "Response",
  "Prérequis en entrée": "Entry prerequisite",
  "Livrable attendu": "Expected deliverable",
  "Propriétaire": "Owner",
  "Approbateur": "Approver",
  "Déclencheur": "Trigger",
  "Livrable": "Deliverable",
  "Vers": "To",
  "activités": "activities",
  "Aucune activité pour ce rôle dans cette famille.": "No activity for this role in this family.",
  "Activité": "Activity",
  "Règle": "Rule"
},
    /* textes construits en dur dans app.js et charts.js (FR exact -> EN) */
    strings: {
    "hypoLabel": "Assumption — figures to confirm with the site",
    "Accès bloqué": "Access blocked",
    "Cause": "Cause",
    "Checklist signée": "Signed checklist",
    "Cible": "Target",
    "Contact indisponible": "Contact unavailable",
    "Déclencheur": "Trigger",
    "Mise en service": "Commissioning",
    "PV trois volets": "Three-section acceptance record",
    "Personnel": "Staffing",
    "Phase": "Phase",
    "Pièces manquantes": "Missing parts",
    "Première mission": "First mission",
    "Sortie d’atelier": "Assembled out of workshop",
    "Validation absente": "Missing validation",
    "Tests non faits": "Tests not done",
    "aucun": "none",
    "10 à 20 tables et zone disponible": "10 to 20 tables and zone available",
    "voir la": "see the",
    "checklist1": "12 control points",
    "Signature binôme puis contresignature manager obligatoire.": "Pair signature, then mandatory manager counter-signature.",
    "tables / sem.": "tables / wk",
    "tables / sem. —": "tables / wk —",
    "— critères vérifiables sur site :": "— criteria verifiable on site:",
    "tables / sem.": "tables / wk",
    "Tables par semaine": "Tables per week",
    "Statut": "Status",
    "Part des tables": "Share of tables",
    "Jalon": "Milestone",
    "Avant le jalon": "Before the milestone",
    "Après le jalon": "After the milestone",
    "8 Marchmont, montage": "8 Marchmont, assembly",
    "montage et démontage en parallèle": "assembly and dismantling in parallel",
    "revue hebdomadaire": "weekly review",
    "Stage": "Stage",
    "Ce qui se passe": "What happens",
    "Bascule intérim": "Temporary staff switch",
    "tables par semaine": "tables per week",
    "matin": "morning",
    "soir": "evening",
    "Équipe bloquée": "Team blocked",
    "Câblage non conforme": "Non-compliant cabling",
    "Fenêtre de décision": "Decision window",
    "les 2 intérimaires entrent": "the 2 temporary staff come in",
    "Équipe sur le montage": "Team on assembly",
    "Équipe sur le démontage": "Team on dismantling",
    "composition au jalon": "composition at the milestone",
    "double validation": "double validation",
    "heures perdues": "hours lost",
    "Voir les chiffres — composition au jalon": "See the figures: composition at the milestone",
    "Voir les chiffres — double validation": "See the figures: double validation",
    "Voir les chiffres — heures perdues": "See the figures: hours lost",
    "Voir les chiffres — cadence": "See the figures: cadence",
    "tables / sem.": "tables / week",
    "— cible de la note": "— note target",
    "— hypothèse": "— assumed",
    "— hypothèses": "— assumed",
    "cible de la note": "note target",
    "hypothèse": "assumed",
    "hypothèse à": "assumption ",
    "à confirmer.": "to be confirmed.",
    " àconfirmer.": " to be confirmed.",
    "àconfirmer.": "to be confirmed.",
    "Ordre de grandeur §2.5 de la note. Pas de mesure horodatée : hypothèse à": "Order of magnitude, section 2.5 of the note. No timestamped measurement: assumption",
    "Ordre de grandeur §2.5 de la note. Pas de mesure horodatée : hypothèse àconfirmer.": "Order of magnitude, section 2.5 of the note. No timestamped measurement: assumption to be confirmed.",
    "Ordre de grandeur §2.5 de la note. Pas demesure horodatée : hypothèse à confirmer.": "Order of magnitude, section 2.5 of the note. No timestamped measurement: assumption to be confirmed.",
    "Cible 40–50 : note. Les deux points dedémarrage sont des hypothèses.": "Target 40–50: from the note. Both starting points are assumptions.",
    "12 points de contrôle : voir la": "12 control points: see the",
    "confirmer.": "to be confirmed.",
    " Pas de mesure horodatée": " No timestamped measurement",
    "Pas de mesure horodatée": "No timestamped measurement",
    "de la note. Pas de mesure horodatée : hypothèse à confirmer.": "of the note. No timestamped measurement: assumption to be confirmed.",
    "mesure horodatée : hypothèse à confirmer.": "timestamped measurement: assumption to be confirmed.",
    "Cible 40–50 : note. Les deux points de": "Target 40–50: from the note. Both starting",
    "démarrage sont des hypothèses.": "points are assumptions.",
    "de démarrage sont des hypothèses.": "starting points are assumptions.",
    "de contrôle : voir la": "control points: see the",
    "de contrôle : voir la ": "control points: see the ",
    "12 points de contrôle : voir la ": "12 control points: see the ",
    "contresignature manager": "manager countersignature",
    "obligatoire.": "mandatory.",
    "manager obligatoire.": "manager mandatory.",
    "critères vérifiables sur site :": "criteria verifiable on site:",
    "Jalon : 10 à 20 tables montées → 2 intérimaires démontage. Répartition optionnelle 5/3. Bloc d’approbation Top Management à signer.": "Milestone: 10 to 20 tables assembled → 2 temporary dismantling staff. Optional 5/3 split. Top Management approval block to be signed.",
    "Voir les chiffres": "See the figures",
    "Toutes les tables livrées et validées": "All tables delivered and validated",
    "Badges rendus et registre clos": "Badges returned and register closed",
    "Caisses à outils inventoriées et rangées": "Toolboxes inventoried and stored",
    "Registre des incidents clos": "Incident register closed",
    "Bilan tri-départements tenu": "Three-department review held",
    "Standards photo et câblage capitalisés": "Photo and cabling standards captured",
    "Stratégie manager documentée": "Manager strategy documented",
    "REX diffusé": "Lessons learned shared",
    "points contrôlés": "control points checked",
    "checklist complète, contresignature manager requise": "checklist complete, manager countersignature required",
    "étapes de clôture": "closing steps",
    "prêt à clôturer": "ready to close",
    "Jalon atteint": "Milestone reached",
    "Étage": "Stage",
    "De J-7 à la réception signée": "From D-7 to the signed acceptance",
    "Rythme de croisière": "Steady state",
    "Deuxième semaine": "Second week",
    "Première semaine": "First week",
    "tables / sem. — hypothèse": "tables / week, assumed",
    "tables / sem. — cible de la note": "tables / week, note target",
    "cible de la note": "note target",
    "Cible 40–50 : note. Les deux points de démarrage sont des hypothèses.": "Target 40–50: from the note. Both starting points are assumptions.",
    "Ordre de grandeur §2.5 de la note. Pas de mesure horodatée : hypothèse à confirmer.": "Order of magnitude, section 2.5 of the note. No timestamped measurement: assumption to be confirmed.",
    " — critères vérifiables sur site :": ": criteria that can be verified on site:",
    "checklist interactive": "interactive checklist",
    "1 manager + 1 binôme. ": "1 manager + 1 pair. ",
    ": voir la": ": see the",
    " interactive checklist.": " interactive checklist.",
    "critères vérifiables sur site :": "criteria verifiable on site:",
    "critères vérifiables": "criteria verifiable",
    " sur site :": " on site:",
    "Le site": "The site",
    ". Signature binôme puis contresignature manager": ". Pair signature, then manager countersignature",
    ". Signature binôme puis contresignature manager obligatoire.": ". Pair signature, then mandatory manager countersignature.",
    "45 tables / sem. — cible de la note": "45 tables / week — note target",
    "Jalon : 10 à 20 tables montées → 2 intérimaires démontage.": "Milestone: 10 to 20 tables assembled → 2 dismantling temporary staff.",
    "Avancement vs cible 40–50 / semaine": "Progress against the 40–50 / week target",
    "Respect des standards ETZ2, cab, distances, hauteurs": "Compliance with ETZ2, cab, distance and height standards",
    "Satisfaction des parties": "Satisfaction of the parties",
    "hypothèse": "assumed",
    "tables / sem. — hypothèses": "tables / week, assumed",
    "tables / sem. — cible de la note.": "tables / week, note target",
    "Email obligatoire pour chaque personne. Modèle prêt à remplir.": "Email required for every person. Template ready to fill in.",
    "Procédure perte/remplacement et visiteurs occasionnels à compléter avec Amazon.": "Loss/replacement procedure and occasional visitors to be completed with Amazon.",
    "accès / badge / pièce / validation / câblage": "access / badge / part / validation / cabling",
    "18 activités, un seul A par ligne.": "18 activities, a single A per row.",
    "14 items, propriétaire et approbateur pour chacun.": "14 items, owner and approver for each.",
    "ETZ2 Metz — critères vérifiables sur site :": "ETZ2 Metz — criteria verifiable on site:",
    "Voir la": "See the",
    "matrice RACI dynamique": "dynamic RACI matrix",
    "— 18 activités, un seul A par ligne.": "— 18 activities, one A per row.",
    "Voir le": "See the",
    "tableau Entrée/Sortie": "Entry/Output table",
    "— 14 items, propriétaire et appprimeur pour chacun.": "— 14 items, owner and approver for each.",
    "14 items, propriétaire et appprimeur pour chacun.": "14 items, owner and approver for each.",
    "— 14 items, propriétaire et approbateur pour chacun.": "— 14 items, owner and approver for each.",
    "<b>Cab management ORY4</b> : ": "<b>Cab management ORY4</b>: ",
    "jeu de photos de référence à joindre, confirmé par écrit par Ops.": "set of reference photos to be attached, confirmed in writing by Ops.",
    "Signature binôme puis contresignature manager obligatoire.": "Pair signature, then mandatory manager countersignature.",
    "PV par table ou par ligne. Aucune mise en service tant qu’un volet applicable manque.": "Acceptance record per table or per line. No commissioning while an applicable section is missing.",
    "Répartition optionnelle 5/3. Bloc d’approbation Top Management à signer.": "Split 5/3 optional. Top Management approval block to be signed.",
    "Points bloquants": "Blocking points",
    "Décisions et arbitrages": "Decisions and arbitrations",
    "Plan d’actions daté et attribué": "Dated and assigned action plan",
    "CR écrit diffusé sous 24 h.": "Written minutes circulated within 24 h.",
    "Registre alimenté en continu, exploité en REX.": "Register updated continuously, used in the lessons learned.",
    "à nommer": "to be named",
    "WE / fériés": "weekend / public holidays",
    "matin · soir · WE": "morning · evening · weekend",
    "remis / perdu / remplacé": "issued / lost / replaced",
    "ouvert / clos": "open / closed",
    "Département": "Department",
    "Titulaire": "Holder",
    "Créneau": "Slot",
    "N° badge": "Badge no.",
    "Remise": "Issue",
    "Retour": "Return",
    "Volet": "Section",
    "Signataire Accountable": "Accountable signatory",
    "Date / heure": "Date / time",
    "Binôme": "Pair",
    "Caisse": "Toolbox",
    "Contrôle matin": "Morning check",
    "Contrôle soir": "Evening check",
    "Anomalie": "Anomaly",
    "Montée par un binôme": "Assembled by a pair",
    "Contrôlée et signée": "Checked and signed",
    "Trois signatures": "Three signatures",
    "Aucune autre entrée": "No other entry",
    "Aucun chemin ne contourne ces étages. Source : note de cadrage, phase 4 et règle 4.": "No path bypasses these stages. Source: framing note, phase 4 and rule 4.",
    "tables montées": "tables assembled"
  }
  }
};
