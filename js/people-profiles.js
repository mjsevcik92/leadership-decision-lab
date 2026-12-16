"use strict";
/* =========================================
   PEOPLE PROFILES for the "Meet the OSJA" landing page
   Source: 75th GDP Seminar Orientation (Leaders). Nothing here goes
   beyond what the orientation states. Where the orientation lists
   only a name and position, the bio stays one line.

   Keyed by the same short id used in js/world-data.js.
   grade   = pay grade and years of service, only where the orientation gives them
   bio     = the profile shown on the card
   storyline = key of the ongoing situation the orientation names this person in

   PORTRAITS: save each picture as portraits/<id>.jpg (for example
   portraits/hart.jpg). A .png with the same name also works.
   See portraits/FILE-NAMES.txt for the full list.
   ========================================= */

const peopleProfiles = {
  hart: { grade: "O-6 · 23 years", storyline: null,
    bio: "Strategic, candid and decisive, with strong command credibility. Expects field-grade officers to operate independently. Can communicate intent too briefly and can be impatient with inefficiency." },
  bell: { grade: "O-5 · 18 years", storyline: null,
    bio: "Organized, empathetic and committed to developing leaders. Often becomes the catch-all for problems and may step in too early rather than letting section chiefs learn through responsibility." },
  carter: { grade: "24 years", storyline: null,
    bio: "Direct, pragmatic and standards-focused. A strong advocate for enlisted development and accountability. Her blunt style can intimidate some subordinates." },
  ruiz: { grade: "17 years", storyline: null,
    bio: "A highly competent systems thinker who manages administrative processes and continuity. Frequently solves problems before others see them, but risks becoming indispensable and taking on responsibilities that belong to others." },

  park: { grade: "O-4", storyline: "park-perfectionism",
    bio: "An excellent substantive attorney, analytical and dependable. Her developmental challenge is moving from expert practitioner to leader: she often rewrites junior attorneys’ work rather than coaching them through it." },
  cho: { storyline: null,
    bio: "Hardworking and thoughtful. Wants to become a BJA, but can be overly cautious and seeks confirmation before acting in ambiguous situations." },
  thompson: { storyline: null,
    bio: "Confident, personable and strong with senior clients. Moves quickly and occasionally misses details; detailed supervision can feel to her like a lack of trust." },
  brooks: { storyline: null,
    bio: "Only weeks removed from initial training. Motivated and intelligent, but still learning Army culture, staff processes and when to ask for help. He worries about appearing inexperienced." },

  ellis: { grade: "O-4", storyline: "ellis-transition",
    bio: "A new major straight out of the Graduate Course, in a first field-grade leadership assignment. Energetic, reflective and eager to apply leadership concepts, but still learning to balance technical responsibility, delegation, credibility and section leadership." },
  wallace: { grade: "E-7", storyline: "wallace-development",
    bio: "Hardworking, mission-focused and highly committed to the Army and the paralegal profession. Describes himself as an “old school NCO” who values discipline, accountability, direct communication and high standards, and can be confrontational when frustrated. Recently moved from a brigade NCOIC position after several paralegals said his leadership created a counterproductive climate; his work ethic and technical competence were not questioned. He believes some of the criticism was exaggerated. This assignment is a chance to rebuild trust while keeping the standards that make him effective." },
  kim: { storyline: null, bio: "An experienced informal leader among the trial counsel." },
  davis: { storyline: null, bio: "A confident litigator, sometimes dismissive." },
  martinez: { storyline: null, bio: "Methodical and strong with witnesses; less comfortable in aggressive exchanges." },
  foster: { storyline: null, bio: "Charismatic and responsive, sometimes too quick." },
  patel: { storyline: null, bio: "Quiet and technically talented." },
  reed: { storyline: null, bio: "Eager for responsibility; sometimes overestimates readiness." },

  whitaker: { grade: "O-4", storyline: "bct1-success",
    bio: "The most experienced BJA in the division. Confident, calm, independent and trusted by the brigade commander. Her success often results in additional requirements being placed on her team." },
  hayes: { grade: "E-7", storyline: null, bio: "NCOIC of the 1st Brigade Combat Team legal team." },
  lewis: { storyline: null, bio: "Deputy BJA and administrative law attorney for the 1st Brigade Combat Team." },
  johnson: { storyline: null, bio: "Paralegal on the 1st Brigade Combat Team legal team." },
  nguyen: { storyline: null, bio: "Paralegal on the 1st Brigade Combat Team legal team." },
  morgan: { storyline: null, bio: "Paralegal on the 1st Brigade Combat Team legal team." },
  grant: { storyline: null, bio: "Paralegal on the 1st Brigade Combat Team legal team." },
  hill: { storyline: null, bio: "Paralegal on the 1st Brigade Combat Team legal team." },

  nolan: { grade: "O-4", storyline: "bct2-friction",
    bio: "An experienced attorney and relatively new BJA. Strong with commanders and decisive on legal issues, but tends to solve problems personally rather than lead through his team." },
  simmons: { grade: "E-6", storyline: "bct2-friction",
    bio: "NCOIC of the 2d Brigade Combat Team legal team. Simmons and MAJ Nolan are both capable, but have different expectations about communication, delegation, priorities and the NCOIC’s role." },
  bennett: { storyline: null, bio: "Deputy BJA and administrative law attorney for the 2d Brigade Combat Team." },
  torres: { storyline: null, bio: "Paralegal on the 2d Brigade Combat Team legal team." },
  green: { storyline: null, bio: "Paralegal on the 2d Brigade Combat Team legal team." },
  price: { storyline: null, bio: "Paralegal on the 2d Brigade Combat Team legal team." },
  clark: { storyline: null, bio: "Paralegal on the 2d Brigade Combat Team legal team." },
  robinson: { storyline: null, bio: "Paralegal on the 2d Brigade Combat Team legal team." },

  chen: { grade: "O-4", storyline: "bct3-trust",
    bio: "A newly promoted major and first-time BJA who inherited a team fatigued by repeated leadership turnover. Intelligent and self-aware, but sometimes hesitant to reveal uncertainty while establishing credibility." },
  mckenzie: { grade: "E-6", storyline: null, bio: "NCOIC of the 3d Brigade Combat Team legal team." },
  harris: { storyline: null, bio: "Deputy BJA and administrative law attorney for the 3d Brigade Combat Team." },
  cole: { storyline: null, bio: "Paralegal on the 3d Brigade Combat Team legal team." },
  dawson: { storyline: null, bio: "Paralegal on the 3d Brigade Combat Team legal team." },
  flores: { storyline: null, bio: "Paralegal on the 3d Brigade Combat Team legal team." },
  lee: { storyline: null, bio: "Paralegal on the 3d Brigade Combat Team legal team." },
  evans: { storyline: null, bio: "Paralegal on the 3d Brigade Combat Team legal team." }
};

/* =========================================
   ORG LAYOUT for the "Meet the OSJA" page
   Follows the orientation's own headings: the Division OSJA Foundation,
   the Administrative Law Office and the Military Justice Office at
   division, then the three Brigade Legal Teams.
   Each row is shown left to right; move an id to rearrange the page.
   ========================================= */

const orgLayout = [
  { band: "Division Headquarters", sections: [
    { name: "Division OSJA Foundation", wide: true, rows: [
      { label: "Staff Judge Advocate", ids: ["hart"] },
      { label: "Deputy, senior enlisted advisor and legal administrator", ids: ["bell", "carter", "ruiz"] }
    ]},
    { name: "Administrative Law Office", rows: [
      { label: "Chief", ids: ["park"] },
      { label: "Administrative law attorneys", ids: ["cho", "thompson", "brooks"] }
    ]},
    { name: "Military Justice Office", rows: [
      { label: "Chief and operations NCO", ids: ["ellis", "wallace"] },
      { label: "Trial counsel", ids: ["kim", "davis", "martinez", "foster", "patel", "reed"] }
    ]}
  ]},
  { band: "Brigade Legal Teams", sections: [
    { name: "1st Brigade Combat Team", rows: [
      { label: "BJA and NCOIC", ids: ["whitaker", "hayes"] },
      { label: "Deputy BJA / ADLAW", ids: ["lewis"] },
      { label: "Paralegals", ids: ["johnson", "nguyen", "morgan", "grant", "hill"] }
    ]},
    { name: "2d Brigade Combat Team", rows: [
      { label: "BJA and NCOIC", ids: ["nolan", "simmons"] },
      { label: "Deputy BJA / ADLAW", ids: ["bennett"] },
      { label: "Paralegals", ids: ["torres", "green", "price", "clark", "robinson"] }
    ]},
    { name: "3d Brigade Combat Team", rows: [
      { label: "BJA and NCOIC", ids: ["chen", "mckenzie"] },
      { label: "Deputy BJA / ADLAW", ids: ["harris"] },
      { label: "Paralegals", ids: ["cole", "dawson", "flores", "lee", "evans"] }
    ]}
  ]}
];
