"use strict";

/* =========================================
   EXERCISE 3: · The Deadline and the Disconnect
   Self-Awareness • DISC • Adaptive Communication
   Player: MAJ Chris Nolan (2d BCT Brigade Judge Advocate)
   Source: Leadership Seminar 3 - Self-Awareness and DISC
           (Facilitator Guide and Student Handout)
   ========================================= */

/* Keyword lists for the feedback. Edit freely; matching is lower-case
   "contains", so "delegat" matches delegate, delegating and delegation. */
const DISC_WORDS = {
  acknowledge: ["fair", "good point", "you're right", "you are right", "i hear", "understand", "appreciate",
    "thanks for", "thank you for", "good question", "that's on me", "i should have", "i should've",
    "i didn't consider", "i did not consider", "i didn't think", "valid", "makes sense", "glad you raised"],
  priority: ["priorit", "protect", "most important", "comes first", "is first", "matters most",
    "takes precedence", "non-negotiable", "nonnegotiable", "over speed", "over accuracy", "can slip", "cannot slip", "can't slip"],
  askAssessment: ["what do you", "your assessment", "what's your", "what is your", "what are your", "what risk",
    "what's the risk", "what is the risk", "how do you see", "your recommendation", "what would you recommend",
    "what do you recommend", "walk me through", "talk me through", "tell me", "what concerns", "how long",
    "can the team", "what will it take", "what would it take", "what do you need", "your read", "how would you"],
  rights: ["you own", "your call", "you decide", "you have the authority", "you have authority", "you can decide",
    "you can adjust", "you can move", "you can reassign", "you can shift", "you can pull", "you can re-task",
    "you can retask", "without coming back", "without checking with me", "without asking me", "i trust you to",
    "you make the call", "your decision", "empower", "you have the lead", "you're in charge of", "you are in charge of",
    "you run", "at your discretion", "you have discretion", "decision rights", "you have the call", "your authority",
    "you're authorized", "you are authorized", "i'll back", "i will back"],
  checkBack: ["check back", "check in", "check-in", "update me", "back to me", "touch base", "circle back",
    "report back", "sync at", "sync up", "come back at", "come see me", "let me know by", "update at", "back-brief",
    "backbrief", "check on progress"],
  dismissive: ["just get it done", "just make it happen", "no need to discuss", "don't need to discuss",
    "we don't have time for this", "i don't have time", "not a big deal", "overthinking", "overcomplicating",
    "over-complicating", "just execute", "stop worrying", "this isn't complicated", "this is not complicated",
    "simple task", "straightforward task", "because i said so", "figure it out", "not up for discussion",
    "don't overthink"],
  takeover: ["i'll do it all", "i will do it all", "i'll take everything", "take it back", "take everything back",
    "i'll do the data", "i will do the data", "i'll pull the data", "i will pull the data", "i'll fix the packet",
    "i will fix the packet", "i'll fix it myself", "i will fix it myself", "i'll write it myself", "do it myself",
    "pull it back", "i'll handle everything", "i will handle everything", "i'll handle all", "i will handle all",
    "i'll take over", "i will take over", "i'll just do", "i will just do", "send everything to me",
    "send it all to me", "i'll do the whole", "i will do the whole"],
  behavior: ["interrupt", "rush", "decide", "jump", "move fast", "move quickly", "talk", "take over", "myself",
    "avoid", "delay", "wait", "overanaly", "over-analy", "overthink", "overpromis", "over-promis", "check", "go quiet",
    "shut down", "push", "micromanag", "withdraw", "detail", "agree", "accommodat", "say yes", "speed", "slow",
    "stop listening", "control", "question", "research", "skip", "assume", "dominat", "tell people"],
  practice: ["ask", "listen", "pause", "state", "summariz", "write", "confirm", "recommend", "set a time",
    "check back", "slow", "decide", "name", "bottom line", "priorit", "clarif", "explain", "context", "why",
    "let them", "let her", "let him", "wait", "hold"],
  dAdapt: ["listen", "slow", "pause", "ask", "interrupt", "not take", "won't take", "will not take", "let her",
    "let simmons", "wait", "hear", "summariz", "confirm", "explain", "context", "why", "decision right",
    "her assessment", "her input", "her recommendation", "delegat"],
  facts: ["1600", "1200", "0830", "1000", "1030", "separation board", "two paralegals", "board", "deadline",
    "division", "readiness", "risk assessment", "all sections", "competing"],
  nolanStory: ["resist", "push back", "pushing back", "difficult", "slow", "excuse", "insubordinat", "doesn't want",
    "does not want", "stalling", "overcomplicat", "unnecessary", "making it harder", "not a team player",
    "can't handle", "cannot handle", "doesn't trust", "does not trust", "questioning", "challeng", "undermin",
    "discussion", "won't just", "complain"],
  deeper: ["decision right", "delegat", "role", "communicat", "trust", "authority", "ncoic", "messenger",
    "pass along", "passes along", "passing along", "relationship", "who decides", "ownership", "empower",
    "solve problems personally", "solves problems personally", "doing it himself", "through the team"],
  upward: ["commander", "xo", "executive officer", "upward", "deputy", "brief", "tell the", "inform", "call back",
    "expectation", "risk", "division"],
  observable: ["weekly", "every", "sync", "by ", "count", "number", "track", "observe", "feedback", "team",
    "paralegal", "tasking", "check-back", "check back", "survey", "ask the", "fewer", "no surprises",
    "recommendation", "on time", "measur"],
  recommendAsk: ["recommend", "bottom line", "blot", "blof", "course of action", "solution", "proposal",
    "propose", "your call", "options", "up front", "upfront", "first"]
};

const DISC_TIME = /\b([01]?\d|2[0-3])[0-5]\d\b|\b\d{1,2}(:\d{2})?\s*(am|pm|a\.m\.|p\.m\.)|\bnoon\b|o'?clock|\bcob\b|end of (the )?day|in (an|one|two|three|\d+) hours?|by lunch|after the sync|after the 1030/i;

const DISC_LABELS = /\b(she|he|simmons|nolan|i)\s*('s|’s|\s+is|\s+am|'m|’m)\s+(an?\s+|just\s+an?\s+|a\s+high\s+|high\s+)?(d\/i|s\/c|di|sc|d|i|s|c)\b(?!\/)/i;
const DISC_LABEL_PHRASES = ["just how she is", "just how he is", "that's her style", "that is her style",
  "that's his style", "typical s", "typical c", "typical d", "because she's an", "because she's a",
  "because he's a", "because i'm a", "because i am a", "it's my style", "that's my style",
  "that's just how i am", "that is just how i am", "that's just who i am", "she's a high", "he's a high"];

function discUsesLabels(text) {
  return DISC_LABELS.test(String(text || "")) || has(text, DISC_LABEL_PHRASES);
}

registerScenario({
  id: "s03-disc",
  number: 3,
  exercise: "Exercise 3",
  title: "The Deadline and the Disconnect",
  topics: "Self-Awareness • DISC • Adaptive Communication",
  when: "Quarter 1 · a short-notice division tasking reaches 2d BCT",
  boardBlurb: "Play MAJ Chris Nolan. A short-fuse tasking meets SSG Simmons's need for priorities and decision rights.",
  player: "nolan",
  playerName: "MAJ Chris Nolan",
  storylines: ["bct2-friction", "hq-brigades"],

  cast: [
    {
      id: "simmons",
      part: "2d BCT NCOIC; S/c-style in this scenario",
      roleNotes: [
        "S/c-style NCOIC: reliable, attentive to team workload, concerned with clear processes, quality and team cohesion.",
        "Wants to execute the mission, but needs to understand what is most important and what decisions she owns.",
        "If Nolan does not ask for her assessment, she says: \"Before I commit the team, I need to flag one execution risk. Do you want the risk now, or should I make the adjustment and update you at a specific time?\"",
        "If Nolan gives direction but not decision rights, she says: \"I can execute, but I need an answer to two questions: What work is protected if the timeline slips, and what decisions do you expect me to make without coming back to you?\"",
        "Her adaptation (from the guide): state the bottom-line recommendation early, identify the highest risk concisely, and recommend a course of action."
      ]
    },
    {
      id: "nolan",
      part: "Player; D/i-style in this scenario",
      roleNotes: [
        "D/i-style leader: confident, decisive, mission-focused; moves rapidly from problem to action and may become impatient when others want more discussion.",
        "Likely risks: interrupting, moving too quickly, minimizing concerns, mistaking agreement for commitment, solving the problem personally."
      ]
    }
  ],

  recap(ctx) {
    const lines = [];
    if (Story.has("wallace-development", "wallaceCommitments")) {
      lines.push(`At division, MAJ Ellis has held a first counseling with SFC Wallace. Wallace committed to: ${escapeHTML(Story.get("wallace-development", "wallaceCommitments"))}.`);
    } else {
      lines.push("At division, MAJ Jordan Ellis has just taken over military justice and is building a working relationship with SFC Terrence Wallace.");
    }
    lines.push("In 2d Brigade, MAJ Chris Nolan and his NCOIC, SSG Rachel Simmons, have differed for some time over communication, delegation, priorities and the NCOIC's role. This exercise puts you in Nolan's seat.");
    return lines;
  },

  situation: [
    "MAJ Chris Nolan, the Brigade Judge Advocate, has received a short-notice tasking from division headquarters: submit a consolidated legal-readiness update by 1600 tomorrow. The update must include accurate data from all sections, a short risk assessment, and a recommended command way forward for each action.",
    "Nolan is experienced, decisive, and confident with commanders. He also has a recurring tendency to solve problems personally rather than lead through the team.",
    "At 0830, Nolan sends this message: <em>\"Division needs the legal-readiness update by 1600 tomorrow. All section inputs are due to me by 1200. Simmons, get the paralegals moving. I will handle the commander piece.\"</em>",
    "SSG Simmons believes the office can meet the deadline. But two paralegals are already supporting an important separation board, and the data will require coordination across the office. She is frustrated that the timeline and tasking method were set without considering competing taskings or how the team is postured."
  ],

  characterCard: {
    id: "simmons",
    label: "PERSON OF INTEREST",
    details: [
      ["Working style in this exercise", "S/c: steady, team-aware, precise."],
      ["Strengths", "Continuity, team awareness, accuracy, reliability, attention to downstream effects."],
      ["Under pressure she may", "Delay a recommendation, raise concerns without a proposed solution, or read abrupt tasking as a lack of trust."]
    ]
  },

  context: [
    {
      type: "table",
      label: "DISC QUICK REFERENCE",
      intro: "DISC is a self-awareness and communication framework, not a diagnosis, a fixed identity or an excuse. Everyone uses all four styles to some degree.",
      headers: ["Style", "General tendency", "Potential strength", "Risk under pressure"],
      rows: [
        ["<strong>Drive (D)</strong>", "Direct, decisive, results-oriented", "Creates urgency; makes decisions", "May rush, interrupt, or minimize input"],
        ["<strong>Influence (i)</strong>", "Engaging, persuasive, enthusiastic", "Builds energy and commitment", "May overpromise or substitute enthusiasm for detail"],
        ["<strong>Support (S)</strong>", "Helpful, steady, relationship-oriented", "Builds trust; supports team cohesion", "May delay disagreement or avoid necessary conflict"],
        ["<strong>Clarity (C)</strong>", "Analytical, precise, independent", "Identifies risk; improves quality", "May overanalyze or delay action while seeking certainty"]
      ],
      note: "In this exercise Nolan is written as D/i and Simmons as S/c. Those are working assumptions, not verdicts on either of them."
    }
  ],

  newRecord: () => ({
    self: { style: "", tendency: "", deliberate: "", behavior: false, practice: false, labels: false },
    frame: { facts: 0, factsInterpretation: false, namedStory: false, deeper: false, labels: false },
    plan: { protect: "", rightsSpecific: false, checkBackTime: false, openQuestions: 0, adaptTargets: false },
    opening: { text: "", ack: false, priority: false, asked: false, rights: false, checkBack: false, dismissive: false, takeover: false, variant: "" },
    reply: { text: "", invitedRisk: false, answeredBoth: false, endorsed: false, priority: false, rights: false, checkBack: false, dismissive: false, takeover: false },
    inject: { priority: "", stops: "", takeover: false, authority: false, upward: false, simmonsTellsTeam: false, priorityShift: false },
    agreement: { nolan: [], askSimmons: "", rights: "", measure: "", targetsD: false, observable: false, asksRecommendation: false },
    reflection: { helpfulFriction: "", adaptPlan: "" }
  }),

  steps: [

    /* ---------- DECISION 01: YOUR DEFAULT ---------- */
    {
      id: "self",
      label: "DECISION POINT 01 · SELF-AWARENESS",
      title: "What will you naturally do here?",
      intro: [
        "Use your own DISC report. Ask two questions: what will I naturally do in this situation, and what does the other person likely need from me to understand the mission, act effectively, and maintain trust?",
        "<span class=\"small-text\">You don't have to share your DISC type with anyone. Your answers are saved only in this browser.</span>"
      ],
      fields: [
        { type: "heading", text: "My primary or hybrid DISC style" },
        { id: "style", type: "choice", options: [
          { value: "D", label: "Drive (D)" },
          { value: "i", label: "Influence (i)" },
          { value: "S", label: "Support (S)" },
          { value: "C", label: "Clarity (C)" },
          { value: "hybrid", label: "A hybrid of two styles" },
          { value: "none", label: "I don't have my report with me" }
        ] },
        { id: "tendency", type: "textarea", rows: 3, min: 20, label: "Under time pressure, what do you tend to do?", placeholder: "Describe what someone watching you would see..." },
        { id: "blindSpot", type: "textarea", rows: 3, min: 15, label: "What is a likely blind spot or risk for you in a situation like this?" },
        { id: "deliberate", type: "text", min: 10, label: "One behavior you will deliberately use in this exercise" }
      ],
      errorMessage: "Choose a style (or say you don't have your report), then describe your tendency, a blind spot and one behavior to use.",
      analyze(ctx) {
        const r = ctx.record.self;
        r.style = ctx.v("self", "style");
        r.tendency = ctx.v("self", "tendency");
        r.deliberate = ctx.v("self", "deliberate");
        const both = r.tendency + " " + ctx.v("self", "blindSpot");
        r.behavior = has(both, DISC_WORDS.behavior);
        r.practice = has(r.deliberate, DISC_WORDS.practice);
        r.labels = discUsesLabels(both + " " + r.deliberate);

        const items = [];
        items.push(r.behavior
          ? obs("strength", "OBSERVABLE BEHAVIOR", "You described your default as something other people can see you do, which makes it something you can change.")
          : obs("consider", "OBSERVABLE BEHAVIOR", "Describe your default in terms of what someone watching would see: what you say, what you skip, how fast you move."));
        if (r.labels) {
          items.push(obs("caution", "LABEL VS. BEHAVIOR", "Part of your answer explains behavior with a DISC label. The guide warns against using labels as explanations; name the behavior instead."));
        }
        items.push(r.practice
          ? obs("strength", "A BEHAVIOR TO TEST", "You chose something concrete to practice in the next conversation.")
          : obs("consider", "A BEHAVIOR TO TEST", "Make your chosen behavior specific enough that an observer could say whether you did it."));
        if (r.style === "none") {
          items.push(obs("consider", "WITHOUT YOUR REPORT", "Without the report, use what people who work with you have told you about how you act under pressure."));
        }
        return {
          title: "Leadership Check: Your Default",
          items,
          closing: "<strong>Hold it lightly.</strong><p>DISC is useful only if it increases your behavioral options. Use it to predict your default, then choose the behavior the situation requires.</p>"
        };
      },
      continueLabel: "Read the Vignette Closely →"
    },

    /* ---------- DECISION 02: FRAME THE PROBLEM ---------- */
    {
      id: "frame",
      label: "DECISION POINT 02 · FRAME THE PROBLEM",
      title: "What is actually going on?",
      intro: ["Before Simmons walks in, separate the facts from the stories each leader is telling about the other."],
      fields: [
        { id: "facts", type: "textarea", rows: 4, min: 25, label: "What are the facts?", placeholder: "Times, taskings, people, competing requirements..." },
        { id: "nolanStory", type: "textarea", rows: 3, min: 20, label: "What might Nolan be assuming about Simmons?" },
        { id: "deeper", type: "textarea", rows: 3, min: 20, label: "Beneath the tasking, what is the enduring leadership problem?" }
      ],
      errorMessage: "Answer all three before you continue.",
      analyze(ctx) {
        const r = ctx.record.frame;
        const facts = ctx.v("frame", "facts");
        r.facts = DISC_WORDS.facts.filter(w => facts.toLowerCase().includes(w)).length;
        r.factsInterpretation = has(facts, ["resist", "difficult", "lazy", "insubordinat", "excuse", "doesn't trust", "does not trust", "unnecessary", "toxic", "bad attitude"]);
        r.namedStory = has(ctx.v("frame", "nolanStory"), DISC_WORDS.nolanStory);
        r.deeper = has(ctx.v("frame", "deeper"), DISC_WORDS.deeper);
        r.labels = discUsesLabels(ctx.v("frame", "nolanStory") + " " + ctx.v("frame", "deeper"));

        const items = [];
        items.push(r.facts >= 2 && !r.factsInterpretation
          ? obs("strength", "FACTS", "You grounded the problem in what is known: the suspense, the inputs and the competing board requirement.")
          : r.factsInterpretation
            ? obs("consider", "FACTS", "Some of what you listed as fact is interpretation of someone's motives. Keep those in the assumptions column.")
            : obs("consider", "FACTS", "List the hard facts: the 1600 suspense, the 1200 internal deadline, the two paralegals on the separation board, the 1030 sync."));
        items.push(r.namedStory
          ? obs("strength", "NOLAN'S STORY", "You named the interpretation the guide warns about: that a request for clarity is resistance. Simmons's request is not necessarily resistance.")
          : obs("consider", "NOLAN'S STORY", "Nolan feels Simmons is turning a straightforward task into an unnecessary discussion. What story is he telling himself about why she is asking?"));
        items.push(r.deeper
          ? obs("strength", "THE DEEPER PROBLEM", "You looked past the tasking to the recurring friction over communication, delegation, decision rights and the NCOIC's role.")
          : obs("consider", "THE DEEPER PROBLEM", "The tasking is the immediate problem. Simmons's last sentence points to the enduring one: the team thinks she only passes along decisions already made."));
        if (r.labels) {
          items.push(obs("caution", "LABELS", "Explaining Simmons or Nolan by their DISC letters can replace looking at what each of them actually did."));
        }
        return {
          title: "Leadership Check: Facts and Stories",
          items,
          closing: "<strong>Both can be right.</strong><p>Nolan's pressure to move quickly is not inherently wrong. Simmons's request for clarity and context is not necessarily resistance.</p>"
        };
      },
      continueLabel: "Plan Your Response →"
    },

    /* ---------- PHASE 03: PLAN ---------- */
    {
      id: "plan",
      label: "PHASE 03 · 1000 · FIVE MINUTES",
      title: "Plan Before You Speak",
      intro: ["You are MAJ Nolan. You have five minutes to respond to SSG Simmons before the 1030 operations synchronization meeting. Decide what matters most before you open your mouth."],
      fields: [
        { type: "heading", text: "If speed, accuracy and the separation board conflict, what is protected first?" },
        { id: "protect", type: "choice", options: [
          { value: "accuracy", label: "The accuracy of the readiness update" },
          { value: "board", label: "The separation board" },
          { value: "speed", label: "The 1200 internal suspense" },
          { value: "simmons", label: "Let Simmons decide the tradeoff" }
        ] },
        { id: "protectReason", type: "textarea", rows: 3, min: 15, label: "Why?", showIf: "protect" },
        { id: "rights", type: "textarea", rows: 3, min: 20, label: "What can Simmons decide without coming back to you?" },
        { id: "nolanDecides", type: "text", min: 5, label: "What will you decide personally?" },
        { id: "checkBack", type: "text", min: 3, label: "When will the two of you check back?", placeholder: "e.g., 1400 today" },
        { type: "heading", text: "Two questions you will ask Simmons" },
        { id: "q1", type: "text", min: 8, label: "Question 1" },
        { id: "q2", type: "text", min: 8, label: "Question 2" },
        { id: "adapt", type: "text", min: 8, label: "One behavior you will change in this conversation" }
      ],
      submitLabel: "Commit to the Plan",
      errorMessage: "Pick what is protected and why, then fill in decision rights, your own decision, a check-back time, two questions and one behavior to change.",
      analyze(ctx) {
        const r = ctx.record.plan;
        r.protect = ctx.v("plan", "protect");
        const rights = ctx.v("plan", "rights");
        r.rightsSpecific = rights.length >= 40 && has(rights, ["reassign", "re-task", "retask", "shift", "move", "adjust",
          "pull", "assign", "who works", "sequence", "schedule", "format", "suspense", "internal", "own", "decide",
          "authority", "approve", "extend", "prioritiz", "task"]);
        r.checkBackTime = DISC_TIME.test(ctx.v("plan", "checkBack"));
        r.openQuestions = ["q1", "q2"].filter(id => has(ctx.v("plan", id), ["what", "how", "which", "where", "tell me", "walk me", "talk me"])).length;
        r.adaptTargets = has(ctx.v("plan", "adapt"), DISC_WORDS.dAdapt);

        const items = [];
        items.push(r.protect === "simmons"
          ? obs("consider", "PRIORITY", "Simmons asked you what to protect. Handing the tradeoff back gives her authority without the priority she asked for.")
          : obs("strength", "PRIORITY", "You decided what gets protected, so Simmons can make tradeoffs without guessing."));
        items.push(r.rightsSpecific
          ? obs("strength", "DECISION RIGHTS", "You named decisions Simmons can make on her own. That answers the question she brought you.")
          : obs("consider", "DECISION RIGHTS", "Name the actual decisions: who she can move, what she can resequence, what she can push back on without coming to you."));
        items.push(r.checkBackTime
          ? obs("strength", "CHECK-BACK", "You set a clock time for the check-back.")
          : obs("consider", "CHECK-BACK", "Give the check-back a clock time. \"Keep me posted\" leaves both of you guessing."));
        items.push(r.openQuestions >= 1
          ? obs("strength", "QUESTIONS", "At least one of your questions is open, which invites Simmons's execution assessment instead of a yes.")
          : obs("consider", "QUESTIONS", "Questions that can be answered yes or no can produce agreement without commitment. Try starting with what or how."));
        items.push(r.adaptTargets
          ? obs("strength", "ADAPTATION", "Your adaptation targets a D/i risk the guide names: moving too fast, interrupting, or solving it personally.")
          : obs("consider", "ADAPTATION", "The guide's adaptation for a D/i leader is to slow down enough to get an execution assessment, listen without interrupting, and give clear priorities and decision rights."));
        return { title: "Check the Plan Before You Speak", items };
      },
      continueLabel: "Simmons Is in Your Doorway →"
    },

    /* ---------- PHASE 04: THE CONVERSATION ---------- */
    {
      id: "opening",
      label: "PHASE 04 · 1000 · NOLAN'S OFFICE",
      title: "The Conversation",
      speakers: [{ id: "simmons", name: "SSG Rachel Simmons", lines: [
        "\"Sir/Ma'am, we can make this happen, but I need to know what you want protected if there is a tradeoff: speed, accuracy, or the separation board. I also need to understand what decisions you expect me to make without coming back to you. The team is beginning to think I only pass along messages after you have already made the decisions.\""
      ] }],
      fields: [
        { id: "nolanOpening", type: "textarea", rows: 7, label: "What do you say to Simmons? (Your 60-second response.)" }
      ],
      submitLabel: "Say It",
      validate(ctx) {
        if (ctx.v("opening", "nolanOpening").length < 60) {
          return { feedback: { title: "Give Simmons more to work with.", items: [
            obs("consider", "YOUR RESPONSE", "Acknowledge her concern, state the mission and priority, ask for her assessment, set decision rights and name a follow-up point.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const text = ctx.v("opening", "nolanOpening");
        const r = ctx.record.opening;
        r.text = text;
        r.ack = has(text, DISC_WORDS.acknowledge);
        r.priority = has(text, DISC_WORDS.priority);
        r.asked = has(text, DISC_WORDS.askAssessment);
        r.rights = has(text, DISC_WORDS.rights);
        r.checkBack = has(text, DISC_WORDS.checkBack) || (DISC_TIME.test(text.replace(/\b(1600|1200|0830|1030|1000)\b/g, "")) && has(text, [" at ", " by "]));
        r.dismissive = has(text, DISC_WORDS.dismissive);
        r.takeover = has(text, DISC_WORDS.takeover);
        r.variant = !r.asked ? "risk" : !r.rights ? "rights" : "recommend";

        const items = [];
        items.push(r.ack
          ? obs("strength", "ACKNOWLEDGMENT", "You acknowledged Simmons's concern before moving to the task.")
          : obs("consider", "ACKNOWLEDGMENT", "Simmons told you how the team sees her role. Did she hear that you heard it?"));
        items.push(r.priority
          ? obs("strength", "PRIORITY", "You stated what matters most if something has to give.")
          : obs("consider", "PRIORITY", "She asked a direct question: speed, accuracy or the board? Your response doesn't clearly answer it."));
        items.push(r.asked
          ? obs("strength", "EXECUTION ASSESSMENT", "You asked for Simmons's assessment before committing the team.")
          : obs("consider", "EXECUTION ASSESSMENT", "You gave direction without asking for her read on execution. That is the D/i risk of moving from problem to action too fast."));
        items.push(r.rights
          ? obs("strength", "DECISION RIGHTS", "You told Simmons what she owns.")
          : obs("consider", "DECISION RIGHTS", "Simmons asked what she can decide without coming back to you. Make that explicit."));
        items.push(r.checkBack
          ? obs("strength", "CHECK-BACK", "You set a follow-up point.")
          : obs("consider", "CHECK-BACK", "Name when you two will check back."));
        if (r.dismissive) {
          items.push(obs("caution", "MINIMIZING", "Part of your response could tell Simmons her concern is an obstacle. That is the D/i risk of minimizing input under pressure."));
        }
        if (r.takeover) {
          items.push(obs("caution", "TAKING IT BACK", "You may be pulling the work back to yourself, which is the pattern Simmons is describing."));
        }
        return {
          title: "Leadership Analysis: Your Response",
          items,
          closing: "<strong>Adapting is not lowering the standard.</strong><p>The deadline holds. What changes is how much Simmons understands about what matters most and what she owns.</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.opening;
        let lines;
        if (r.variant === "risk") {
          lines = ["\"Before I commit the team, I need to flag one execution risk. Do you want the risk now, or should I make the adjustment and update you at a specific time?\""];
        } else if (r.variant === "rights") {
          lines = ["\"I can execute, but I need an answer to two questions: What work is protected if the timeline slips, and what decisions do you expect me to make without coming back to you?\""];
        } else {
          const when = ctx.v("plan", "checkBack") || "the time you set";
          lines = ctx.v("plan", "protect") === "board"
            ? ["\"Roger. Bottom line: I keep both paralegals on the board and pull the section data with the rest of the team. The risk is the risk assessment; it'll be thinner than you'd like by 1200.\"",
               `"My recommendation: I bring you the raw inputs at 1200 and you shape the risk piece. I'll update you at ${escapeHTML(when)}, or sooner if something breaks."`]
            : ["\"Roger. Bottom line: we make 1200 if I move one of the two paralegals off board prep this morning and put them back on it this afternoon. The risk is the board packet; I'll get a second set of eyes on it before it goes.\"",
               `"That's my recommendation. I'll update you at ${escapeHTML(when)}, or sooner if something breaks."`];
        }
        return { speakers: [{ id: "simmons", name: "SSG Simmons", lines }] };
      },
      continueLabel: "Respond →"
    },

    /* ---------- DECISION 05: STAY IN THE CONVERSATION ---------- */
    {
      id: "reply",
      label: "DECISION POINT 05 · STAY IN THE CONVERSATION",
      title: "What does Simmons need from you now?",
      intro: ["Simmons has answered. Before you reply, look at what you planned."],
      recall: [
        { label: "What you planned to protect", value: ctx => ctx.label("plan", "protect") },
        { label: "Decision rights you planned", value: ctx => ctx.v("plan", "rights") }
      ],
      fields: [
        { id: "nolanReply", type: "textarea", rows: 6, label: "How do you respond to Simmons?" }
      ],
      submitLabel: "Deliver Response",
      validate(ctx) {
        if (ctx.v("reply", "nolanReply").length < 40) {
          return { feedback: { title: "Stay in the conversation.", items: [
            obs("consider", "YOUR RESPONSE", "Answer what Simmons just asked. The 1030 sync is coming, but this conversation decides how the next 30 hours go.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const text = ctx.v("reply", "nolanReply");
        const r = ctx.record.reply;
        const variant = ctx.record.opening.variant;
        r.text = text;
        r.invitedRisk = has(text, ["go ahead", "tell me", "what's the risk", "what is the risk", "give me the risk",
          "now", "walk me through", "what do you need", "let's hear", "let me hear", "i want to hear", "what's your", "what is your"]);
        r.priority = has(text, DISC_WORDS.priority);
        r.rights = has(text, DISC_WORDS.rights);
        r.answeredBoth = r.priority && r.rights;
        r.endorsed = has(text, ["approve", "approved", "concur", "do it", "go with", "good plan", "that works", "roger",
          "agree", "make it happen", "execute", "your plan", "good call", "sounds good", "i like"]);
        r.checkBack = has(text, DISC_WORDS.checkBack) || DISC_TIME.test(text.replace(/\b(1600|1200|0830|1030|1000)\b/g, ""));
        r.dismissive = has(text, DISC_WORDS.dismissive);
        r.takeover = has(text, DISC_WORDS.takeover);

        const items = [];
        if (variant === "risk") {
          items.push(r.invitedRisk
            ? obs("strength", "LISTENING", "You took the risk now instead of waving it off. That is the adaptation the guide asks of a D/i leader.")
            : obs("consider", "LISTENING", "Simmons offered you the risk. Taking it now costs a minute; finding out at 1130 costs more."));
        } else if (variant === "rights") {
          items.push(r.answeredBoth
            ? obs("strength", "CLARITY", "You answered both of her questions: what is protected and what she decides.")
            : obs("consider", "CLARITY", "Simmons asked two direct questions. Make sure both have an answer she could repeat to the team."));
        } else {
          items.push(r.endorsed
            ? obs("strength", "TRUSTING THE RECOMMENDATION", "Simmons led with a bottom line and a recommendation, and you let it stand or adjusted it. That is how her request turns into ownership.")
            : obs("consider", "TRUSTING THE RECOMMENDATION", "Simmons gave you a bottom line and a recommendation. Say clearly whether you approve it, so she isn't left passing along a decision she didn't make."));
        }
        items.push(r.checkBack || ctx.record.opening.checkBack
          ? obs("strength", "CHECK-BACK", "There is a follow-up point both of you can name.")
          : obs("consider", "CHECK-BACK", "Neither response set a time to check back. Without one, either of you may step in too early or too late."));
        if (r.dismissive) {
          items.push(obs("caution", "MINIMIZING", "Your reply may read as impatience with her concern rather than a decision about it."));
        }
        if (r.takeover) {
          items.push(obs("caution", "TAKING IT BACK", "Your reply may pull the work back to you, which is the habit the team already notices."));
        }
        return {
          title: "Leadership Analysis: Staying in It",
          items,
          closing: "<strong>Speed and clarity are not opposites.</strong><p>A short pause for the execution assessment is usually faster than fixing a misunderstood tasking later.</p>"
        };
      },
      response: { note: "The 1030 sync comes and goes. The team starts on the inputs." },
      continueLabel: "1130: The Phone Rings →"
    },

    /* ---------- INJECT ---------- */
    {
      id: "inject",
      label: "INJECT · 1130",
      title: "The Timeline Moves",
      inject: {
        time: "1130",
        text: "The deputy commander's executive officer calls MAJ Nolan directly. The commander now wants a draft by 1300 rather than 1600. At the same time, a paralegal tells SSG Simmons that the separation board packet contains a possible error requiring immediate attention."
      },
      intro: ["You and Simmons have three minutes to decide the revised plan."],
      fields: [
        { type: "heading", text: "What receives priority now?" },
        { id: "priority", type: "choice", options: [
          { value: "commander", label: "The commander's 1300 draft" },
          { value: "packet", label: "The separation board packet error" },
          { value: "split", label: "Both: Simmons owns one, you own the other" }
        ] },
        { id: "stops", type: "textarea", rows: 3, min: 20, label: "What work stops, continues, or is reassigned?" },
        { id: "authority", type: "textarea", rows: 3, min: 15, label: "What can Simmons decide without returning to you?" },
        { id: "comms", type: "textarea", rows: 3, min: 15, label: "Who tells the team, and what do you tell the XO or the commander?" },
        { id: "stress", type: "text", min: 10, label: "Which of your default responses will you manage under this stress, and how?" }
      ],
      submitLabel: "Commit the Revised Plan",
      errorMessage: "Pick the priority and answer each question. Three minutes is short, but every answer counts.",
      analyze(ctx) {
        const r = ctx.record.inject;
        r.priority = ctx.v("inject", "priority");
        r.stops = ctx.v("inject", "stops");
        const all = [r.stops, ctx.v("inject", "authority"), ctx.v("inject", "comms"), ctx.v("inject", "stress")].join(" ");
        r.takeover = has(all, DISC_WORDS.takeover);
        r.authority = ctx.v("inject", "authority").length >= 25 && !has(ctx.v("inject", "authority"), ["nothing", "none", "no decisions", "come back to me", "check with me first"]);
        r.upward = has(ctx.v("inject", "comms"), DISC_WORDS.upward);
        r.simmonsTellsTeam = has(ctx.v("inject", "comms"), ["simmons", "she tells", "she will tell", "ncoic", "ssg"]);
        const before = ctx.record.plan.protect;
        r.priorityShift = (before === "board" && r.priority === "commander") || ((before === "speed" || before === "accuracy") && r.priority === "packet");

        const items = [];
        items.push(r.takeover
          ? obs("caution", "TAKING IT BACK", "Under the new timeline, your plan pulls work back to you. The guide asks facilitators to watch for exactly this: Nolan resisting the impulse to take all tasks back personally.")
          : obs("strength", "OWNERSHIP HELD", "Under more pressure, you did not pull the work back to yourself."));
        items.push(r.authority
          ? obs("strength", "AUTHORITY", "Simmons still has decisions she can make without you, even with the timeline cut by three hours.")
          : obs("consider", "AUTHORITY", "If every decision now routes through you, you become the bottleneck at the moment speed matters most."));
        items.push(r.upward
          ? obs("strength", "MANAGING UPWARD", "You planned what to tell the XO or commander, not only what to tell the team.")
          : obs("consider", "MANAGING UPWARD", "The timeline changed from above. What does the commander need to hear about what a 1300 draft will and won't include?"));
        if (r.simmonsTellsTeam) {
          items.push(obs("strength", "WHO TELLS THE TEAM", "Simmons communicates the revised plan. That speaks directly to her concern that she only passes along decisions already made."));
        }
        if (r.priorityShift) {
          items.push(obs("consider", "PRIORITY CHANGED", "Your priority changed from what you told Simmons at 1000. That can be the right call, but she and the team need to hear the change and the reason from you."));
        }
        return {
          title: "Leadership Analysis: Under Pressure",
          items,
          closing: "<strong>Under stress, defaults get louder.</strong><p>For a D/i leader the pull is to take everything back and move. The test is whether ownership stays where you put it at 1000.</p>"
        };
      },
      continueLabel: "Look Past the Deadline →"
    },

    /* ---------- DECISION 07: 30-DAY AGREEMENT ---------- */
    {
      id: "agreement",
      label: "DECISION POINT 07 · THE NEXT 30 DAYS",
      title: "From One Deadline to a Working Agreement",
      intro: ["The deadline is one day. The friction between Nolan and Simmons has been building for longer. What observable agreement would show that the two of you improved over the next 30 days?"],
      fields: [
        { type: "heading", text: "What Nolan will do" },
        { id: "nolanOne", type: "text", label: "Leader action 1" },
        { id: "nolanTwo", type: "text", label: "Leader action 2", optional: true },
        { type: "heading", text: "What you will ask of Simmons" },
        { id: "askSimmons", type: "text", label: "Your ask" },
        { id: "standingRights", type: "textarea", rows: 3, label: "Standing decision rights for Simmons" },
        { id: "measure", type: "textarea", rows: 4, label: "What will show improvement in 30 days?" }
      ],
      submitLabel: "Commit to the Agreement",
      validate(ctx) {
        const v = id => ctx.v("agreement", id);
        if (v("nolanOne").length < 5 || v("askSimmons").length < 5 || v("standingRights").length < 15 || v("measure").length < 20) {
          return { feedback: { title: "Make the agreement observable.", items: [
            obs("consider", "AGREEMENT", "Name at least one thing Nolan will do, one thing you'll ask of Simmons, her standing decision rights, and what improvement will look like.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const r = ctx.record.agreement;
        r.nolan = ["nolanOne", "nolanTwo"].map(id => ctx.v("agreement", id)).filter(Boolean);
        r.askSimmons = ctx.v("agreement", "askSimmons");
        r.rights = ctx.v("agreement", "standingRights");
        r.measure = ctx.v("agreement", "measure");
        r.targetsD = has(r.nolan.join(" "), DISC_WORDS.dAdapt.concat(["priority", "brief", "intent", "before", "won't", "will not", "don't", "do not", "include her", "with simmons"]));
        r.observable = has(r.measure, DISC_WORDS.observable);
        r.asksRecommendation = has(r.askSimmons, DISC_WORDS.recommendAsk);

        const items = [];
        items.push(r.targetsD
          ? obs("strength", "NOLAN'S SIDE", "Your commitments for Nolan target his D/i defaults instead of asking only Simmons to change.")
          : obs("consider", "NOLAN'S SIDE", "Nolan's commitments could more directly address how he tasks: priorities, decision rights, asking before deciding."));
        items.push(r.asksRecommendation
          ? obs("strength", "SIMMONS'S SIDE", "You asked Simmons for the adaptation the guide names for an S/c teammate: bottom line first, with a recommendation.")
          : obs("consider", "SIMMONS'S SIDE", "The guide's adaptation for Simmons is to state the bottom-line recommendation early, name the highest risk concisely and recommend a course of action."));
        items.push(r.observable
          ? obs("strength", "30-DAY EVIDENCE", "Your measure points to something the two of you could check together.")
          : obs("consider", "30-DAY EVIDENCE", "What would an observer see in 30 days that shows it worked? A habit, a meeting, a number, something the team says."));
        return {
          title: "From One Conversation to a Habit",
          items,
          closing: "<strong>Both leaders adapt.</strong><p>Adaptive leadership is not surrendering authority or lowering standards. It is communicating in a way that improves understanding, execution and trust.</p>"
        };
      }
    },

    /* ---------- REFLECTION ---------- */
    {
      id: "reflection",
      label: "REFLECTION · EXERCISE 3",
      title: "What will you test?",
      fields: [
        { id: "helpfulFriction", type: "textarea", rows: 5, min: 20, label: "Identify one recurring leadership interaction in which your DISC tendencies are helpful and one in which they may create friction." },
        { id: "adaptPlan", type: "textarea", rows: 5, min: 15, label: "What specific behavior will you use to adapt your approach during the next 30 days? From whom will you seek feedback on whether it worked?" }
      ],
      submitLabel: "Complete Exercise 3",
      errorMessage: "Take another moment with both reflections before completing the exercise.",
      analyze(ctx) {
        ctx.record.reflection.helpfulFriction = ctx.v("reflection", "helpfulFriction");
        ctx.record.reflection.adaptPlan = ctx.v("reflection", "adaptPlan");
        return null;
      },
      final: true
    }
  ],

  storyNotes(ctx) {
    const rec = ctx.record;
    const notes = [
      { storyline: "bct2-friction", key: "protectedFirst", label: "What Nolan protected first at 1000", value: ctx.label("plan", "protect") },
      { storyline: "bct2-friction", key: "decisionRights", label: "Decision rights Nolan gave Simmons", value: ctx.v("plan", "rights") },
      { storyline: "bct2-friction", key: "checkBack", label: "Check-back time they set", value: ctx.v("plan", "checkBack") },
      { storyline: "bct2-friction", key: "priorityAfterInject", label: "Priority after the 1300 change", value: ctx.label("inject", "priority") },
      { storyline: "bct2-friction", key: "nolanCommitments", label: "What Nolan committed to for 30 days", value: rec.agreement.nolan },
      { storyline: "bct2-friction", key: "askedOfSimmons", label: "What Nolan asked of Simmons", value: rec.agreement.askSimmons },
      { storyline: "bct2-friction", key: "standingRights", label: "Simmons's standing decision rights", value: rec.agreement.rights },
      { storyline: "bct2-friction", key: "thirtyDayMeasure", label: "What improvement should look like at 30 days", value: rec.agreement.measure }
    ];
    if (ctx.v("inject", "priority")) {
      notes.push({ storyline: "hq-brigades", key: "readinessUpdate2BCT", label: "Division legal-readiness update: how 2d BCT answered",
        value: `Protected first: ${ctx.label("plan", "protect").toLowerCase()}. When the commander moved the draft to 1300: ${ctx.label("inject", "priority").toLowerCase()}.` });
    }
    return notes;
  },

  aar: ctx => exercise3AAR(ctx)
});

/* =========================================
   PRIVATE LEADERSHIP AAR — EXERCISE 3
   ========================================= */

function exercise3AAR(ctx) {
  const r = ctx.record;
  const o = r.opening, rp = r.reply, inj = r.inject, pl = r.plan, ag = r.agreement;

  const soughtAssessment = o.asked || (o.variant === "risk" && rp.invitedRisk);
  const gaveRights = o.rights || rp.rights || pl.rightsSpecific;
  const spokeRights = o.rights || rp.rights;
  const checkBack = o.checkBack || rp.checkBack;
  const dismissive = o.dismissive || rp.dismissive;
  const tookBack = o.takeover || rp.takeover || inj.takeover;
  const labels = r.self.labels || r.frame.labels;

  let headline, pattern, intent, consequence, question, concept;

  if (tookBack) {
    headline = "When decisiveness becomes doing it yourself";
    pattern = "At some point, and most often when the timeline tightened, your plan pulled work back to Nolan. That is the recurring tendency the vignette describes: solving problems personally rather than leading through the team.";
    intent = "You wanted the mission done right and on time, and you trusted your own ability to deliver it. That instinct has probably served you well.";
    consequence = "Simmons's concern that the team sees her as a messenger gets confirmed. Next time, she may wait for you to decide rather than deciding herself, which makes you the bottleneck again.";
    question = "When the pressure rises, what would it take for you to keep ownership where you assigned it?";
    concept = "DISC: For a D/i leader, urgency and decisiveness are strengths. Under stress, the same tendencies can become interrupting, minimizing input and taking the work back.";
  } else if (!soughtAssessment) {
    headline = "Speed before understanding";
    pattern = "You moved from problem to direction without asking Simmons for her execution assessment, even when she offered to give you the risk.";
    intent = "You wanted to protect the deadline and keep momentum before the 1030 sync. Urgency is not wrong here.";
    consequence = "Simmons may agree without being committed, and the risk she wanted to raise surfaces later, when it is more expensive to fix.";
    question = "What is the shortest question you could ask that would get you the information you're currently skipping?";
    concept = "Adaptive communication: The guide's adaptation for a D/i leader is to slow down just enough to seek an execution assessment and listen without interrupting.";
  } else if (!spokeRights) {
    headline = "Clear on the mission, unclear on who decides";
    pattern = "You asked for Simmons's view and kept the deadline in front of both of you, but your words to her did not make clear what she can decide on her own.";
    intent = "You wanted to stay responsive to Simmons while keeping control of a high-visibility product.";
    consequence = "Without explicit decision rights, Simmons either checks with you on everything or decides and hopes. Either way, the team keeps seeing her as the one who passes along your decisions.";
    question = "Which decisions in your section could you hand to your NCOIC permanently, and have you said so out loud?";
    concept = "Delegation and decision rights: Adapting communication does not mean giving up authority. It means being explicit about who owns which decisions.";
  } else if (labels) {
    headline = "Labels in place of behavior";
    pattern = "Your planning was solid, but some of your reasoning explained people by their DISC letters rather than by what they did.";
    intent = "You were trying to use the framework, which is the point of the exercise.";
    consequence = "A label can feel like an explanation and stop you from looking further. \"She's an S\" tells you less than \"she asked what she owns.\"";
    question = "When you notice yourself reaching for a label, what behavior are you actually reacting to?";
    concept = "DISC as a tool: It should not tell you who you are allowed to be, or who anyone else is. It should help you recognize a default and choose the behavior the situation requires.";
  } else if (soughtAssessment && gaveRights && checkBack && !dismissive) {
    headline = "You adapted without lowering the standard";
    pattern = "You kept the deadline, asked for Simmons's assessment, made her decision rights explicit and set a time to check back. Under the 1130 inject, ownership stayed where you put it.";
    intent = "You wanted the product on time and a better working relationship with your NCOIC, and you treated those as the same goal.";
    consequence = "Simmons has what she asked for: a priority, decisions she owns and a way to recommend before she is told. The test is whether it holds next week, without a facilitator watching.";
    question = "Which part of this conversation felt least natural to you, and how will you practice it when there's no deadline forcing it?";
    concept = "Adaptive communication: The goal is to communicate in a way that improves understanding, execution and trust, without surrendering authority or standards.";
  } else {
    headline = "Balancing speed, clarity and trust";
    pattern = "Your responses mixed direction, inquiry and delegation. No single pattern stood out in what this prototype could detect.";
    intent = "You tried to meet the deadline and answer Simmons's concerns at the same time.";
    consequence = "Whether it works depends on whether Simmons could now repeat the priority, her decision rights and the check-back time to the team.";
    question = "If Simmons briefed the team right after your conversation, what would she say you decided, and what would she say she owns?";
    concept = "DISC and adaptive leadership: A tendency can be an asset in one situation and a liability in another. The skill is noticing which one you're in.";
  }

  const checklist = [
    ["Nolan stated the required outcome and priority", o.priority || rp.priority],
    ["Nolan asked for Simmons's assessment", soughtAssessment],
    ["Nolan responded to concerns without dismissing them", !dismissive],
    ["Roles and decision rights were made explicit", spokeRights],
    ["A check-back time was set", checkBack],
    ["Ownership stayed with the team under the 1130 inject", !inj.takeover]
  ];

  const quote = text => `<blockquote class="student-evidence"><p>${escapeHTML(text)}</p></blockquote>`;
  const panel = (heading, content) => `<div class="analysis-item"><span>${heading}</span><p>${content}</p></div>`;

  return `
    <p class="section-label">EXERCISE 3 COMPLETE · PRIVATE LEADERSHIP REFLECTION</p>
    <div class="summary-heading">${headline}</div>
    <p class="small-text">This reflection is for you. It is not a grade, a personality assessment, or an evaluation submitted to faculty.</p>

    <div class="analysis-list">
      <div class="analysis-item"><span>WHAT YOU SAID AT 1000</span>${quote(o.text)}</div>
      <div class="analysis-item"><span>WHAT YOU SAID AFTER SIMMONS ANSWERED</span>${quote(rp.text)}</div>
      <div class="analysis-item"><span>WHAT YOU DID WHEN THE TIMELINE MOVED</span>${quote(inj.stops)}</div>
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
        <span>OBSERVER CHECKLIST (FROM THE HANDOUT, NOLAN'S SIDE)</span>
        <ul class="checklist">${checklist.map(([item, ok]) => `<li class="${ok ? "yes" : "no"}"><strong>${ok ? "Seen" : "Not detected"}</strong> ${item}</li>`).join("")}</ul>
      </div>
      ${panel("CONNECTION TO THE LEADERSHIP CURRICULUM", concept)}
      ${panel("YOUR 30-DAY AGREEMENT", `${ag.targetsD && ag.observable ? "Your agreement asks something of Nolan and gives you both something to check." : "Look again at whether your agreement changes how Nolan tasks, and whether you could tell in 30 days that it worked."} This agreement is saved to the 2d Brigade storyline, so a later scenario can come back to it.`)}
    </div>

    <div class="reflection-card">
      <p class="section-label">YOUR OWN REFLECTION</p>
      <p><strong>Where your tendencies help and where they create friction:</strong></p>
      <p>${escapeHTML(r.reflection.helpfulFriction)}</p>
      <p><strong>What you will test, and who you'll ask:</strong></p>
      <p>${escapeHTML(r.reflection.adaptPlan)}</p>
    </div>

    <div class="feedback-principle">
      <p>"DISC is useful only if it increases your behavioral options. The assessment should not tell you who you are allowed to be. It should help you recognize your default response, understand how others may experience you, and intentionally choose the behavior the situation requires."</p>
    </div>

    <p class="small-text">This analysis uses selected language patterns and decisions, not full natural-language understanding. The observations are hypotheses for reflection, not definitive conclusions about your leadership.</p>
  `;
}
