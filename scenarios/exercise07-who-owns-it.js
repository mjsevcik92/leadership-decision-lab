"use strict";

/* =========================================
   EXERCISE 7: Who Owns It
   Delegation • Intent • Check-ins
   Player: MAJ Jordan Ellis (Chief of Military Justice)
   Source: the scenario map, row 7 (Delegation). There is no facilitator
   guide for this topic in the GDP Seminars folder yet, so the story and
   the feedback are proposed. When a guide is added, replace the
   "From the scenario" closings and the curriculum panel in the AAR with
   its questions and objectives.
   Concepts used: commander's intent and mission orders (Army mission
   command doctrine) and task-relevant maturity (from the High Output
   Management block in Exercise 6).
   ========================================= */

/* Keyword lists for the feedback. Edit freely; matching is lower-case
   "contains". */
const WO_WORDS = {
  purpose: ["purpose", "why", "so that", "in order to", "the point", "the goal", "the cg", "general", "confidence", "fair", "trust in"],
  endState: ["end state", "done looks like", "success", "by day", "14 days", "fourteen days", "two weeks", "recommendation", "charging decision", "decision by", "deliver", "product"],
  constraints: ["limit", "don't", "do not", "without", "before anything", "nothing goes", "press", "media", "public affairs", "no contact", "clear with", "run it by", "check with me", "bring me", "not authorized", "only"],
  askHart: ["?", "what does", "what do you", "when do you", "how often", "what would", "who else", "by when", "what's the", "what is the", "does the cg", "what counts"],
  maturity: ["experience", "experienced", "ready", "readiness", "done this", "handled", "fraud", "records", "track record", "prepared", "skill", "first big", "never led", "maturity"],
  workload: ["workload", "caseload", "overload", "too much", "three trials", "3 trials", "plate", "bandwidth", "capacity", "busy", "available", "time"],
  develop: ["develop", "grow", "learn", "stretch", "second chair", "second-chair", "next time", "opportunity", "mentor", "experience for", "build"],
  explain: ["because", "the reason", "why", "this case needs", "what this needs", "honest", "here's why", "here is why"],
  path: ["next", "second chair", "second-chair", "role", "you'll", "you will", "i want you", "i need you", "opportunity", "when you", "get you", "build toward", "work on"],
  promise: ["next big case is yours", "next one is yours", "the next one's yours", "i promise", "guarantee"],
  decisionRights: ["you decide", "your call", "you own", "you can", "on your own", "without me", "you don't need", "you do not need", "decide on your own", "authority", "your decision",
    "bring me", "come to me", "check with me first", "before you", "i decide", "my call", "elevate", "raise"],
  cadence: ["monday", "tuesday", "wednesday", "thursday", "friday", "weekly", "twice a week", "every other day", "day 3", "day 7", "day 10", "15 minutes", "fifteen minutes", "check-in", "check in", "sync"],
  triggers: ["if ", "anything", "immediately", "right away", "as soon as", "trigger", "surprise", "defense counsel", "the cg", "press", "witness", "changes", "new evidence", "call me", "tell me the same day", "same day"],
  micromanage: ["every day", "daily report", "end of every day", "cc me on everything", "cc me on all", "copy me on everything", "send me everything", "everything through me", "before you send anything", "run everything by me", "every email"],
  ownUp: ["on me", "my fault", "i should have", "i don't know yet", "i do not know yet", "i'll find out", "i will find out", "i'll get back", "i will get back", "let me check", "within the hour", "by 1", "in an hour"],
  protectLead: ["captain martinez", "cpt martinez", "captain kim", "cpt kim", "captain reed", "cpt reed", "martinez is", "kim is", "reed is", "the lead", "trial counsel is", "has it", "is handling", "is on it", "owns it"],
  backstop: ["second chair", "second-chair", "kim", "martinez", "backstop", "back stop", "check", "review", "with me", "paired", "pair", "mentor"],
  credit: ["you brief", "you'll brief", "you will brief", "you present", "your recommendation", "your work", "you did", "good work", "strong", "solid", "well done", "i agree", "i'm with you", "i am with you", "back you", "behind you"],
  questionsBack: ["?", "walk me through", "help me understand", "why", "what about", "what if", "how would"]
};

function woLeadName(ctx) {
  const c = ctx.v("who", "choice");
  return { reed: "CPT Reed", martinez: "CPT Martinez", kim: "CPT Kim", pair: "CPT Martinez", self: "you" }[c] || "the lead counsel";
}

registerScenario({
  id: "s07-who-owns-it",
  number: 7,
  exercise: "Exercise 7",
  title: "Who Owns It",
  topics: "Delegation • Intent • Check-ins",
  when: "Quarter 2 · Ellis's fourth month as Chief of Military Justice",
  boardBlurb: "A high-visibility case arrives with one line from COL Hart. CPT Reed volunteers, CPT Martinez is better prepared and CPT Kim is overloaded. Who owns it?",
  player: "ellis",
  playerName: "MAJ Jordan Ellis",
  storylines: ["ellis-transition"],

  /* Role notes are not shown to students. They will become each
     character's AI instructions later. */
  cast: [
    {
      id: "ellis",
      part: "Player; Chief of Military Justice, four months in",
      roleNotes: [
        "Learning delegation and section leadership (orientation). Still the person the SJA calls first, and still tempted to take the big cases personally.",
        "The test is whether Ellis can turn one line of intent into a clear hand-off, pick the owner by readiness and workload, and stay informed without taking the case back."
      ]
    },
    {
      id: "hart",
      part: "Staff Judge Advocate; sends one line of intent and expects field grades to run with it",
      roleNotes: [
        "Strategic, candid, decisive; can communicate intent too briefly and be impatient with inefficiency (orientation).",
        "Answers clarifying questions directly if Ellis asks them in one short message. Does not volunteer more than one line otherwise.",
        "On day 6, calls Ellis directly after hearing about the defense counsel's request. Wants a straight answer, not a full brief."
      ]
    },
    {
      id: "reed",
      part: "Trial counsel; volunteers first",
      roleNotes: [
        "Ambitious; sometimes overestimates readiness (orientation). Has not yet led a contested case to verdict.",
        "If not chosen, asks directly whether it's about experience. Takes an honest answer with a real role better than reassurance."
      ]
    },
    {
      id: "martinez",
      part: "Trial counsel; best prepared for this kind of case",
      roleNotes: [
        "Methodical and strong with witnesses; less comfortable in aggressive exchanges (orientation). Has handled two records cases before.",
        "The company commander's civilian defense counsel is aggressive. Martinez will handle it if Ellis is clear about what Martinez decides alone and when to call."
      ]
    },
    {
      id: "kim",
      part: "Trial counsel and informal leader; three trials in the next thirty days",
      roleNotes: [
        "Experienced informal leader (orientation). Will take the case if asked, and something else will slip. Says so if Ellis asks."
      ]
    }
  ],

  recap(ctx) {
    const lines = [];
    if (Story.has("ellis-transition", "coreValues")) {
      lines.push(`You told the section you lead by these values: ${escapeHTML(Story.get("ellis-transition", "coreValues"))}.`);
    }
    if (Story.has("ellis-transition", "taskingChange")) {
      lines.push(`After CPT Kim's feedback on late taskings, you changed how work reaches the section: ${escapeHTML(Story.get("ellis-transition", "taskingChange"))}.`);
    }
    if (!lines.length) {
      lines.push("You are four months into the job as Chief of Military Justice. You've learned that taskings handed down late and without context cost the section more than they cost you, and that CPT Kim will tell you the truth if you ask.");
    }
    return lines;
  },

  situation: [
    "You are MAJ Jordan Ellis, four months in as Chief of Military Justice. The section is steadier than when you arrived. Your own calendar is not: you still carry two cases yourself because they felt too important to hand off.",
    "At 0715 a new case arrives. A company commander is accused of falsifying training records before a readiness certification, and the division commander has already asked about it twice.",
    "This exercise is proposed from the scenario map; there is no facilitator guide for it yet. It asks who should own the case, what they need from you to own it, and how you stay informed without taking it back.",
    "<strong>Your challenge:</strong> Hand off a case that matters, to the right person, with enough intent and check-ins that you don't need to take it back."
  ],

  characterCard: {
    id: "hart",
    label: "PERSON OF INTEREST",
    details: [
      ["Role", "Staff Judge Advocate."],
      ["From the orientation", "Expects field grades to operate independently; can communicate intent too briefly."],
      ["What you don't know yet", "What \"keep me informed\" means to COL Hart."]
    ]
  },

  context: [
    {
      type: "table",
      label: "THE TRIAL COUNSEL",
      headers: ["", "Readiness for this case", "Workload this month"],
      rows: [
        ["CPT Zachary Reed", "Volunteered within ten minutes. Bright and eager; has not yet led a contested case to verdict.", "Two cases, both early"],
        ["CPT Sophia Martinez", "Has handled two records cases. Methodical, strong with witnesses; less comfortable with aggressive opposing counsel.", "Moderate; one trial in five weeks"],
        ["CPT Lauren Kim", "Most experienced; the section's informal leader.", "Three trials in the next thirty days"]
      ],
      note: "The company commander has hired an aggressive civilian defense counsel."
    },
    {
      type: "panel",
      label: "THE CONCEPT",
      title: "Delegation is a hand-off, not a handover",
      paragraphs: [
        "Mission command asks leaders to give clear intent (the purpose, the end state and the limits) and then let subordinates decide how. Delegating a task without intent leaves the subordinate guessing; delegating it without check-ins leaves the leader guessing.",
        "Task-relevant maturity, from the High Output Management block, says how closely to supervise depends on the person's experience with this kind of task, not on rank or eagerness."
      ]
    }
  ],

  newRecord: () => ({
    intent: { questions: "", intent: "", askedHart: false, purpose: false, endState: false, constraints: false },
    who: { choice: "", why: "", maturity: false, workload: false, develop: false },
    talk: { text: "", explained: false, path: false, promised: false },
    handoff: { text: "", checkins: "", decisionRights: false, cadence: false, triggers: false, micromanage: false },
    call: { choice: "", hart: "", ownedUp: false, protectedLead: false, adjusted: false },
    review: { choice: "", text: "", credit: false, questioned: false },
    reflection: { holdOn: "", trust: "" }
  }),

  steps: [

    /* ---------- DECISION 01: ONE LINE OF INTENT ---------- */
    {
      id: "intent",
      label: "DECISION POINT 01 · 0715 · COL HART'S EMAIL",
      title: "One line of intent",
      inject: {
        time: "0715, your inbox",
        text: "From COL Hart, subject line \"Training records case\": \"This one is high visibility. Get it right and keep me informed.\" Attached are the commander's inquiry and the unit's records."
      },
      intro: [
        "That's all of it. Before you hand this to anyone, decide what you need to know and what you'll tell whoever owns it."
      ],
      fields: [
        { id: "questions", type: "textarea", rows: 4, min: 20, label: "What, if anything, do you ask COL Hart before you hand this off? Write the message." },
        { id: "intent", type: "textarea", rows: 4, min: 40, label: "Write the intent you'll give the trial counsel who owns it: the purpose, what done looks like, and any limits." }
      ],
      errorMessage: "Write what you'd ask COL Hart, if anything, and the intent you'll hand down.",
      analyze(ctx) {
        const r = ctx.record.intent;
        r.questions = ctx.v("intent", "questions");
        r.intent = ctx.v("intent", "intent");
        r.askedHart = has(r.questions, WO_WORDS.askHart);
        r.purpose = has(r.intent, WO_WORDS.purpose);
        r.endState = has(r.intent, WO_WORDS.endState);
        r.constraints = has(r.intent, WO_WORDS.constraints);

        const items = [];
        items.push(r.askedHart
          ? obs("strength", "ASKING UP", "You asked COL Hart what \"right\" and \"informed\" mean before passing the case down. A two-line question now saves a reworked case later.")
          : obs("consider", "ASKING UP", "\"Get it right and keep me informed\" leaves a lot to guess. What does Hart need, by when, and what would Hart want to hear first?"));
        items.push(r.purpose
          ? obs("strength", "THE PURPOSE", "Your intent says why the case matters. When something unexpected happens, the purpose is what lets the trial counsel decide without calling you.")
          : obs("consider", "THE PURPOSE", "Add the why. \"So the command and the CG can trust the result\" tells the trial counsel what to protect when a choice comes up."));
        items.push(r.endState
          ? obs("strength", "WHAT DONE LOOKS LIKE", "You said what the end product is and when it's due.")
          : obs("consider", "WHAT DONE LOOKS LIKE", "Name the product and the date: a charging recommendation, by when, to whom."));
        items.push(r.constraints
          ? obs("strength", "THE LIMITS", "You named limits. Limits tell the owner where their freedom ends, which is what makes the rest of it real.")
          : obs("consider", "THE LIMITS", "Is there anything the owner must not do without you, such as talking to the press or briefing the CG?"));
        return {
          title: "Leadership Check: Intent",
          items,
          closing: "<strong>From the scenario.</strong><p>When has someone handed you work with too little intent? What did you have to guess, and what did the guess cost?</p>"
        };
      },
      response(ctx) {
        if (ctx.record.intent.askedHart) {
          return { speakers: [{ id: "hart", name: "COL Hart", lines: [
            "\"Fair questions. The CG wants confidence the command acted fairly and fast. I want a charging recommendation in fourteen days, and I hear about anything before it reaches the CG, the defense or the press.\""
          ] }] };
        }
        return { note: "You don't hear anything more from COL Hart. Whoever takes the case will work from the one line and your intent." };
      },
      continueLabel: "Choose the Owner →"
    },

    /* ---------- DECISION 02: WHO OWNS IT ---------- */
    {
      id: "who",
      label: "DECISION POINT 02 · 0800",
      title: "Who owns it?",
      intro: [
        "Look at the trial counsel table above. CPT Reed has already stopped by to say, \"I'd like this one.\""
      ],
      fields: [
        { type: "heading", text: "Who leads the case?" },
        { id: "choice", type: "choice", options: [
          { value: "reed", label: "CPT Reed: volunteered, and needs a big case to grow" },
          { value: "martinez", label: "CPT Martinez: best prepared for a records case" },
          { value: "pair", label: "CPT Martinez leads, with CPT Reed as second chair" },
          { value: "kim", label: "CPT Kim: most experienced, even with three trials coming" },
          { value: "self", label: "Keep it yourself; it's too visible to hand off" }
        ] },
        { id: "why", type: "textarea", rows: 3, min: 25, label: "Why that choice? Say what you weighed." }
      ],
      submitLabel: "Assign It",
      errorMessage: "Choose who leads the case and say why.",
      analyze(ctx) {
        const r = ctx.record.who;
        r.choice = ctx.v("who", "choice");
        r.why = ctx.v("who", "why");
        r.maturity = has(r.why, WO_WORDS.maturity);
        r.workload = has(r.why, WO_WORDS.workload);
        r.develop = has(r.why, WO_WORDS.develop);

        const items = [];
        if (r.choice === "pair") {
          items.push(obs("strength", "OWNER AND DEVELOPMENT", "Martinez brings the experience this case needs, and Reed gets a real seat in a big case. Two goals, one assignment."));
        } else if (r.choice === "martinez") {
          items.push(obs("strength", "READINESS FIRST", "You matched the case to the person most ready for it. Consider whether Reed could learn from it too, without carrying it."));
        } else if (r.choice === "reed") {
          items.push(obs("caution", "EAGERNESS ISN'T READINESS", "Reed volunteered first and wants to grow, both good things. A high-visibility case against aggressive defense counsel is a hard first lead; if you go this way, plan a close backstop."));
        } else if (r.choice === "kim") {
          items.push(obs("caution", "THE SAFE PICK", "Kim would do it well, and three trials in thirty days means something else slips. Giving the best work to the busiest person is how strong performers burn out."));
        } else if (r.choice === "self") {
          items.push(obs("caution", "KEEPING IT", "Visibility is exactly when it's hardest to delegate, and exactly when your section learns whether you trust them. You're also already carrying two cases."));
        }
        items.push(r.maturity
          ? obs("strength", "TASK-RELEVANT MATURITY", "You weighed experience with this kind of case, not just rank or enthusiasm.")
          : obs("consider", "TASK-RELEVANT MATURITY", "Who has handled a records case before? Readiness for this task matters more than general talent."));
        items.push(r.workload
          ? obs("strength", "WORKLOAD", "You looked at what else is on each person's plate.")
          : obs("consider", "WORKLOAD", "Check the third column of the table. Who can actually take on fourteen days of this?"));
        return {
          title: "Leadership Analysis: Choosing the Owner",
          items,
          closing: "<strong>From the scenario.</strong><p>Who on your last team always got the important work? Was that because they were the best choice, or the safest?</p>"
        };
      },
      response(ctx) {
        const c = ctx.record.who.choice;
        if (c === "reed") {
          return { speakers: [{ id: "kim", name: "CPT Kim", lines: ["\"Reed will work hard on it. Who's backstopping Reed when the defense counsel starts filing motions?\""] }] };
        }
        if (c === "self") {
          return { speakers: [{ id: "reed", name: "CPT Reed", lines: ["\"Understood. Is there any part of it I could take?\""] }],
            note: "Kim catches your eye from across the hall. You have two other cases due this month." };
        }
        return { speakers: [{ id: "reed", name: "CPT Reed", lines: ["\"Can I ask why not me? Is it because I haven't led a big case yet?\""] }] };
      },
      continueLabel: "Answer →"
    },

    /* ---------- DECISION 03: THE CONVERSATION ---------- */
    {
      id: "talk",
      label: "DECISION POINT 03 · SAME MORNING",
      title: "The honest answer",
      intro: [
        "Whatever you chose, someone just asked you a direct question. How you answer tells the whole section how assignments get made."
      ],
      fields: [
        { id: "text", type: "textarea", rows: 5, min: 40, label: "What do you say back? Write it as you'd say it." }
      ],
      submitLabel: "Answer",
      errorMessage: "Write what you say back.",
      analyze(ctx) {
        const r = ctx.record.talk;
        r.text = ctx.v("talk", "text");
        r.explained = has(r.text, WO_WORDS.explain);
        r.path = has(r.text, WO_WORDS.path);
        r.promised = has(r.text, WO_WORDS.promise);

        const items = [];
        items.push(r.explained
          ? obs("strength", "THE REAL REASON", "You gave the actual reason. People accept a decision they disagree with far more easily than one they don't understand.")
          : obs("consider", "THE REAL REASON", "Say why, plainly. If it's experience with this kind of case, say that; it's more respectful than vague reassurance."));
        items.push(r.path
          ? obs("strength", "A WAY FORWARD", "You named a role or a next step. That turns a no into a plan.")
          : obs("consider", "A WAY FORWARD", "What can they do now, on this case or the next one, that builds toward leading a case like this?"));
        if (r.promised) {
          items.push(obs("caution", "A PROMISE YOU MAY NOT KEEP", "\"The next big one is yours\" is easy to say and hard to keep. You don't know what the next case will need."));
        }
        return {
          title: "Leadership Check: Explaining the Call",
          items,
          closing: "<strong>From the scenario.</strong><p>How do you tell an eager subordinate \"not yet\" without teaching them to stop volunteering?</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.talk;
        const c = ctx.v("who", "choice");
        if (c === "self") {
          return { note: r.path ? "Reed takes the witness list and the records review. It's the first part of the case you haven't done yourself." : "Reed goes back to the two early cases. You start reading the records at 2100." };
        }
        if (c === "reed") {
          return r.path
            ? { speakers: [{ id: "kim", name: "CPT Kim", lines: ["\"Good. Then let's make sure Reed knows who to call before the first motion lands.\""] }] }
            : { speakers: [{ id: "kim", name: "CPT Kim", lines: ["\"Okay. I just don't want Reed finding out alone what that defense counsel is like.\""] }] };
        }
        if (r.explained && r.path) {
          return { speakers: [{ id: "reed", name: "CPT Reed", lines: ["\"Okay. That's fair. I'd rather hear it straight.\""] }] };
        }
        return { speakers: [{ id: "reed", name: "CPT Reed", lines: ["\"Roger.\""] }], note: "Reed doesn't stop by your office the rest of the week." };
      },
      continueLabel: "Hand It Off →"
    },

    /* ---------- DECISION 04: THE HAND-OFF ---------- */
    {
      id: "handoff",
      label: "DECISION POINT 04 · 1000 · THE HAND-OFF",
      title: "What they decide, and what comes to you",
      intro: [
        "You sit down with the lead counsel for fifteen minutes. (If you kept the case, this is the conversation with Reed about the part Reed is taking.)",
        "The defense counsel is aggressive, the CG is watching and COL Hart wants to hear things first."
      ],
      recall: [
        { label: "Your intent", value: ctx => ctx.v("intent", "intent") },
        { label: "Who leads", value: ctx => ctx.label("who", "choice") }
      ],
      fields: [
        { id: "text", type: "textarea", rows: 5, min: 50, label: "What do you tell them? Include what they decide on their own and what comes to you first." },
        { id: "checkins", type: "textarea", rows: 3, min: 20, label: "Check-ins: when do you meet, and what should make them call you sooner?" }
      ],
      submitLabel: "Hand It Off",
      errorMessage: "Write the hand-off and the check-ins.",
      analyze(ctx) {
        const r = ctx.record.handoff;
        r.text = ctx.v("handoff", "text");
        r.checkins = ctx.v("handoff", "checkins");
        r.decisionRights = has(r.text, WO_WORDS.decisionRights);
        r.cadence = has(r.checkins, WO_WORDS.cadence);
        r.triggers = has(r.checkins, WO_WORDS.triggers);
        r.micromanage = has(r.text + " " + r.checkins, WO_WORDS.micromanage);

        const items = [];
        items.push(r.decisionRights
          ? obs("strength", "DECISION RIGHTS", "You said what they decide alone and what comes to you. That's the line that makes ownership real.")
          : obs("consider", "DECISION RIGHTS", "Say it out loud: \"You decide the witness order and the motions response. Anything that reaches the CG or the press comes to me first.\""));
        items.push(r.cadence
          ? obs("strength", "A SET CHECK-IN", "You set a regular time to meet. Regular check-ins mean neither of you has to wonder.")
          : obs("consider", "A SET CHECK-IN", "Give the check-in a day and a length. How close should it be for this person on this case?"));
        items.push(r.triggers
          ? obs("strength", "CALL ME SOONER IF", "You named what should trigger an early call. That's how news reaches you before it reaches COL Hart.")
          : obs("consider", "CALL ME SOONER IF", "Name what can't wait for the next check-in: contact from the defense counsel, new evidence, anything the CG might hear about."));
        if (r.micromanage) {
          items.push(obs("caution", "OWNERSHIP OR SUPERVISION?", "Daily reports or copying you on everything is close supervision, not delegation. Match it to their readiness, and say when it will loosen."));
        }
        return {
          title: "Leadership Check: The Hand-off",
          items,
          closing: "<strong>From the scenario.</strong><p>What's the difference between staying informed and staying in charge?</p>"
        };
      },
      continueLabel: "Day 6 →"
    },

    /* ---------- INJECT: THE CALL ---------- */
    {
      id: "call",
      label: "INJECT · DAY 6 · 1530",
      title: "COL Hart is on the line",
      inject: {
        time: "Day 6, 1530, your desk phone",
        text: "COL Hart: \"I just heard from the CG's aide that the company commander's attorney wants a meeting with the command. Where are we?\" You didn't know about the request. Your next check-in isn't until tomorrow."
      },
      speakers: [
        { id: "hart", name: "COL Hart", lines: ["\"I need to know before the CG does. That was the one thing.\""] }
      ],
      fields: [
        { type: "heading", text: "What do you do?" },
        { id: "choice", type: "choice", options: [
          { value: "own", label: "Tell Hart you'll have an answer within the hour, then call the lead counsel" },
          { value: "bluff", label: "Give Hart your best guess now so you don't look out of touch" },
          { value: "takeover", label: "Tell Hart you're taking the case over from here" },
          { value: "redirect", label: "Give Hart the lead counsel's number" }
        ] },
        { id: "hart", type: "textarea", rows: 4, min: 30, label: "What do you say to COL Hart, and then to the lead counsel?" }
      ],
      submitLabel: "Decide",
      errorMessage: "Choose what you do and write what you say.",
      analyze(ctx) {
        const r = ctx.record.call;
        r.choice = ctx.v("call", "choice");
        r.hart = ctx.v("call", "hart");
        r.ownedUp = has(r.hart, WO_WORDS.ownUp);
        r.protectedLead = has(r.hart, WO_WORDS.protectLead) && r.choice !== "takeover";
        r.adjusted = has(r.hart, WO_WORDS.triggers);

        const items = [];
        if (r.choice === "own") {
          items.push(obs("strength", "STRAIGHT AND FAST", "You told Hart what you know and when you'll know more. That keeps Hart's trust without guessing."));
        } else if (r.choice === "bluff") {
          items.push(obs("caution", "A GUESS UPWARD", "A confident guess to the SJA can become the CG's facts by dinner. \"I'll have it in an hour\" costs you less than being wrong."));
        } else if (r.choice === "takeover") {
          items.push(obs("caution", "TAKING IT BACK", "One missed call is a check-in problem, not a competence problem. Taking the case back fixes this afternoon and tells the lead, and the section, what delegation means to you."));
        } else if (r.choice === "redirect") {
          items.push(obs("caution", "PASSING IT DOWN", "Hart called you. Sending the SJA to your trial counsel puts them in a conversation you should be in."));
        }
        items.push(r.ownedUp
          ? obs("strength", "OWNING THE GAP", "You owned not knowing, without blaming the lead counsel to Hart.")
          : obs("consider", "OWNING THE GAP", "The gap is the check-in plan's, and the plan is yours. Say so to Hart, and fix it with the lead."));
        items.push(r.adjusted
          ? obs("strength", "TIGHTENING THE TRIGGER", "You named what should reach you the same day from now on. Adjusting the check-in is better than replacing the owner.")
          : obs("consider", "TIGHTENING THE TRIGGER", "Tell the lead counsel what should have triggered a call, so the next one comes to you first."));
        return {
          title: "Leadership Analysis: When the Check-in Misses",
          items,
          closing: "<strong>From the scenario.</strong><p>When a delegated task surprises you, how do you tell whether to tighten the check-ins or take it back?</p>"
        };
      },
      response(ctx) {
        const c = ctx.record.call.choice;
        if (c === "takeover") {
          return { note: "The lead counsel hands you the file without a word. You now carry three cases." };
        }
        if (c === "bluff") {
          return { speakers: [{ id: "hart", name: "COL Hart", lines: ["(At 1700) \"The aide says the meeting is tomorrow, not next week. Let's not do that again.\""] }] };
        }
        return { note: "The lead counsel got the request at 1400 and planned to raise it at tomorrow's check-in. You have the answer to COL Hart in forty minutes." };
      },
      continueLabel: "Day 14 →"
    },

    /* ---------- DECISION 06: THE RECOMMENDATION ---------- */
    {
      id: "review",
      label: "DECISION POINT 06 · DAY 14",
      title: "Not the call you would have made",
      intro: [
        "The charging recommendation is on your desk on time. It's careful and well supported. It recommends fewer charges than you would have: it drops two counts where the evidence is thinner, to focus on the ones that will hold up.",
        "You would have charged all of them. COL Hart's brief is at 1500."
      ],
      fields: [
        { type: "heading", text: "What do you do with it?" },
        { id: "choice", type: "choice", options: [
          { value: "back", label: "Back the recommendation, and have the lead counsel brief COL Hart with you there" },
          { value: "questions", label: "Ask the lead counsel to walk you through the two dropped counts before you decide" },
          { value: "overrule", label: "Add the two counts back and brief it yourself" },
          { value: "brief", label: "Keep the recommendation as written and brief it yourself" }
        ] },
        { id: "text", type: "textarea", rows: 4, min: 30, label: "What do you say to the lead counsel?" }
      ],
      submitLabel: "Decide",
      errorMessage: "Choose what you do and write what you say.",
      analyze(ctx) {
        const r = ctx.record.review;
        r.choice = ctx.v("review", "choice");
        r.text = ctx.v("review", "text");
        r.credit = has(r.text, WO_WORDS.credit);
        r.questioned = has(r.text, WO_WORDS.questionsBack);

        const items = [];
        if (r.choice === "back") {
          items.push(obs("strength", "OWNERSHIP TO THE END", "The lead counsel did the work and briefs it, with you there to back it. That's the payoff of delegating: the section grows, not just the case."));
        } else if (r.choice === "questions") {
          items.push(obs("strength", "UNDERSTAND BEFORE YOU OVERRULE", "Asking for the reasoning first respects the work and may change your mind. Decide after you hear it, and let them brief what you both agree on."));
        } else if (r.choice === "overrule") {
          items.push(obs("caution", "TAKING THE PEN", "Different from your call isn't the same as wrong. Overruling a well-supported recommendation without hearing it tells the lead their judgment was never really theirs."));
        } else if (r.choice === "brief") {
          items.push(obs("consider", "WHO BRIEFS?", "You kept their recommendation and took the brief. Hart's confidence in the lead counsel grows only if Hart hears it from them."));
        }
        items.push(r.credit
          ? obs("strength", "CREDIT", "You told the lead counsel what was good about the work, or put them in front of the SJA. Both build the next owner.")
          : obs("consider", "CREDIT", "Say what's strong about the recommendation. A careful product that dropped weak counts took judgment."));
        if (r.questioned && r.choice !== "back") {
          items.push(obs("strength", "QUESTIONS, NOT CORRECTIONS", "You asked about the reasoning instead of correcting it."));
        }
        return {
          title: "Leadership Check: Accepting Their Judgment",
          items,
          closing: "<strong>From the scenario.</strong><p>When a subordinate's sound judgment differs from yours, whose call is it, and how do you decide?</p>"
        };
      },
      continueLabel: "Close Out →"
    },

    /* ---------- REFLECTION ---------- */
    {
      id: "reflection",
      label: "REFLECTION JOURNAL · EXERCISE 7",
      title: "What you're holding onto",
      intro: [
        "Ellis still carries two cases that felt too important to hand off. Most leaders have something like that."
      ],
      fields: [
        { id: "holdOn", type: "textarea", rows: 5, min: 20, label: "What are you holding onto that someone on your team could own? What would you need to hand it off with confidence?" },
        { id: "trust", type: "textarea", rows: 3, optional: true, label: "Optional: When did a leader hand you something that mattered? What did they do that made it work, or not?" }
      ],
      submitLabel: "Complete Exercise 7",
      errorMessage: "Take another moment with the journal entry before completing the exercise.",
      analyze(ctx) {
        ctx.record.reflection.holdOn = ctx.v("reflection", "holdOn");
        ctx.record.reflection.trust = ctx.v("reflection", "trust");
        return null;
      },
      final: true
    }
  ],

  storyNotes(ctx) {
    const notes = [];
    const who = {
      reed: "CPT Reed led the training records case",
      martinez: "CPT Martinez led the training records case",
      pair: "CPT Martinez led the training records case, with CPT Reed as second chair",
      kim: "CPT Kim led the training records case on top of three trials",
      self: "Ellis kept the training records case"
    }[ctx.v("who", "choice")];
    const call = {
      own: "When COL Hart called on day 6, Ellis owned the gap and got an answer within the hour",
      bluff: "When COL Hart called on day 6, Ellis guessed and was wrong",
      takeover: "When COL Hart called on day 6, Ellis took the case back",
      redirect: "When COL Hart called on day 6, Ellis sent Hart to the lead counsel"
    }[ctx.v("call", "choice")];
    const review = {
      back: "the lead counsel briefed the recommendation to COL Hart",
      questions: "Ellis heard the lead counsel's reasoning before deciding",
      overrule: "Ellis added the dropped counts back and briefed it personally",
      brief: "Ellis briefed the lead counsel's recommendation personally"
    }[ctx.v("review", "choice")];
    if (who) notes.push({ storyline: "ellis-transition", key: "caseOwner", label: "Who got the training records case (Exercise 7)", value: who + "." });
    if (call || review) notes.push({ storyline: "ellis-transition", key: "delegationOutcome", label: "How the hand-off held up", value: [call, review].filter(Boolean).join("; ") + "." });
    if (ctx.v("handoff", "checkins")) notes.push({ storyline: "ellis-transition", key: "checkIns", label: "The check-ins Ellis set for the case", value: ctx.v("handoff", "checkins") });
    return notes;
  },

  aar: ctx => exercise7AAR(ctx)
});

/* =========================================
   PRIVATE LEADERSHIP AAR — EXERCISE 7
   ========================================= */

function exercise7AAR(ctx) {
  const r = ctx.record;
  const i = r.intent, w = r.who, t = r.talk, h = r.handoff, c = r.call, v = r.review;
  const clearIntent = i.purpose && (i.endState || i.constraints);
  const tookBack = c.choice === "takeover" || v.choice === "overrule";

  let headline, pattern, intent, consequence, question;

  if (w.choice === "self") {
    headline = "Kept it yourself";
    pattern = "The case mattered, so you kept it, on top of the two you already carry.";
    intent = "You wanted the most visible case in the section handled by the person accountable for it.";
    consequence = "The case may go well. The section learns that important work stays with the chief, and your calendar has no room for the next surprise.";
    question = "If you were reassigned tomorrow, who in the section could take this case over?";
  } else if (tookBack) {
    headline = "Handed it off, then took it back";
    pattern = "You delegated the case, and when it surprised you or went differently than you'd have done it, you took the pen back.";
    intent = "You wanted to protect COL Hart's trust and get the case right.";
    consequence = "The lead counsel learns that ownership lasts until the first surprise. The next owner will check with you before every decision, which is the opposite of what you need.";
    question = "What would have had to be true for you to tighten the check-ins instead of taking the case back?";
  } else if (w.choice === "reed" && !(h.cadence && h.triggers)) {
    headline = "Gave the eager one the keys";
    pattern = "You gave the case to the person who wanted it most, without a close backstop for a first big case.";
    intent = "You wanted to reward initiative and grow Reed.";
    consequence = "Reed may rise to it, or meet an aggressive defense counsel alone. Development works best when the stretch comes with support.";
    question = "What would a backstop for Reed have looked like on this case?";
  } else if (clearIntent && h.decisionRights && h.cadence && (c.choice === "own") && (v.choice === "back" || v.choice === "questions")) {
    headline = "Delegated by readiness, stayed informed";
    pattern = "You turned one line from COL Hart into clear intent, picked the owner by readiness and workload, set decision rights and check-ins, and backed the owner's judgment.";
    intent = "You wanted the case done well and the section stronger for it.";
    consequence = "The lead counsel now has a high-visibility case to their name, and COL Hart has heard from someone besides you. The test is whether you do it again with the next case that feels too important.";
    question = "Which was harder: handing it off on day 1, or backing a recommendation you wouldn't have made on day 14?";
  } else if (!clearIntent || !h.decisionRights) {
    headline = "Assigned, not handed off";
    pattern = "You picked an owner, and the intent and decision rights stayed thin.";
    intent = "You trusted the lead counsel to figure out what was needed.";
    consequence = "An owner without clear intent has to guess, or keep checking with you. Either way, the case is delegated in name more than in fact.";
    question = "What would the lead counsel say you expected from them on day 1?";
  } else {
    headline = "Delegation in progress";
    pattern = "You handed off the case with some of what the owner needed, and parts of the hand-off are still forming.";
    intent = "You wanted the case owned by someone other than you, and done right.";
    consequence = "Whether the hand-off holds depends on the check-ins working before the next surprise.";
    question = "What one thing would you add to your next hand-off?";
  }

  const checklist = [
    ["Asked COL Hart what \"right\" and \"informed\" meant", i.askedHart],
    ["Gave intent with a purpose", i.purpose],
    ["Gave an end state or limits", i.endState || i.constraints],
    ["Chose the owner by readiness for this kind of case", w.maturity && w.choice !== "self"],
    ["Weighed workload", w.workload],
    ["Gave the real reason, with a way forward", t.explained && t.path],
    ["Set what the owner decides alone and what comes to you", h.decisionRights],
    ["Set check-ins with a day and triggers for an earlier call", h.cadence && h.triggers],
    ["Owned the gap with COL Hart without taking the case back", c.choice === "own" || (c.ownedUp && c.choice !== "takeover")],
    ["Let the owner's sound judgment stand, or heard it first", v.choice === "back" || v.choice === "questions"]
  ];

  const quote = text => `<blockquote class="student-evidence"><p>${escapeHTML(text)}</p></blockquote>`;
  const panel = (heading, content) => `<div class="analysis-item"><span>${heading}</span><p>${content}</p></div>`;

  return `
    <p class="section-label">EXERCISE 7 COMPLETE · PRIVATE LEADERSHIP REFLECTION</p>
    <div class="summary-heading">${headline}</div>
    <p class="small-text">This reflection is for you. It is not a grade or an evaluation submitted to faculty.</p>

    <div class="analysis-list">
      <div class="analysis-item"><span>THE INTENT YOU GAVE</span>${quote(i.intent)}</div>
      <div class="analysis-item"><span>WHO LED THE CASE</span><p>${escapeHTML(ctx.label("who", "choice"))}</p></div>
      <div class="analysis-item"><span>YOUR HAND-OFF</span>${quote(h.text)}</div>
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
        <span>WHAT AN OBSERVER WOULD LOOK FOR</span>
        <ul class="checklist">${checklist.map(([item, ok]) => `<li class="${ok ? "yes" : "no"}"><strong>${ok ? "Seen" : "Not detected"}</strong> ${item}</li>`).join("")}</ul>
      </div>
      ${panel("CONNECTION TO THE LEADERSHIP CURRICULUM", "Delegation: this exercise is proposed from the scenario map and has no facilitator guide yet. It draws on commander's intent and mission orders from Army mission command doctrine, and on task-relevant maturity from the High Output Management block.")}
      ${panel("SAVED TO THE STORYLINES", "Who got the case, how the hand-off held up and the check-ins you set are saved to Ellis's storyline, so later exercises can come back to them.")}
    </div>

    <div class="reflection-card">
      <p class="section-label">YOUR OWN REFLECTION</p>
      <p><strong>What I'm holding onto, and what I'd need to hand it off:</strong></p>
      <p>${escapeHTML(r.reflection.holdOn)}</p>
      ${r.reflection.trust ? `<p><strong>A time a leader handed me something that mattered:</strong></p><p>${escapeHTML(r.reflection.trust)}</p>` : ""}
    </div>

    <p class="small-text">This analysis uses selected language patterns and decisions, not full natural-language understanding. The observations are hypotheses for reflection, not definitive conclusions about your leadership.</p>
  `;
}
