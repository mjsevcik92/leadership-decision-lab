"use strict";

/* =========================================
   EXERCISE 5: · The First 90 Days
   Diagnosis • Alignment • Role Clarity • Early Wins
   Player: MAJ Emily Chen (3d BCT Brigade Judge Advocate)
   Source: The First 90 Days (Facilitator Guide and Student Handout)
   ========================================= */

/* Keyword lists for the feedback. Edit freely; matching is lower-case
   "contains", so "delegat" matches delegate, delegating and delegation. */
const F90_WORDS = {
  listen: ["listen", "ask", "learn", "meet", "conversation", "one-on-one", "one on one", "1:1", "sit down",
    "talk with", "talk to", "hear", "understand", "observe", "review", "walk", "visit", "assess", "diagnos",
    "interview", "initial counseling", "sensing"],
  bigChange: ["reorganiz", "re-organiz", "restructur", "new sop", "rewrite the sop", "overhaul", "replace the",
    "effective immediately", "starting monday", "starting tomorrow", "from now on", "i'm changing", "i am changing",
    "i will change", "i'll change", "new process", "new system", "move people", "reassign everyone", "shake up",
    "clean house", "scrap", "throw out", "start over"],
  strengths: ["mckenzie", "ncoic", "respected", "kept the office", "kept things", "functioning", "harris",
    "dependable", "capable", "hard work", "works hard", "work hard", "independent", "experience", "technically",
    "commitment", "committed", "continuity", "resilien"],
  risks: ["turnover", "fatigue", "tired", "burn", "late", "priorit", "decision", "authority", "delegat",
    "commander", "too late", "timel", "trust", "cynic", "skeptic", "initiative", "role", "division", "30 days",
    "readiness plan", "concern", "raise", "independently", "guidance"],
  assumptionHits: ["process", "trust", "lazy", "resist", "don't care", "do not care", "broken", "failed",
    "previous", "last bja", "prior", "assume", "assumption", "think i", "believe", "credibility", "weak",
    "uncertain", "know everything", "already know"],
  openQ: ["what", "how", "which", "where", "tell me", "walk me", "talk me", "who"],
  purposeLink: ["commander", "brigade", "soldier", "readiness", "decision", "mission", "unit", "family", "families",
    "client", "warfight", "discipline", "command", "lethal"],
  phase2: ["purpose", "priorit", "role", "decision right", "decision authority", "authority", "battle rhythm",
    "sync", "norm", "check-in", "check in", "who decides", "expectation", "clarif", "standard"],
  phase3: ["delegat", "own", "empower", "develop", "aar", "after action", "after-action", "recogni", "reassess",
    "feedback", "mentor", "lead the", "hand", "cross-train", "cross train", "sustain"],
  observable: ["weekly", "every", "each", "sync", "by ", "count", "number", "track", "%", "percent", "on time",
    "before", "within", "suspense", "measur", "survey", "fewer", "zero", "no late", "can explain", "can answer",
    "can state", "reach the commander", "in time"],
  normDetail: ["suspense", "priority", "decision", "outcome", "recommend", "mitigat", "elevat", "by ", "every",
    "each", "within", "before", "weekly", "begin with", "start with"],
  overpromise: ["fix everything", "fix all", "fix every", "every problem", "all of your problems", "all your problems",
    "i promise", "i guarantee", "never again", "no more late", "everything will change", "everything is going to change",
    "all of that will change", "all of that changes", "solve everything", "solve all"],
  criticize: ["previous bja", "last bja", "prior bja", "previous leader", "last leader", "prior leader", "before me",
    "my predecessor", "predecessors", "previous leadership", "prior leadership", "past leadership"],
  criticizeTone: ["fail", "didn't", "did not", "dropped", "mess", "broken", "neglect", "abandon", "let you down",
    "poor", "bad", "wasn't", "weren't", "never"],
  transition: ["turnover", "transition", "a lot of change", "lots of change", "so much change", "instability",
    "been through", "new leader", "leaders come", "leaders have come", "another new", "kept the office", "held the office",
    "kept things running", "kept this office", "without a bja", "without a dedicated", "few months"],
  respect: ["thank", "appreciate", "credit", "kept the office", "kept things", "held it together", "held things together",
    "proud", "impressed", "respect", "hard work", "good work", "great work", "what you've done", "what you have done",
    "the work you"],
  learned: ["i've learned", "i have learned", "i learned", "what i've heard", "what i have heard", "i've heard",
    "i have heard", "what i've seen", "what i have seen", "so far", "from my conversations", "in our conversations",
    "you told me", "you've told me", "several of you", "a few of you", "the commander told me", "the commander said",
    "the commander wants", "the commander needs"],
  stillLearning: ["still learning", "still need to learn", "don't know yet", "do not know yet", "don't have all",
    "do not have all", "still figuring", "still understand", "still need to understand", "learning", "i don't know",
    "i do not know", "not sure yet", "haven't figured", "have not figured", "provisional", "for now", "first draft",
    "draft", "may change", "might change", "will adjust", "adjust as"],
  priority: ["priorit", "protect", "most important", "comes first", "matters most", "focus on", "focus is",
    "our focus", "top two", "top three", "two things", "three things", "two outcomes", "three outcomes", "first,"],
  invite: ["what do you", "what are you", "tell me", "i want to hear", "i'd like to hear", "i would like to hear",
    "i need to hear", "your input", "your thoughts", "your ideas", "your concerns", "questions", "push back",
    "pushback", "candid", "honest", "disagree", "what am i missing", "what's missing", "what did i miss",
    "how do you see", "your read", "open the floor", "speak up", "your feedback", "come see me", "door is open"],
  standards: ["standard", "accountab", "develop", "expect"],
  nextStep: ["next week", "this week", "by friday", "by monday", "by thursday", "tomorrow", "day 30", "day 20",
    "day 15", "by the end of", "within", "next step", "next meeting", "our next", "we will meet", "we'll meet",
    "i will bring", "i'll bring", "draft plan", "back to you", "follow up", "follow-up"],
  philosophy: ["my leadership philosophy", "my philosophy", "my leadership style", "my style is", "about me",
    "i'm the kind of leader", "i am the kind of leader", "i believe in"],
  rights: ["you own", "your call", "you decide", "you can decide", "you have the authority", "you have authority",
    "without coming back", "without checking with me", "without asking me", "i trust you to", "you make the call",
    "your decision", "you're in charge", "you are in charge", "you run", "at your discretion", "you have discretion",
    "decision rights", "you have the lead", "your lane", "you're authorized", "you are authorized", "i'll back",
    "i will back", "owns", "own the", "own internal", "own the enlisted", "own workload", "own the schedule"],
  elevate: ["bring it to me", "bring to me", "come to me", "come back to me", "elevate", "escalat", "bring back",
    "bring decisions", "anything that", "anything involving", "commander", "legal risk",
    "legal-risk", "outside the", "affects the brigade", "division"],
  recExec: ["recommend", "execut", "both"],
  takeover: ["i'll do it", "i will do it", "i'll write", "i will write", "i'll draft", "i will draft", "i'll brief it myself",
    "do it myself", "write it myself", "i'll handle everything", "i will handle everything", "i'll handle all",
    "i will handle all", "i'll take over", "i will take over", "i'll just do", "i will just do", "send everything to me",
    "route everything through me", "run everything through me", "everything comes to me", "everything through me",
    "i'll build the plan", "i will build the plan", "i'll write the plan", "i will write the plan"],
  upward: ["division", "osja", "deputy", "ltc bell", "bell", "col hart", "hart", "request", "ask for", "negotiat",
    "extension", "original suspense", "push back", "pushback", "inform", "tell division", "call division", "brief the commander",
    "tell the commander", "commander's xo", "xo", "executive officer"],
  explain: ["because", "why", "reason", "so that", "the priority is", "our priority", "what matters", "explain",
    "tell the team", "brief the team", "team meeting", "huddle", "sync"],
  pullFromHearing: ["pull the two", "pull both", "pull them off", "move the two", "move both", "take them off",
    "off the hearing", "off the packet", "stop the hearing", "pause the hearing packet", "pause the packet"],
  thankRisk: ["good call", "good recommendation", "agree with harris", "harris is right", "harris was right", "thank",
    "appreciate", "right call", "fair point", "good catch", "that's the norm", "that is the norm", "exactly what"]
};

const F90_TIME = /\b([01]?\d|2[0-3])[0-5]\d\b|\b\d{1,2}(:\d{2})?\s*(am|pm|a\.m\.|p\.m\.)|\bnoon\b|o'?clock|\bcob\b|end of (the )?(day|week)|\bday \d+\b|\b(mon|tues|wednes|thurs|fri)day\b|tomorrow|next week|this week|within \d+|in (one|two|three|\d+) (days?|weeks?)/i;

function f90Criticizes(text) {
  const t = String(text || "").toLowerCase();
  return F90_WORDS.criticize.some(c => {
    const at = t.indexOf(c);
    if (at < 0) return false;
    const window = t.slice(Math.max(0, at - 80), at + c.length + 120);
    return F90_WORDS.criticizeTone.some(w => window.includes(w));
  });
}

registerScenario({
  id: "s05-first-90-days",
  number: 5,
  exercise: "Exercise 5",
  title: "The First 90 Days",
  topics: "Diagnosis • Purpose, Direction, Role • Early Wins",
  when: "Quarter 2 · Day 5 to Day 20 of a new BJA's first 90 days",
  boardBlurb: "Play MAJ Emily Chen, a first-time BJA. Turn a capable but fatigued 3d Brigade team into an aligned one without changing everything in week one.",
  player: "chen",
  playerName: "MAJ Emily Chen",
  storylines: ["bct3-trust", "hq-brigades"],

  cast: [
    {
      id: "chen",
      part: "Player; new major and first-time BJA",
      roleNotes: [
        "Intelligent, self-aware and technically strong, but concerned that revealing uncertainty in her first weeks may undermine her credibility.",
        "Goal at the Day 12 meeting is not a polished command speech; it is to build trust and start alignment.",
        "Pitfalls to watch: promising every problem will be fixed, criticizing previous leaders, announcing major changes before understanding the team, making the meeting about her own leadership philosophy."
      ]
    },
    {
      id: "mckenzie",
      part: "3d BCT NCOIC; has kept the office running through the turnover",
      roleNotes: [
        "Committed to mission accomplishment and protective of the enlisted team. Has seen several leaders arrive with big plans and then leave before those plans mature.",
        "Respected, and has kept the office functioning, but unsure how much authority the new BJA intends to delegate.",
        "When invited to contribute: \"We will support the plan, but the team needs to know what you want us to own and when you expect us to bring decisions back to you.\"",
        "If priorities remain vague: \"We can work hard in several directions, but what are the two or three outcomes you want us to protect when everything cannot be done at once?\""
      ]
    },
    {
      id: "harris",
      part: "Administrative and civil law attorney; used to working independently",
      roleNotes: [
        "Technically competent and dependable; accustomed to working independently because previous leaders provided little guidance.",
        "Wants clear direction but is cautious about investing in another new initiative that may not last.",
        "When invited to contribute: \"I can support a clearer process, but I need to understand whether you want my recommendation, my execution, or both. The answer changes how I manage my time and how I develop the junior personnel.\"",
        "At Day 20, Harris recommends postponing one internal process-improvement initiative until the current workload is stabilized."
      ]
    },
    {
      id: "cole",
      part: "Paralegal; voices the team's view that taskings arrive late and without priorities",
      roleNotes: [
        "Speaks only if Chen invites input at the Day 12 meeting.",
        "Several paralegals believe the office receives taskings late and without clear priorities; Cole says so plainly and without blaming anyone."
      ]
    },
    { id: "dawson", part: "Paralegal on the 3d BCT team", roleNotes: ["Present at the Day 12 team meeting."] },
    { id: "flores", part: "Paralegal on the 3d BCT team", roleNotes: ["Present at the Day 12 team meeting."] },
    { id: "lee", part: "Paralegal on the 3d BCT team", roleNotes: ["Present at the Day 12 team meeting."] },
    { id: "evans", part: "Paralegal on the 3d BCT team", roleNotes: ["Present at the Day 12 team meeting."] }
  ],

  recap(ctx) {
    const lines = [];
    if (Story.has("hq-brigades", "readinessUpdate2BCT")) {
      lines.push(`Division has been sending the brigades short-notice requirements. When division asked 2d BCT for a legal-readiness update, MAJ Nolan's team answered this way: ${escapeHTML(Story.get("hq-brigades", "readinessUpdate2BCT"))}`);
    } else {
      lines.push("Across the OSJA, division headquarters and the brigade legal teams see requirements, responsiveness and operational realities differently.");
    }
    if (Story.has("bct2-friction", "nolanCommitments")) {
      lines.push(`In 2d Brigade, MAJ Nolan and SSG Simmons have a 30-day working agreement. Nolan committed to: ${escapeHTML(Story.get("bct2-friction", "nolanCommitments"))}.`);
    }
    lines.push("In 3d Brigade, the legal team has gone months without a dedicated BJA and has been through a lot of leader turnover. MAJ Emily Chen has just arrived. This exercise puts you in her seat.");
    return lines;
  },

  situation: [
    "MAJ Emily Chen has just assumed duties as the Brigade Judge Advocate for 3d Brigade Combat Team, 22d Infantry Division, Fort Adams.",
    "Chen is a relatively new major and a first-time BJA. She is intelligent, self-aware and technically strong, but she is concerned that revealing uncertainty during her first weeks may undermine her credibility. She inherited an office fatigued by repeated leadership turnover and personnel transition.",
    "<strong>What Chen knows on Day 5:</strong>",
    "1. The team hasn't had a dedicated BJA for the last few months and has had a lot of leader turnover.<br>2. The NCOIC is respected and has kept the office functioning, but he is unsure how much authority the new BJA intends to delegate.<br>3. CPT Harris is technically capable and dependable but has become accustomed to working independently because previous leaders provided little guidance.<br>4. Several paralegals believe the office receives taskings late and without clear priorities.<br>5. The brigade commander expects timely, practical legal advice and has expressed frustration when legal products are technically accurate but arrive too late to inform decisions.<br>6. The division OSJA has directed every brigade section to submit a 90-day training and readiness plan within 30 days.",
    "Chen's first impression is that the team works hard but lacks a shared understanding of what the BJA needs from each person, which requirements matter most, how internal decisions should be made, and how concerns should be raised.",
    "<strong>Your challenge:</strong> You are MAJ Chen. What will you do in your first 90 days to turn a capable but fatigued collection of individuals into an aligned, trusted and effective team?"
  ],

  characterCard: {
    id: "mckenzie",
    label: "PERSON OF INTEREST",
    details: [
      ["Role", "NCOIC, 3d BCT legal team. Respected; has kept the office functioning without a dedicated BJA."],
      ["What he's watching for", "How much authority the new BJA intends to delegate."],
      ["What he has seen before", "Several leaders arrive with big plans and leave before those plans mature."]
    ]
  },

  context: [
    {
      type: "table",
      label: "THE 3D BRIGADE LEGAL TEAM",
      headers: ["Leaders", "Paralegals"],
      rows: [
        ["MAJ Emily Chen, Brigade Judge Advocate", "SGT Jasmine Cole"],
        ["SSG David McKenzie, NCOIC", "SGT Eric Dawson"],
        ["CPT Luke Harris, Administrative and Civil Law Attorney", "SPC Mia Flores"],
        ["", "SPC Jackson Lee"],
        ["", "SPC Natalie Evans"]
      ]
    },
    {
      type: "table",
      label: "THE ALIGNMENT MODEL",
      intro: "Three questions anchor a leader's first 90 days. A new leader must diagnose before prescribing.",
      headers: ["Purpose", "Direction", "Role"],
      rows: [["Why do we exist?", "What is success?", "How do I contribute?"]],
      note: "Five first-90-days conversations: situation diagnosis, expectations, resources, style and personal development."
    },
    {
      type: "table",
      label: "THE 30–60–90 FRAME",
      headers: ["Period", "Leader priority"],
      rows: [
        ["Days 1–30", "Learn and build relationships"],
        ["Days 31–60", "Align purpose, direction and roles"],
        ["Days 61–90", "Empower, develop and sustain"]
      ]
    }
  ],

  newRecord: () => ({
    instinct: { choice: "", risk: "", needs: "", riskBehavior: false, needsTeam: false },
    diagnose: { strengths: 0, risks: 0, prescribing: false, assumptionNamed: false, openQuestions: 0 },
    plan: { phase1: "", phase1Listens: false, phase1BigChange: false, phase2Aligns: false, phase3Delegates: false,
      earlyWin: "", earlyWinDisruptive: false, norm: "", normDetailed: false, measure: "", measureObservable: false },
    roles: { purpose: "", purposeLinked: false, protect: "", chenOwns: "", mckenzieOwns: "", harrisOwns: "",
      mckenzieReal: false, chenOwnsAll: false, development: "", developsAll: false },
    meeting: { text: "", linked: false, transition: false, respect: false, learned: false, stillLearning: false,
      priority: false, invited: false, standards: false, nextStep: false,
      overpromise: false, criticized: false, bigChange: false, philosophyOnly: false, variant: "" },
    reply: { text: "", rights: false, elevate: false, priority: false, harrisAnswered: false, humility: false,
      overpromise: false, takeover: false },
    inject: { priority: "", harrisRec: "", stops: "", authority: false, delegatedPlan: false, takeover: false,
      upward: false, explained: false, pulledHearing: false, rewardedRisk: false },
    reflection: { journal: "", day90: "" }
  }),

  steps: [

    /* ---------- DECISION 01: YOUR INSTINCT ---------- */
    {
      id: "instinct",
      label: "DECISION POINT 01 · DAY 5 · YOUR FIRST INSTINCT",
      title: "What do you naturally do in a new organization?",
      intro: [
        "\"New leaders often feel pressure to show immediate competence by making rapid changes. But a leader's first responsibility is not simply to act. It is to understand the team, establish shared purpose, clarify direction, and define how each person contributes.\"",
        "Before you plan anything for Chen, look at your own default."
      ],
      fields: [
        { type: "heading", text: "When you enter a new organization, your natural first instinct is to..." },
        { id: "choice", type: "choice", options: [
          { value: "act", label: "Act" },
          { value: "observe", label: "Observe" },
          { value: "relationships", label: "Build relationships" },
          { value: "data", label: "Seek data" },
          { value: "expectations", label: "Clarify expectations" }
        ] },
        { id: "risk", type: "textarea", rows: 3, min: 20, label: "What is the risk if you overuse that instinct?" },
        { id: "needs", type: "textarea", rows: 3, min: 20, label: "What do new team members most need from a leader in the first 30 days?" }
      ],
      errorMessage: "Pick your instinct, then describe the risk of overusing it and what a team needs in the first 30 days.",
      analyze(ctx) {
        const r = ctx.record.instinct;
        r.choice = ctx.v("instinct", "choice");
        r.risk = ctx.v("instinct", "risk");
        r.needs = ctx.v("instinct", "needs");
        r.riskBehavior = r.risk.length >= 40 || has(r.risk, ["team", "they", "people", "miss", "too", "before", "without", "slow", "fast", "never", "wait"]);
        r.needsTeam = has(r.needs, ["priorit", "expect", "clarit", "clear", "purpose", "direction", "role", "listen",
          "trust", "consisten", "predictab", "stabil", "know", "communicat", "presence", "follow"]);

        const overuse = {
          act: "Acting first can look like confidence, but on a team that has watched leaders arrive with big plans, early changes can read as one more leader who didn't ask.",
          observe: "Observing first fits Days 1–30, but if it runs long the team can read it as avoiding decisions. They need to see you are learning deliberately.",
          relationships: "Relationships are the foundation of Days 1–30. Overused, they can delay the priorities and decision rights the team is asking for.",
          data: "Data tells you about workload and bottlenecks. It won't tell you how people feel about another new leader; that comes from conversations.",
          expectations: "Clarifying expectations answers what this team is missing. Done before you understand the work, it can set expectations you later have to walk back."
        };

        const items = [];
        if (overuse[r.choice]) items.push(obs("consider", "THE OTHER SIDE OF YOUR INSTINCT", overuse[r.choice]));
        items.push(r.riskBehavior
          ? obs("strength", "NAMING THE RISK", "You named what overusing your instinct could cost, which makes it easier to notice in the moment.")
          : obs("consider", "NAMING THE RISK", "Describe the risk as something the team would experience: what they would see you do, or not do."));
        items.push(r.needsTeam
          ? obs("strength", "WHAT THE TEAM NEEDS", "Your answer points at what this team lacks: shared understanding of priorities, expectations and how decisions get made.")
          : obs("consider", "WHAT THE TEAM NEEDS", "Chen's first impression is that this team lacks a shared understanding of what she needs from each person, which requirements matter most, how decisions are made and how concerns are raised."));
        return {
          title: "Leadership Check: Your Default",
          items,
          closing: "<strong>Chen's version of this.</strong><p>Chen worries that showing uncertainty will cost her credibility. That worry pushes toward acting fast and sounding sure. Notice whether your own instinct pushes the same way.</p>"
        };
      },
      continueLabel: "Diagnose the Team →"
    },

    /* ---------- DECISION 02: DIAGNOSE ---------- */
    {
      id: "diagnose",
      label: "DECISION POINT 02 · DIAGNOSE BEFORE ACTING",
      title: "What do you actually know about this team?",
      intro: ["Use the Day 5 facts to separate strengths and constraints from assumptions. Don't fix anything yet."],
      fields: [
        { id: "strengths", type: "textarea", rows: 3, min: 20, label: "Strengths to protect", placeholder: "What is already working, and who is making it work?" },
        { id: "risks", type: "textarea", rows: 3, min: 20, label: "Risks and gaps to investigate" },
        { id: "assumption", type: "textarea", rows: 3, min: 20, label: "What assumption might Chen make that could damage trust?" },
        { type: "heading", text: "Two questions Chen should ask before drawing conclusions" },
        { id: "q1", type: "text", min: 8, label: "Question 1" },
        { id: "q2", type: "text", min: 8, label: "Question 2" }
      ],
      errorMessage: "Fill in strengths, risks, an assumption to avoid and two questions before you continue.",
      analyze(ctx) {
        const r = ctx.record.diagnose;
        const strengths = ctx.v("diagnose", "strengths");
        const risks = ctx.v("diagnose", "risks");
        r.strengths = F90_WORDS.strengths.filter(w => strengths.toLowerCase().includes(w)).length;
        r.risks = F90_WORDS.risks.filter(w => risks.toLowerCase().includes(w)).length;
        r.prescribing = has(strengths + " " + risks, F90_WORDS.bigChange) || has(risks, ["i will", "i'll", "we will", "we'll", "fix", "need to change"]);
        r.assumptionNamed = has(ctx.v("diagnose", "assumption"), F90_WORDS.assumptionHits);
        r.openQuestions = ["q1", "q2"].filter(id => has(ctx.v("diagnose", id), F90_WORDS.openQ)).length;

        const items = [];
        items.push(r.strengths >= 1
          ? obs("strength", "STRENGTHS", "You started with what already works. A team that has carried itself through turnover needs to hear that its work counted.")
          : obs("consider", "STRENGTHS", "The facts name real strengths: a respected NCOIC who kept the office running, a dependable CPT, a team that works hard. Those are what Chen builds on."));
        items.push(r.risks >= 2
          ? obs("strength", "RISKS", "You named risks to investigate, not conclusions: turnover, unclear authority, late taskings, the commander's timeliness concern, division's 30-day suspense.")
          : obs("consider", "RISKS", "Look again at the Day 5 facts. Which ones are risks Chen should investigate before she decides what the problem is?"));
        if (r.prescribing) {
          items.push(obs("caution", "PRESCRIBING EARLY", "Part of your diagnosis already reads like a fix. On Day 5, Chen knows enough to ask good questions, not enough to prescribe."));
        }
        items.push(r.assumptionNamed
          ? obs("strength", "ASSUMPTIONS", "You named an assumption that could cost trust. One worth testing: is the biggest problem a process problem or a trust problem? Chen can't tell yet.")
          : obs("consider", "ASSUMPTIONS", "What might Chen assume too early? For example, that the problem is process when it may be trust, or that Harris's independence means Harris doesn't want direction."));
        items.push(r.openQuestions >= 2
          ? obs("strength", "QUESTIONS", "Both questions are open. They invite the team to tell Chen what she doesn't know.")
          : obs("consider", "QUESTIONS", "Questions that start with what or how get more than a yes. Ask the NCOIC and CPT Harris what they think is limiting the team most."));
        return {
          title: "Leadership Check: Diagnosis",
          items,
          closing: "<strong>Diagnose before prescribing.</strong><p>The guide names five first-90-days conversations: situation diagnosis, expectations, resources, style and personal development.</p>"
        };
      },
      continueLabel: "Build the Plan →"
    },

    /* ---------- PHASE 03: THE 30-60-90 PLAN ---------- */
    {
      id: "plan",
      label: "PHASE 03 · YOUR 30–60–90-DAY PLAN",
      title: "Three phases, one early win, one norm, one measure",
      intro: ["Write specific actions, not leadership philosophy. An observer should be able to tell whether Chen did each one."],
      fields: [
        { id: "phase1", type: "textarea", rows: 4, min: 30, label: "Days 1–30 · Learn and build relationships: three actions", placeholder: "1.\n2.\n3." },
        { id: "phase2", type: "textarea", rows: 4, min: 30, label: "Days 31–60 · Align purpose, direction and roles: three actions", placeholder: "1.\n2.\n3." },
        { id: "phase3", type: "textarea", rows: 4, min: 30, label: "Days 61–90 · Empower, develop and sustain: three actions", placeholder: "1.\n2.\n3." },
        { id: "earlyWin", type: "text", min: 10, label: "Early win: one achievable improvement that builds credibility and momentum" },
        { id: "norm", type: "text", min: 10, label: "First team norm (tasking, meetings, risk reporting or internal communication)" },
        { id: "measure", type: "text", min: 10, label: "One measurable indicator by Day 90" }
      ],
      submitLabel: "Commit to the Plan",
      errorMessage: "Give actions for each phase, plus an early win, a team norm and a Day-90 measure.",
      analyze(ctx) {
        const r = ctx.record.plan;
        r.phase1 = ctx.v("plan", "phase1");
        r.phase1Listens = has(r.phase1, F90_WORDS.listen);
        r.phase1BigChange = has(r.phase1, F90_WORDS.bigChange);
        r.phase2Aligns = has(ctx.v("plan", "phase2"), F90_WORDS.phase2);
        r.phase3Delegates = has(ctx.v("plan", "phase3"), F90_WORDS.phase3);
        r.earlyWin = ctx.v("plan", "earlyWin");
        r.earlyWinDisruptive = has(r.earlyWin, F90_WORDS.bigChange);
        r.norm = ctx.v("plan", "norm");
        r.normDetailed = has(r.norm, F90_WORDS.normDetail);
        r.measure = ctx.v("plan", "measure");
        r.measureObservable = has(r.measure, F90_WORDS.observable) || /\d/.test(r.measure);

        const items = [];
        if (r.phase1BigChange) {
          items.push(obs("caution", "DAYS 1–30", "Your first 30 days include a major change. The team has watched leaders arrive with big plans; changing things before Chen understands them can confirm the pattern."));
        } else {
          items.push(r.phase1Listens
            ? obs("strength", "DAYS 1–30", "Your first phase is about learning: conversations, listening, reviewing the work before changing it.")
            : obs("consider", "DAYS 1–30", "The first 30 days are for learning and relationships: individual conversations with every team member, the commander, the XO, key staff, division OSJA and peers."));
        }
        items.push(r.phase2Aligns
          ? obs("strength", "DAYS 31–60", "Your second phase turns diagnosis into alignment: purpose, priorities, roles or a predictable rhythm.")
          : obs("consider", "DAYS 31–60", "Days 31–60 are where Chen publishes a purpose and priorities, clarifies who decides what, and sets a battle rhythm and team norms."));
        items.push(r.phase3Delegates
          ? obs("strength", "DAYS 61–90", "Your third phase hands real ownership to the team and checks whether it's working.")
          : obs("consider", "DAYS 61–90", "Days 61–90 are for delegating meaningful responsibility, developing people and reassessing. One option the guide offers: hand the 90-day readiness plan to the NCOIC and CPT Harris, with Chen giving intent and decision points."));
        items.push(r.earlyWinDisruptive
          ? obs("caution", "EARLY WIN", "Your early win reads like a large change. An early win should build momentum without avoidable disruption.")
          : obs("strength", "EARLY WIN", "You picked an early win. The best ones matter to the commander, the team and division at the same time."));
        items.push(r.normDetailed
          ? obs("strength", "TEAM NORM", "Your norm is specific enough to see in practice.")
          : obs("consider", "TEAM NORM", "Make the norm observable. For example: every major tasking states the required outcome, suspense, priority and decision authority."));
        items.push(r.measureObservable
          ? obs("strength", "DAY-90 MEASURE", "Your measure is something you could check on Day 90.")
          : obs("consider", "DAY-90 MEASURE", "What would you see on Day 90? A count, a habit, a product that reached the commander in time, something team members can say."));
        return {
          title: "Check the Plan",
          items,
          closing: "<strong>By Day 90, the goal is not a perfect organization.</strong><p>It is an aligned team that understands why it exists, what success looks like, how work will get done, and how members will raise concerns and solve problems together.</p>"
        };
      },
      continueLabel: "Decide Purpose and Roles →"
    },

    /* ---------- DECISION 04: PURPOSE AND ROLES ---------- */
    {
      id: "roles",
      label: "DECISION POINT 04 · PURPOSE, DIRECTION AND ROLES",
      title: "Who are we for, what comes first, and who decides?",
      fields: [
        { id: "purpose", type: "textarea", rows: 3, min: 25, label: "Draft a one- or two-sentence team purpose statement." },
        { type: "heading", text: "If technical excellence, speed, leader development and workload sustainability conflict, what does the team protect first?" },
        { id: "protect", type: "choice", options: [
          { value: "excellence", label: "Technical excellence" },
          { value: "speed", label: "Speed: advice in time to inform decisions" },
          { value: "development", label: "Leader development" },
          { value: "sustainability", label: "Workload sustainability" }
        ] },
        { id: "protectWhy", type: "textarea", rows: 2, min: 15, label: "Why?", showIf: "protect" },
        { type: "heading", text: "Decision rights" },
        { id: "chenOwns", type: "text", min: 10, label: "What Chen owns personally" },
        { id: "mckenzieOwns", type: "text", min: 10, label: "What SSG McKenzie owns" },
        { id: "harrisOwns", type: "text", min: 10, label: "What CPT Harris owns" },
        { id: "paralegalsOwn", type: "text", min: 10, label: "What the paralegals own" },
        { id: "development", type: "textarea", rows: 3, min: 20, label: "One developmental opportunity each for McKenzie, Harris and a junior paralegal" }
      ],
      submitLabel: "Commit",
      errorMessage: "Write a purpose statement, pick what comes first and why, fill in each person's decision rights and name development opportunities.",
      analyze(ctx) {
        const r = ctx.record.roles;
        r.purpose = ctx.v("roles", "purpose");
        r.purposeLinked = has(r.purpose, F90_WORDS.purposeLink);
        r.protect = ctx.v("roles", "protect");
        r.chenOwns = ctx.v("roles", "chenOwns");
        r.mckenzieOwns = ctx.v("roles", "mckenzieOwns");
        r.harrisOwns = ctx.v("roles", "harrisOwns");
        r.mckenzieReal = r.mckenzieOwns.length >= 20 && has(r.mckenzieOwns, ["enlisted", "paralegal", "workload", "task",
          "assign", "schedule", "standard", "training", "execut", "internal", "team", "priorit", "who works", "manage", "lead"])
          && !has(r.mckenzieOwns, ["nothing", "none", "check with me", "come to me first", "with my approval", "after i approve"]);
        r.chenOwnsAll = has(r.chenOwns, ["everything", "all decisions", "all of it", "every decision", "all tasking", "all work"]);
        r.development = ctx.v("roles", "development");
        r.developsAll = has(r.development, ["mckenzie", "ncoic"]) && has(r.development, ["harris", "cpt"]) &&
          has(r.development, ["paralegal", "junior", "spc", "sgt", "cole", "dawson", "flores", "lee", "evans", "soldier"]);

        const items = [];
        items.push(r.purposeLinked
          ? obs("strength", "PURPOSE", "Your purpose statement connects routine legal work to the brigade: its commander, its decisions or its readiness.")
          : obs("consider", "PURPOSE", "Connect the purpose to whom the team serves. The commander's frustration is that accurate advice arrives too late to inform decisions."));
        if (r.protect === "speed") {
          items.push(obs("strength", "WHAT COMES FIRST", "You protected timeliness, which speaks to the commander's stated frustration. Say plainly how the team keeps quality while moving faster."));
        } else if (r.protect) {
          items.push(obs("consider", "WHAT COMES FIRST", `You protected ${ctx.label("roles", "protect").toLowerCase()}. That can be right; be ready to explain it to a commander who has said accurate products arrive too late.`));
        }
        items.push(r.mckenzieReal
          ? obs("strength", "THE NCOIC'S LANE", "McKenzie gets real authority over internal execution. That answers the question he has been waiting to ask.")
          : obs("consider", "THE NCOIC'S LANE", "McKenzie is unsure how much authority you intend to delegate. Name decisions he owns: enlisted leadership, workload, training, standards."));
        if (r.chenOwnsAll) {
          items.push(obs("caution", "THE BOTTLENECK", "What Chen owns sounds like everything. A team that brings every decision to the BJA will slow down exactly when the commander needs speed."));
        }
        items.push(r.developsAll
          ? obs("strength", "DEVELOPMENT", "You named development for the NCOIC, the CPT and the junior team, so improving the office also grows its people.")
          : obs("consider", "DEVELOPMENT", "Name one opportunity each for McKenzie, Harris and a junior paralegal. Recurring work is the cheapest place to develop people."));
        return {
          title: "Check Your Decisions",
          items,
          closing: "<strong>The Day-60 test.</strong><p>Each member should be able to answer: What is my role? What is success? Who decides? When do I elevate?</p>"
        };
      },
      continueLabel: "Day 12: The First Team Meeting →"
    },

    /* ---------- PHASE 05: DAY 12 TEAM MEETING ---------- */
    {
      id: "meeting",
      label: "PHASE 05 · DAY 12 · FIRST TEAM MEETING",
      title: "Open the Meeting",
      intro: [
        "It is Day 12. Chen has completed several individual conversations and met with the brigade commander. The whole team is in the room: SSG McKenzie, CPT Harris, SGT Cole, SGT Dawson, SPC Flores, SPC Lee and SPC Evans.",
        "You have five minutes. Your goal is not a polished command speech. It is to build trust and start alignment: a provisional purpose, what you've learned so far, the need to clarify priorities, roles and norms, a commitment to listen without pretending every concern will produce an immediate change, and the next action for the team."
      ],
      recall: [
        { label: "Your purpose statement", value: ctx => ctx.v("roles", "purpose") },
        { label: "What the team protects first", value: ctx => ctx.label("roles", "protect") }
      ],
      fields: [
        { id: "opening", type: "textarea", rows: 9, label: "What do you say to open the meeting?" }
      ],
      submitLabel: "Say It",
      validate(ctx) {
        if (ctx.v("meeting", "opening").length < 100) {
          return { feedback: { title: "Give the team more to go on.", items: [
            obs("consider", "YOUR OPENING", "Acknowledge the transition, say what you've learned and what you still need to learn, state provisional priorities, invite input and name the next step.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const text = ctx.v("meeting", "opening");
        const r = ctx.record.meeting;
        r.text = text;
        r.linked = has(text, ["commander", "brigade", "soldier", "readiness", "decision", "mission", "command"]);
        r.transition = has(text, F90_WORDS.transition);
        r.respect = has(text, F90_WORDS.respect);
        r.learned = has(text, F90_WORDS.learned);
        r.stillLearning = has(text, F90_WORDS.stillLearning);
        r.priority = has(text, F90_WORDS.priority);
        r.invited = has(text, F90_WORDS.invite) || (text.includes("?") && has(text, ["what", "how"]));
        r.standards = has(text, F90_WORDS.standards);
        r.nextStep = has(text, F90_WORDS.nextStep) || (F90_TIME.test(text) && !has(text, F90_WORDS.bigChange));
        r.overpromise = has(text, F90_WORDS.overpromise);
        r.criticized = f90Criticizes(text);
        r.bigChange = has(text, F90_WORDS.bigChange);
        r.philosophyOnly = has(text, F90_WORDS.philosophy) && !r.invited && !r.learned;
        r.variant = !r.priority ? (r.invited ? "vagueInvited" : "vague") : (r.invited ? "invited" : "quiet");

        const items = [];
        items.push(r.linked
          ? obs("strength", "PURPOSE", "You linked the team's work to the brigade mission or the commander's needs.")
          : obs("consider", "PURPOSE", "Connect the team's daily work to the commander and the brigade. Purpose is the first alignment question."));
        items.push(r.transition || r.respect
          ? obs("strength", "THE TRANSITION", "You acknowledged what the team has been through and the work that kept the office running.")
          : obs("consider", "THE TRANSITION", "The team has had months without a dedicated BJA and a lot of turnover. Naming that, and crediting the people who held it together, costs nothing."));
        items.push(r.learned && r.stillLearning
          ? obs("strength", "CONFIDENCE AND HUMILITY", "You said what you've learned and what you still need to learn. That is the balance Chen worries about, and you struck it.")
          : r.learned
            ? obs("consider", "CONFIDENCE AND HUMILITY", "You shared what you've learned. Saying what you don't know yet is what tells the team you are learning deliberately, not guessing.")
            : obs("consider", "CONFIDENCE AND HUMILITY", "Tell the team what you've heard in your conversations so far. It shows the individual conversations mattered."));
        items.push(r.priority
          ? obs("strength", "PROVISIONAL PRIORITIES", "You named priorities, so the team knows what to protect while the plan takes shape.")
          : obs("consider", "PROVISIONAL PRIORITIES", "Several paralegals say taskings arrive without clear priorities. Give two or three provisional ones, even if they may change."));
        items.push(r.invited
          ? obs("strength", "CANDID INPUT", "You asked for input, which gives McKenzie and Harris room to tell you what they need.")
          : obs("consider", "CANDID INPUT", "You didn't clearly invite input. In a team used to leaders coming and going, silence can look like agreement."));
        items.push(r.nextStep
          ? obs("strength", "NEXT ACTION", "You gave the team a next step and roughly when.")
          : obs("consider", "NEXT ACTION", "Name the next step toward the 90-day plan and when it happens."));
        if (r.overpromise) {
          items.push(obs("caution", "OVERPROMISING", "Part of your opening promises that problems will be fixed. This team has heard that before; follow-through builds trust, promises don't."));
        }
        if (r.criticized) {
          items.push(obs("caution", "PREVIOUS LEADERS", "Part of your opening reads as criticism of previous leaders. The people in the room served under them, and some of them kept the office running."));
        }
        if (r.bigChange) {
          items.push(obs("caution", "MAJOR CHANGES", "You announced a major change on Day 12, before you understand the team. The guide lists this as a pitfall."));
        }
        if (r.philosophyOnly) {
          items.push(obs("caution", "YOUR PHILOSOPHY", "Much of the opening is about your leadership philosophy. The meeting should be about the team."));
        }
        return {
          title: "Observer Feedback: Your Opening",
          items,
          closing: "<strong>Standards, accountability and development can coexist.</strong><p>Listening first does not mean deciding nothing. It means deciding in a way the team can see is informed.</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.meeting;
        const mckOwn = "\"We will support the plan, but the team needs to know what you want us to own and when you expect us to bring decisions back to you.\"";
        const mckVague = "\"We can work hard in several directions, but what are the two or three outcomes you want us to protect when everything cannot be done at once?\"";
        const harris = "\"I can support a clearer process, but I need to understand whether you want my recommendation, my execution, or both. The answer changes how I manage my time and how I develop the junior personnel.\"";
        const cole = "\"Ma'am, most of what reaches us comes in late and without a priority on it. We end up guessing what matters most.\"";
        const speakers = [];
        let note = "";
        if (r.variant === "invited") {
          speakers.push({ id: "mckenzie", name: "SSG McKenzie", lines: [mckOwn] });
          speakers.push({ id: "harris", name: "CPT Harris", lines: [harris] });
          speakers.push({ id: "cole", name: "SGT Cole", lines: [cole] });
        } else if (r.variant === "vagueInvited") {
          speakers.push({ id: "mckenzie", name: "SSG McKenzie", lines: [mckVague] });
          speakers.push({ id: "harris", name: "CPT Harris", lines: [harris] });
          speakers.push({ id: "cole", name: "SGT Cole", lines: [cole] });
        } else if (r.variant === "vague") {
          note = "People nod. Nobody asks a question, and the meeting ends early. SSG McKenzie waits until the others have left.";
          speakers.push({ id: "mckenzie", name: "SSG McKenzie", lines: [mckVague] });
        } else {
          note = "People nod. Nobody asks a question, and the meeting ends early. SSG McKenzie waits until the others have left.";
          speakers.push({ id: "mckenzie", name: "SSG McKenzie", lines: [mckOwn] });
        }
        return note ? { speakers, note } : { speakers };
      },
      continueLabel: "Respond →"
    },

    /* ---------- DECISION 06: ANSWER THE TEAM ---------- */
    {
      id: "reply",
      label: "DECISION POINT 06 · ANSWER WHAT THEY ASKED",
      title: "What does the team need from you now?",
      intro: ["Before you answer, look at what you decided on Day 5."],
      recall: [
        { label: "What McKenzie owns", value: ctx => ctx.v("roles", "mckenzieOwns") },
        { label: "What Harris owns", value: ctx => ctx.v("roles", "harrisOwns") },
        { label: "What the team protects first", value: ctx => ctx.label("roles", "protect") }
      ],
      fields: [
        { id: "answer", type: "textarea", rows: 7, label: "How do you respond?" }
      ],
      submitLabel: "Respond",
      validate(ctx) {
        if (ctx.v("reply", "answer").length < 50) {
          return { feedback: { title: "Answer the question in front of you.", items: [
            obs("consider", "YOUR RESPONSE", "They asked something specific. An answer they could repeat to the team is worth more than reassurance.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const text = ctx.v("reply", "answer");
        const r = ctx.record.reply;
        const variant = ctx.record.meeting.variant;
        r.text = text;
        r.rights = has(text, F90_WORDS.rights) || (has(text, ["you", "mckenzie", "sergeant", "ssg"]) && has(text, ["own", "decide", "authority", "call"]));
        r.elevate = has(text, F90_WORDS.elevate);
        r.priority = has(text, F90_WORDS.priority);
        r.harrisAnswered = has(text, ["recommend"]) && has(text, ["execut", "both", "lead", "run", "own"]);
        r.humility = has(text, F90_WORDS.stillLearning);
        r.overpromise = has(text, F90_WORDS.overpromise);
        r.takeover = has(text, F90_WORDS.takeover);

        const items = [];
        if (variant === "invited" || variant === "quiet") {
          items.push(r.rights && r.elevate
            ? obs("strength", "OWN AND ELEVATE", "You told McKenzie what the team owns and when to bring decisions back. That is the answer he asked for.")
            : r.rights
              ? obs("consider", "OWN AND ELEVATE", "You said what the team owns. Add the other half of his question: when should they bring a decision back to you?")
              : obs("consider", "OWN AND ELEVATE", "McKenzie asked two things: what the team owns, and when to bring decisions back. Make both explicit."));
        } else {
          items.push(r.priority
            ? obs("strength", "TWO OR THREE OUTCOMES", "You named what to protect when everything cannot be done at once.")
            : obs("consider", "TWO OR THREE OUTCOMES", "McKenzie asked for two or three outcomes to protect. Give him a short list he can use to make tradeoffs without you."));
        }
        if (variant !== "vague" && variant !== "quiet") {
          items.push(r.harrisAnswered
            ? obs("strength", "HARRIS'S QUESTION", "You told Harris whether you want a recommendation, execution or both, which shapes how Harris manages time and develops the junior personnel.")
            : obs("consider", "HARRIS'S QUESTION", "Harris asked whether you want a recommendation, execution, or both. That answer is part of Harris's role clarity."));
        }
        if (r.humility) {
          items.push(obs("strength", "PROVISIONAL", "You held some of it as provisional. That lets you adjust at Day 30 without looking like you changed your mind."));
        }
        if (r.overpromise) {
          items.push(obs("caution", "OVERPROMISING", "Your answer promises more than Chen can guarantee in her second week."));
        }
        if (r.takeover) {
          items.push(obs("caution", "PULLING IT IN", "Your answer brings work or decisions back to you. That keeps the BJA as the bottleneck the team has been working around."));
        }
        return {
          title: "Observer Feedback: Role Clarity",
          items,
          closing: "<strong>Clarity is a form of respect.</strong><p>Each member should leave knowing what they own and when to come back to you.</p>"
        };
      },
      response: { note: "The weeks pass. Chen keeps meeting people, and the team starts on the readiness plan division asked for." },
      continueLabel: "Day 20 →"
    },

    /* ---------- INJECT · DAY 20 ---------- */
    {
      id: "inject",
      label: "INJECT · DAY 20",
      title: "A Test of Alignment",
      inject: {
        time: "Day 20",
        text: "The brigade commander directs Chen to provide a revised legal-readiness briefing within 72 hours. At the same time, division OSJA asks for the brigade's 90-day training and readiness plan two weeks early. SSG McKenzie reports that two paralegals are already committed to a high-visibility hearing packet. CPT Harris recommends postponing one internal process-improvement initiative until the current workload is stabilized."
      },
      intro: ["You have five minutes to decide."],
      recall: [
        { label: "What you said the team protects first", value: ctx => ctx.label("roles", "protect") },
        { label: "Your early win", value: ctx => ctx.v("plan", "earlyWin") }
      ],
      fields: [
        { type: "heading", text: "What gets priority?" },
        { id: "priority", type: "choice", options: [
          { value: "commander", label: "The commander's 72-hour briefing" },
          { value: "division", label: "Division's early 90-day plan" },
          { value: "split", label: "Both, with clear owners for each" }
        ] },
        { type: "heading", text: "Harris's recommendation to postpone the process-improvement initiative" },
        { id: "harrisRec", type: "choice", options: [
          { value: "accept", label: "Accept it" },
          { value: "conditions", label: "Accept it with conditions" },
          { value: "decline", label: "Decline it" }
        ] },
        { id: "stops", type: "textarea", rows: 3, min: 20, label: "What work stops, is deferred or is reduced?" },
        { id: "authority", type: "textarea", rows: 3, min: 20, label: "What authority do you delegate to McKenzie and Harris?" },
        { id: "explain", type: "textarea", rows: 3, min: 20, label: "How do you explain the decision to the team, and what do you tell division?" },
        { id: "reinforce", type: "text", min: 10, label: "Does this reinforce or undermine your 90-day plan? How?" }
      ],
      submitLabel: "Commit the Decision",
      errorMessage: "Pick the priority and an answer to Harris, then complete each question.",
      analyze(ctx) {
        const r = ctx.record.inject;
        r.priority = ctx.v("inject", "priority");
        r.harrisRec = ctx.v("inject", "harrisRec");
        r.stops = ctx.v("inject", "stops");
        const authority = ctx.v("inject", "authority");
        const explain = ctx.v("inject", "explain");
        const all = [r.stops, authority, explain, ctx.v("inject", "reinforce")].join(" ");
        r.authority = authority.length >= 25 && !has(authority, ["nothing", "none", "no decisions", "come back to me", "check with me first", "my approval"]);
        r.delegatedPlan = has(authority + " " + r.stops, ["plan"]) && has(authority + " " + r.stops, ["mckenzie", "harris", "ncoic", "cpt"]);
        r.takeover = has(all, F90_WORDS.takeover);
        r.upward = has(explain, F90_WORDS.upward);
        r.explained = has(explain, F90_WORDS.explain);
        r.pulledHearing = has(r.stops, F90_WORDS.pullFromHearing);
        r.rewardedRisk = r.harrisRec !== "decline" || has(all, F90_WORDS.thankRisk);

        const items = [];
        items.push(r.takeover
          ? obs("caution", "THE BOTTLENECK", "Under pressure, your plan routes the work back through Chen. The team learns that the decision rights from Day 12 last until the first busy week.")
          : obs("strength", "NOT THE BOTTLENECK", "Under competing demands, you kept ownership with the team."));
        items.push(r.authority
          ? obs("strength", "DECISION RIGHTS", "McKenzie and Harris have authority they can use without waiting for you.")
          : obs("consider", "DECISION RIGHTS", "Spell out what McKenzie and Harris can decide in the next 72 hours without coming back to you."));
        if (r.delegatedPlan) {
          items.push(obs("strength", "OWNERSHIP OF THE PLAN", "You put the readiness plan in the hands of the NCOIC and CPT, which the guide offers as a Days 61–90 move, now pulled forward."));
        }
        items.push(r.harrisRec === "decline"
          ? (r.rewardedRisk
            ? obs("consider", "HARRIS RAISED A RISK", "You declined Harris's recommendation but acknowledged it. Make sure Harris hears why, so raising risks early still feels worth it.")
            : obs("consider", "HARRIS RAISED A RISK", "Harris raised a risk with a recommendation, which is the norm you want. Declining it is your call; tell Harris why, or the next risk may not reach you."))
          : obs("strength", "HARRIS RAISED A RISK", "You took Harris's recommendation seriously. Team members learn they can identify risk without being punished."));
        if (r.pulledHearing) {
          items.push(obs("consider", "THE HEARING PACKET", "Your plan pulls paralegals off a high-visibility hearing packet. If that is the call, McKenzie should hear it from you with the reason."));
        }
        items.push(r.upward
          ? obs("strength", "MANAGING UPWARD", "You planned what to tell division, not only the team. Division may not know about the commander's 72-hour requirement.")
          : obs("consider", "MANAGING UPWARD", "Division moved the suspense. What does division OSJA need to hear about what an early plan will and won't include?"));
        items.push(r.explained
          ? obs("strength", "EXPLAINING THE CALL", "You told the team why, so they can see stated priorities matching actual resource decisions.")
          : obs("consider", "EXPLAINING THE CALL", "Tell the team the reason, not just the decision. Alignment is proven when people see priorities match where the effort goes."));
        return {
          title: "Leadership Analysis: When Priorities Compete",
          items,
          closing: "<strong>Alignment is proven when priorities compete.</strong><p>The team builds trust when stated priorities match actual resource decisions, leaders protect the most important work, decision rights are clear, people can raise risk without being punished, and the leader does not become the bottleneck.</p>"
        };
      },
      continueLabel: "Close Out →"
    },

    /* ---------- REFLECTION ---------- */
    {
      id: "reflection",
      label: "REFLECTION JOURNAL · EXERCISE 5",
      title: "Your next new team",
      fields: [
        { id: "journal", type: "textarea", rows: 5, min: 20, label: "During my first 30 days in a new leadership role, I will conduct the following conversation or take the following action to build alignment:" },
        { id: "day90", type: "textarea", rows: 3, optional: true, label: "Optional: By Day 90, I will know the team is more aligned when:" }
      ],
      submitLabel: "Complete Exercise 5",
      errorMessage: "Take another moment with the journal entry before completing the exercise.",
      analyze(ctx) {
        ctx.record.reflection.journal = ctx.v("reflection", "journal");
        ctx.record.reflection.day90 = ctx.v("reflection", "day90");
        return null;
      },
      final: true
    }
  ],

  storyNotes(ctx) {
    const rec = ctx.record;
    const notes = [
      { storyline: "bct3-trust", key: "purpose", label: "Chen's team purpose statement", value: ctx.v("roles", "purpose") },
      { storyline: "bct3-trust", key: "protectedFirst", label: "What 3d BCT protects first", value: ctx.label("roles", "protect") },
      { storyline: "bct3-trust", key: "teamNorm", label: "First team norm", value: ctx.v("plan", "norm") },
      { storyline: "bct3-trust", key: "earlyWin", label: "Chen's early win", value: ctx.v("plan", "earlyWin") },
      { storyline: "bct3-trust", key: "day90Measure", label: "Day-90 measure", value: ctx.v("plan", "measure") },
      { storyline: "bct3-trust", key: "mckenzieOwns", label: "What McKenzie owns", value: ctx.v("roles", "mckenzieOwns") },
      { storyline: "bct3-trust", key: "harrisOwns", label: "What Harris owns", value: ctx.v("roles", "harrisOwns") },
      { storyline: "bct3-trust", key: "day20Priority", label: "Chen's priority on Day 20", value: ctx.label("inject", "priority") },
      { storyline: "bct3-trust", key: "harrisRecommendation", label: "Harris's recommendation to postpone an initiative", value: ctx.label("inject", "harrisRec") }
    ];
    if (ctx.v("inject", "priority")) {
      notes.push({ storyline: "hq-brigades", key: "readinessPlan3BCT", label: "Division's early 90-day plan request: how 3d BCT answered",
        value: `On Day 20, with the commander's 72-hour briefing also due, Chen gave priority to ${ctx.label("inject", "priority").charAt(0).toLowerCase() + ctx.label("inject", "priority").slice(1)}.` });
    }
    return notes;
  },

  aar: ctx => exercise5AAR(ctx)
});

/* =========================================
   PRIVATE LEADERSHIP AAR — EXERCISE 5
   ========================================= */

function exercise5AAR(ctx) {
  const r = ctx.record;
  const m = r.meeting, rp = r.reply, inj = r.inject, pl = r.plan, ro = r.roles, dg = r.diagnose;

  const prescribed = dg.prescribing || pl.phase1BigChange || m.bigChange || pl.earlyWinDisruptive;
  const bottleneck = inj.takeover || rp.takeover || ro.chenOwnsAll;
  const vague = !m.priority && !rp.priority;
  const certainty = (m.overpromise || rp.overpromise) || (!m.stillLearning && !rp.humility && !m.invited);
  const roleClear = (rp.rights || ro.mckenzieReal) && inj.authority;

  let headline, pattern, intent, consequence, question, concept;

  if (prescribed) {
    headline = "Prescribing before diagnosing";
    pattern = "Somewhere between Day 5 and Day 12, your plan changed something significant before Chen understood the team well enough to know it was the right change.";
    intent = "You wanted to show the team, and yourself, that a capable leader had arrived. That pressure is real, and the guide names it.";
    consequence = "McKenzie has watched leaders arrive with big plans and leave before they matured. An early change, even a good one, can read as the start of that pattern again.";
    question = "What would you need to learn before deciding the team's biggest problem is a process problem rather than a trust problem?";
    concept = "First 90 days: A new leader must diagnose before prescribing. The first 30 days are for learning and relationships.";
  } else if (bottleneck) {
    headline = "Still the bottleneck";
    pattern = "When the work piled up, decisions and work flowed back to Chen. The decision rights the team asked about did not hold under pressure.";
    intent = "You wanted to protect the products that carry the most risk, and you trusted your own ability to deliver them.";
    consequence = "The team learns that ownership is real only when things are quiet. Harris goes back to working independently, and McKenzie goes back to guessing.";
    question = "Which decision did you keep on Day 20 that McKenzie or Harris could have made, and what would it have cost to let them?";
    concept = "Empowerment: Your guide notes that Army doctrine emphasizes leaders empower subordinates by providing resources, authority and clear intent, while subordinates exercise initiative within those boundaries.";
  } else if (vague) {
    headline = "Hard work in several directions";
    pattern = "Chen listened and invited input, but the team never heard two or three outcomes to protect when everything cannot be done at once.";
    intent = "You may have held back priorities on purpose, to avoid deciding before you had diagnosed.";
    consequence = "Without provisional priorities, the paralegals keep guessing what matters most, which is the complaint Chen heard on Day 5.";
    question = "What could you say on Day 12 that is clearly provisional but still lets people make tradeoffs without you?";
    concept = "Direction: Listening first does not mean deciding nothing. Provisional priorities give a team direction while the plan matures.";
  } else if (certainty) {
    headline = "Certainty in place of credibility";
    pattern = "Your words to the team sounded sure, and left little room for what Chen doesn't know yet or for the team to tell her.";
    intent = "Chen worries that revealing uncertainty will cost credibility. Sounding certain is the natural defense.";
    consequence = "The team gives filtered information to a leader who seems to have it figured out. Chen loses the candid feedback she needs most in her first 90 days.";
    question = "Where in your next new role could you say \"I don't know yet\" in a way that builds credibility instead of spending it?";
    concept = "Confidence and humility: The observer rubric asks whether Chen balanced confidence with humility and learning.";
  } else if (roleClear && m.invited && m.priority) {
    headline = "Aligned, and it held on Day 20";
    pattern = "You learned before you changed things, gave the team provisional priorities, made decision rights explicit and kept them in place when the commander and division both moved.";
    intent = "You wanted an aligned team, not just a plan on paper, and you treated listening and deciding as parts of the same job.";
    consequence = "McKenzie knows what he owns, Harris knows whether you want a recommendation, execution or both, and the team saw priorities match resources under pressure. The test is whether it holds when Chen is away.";
    question = "Which part of this felt least natural to you, and how will you practice it in your next new team before you need it?";
    concept = "Team building: Your guide notes that Army doctrine emphasizes leaders build teams by assessing skills and expertise, providing direction, reinforcing norms, communicating standards, and building trust through listening, clear authority, fairness and recognition.";
  } else {
    headline = "Building alignment, one decision at a time";
    pattern = "Your choices mixed listening, direction and delegation. No single pattern stood out in what this prototype could detect.";
    intent = "You tried to build trust and meet the commander's and division's demands at the same time.";
    consequence = "Whether it works depends on whether each member could now answer: What is my role? What is success? Who decides? When do I elevate?";
    question = "If McKenzie briefed the team right after Day 20, what would he say you decided, and what would he say the team owns?";
    concept = "Alignment: Purpose, direction and role are the three questions a leader answers in the first 90 days.";
  }

  const checklist = [
    ["Chen linked the team's work to the brigade mission or commander needs", m.linked],
    ["Chen acknowledged the existing team and leadership-transition reality", m.transition || m.respect],
    ["Chen clearly identified provisional priorities", m.priority || rp.priority],
    ["Chen invited candid input", m.invited],
    ["Chen clarified at least one role or decision boundary", rp.rights || ro.mckenzieReal],
    ["Chen established a next action and timeline", m.nextStep],
    ["Chen balanced confidence with humility and learning", (m.stillLearning || rp.humility) && !m.overpromise && !rp.overpromise]
  ];

  const quote = text => `<blockquote class="student-evidence"><p>${escapeHTML(text)}</p></blockquote>`;
  const panel = (heading, content) => `<div class="analysis-item"><span>${heading}</span><p>${content}</p></div>`;

  return `
    <p class="section-label">EXERCISE 5 COMPLETE · PRIVATE LEADERSHIP REFLECTION</p>
    <div class="summary-heading">${headline}</div>
    <p class="small-text">This reflection is for you. It is not a grade or an evaluation submitted to faculty.</p>

    <div class="analysis-list">
      <div class="analysis-item"><span>WHAT YOU SAID ON DAY 12</span>${quote(m.text)}</div>
      <div class="analysis-item"><span>WHAT YOU SAID WHEN THE TEAM ANSWERED</span>${quote(rp.text)}</div>
      <div class="analysis-item"><span>WHAT YOU DID ON DAY 20</span>${quote(inj.stops)}</div>
    </div>

    ${panel("THE PATTERN WORTH NOTICING", pattern)}
    ${panel("WHAT YOU WERE TRYING TO ACCOMPLISH", intent)}
    ${panel("THE POSSIBLE CONSEQUENCE", consequence)}

    <div class="feedback-principle">
      <strong>A question worth sitting with</strong>
      <p>${question}</p>
    </div>

    <div class="analysis-list">
      <div class="analysis-item">
        <span>OBSERVER RUBRIC (FROM THE GUIDE)</span>
        <ul class="checklist">${checklist.map(([item, ok]) => `<li class="${ok ? "yes" : "no"}"><strong>${ok ? "Seen" : "Not detected"}</strong> ${item}</li>`).join("")}</ul>
      </div>
      ${panel("CONNECTION TO THE LEADERSHIP CURRICULUM", concept)}
      ${panel("YOUR DAY-90 MEASURE", `${pl.measureObservable ? "Your measure is something you could check." : "Look again at whether you could tell on Day 90 that your measure was met."} Your guide lists evidence of stronger alignment: members explain the purpose and priorities in similar terms, the NCOIC, CPT and paralegals understand their decision authority, legal products reach the commander in time to inform decisions, members raise risks early with recommendations, and Chen receives candid feedback instead of filtered information.`)}
      ${panel("SAVED TO THE 3D BRIGADE STORYLINE", "Your purpose statement, norm, early win, decision rights and Day 20 choices are saved, so a later exercise with Chen can come back to them.")}
    </div>

    <div class="reflection-card">
      <p class="section-label">YOUR OWN REFLECTION</p>
      <p><strong>In my first 30 days, I will:</strong></p>
      <p>${escapeHTML(r.reflection.journal)}</p>
      ${r.reflection.day90 ? `<p><strong>I will know the team is more aligned when:</strong></p><p>${escapeHTML(r.reflection.day90)}</p>` : ""}
    </div>

    <div class="feedback-principle">
      <p>"A new leader does not create a team by issuing a vision statement or reorganizing work during the first week. A leader builds a team by listening, communicating purpose, clarifying direction, defining roles, creating predictable norms, developing people, and following through consistently."</p>
    </div>

    <p class="small-text">This analysis uses selected language patterns and decisions, not full natural-language understanding. The observations are hypotheses for reflection, not definitive conclusions about your leadership.</p>
  `;
}
