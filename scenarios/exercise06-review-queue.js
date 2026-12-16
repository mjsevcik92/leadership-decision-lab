"use strict";

/* =========================================
   EXERCISE 6: The Review Queue
   High Output Management • Work Visibility • Coaching
   Player: MAJ Allison Park (Chief, Administrative and Civil Law)
   Source: ADL GDP High Output Management in Practice, Facilitator Guide
   (learning outcomes, the "what to see" table, the one-on-one probes,
   the four office-management commitments and the "if the group lacks
   examples" prompts). The guide is discussion-based; the vignette follows
   the scenario map (row 6): Park's review queue is the section's
   bottleneck. Cho waits for confirmation, Thompson's drafts come back
   rewritten, and Brooks has stopped asking questions.
   ========================================= */

/* Keyword lists for the feedback. Edit freely; matching is lower-case
   "contains". */
const RQ_WORDS = {
  selfBottleneck: ["me", "my desk", "my review", "my inbox", "waiting on me", "waiting for me", "i'm the", "i am the", "with me", "my queue", "i haven't", "i have not",
    "i rewrote", "my rewrite", "on my", "sitting with me", "my approval", "review stage", "waiting on review", "waiting for review", "in review", "bottleneck"],
  flow: ["waiting", "stuck", "sitting", "stage", "review", "queue", "since", "days", "weeks", "three weeks", "3 weeks", "blocked", "bottleneck", "nobody", "no one", "not moving"],
  priority: ["most important", "priority", "first", "suspense", "commander", "thursday", "wednesday", "due", "deadline", "matters most", "highest"],
  tracker: ["tracker", "planner", "not on", "isn't on", "is not on", "missing", "no owner", "who owns", "visibility", "can't see", "cannot see", "board", "calendar"],
  meetingDecision: ["decide", "decision", "priorit", "owner", "who owns", "blocker", "next 7", "next seven", "next 14", "next two weeks", "this week", "suspense", "review date", "review dates", "conflict"],
  decisionLog: ["log", "notes", "record", "capture", "write down", "minutes", "tracker", "planner", "action items", "recorder", "keeps", "owns the"],
  delegateReview: ["cho review", "cho can review", "thompson can review", "peer review", "each other", "swap", "brooks can", "let cho", "let thompson", "trust", "light review",
    "spot check", "spot-check", "key issues", "only the", "focus on", "bell", "ltc bell", "ask bell"],
  negotiate: ["ask for", "push", "move the", "extension", "more time", "negotiate", "call the", "talk to the", "s-1", "recorder", "the board", "brigade", "commander's office", "tell bell", "ask bell", "let bell know"],
  catchSooner: ["calendar", "tracker", "planner", "one place", "single", "source of truth", "shared", "owner", "who owns", "suspense", "sync", "huddle", "stand-up", "standup",
    "weekly", "daily", "dates", "board dates", "whoever", "everyone can see", "notify", "update", "tell me"],
  coachWords: ["walk", "sit", "together", "show", "explain", "why", "what do you think", "how would you", "your call", "you decide", "teach", "learn", "next time", "pattern",
    "the two", "two things", "two issues", "finding", "citation", "comments", "mark", "fix it", "you fix", "back to you"],
  specificFix: ["finding", "citation", "cite", "regulation", "ar ", "paragraph", "para", "the conclusion", "recommendation", "two things", "two issues", "standard of proof",
    "preponderance", "evidence", "exhibit", "page"],
  praise: ["good", "strong", "solid", "well done", "nice", "great", "clear", "the analysis", "you got", "you did", "works", "right call", "agree"],
  rewriteWords: ["i'll fix", "i will fix", "i'll rewrite", "i will rewrite", "i rewrote", "i fixed", "i'll clean", "i will clean", "i'll take it", "i will take it", "leave it with me"],
  asks: ["?", "what", "how", "where", "help me understand", "walk me through", "tell me"],
  causes: ["stuck", "unsure", "not sure", "confus", "priority", "priorities", "workload", "too much", "how much", "what's getting in the way", "what is getting in the way",
    "blocking", "what do you need", "need from me", "need help", "afraid", "worried", "hesitant", "ask questions", "redact", "exemption"],
  safeToAsk: ["ok to ask", "okay to ask", "fine to ask", "should ask", "come to me", "ask me", "ask cho", "ask thompson", "no dumb", "not a dumb", "expected", "normal", "everyone", "new",
    "i didn't know", "i did not know", "when i was", "my first", "learning"],
  followUp: ["check in", "check back", "by tuesday", "by wednesday", "by thursday", "by friday", "by monday", "next week", "tomorrow", "in two days", "end of day", "first draft by",
    "let's meet", "15 minutes", "fifteen minutes", "one-on-one", "one on one", "weekly", "every"],
  surveillance: ["every day", "daily report", "report to me", "updates every", "every hour", "hourly", "cc me on everything", "cc me on all", "send me everything", "before you send anything",
    "everything through me", "all of it through me"],
  reason: ["because", "so that", "so we", "so i", "so the", "to make sure", "in order to", "which means", "that way", "why:", "reason"],
  indicators: ["days", "late", "overdue", "past", "aging", "age", "more than", "over ", "red", "yellow", "flag", "trigger", "threshold", "count", "number of", "how many", "queue", "waiting"],
  responder: ["who responds", "responds", "i ", "chief", "owner", "cho", "thompson", "brooks", "whoever", "escalate", "raise", "tell me", "bell"],
  cadence: ["monday", "tuesday", "wednesday", "thursday", "friday", "weekly", "every week", "biweekly", "every other", "daily", "monthly", "each week", "15 minutes", "30 minutes", "fifteen", "thirty"],
  oneOnOnes: ["one-on-one", "one on one", "1:1", "1-on-1", "individual", "each attorney", "each person", "coach", "develop"],
  oneSource: ["one", "single", "planner", "tracker", "shared calendar", "outlook", "teams", "source of truth", "authoritative", "one place", "same place"]
};

registerScenario({
  id: "s06-review-queue",
  number: 6,
  exercise: "Exercise 6",
  title: "The Review Queue",
  topics: "High Output Management • Work Visibility • Coaching",
  when: "Quarter 2 · one week in the Administrative and Civil Law section",
  boardBlurb: "Play MAJ Allison Park. Everyone in the section is busy, and the work keeps stopping at the same place: Park's desk.",
  player: "park",
  playerName: "MAJ Allison Park",
  storylines: ["park-perfectionism"],

  /* Role notes are not shown to students. They will become each
     character's AI instructions later. */
  cast: [
    {
      id: "park",
      part: "Player; Chief, Administrative and Civil Law",
      roleNotes: [
        "An excellent attorney who often rewrites junior attorneys' work instead of coaching them (orientation). Every product is right when it leaves the section, and most of them leave late.",
        "The test is whether Park can see that the review stage is the bottleneck, and build a rhythm that gives the section leverage instead of rescuing each case personally."
      ]
    },
    {
      id: "cho",
      part: "Administrative law attorney; waits for confirmation before acting",
      roleNotes: [
        "Thoughtful and hardworking; seeks confirmation in ambiguity (orientation). Has a finished ethics opinion that has been waiting for Park's look since last Tuesday, and won't send it without one.",
        "If given clear decision rights (\"you can sign out routine ethics opinions; bring me the close calls\"), takes them seriously and asks one good clarifying question."
      ]
    },
    {
      id: "thompson",
      part: "Administrative law attorney; drafts keep coming back rewritten",
      roleNotes: [
        "Confident and strong with senior clients; sometimes moves too quickly and misses details. Detailed supervision can feel like a lack of trust (orientation).",
        "Has stopped polishing drafts because \"Park rewrites them anyway.\" If Park points to two specific problems and gives the draft back, fixes both by the end of the day.",
        "If Park rewrites it again, says \"Roger, ma'am,\" and nothing else."
      ]
    },
    {
      id: "brooks",
      part: "Administrative law attorney, weeks out of initial training; has stopped asking questions",
      roleNotes: [
        "Motivated and intelligent; worries about appearing inexperienced (orientation).",
        "The FOIA response has sat for three weeks because he isn't sure how to apply one exemption and doesn't want to look slow by asking. Opens up only if Park asks questions and makes it normal not to know."
      ]
    },
    {
      id: "bell",
      part: "Deputy Staff Judge Advocate; asks about a suspense Park didn't know had moved",
      roleNotes: [
        "Organized and committed to developing leaders; may step in too early (orientation).",
        "Wants to know the section is on top of its suspenses. Will help move a date if asked early and plainly."
      ]
    }
  ],

  recap() {
    return [
      "MAJ Allison Park runs the Administrative and Civil Law section: CPT Daniel Cho, CPT Maya Thompson and 1LT Ethan Brooks. The section's work is excellent when it goes out. The orientation also notes that Park often rewrites junior attorneys' work instead of coaching them through it."
    ];
  },

  situation: [
    "You are MAJ Allison Park, Chief of Administrative and Civil Law. Your three attorneys are working hard. So are you: you were in the office until 2000 three nights last week.",
    "The brigade commanders still say the section is slow. Every product that leaves your desk is right. A lot of them leave late.",
    "This exercise follows the High Output Management in Practice discussion guide. It runs one week, Monday to Friday, and asks what a leader can actually see in the work, and what the leader does with it.",
    "<strong>Your challenge:</strong> Find where the work is waiting, and build a rhythm that gives the section leverage, instead of rescuing each case yourself."
  ],

  characterCard: {
    id: "park",
    label: "YOU",
    details: [
      ["Role", "Chief, Administrative and Civil Law."],
      ["From the orientation", "Excellent attorney; may rewrite junior attorneys' work instead of coaching."],
      ["What you don't know yet", "How much of the section's week is spent waiting for you."]
    ]
  },

  context: [
    {
      type: "table",
      label: "MONDAY 0730 · THE SECTION'S WORK",
      headers: ["Work", "Owner", "Where it is"],
      rows: [
        ["Ethics opinion: a unit gift offer", "CPT Cho", "Finished last Tuesday; waiting for your review"],
        ["AR 15-6 legal review for 2d Brigade", "CPT Thompson", "Your rewrite of the first draft went back Thursday; due to the commander Wednesday"],
        ["Financial liability review", "CPT Thompson", "Drafting; due Friday. Not on the section tracker"],
        ["Separation board legal advisor prep", "CPT Cho", "Board on Friday; prep notes waiting for your review"],
        ["FOIA response", "1LT Brooks", "\"In progress\" for three weeks; no questions asked"],
        ["Commander's policy memo", "You", "Rewriting it yourself; due Thursday"]
      ],
      note: "The section tracker in Planner lists four of these six. Your calendar has the board, but not the review time it needs."
    },
    {
      type: "table",
      label: "WHAT TO SEE (FROM THE GUIDE)",
      headers: ["What to see", "Question for the leader", "Failure mode"],
      rows: [
        ["Demand", "What new legal work arrived, and what matters most?", "Treating every request as equal"],
        ["Flow", "What waits at intake, drafting, review or external action?", "Counting busy people instead of output"],
        ["Timeliness", "Did advice reach the decision-maker in time?", "Speed at the expense of quality"],
        ["Quality", "Where is rework or preventable error recurring?", "Rewarding closure that only looks finished"],
        ["Capacity", "Who is overcommitted next week?", "Missing resource conflicts"]
      ]
    },
    {
      type: "panel",
      label: "THE CONCEPT",
      title: "Managerial leverage",
      paragraphs: [
        "A manager's output is the output of the team. Leverage comes from removing recurring constraints, not from personally rescuing each case.",
        "Meetings, trackers and one-on-ones help only when they improve a decision, coordination or someone's capability. Delegation should match task-relevant maturity, not rank."
      ]
    }
  ],

  newRecord: () => ({
    queue: { worry: "", waiting: "", namedSelf: false, namedFlow: false, namedPriority: false, namedTracker: false },
    sync: { choice: "", decision: "", decisionFocus: false, logged: false },
    collision: { plan: "", sooner: "", delegated: false, negotiated: false, rescuedAll: false, systemFix: false },
    draft: { choice: "", text: "", specific: false, praised: false, coached: false, rewrote: false },
    brooks: { text: "", asked: false, causes: false, safe: false, followUp: false, surveillance: false },
    rhythm: { tasking: "", calendar: "", visibility: "", develop: "", stop: "", reasons: 0, oneSource: false, cadence: false, indicators: false, responder: false, oneOnOnes: false, stopped: false, surveillance: false },
    reflection: { routine: "", ownHabit: "" }
  }),

  steps: [

    /* ---------- DECISION 01: WHERE IS THE WORK WAITING? ---------- */
    {
      id: "queue",
      label: "DECISION POINT 01 · MONDAY 0730",
      title: "Where is the work waiting?",
      intro: [
        "You have twenty minutes before the section sync. Look at the six items in the section's work table above.",
        "Everyone is busy. The question is where the work is actually stopping."
      ],
      fields: [
        { id: "worry", type: "textarea", rows: 3, min: 20, label: "Which item worries you most this week, and why?" },
        { id: "waiting", type: "textarea", rows: 4, min: 25, label: "Look at the \"Where it is\" column. Where is most of the work waiting, and what does that tell you?" }
      ],
      errorMessage: "Name the item that worries you and where the work is waiting.",
      analyze(ctx) {
        const r = ctx.record.queue;
        r.worry = ctx.v("queue", "worry");
        r.waiting = ctx.v("queue", "waiting");
        const both = r.worry + " " + r.waiting;
        r.namedSelf = has(r.waiting, RQ_WORDS.selfBottleneck);
        r.namedFlow = has(both, RQ_WORDS.flow);
        r.namedPriority = has(r.worry, RQ_WORDS.priority);
        r.namedTracker = has(both, RQ_WORDS.tracker);

        const items = [];
        items.push(r.namedSelf
          ? obs("strength", "THE BOTTLENECK", "You saw that three of the six items are waiting on you. That's the hardest thing for a strong attorney to notice, because each review feels like quality control.")
          : obs("consider", "THE BOTTLENECK", "Count how many items say \"waiting for your review\" or \"your rewrite.\" The section isn't slow at drafting; the work is stopping at your desk."));
        items.push(r.namedPriority
          ? obs("strength", "DEMAND", "You picked the item that matters most by its suspense and its decision-maker, not by which one you'd enjoy fixing.")
          : obs("consider", "DEMAND", "Every item feels important. Which one reaches a commander first, and what happens if it's late?"));
        items.push(r.namedTracker
          ? obs("strength", "VISIBILITY", "You noticed what the tracker doesn't show. Two of the six items aren't on it, so nobody, including you, can see the whole week.")
          : obs("consider", "VISIBILITY", "Planner shows four of six items. If you can't see the work, you can't see the conflict coming."));
        return {
          title: "Leadership Check: Seeing the Work",
          items,
          closing: "<strong>From the discussion guide.</strong><p>Think of a time personnel were busy but output lagged. What signal first showed the problem, and where was the bottleneck?</p>"
        };
      },
      continueLabel: "Go to the Section Sync →"
    },

    /* ---------- DECISION 02: THE MONDAY SYNC ---------- */
    {
      id: "sync",
      label: "DECISION POINT 02 · MONDAY 0800 · SECTION SYNC",
      title: "What is this meeting for?",
      intro: [
        "Cho, Thompson and Brooks are at the table. The sync usually runs forty-five minutes: each attorney briefs everything on their plate.",
        "You have thirty minutes before a call with 2d Brigade."
      ],
      recall: [
        { label: "Where you said the work is waiting", value: ctx => ctx.v("queue", "waiting") }
      ],
      fields: [
        { type: "heading", text: "How do you run it?" },
        { id: "choice", type: "choice", options: [
          { value: "roundrobin", label: "The usual: each attorney briefs status on everything" },
          { value: "queue", label: "Fifteen minutes on the work table: priorities, owners and review dates for the next two weeks" },
          { value: "email", label: "Cancel it and ask everyone to email you their status" },
          { value: "desk", label: "Skip it and work through the review stack at your desk" }
        ] },
        { id: "decision", type: "textarea", rows: 3, min: 20, label: "What decision should this meeting produce, and who writes it down?" }
      ],
      submitLabel: "Run the Sync",
      errorMessage: "Choose how you run the sync and say what decision it should produce.",
      analyze(ctx) {
        const r = ctx.record.sync;
        r.choice = ctx.v("sync", "choice");
        r.decision = ctx.v("sync", "decision");
        r.decisionFocus = has(r.decision, RQ_WORDS.meetingDecision);
        r.logged = has(r.decision, RQ_WORDS.decisionLog);

        const items = [];
        if (r.choice === "queue") {
          items.push(obs("strength", "A MEETING WITH A PURPOSE", "A short sync on the work itself, with owners and review dates, is the kind of meeting the guide says creates leverage: it changes what happens in the next two weeks."));
        } else if (r.choice === "roundrobin") {
          items.push(obs("caution", "STATUS, NOT DECISIONS", "Forty-five minutes of status tells everyone what they already know. Ask what decision the meeting enables; status updates can be asynchronous."));
        } else if (r.choice === "email") {
          items.push(obs("caution", "STATUS BY EMAIL", "Email collects status, but nobody sees the whole week together, and nobody can say \"that collides with mine.\""));
        } else if (r.choice === "desk") {
          items.push(obs("caution", "RESCUING THE STACK", "Working the stack yourself clears today's queue and keeps the cause. The section learns that the way work moves is through you."));
        }
        items.push(r.decisionFocus
          ? obs("strength", "THE DECISION", "You named a decision the meeting should produce: priorities, owners or review dates.")
          : obs("consider", "THE DECISION", "Name what changes because the meeting happened: what's first, who owns it, and when you'll review it."));
        items.push(r.logged
          ? obs("strength", "SOMEONE OWNS THE RECORD", "Someone captures the decisions and action items. Without that, the meeting's decisions live in four memories.")
          : obs("consider", "SOMEONE OWNS THE RECORD", "Who writes down the decisions and action items, and where do they live? The guide asks who owns the agenda, the decision log and the follow-up."));
        return {
          title: "Leadership Check: Battle Rhythm",
          items,
          closing: "<strong>From the discussion guide.</strong><p>Describe a meeting that helped an office deliver better legal advice, and one that consumed time without improving decisions. What was different?</p>"
        };
      },
      response(ctx) {
        const c = ctx.record.sync.choice;
        if (c === "queue") {
          return { speakers: [{ id: "cho", name: "CPT Cho", lines: ["\"Ma'am, the ethics opinion has been on your desk since last Tuesday. Can I send it if you don't have changes by noon?\""] }],
            note: "It's the first time anyone has asked the question out loud. You agree on a noon review for Cho, and the meeting ends in fifteen minutes." };
        }
        return { speakers: [{ id: "thompson", name: "CPT Thompson", lines: ["\"I'm waiting on your edits for the 15-6, ma'am. Same as last week.\""] }],
          note: "Nobody mentions the financial liability review or the Friday board. You head to your call." };
      },
      continueLabel: "Tuesday →"
    },

    /* ---------- INJECT: THE COLLISION ---------- */
    {
      id: "collision",
      label: "INJECT · TUESDAY 1400",
      title: "Two Thursdays",
      inject: {
        time: "Tuesday 1400, the hallway outside the DSJA's office",
        text: "LTC Bell stops you: \"The brigade commander wants the financial liability review Thursday, not Friday. Thompson's on it, right?\" Back at your desk, you find an email Cho received yesterday while you were at the staff sync: the separation board moved from Friday to Thursday at 0900. Cho didn't forward it."
      },
      speakers: [
        { id: "bell", name: "LTC Bell", lines: ["\"If Thursday is a problem, I'd rather hear it today than Thursday morning.\""] }
      ],
      intro: [
        "Thursday now holds the financial liability review, the board, your policy memo and whatever is left of Thompson's 15-6. You have about four hours of review time before Thursday, and you won't get them all at once."
      ],
      fields: [
        { id: "plan", type: "textarea", rows: 5, min: 40, label: "How do you handle Thursday? Who reviews what, what gets moved, and who do you tell?" },
        { id: "sooner", type: "textarea", rows: 3, min: 20, label: "What would have caught both changes on Monday instead of Tuesday afternoon?" }
      ],
      submitLabel: "Decide",
      errorMessage: "Say how you'll handle Thursday and what would have caught the changes sooner.",
      analyze(ctx) {
        const r = ctx.record.collision;
        r.plan = ctx.v("collision", "plan");
        r.sooner = ctx.v("collision", "sooner");
        r.delegated = has(r.plan, RQ_WORDS.delegateReview);
        r.negotiated = has(r.plan, RQ_WORDS.negotiate);
        r.rescuedAll = !r.delegated && has(r.plan, ["i'll review all", "i will review all", "review everything", "stay late", "tonight", "all night", "late night", "do it myself", "i'll do", "i will do", "i'll handle", "i will handle", "myself"]);
        r.systemFix = has(r.sooner, RQ_WORDS.catchSooner);

        const items = [];
        items.push(r.delegated
          ? obs("strength", "REVIEW BY MATURITY", "You didn't make every product wait for your full review. Matching how much you check to how ready the attorney is for that task is what the guide calls task-relevant maturity.")
          : obs("consider", "REVIEW BY MATURITY", "Does every product need your full review? Cho's routine ethics opinion and Thompson's 15-6 may need different levels of oversight."));
        items.push(r.negotiated
          ? obs("strength", "RAISING IT EARLY", "You used Bell's offer and raised the conflict on Tuesday, while there was still time to move something.")
          : obs("consider", "RAISING IT EARLY", "Bell said Thursday problems are better heard today. Is there a suspense you could ask to move, or an office you should call?"));
        if (r.rescuedAll) {
          items.push(obs("caution", "THE LATE NIGHT", "Staying late to review everything yourself saves Thursday. It also guarantees next week looks the same."));
        }
        items.push(r.systemFix
          ? obs("strength", "ONE SOURCE OF TRUTH", "You named a fix to the system, not just the week: a shared calendar or tracker that someone owns, so a changed date reaches everyone.")
          : obs("consider", "ONE SOURCE OF TRUTH", "Both changes reached one person and stopped. What shared calendar or tracker, owned by whom, would have shown them to the whole section?"));
        return {
          title: "Leadership Analysis: Synchronizing a Small Office",
          items,
          closing: "<strong>From the discussion guide.</strong><p>A court date changes while the section chief is away. What calendar or battle rhythm catches it?</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.collision;
        if (r.negotiated) {
          return { speakers: [{ id: "bell", name: "LTC Bell", lines: ["\"Thanks for telling me now. I'll get the brigade to take the financial liability review Friday at 0900. Don't make a habit of it.\""] }] };
        }
        return { speakers: [{ id: "bell", name: "LTC Bell", lines: ["\"Okay. Let me know if anything slips.\""] }],
          note: "Thursday stays as it is. You block Wednesday night on your calendar." };
      },
      continueLabel: "Wednesday →"
    },

    /* ---------- DECISION 04: THOMPSON'S DRAFT ---------- */
    {
      id: "draft",
      label: "DECISION POINT 04 · WEDNESDAY 0900",
      title: "The draft you could fix in an hour",
      intro: [
        "Thompson's second draft of the 15-6 legal review is in your inbox. It's due to the commander today. The analysis is sound. Two problems: one finding isn't tied to the evidence in the file, and a regulation is cited from an old version.",
        "You could fix both in an hour, and your version would read better. Your last rewrite went back on Thursday. This draft doesn't look like Thompson spent much time polishing it."
      ],
      fields: [
        { type: "heading", text: "What do you do with the draft?" },
        { id: "choice", type: "choice", options: [
          { value: "rewrite", label: "Fix it yourself; it's due today" },
          { value: "markup", label: "Mark the two problems and send it back with a noon deadline" },
          { value: "sit", label: "Sit with Thompson for twenty minutes and go through it together" },
          { value: "approve", label: "Send it as is; the analysis is sound" }
        ] },
        { id: "text", type: "textarea", rows: 4, min: 30, label: "What do you say to Thompson?" }
      ],
      submitLabel: "Decide",
      errorMessage: "Choose what you do with the draft and write what you say to Thompson.",
      analyze(ctx) {
        const r = ctx.record.draft;
        r.choice = ctx.v("draft", "choice");
        r.text = ctx.v("draft", "text");
        r.specific = has(r.text, RQ_WORDS.specificFix);
        r.praised = has(r.text, RQ_WORDS.praise);
        r.coached = (r.choice === "markup" || r.choice === "sit") && !has(r.text, RQ_WORDS.rewriteWords);
        r.rewrote = r.choice === "rewrite" || has(r.text, RQ_WORDS.rewriteWords);

        const items = [];
        if (r.choice === "rewrite") {
          items.push(obs("caution", "THE REWRITE", "The product will be right and on time. Thompson learns again that drafts don't need polish, because you'll rewrite them, and the queue stays at your desk."));
        } else if (r.choice === "approve") {
          items.push(obs("caution", "LETTING IT GO", "A finding that isn't tied to the evidence is a real risk to the commander. Trusting Thompson doesn't mean skipping the review that matters."));
        } else if (r.choice === "markup") {
          items.push(obs("strength", "GIVING IT BACK", "You named the problems and gave the draft back. Thompson fixes it, and learns what you look for."));
        } else if (r.choice === "sit") {
          items.push(obs("strength", "TWENTY MINUTES", "Twenty minutes together costs less than an hour of rewriting, and Thompson leaves knowing why the finding needs the evidence behind it."));
        }
        items.push(r.specific
          ? obs("strength", "SPECIFIC FEEDBACK", "You pointed to the actual problems: the finding and the citation. Specific feedback is easier to act on and harder to hear as mistrust.")
          : obs("consider", "SPECIFIC FEEDBACK", "Name the two problems. \"This needs work\" sounds like a judgment of Thompson; \"Finding 3 needs the witness statement behind it\" sounds like a fix."));
        items.push(r.praised
          ? obs("strength", "WHAT WORKS", "You said what's working in the draft. That tells Thompson the review isn't a sign of distrust.")
          : obs("consider", "WHAT WORKS", "The analysis is sound. Saying so tells Thompson the problems are two details, not a verdict on the work."));
        return {
          title: "Leadership Check: Review Without Rewriting",
          items,
          closing: "<strong>From the discussion guide.</strong><p>When did a leader's own tasking, review or meeting habits create the bottleneck? What changed?</p>"
        };
      },
      response(ctx) {
        const c = ctx.record.draft.choice;
        if (c === "rewrite") {
          return { speakers: [{ id: "thompson", name: "CPT Thompson", lines: ["\"Roger, ma'am.\""] }],
            note: "The review goes out at 1500, in your words. Thompson doesn't ask what changed." };
        }
        if (c === "approve") {
          return { speakers: [{ id: "thompson", name: "CPT Thompson", lines: ["\"Thanks, ma'am. Sending it now.\""] }],
            note: "At 1600 the brigade's executive officer calls to ask what evidence supports the third finding." };
        }
        return { speakers: [{ id: "thompson", name: "CPT Thompson", lines: ["\"Got it. I knew the finding was thin. I'll have it back to you by noon.\""] }],
          note: "The corrected draft arrives at 1140. You read it in ten minutes, and it goes out at 1200." };
      },
      continueLabel: "Thursday →"
    },

    /* ---------- DECISION 05: ONE-ON-ONE WITH BROOKS ---------- */
    {
      id: "brooks",
      label: "DECISION POINT 05 · THURSDAY 1600 · ONE-ON-ONE",
      title: "Three weeks \"in progress\"",
      intro: [
        "The board is done. You've kept fifteen minutes for 1LT Brooks, whose FOIA response has been \"in progress\" for three weeks. Brooks hasn't asked you a question since the second week.",
        "Output slipping can mean a skill gap, low motivation, too much work or unclear priorities. Each one needs a different answer."
      ],
      fields: [
        { id: "text", type: "textarea", rows: 6, min: 60, label: "What do you say and ask? Write it as you'd say it." }
      ],
      submitLabel: "Talk with Brooks",
      validate(ctx) {
        if (ctx.v("brooks", "text").length < 60) {
          return { feedback: { title: "Say a little more to Brooks.", items: [
            obs("consider", "YOUR OPENING", "Open the conversation and ask at least one question about what's getting in the way.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const r = ctx.record.brooks;
        r.text = ctx.v("brooks", "text");
        r.asked = has(r.text, RQ_WORDS.asks) && r.text.includes("?");
        r.causes = has(r.text, RQ_WORDS.causes);
        r.safe = has(r.text, RQ_WORDS.safeToAsk);
        r.followUp = has(r.text, RQ_WORDS.followUp);
        r.surveillance = has(r.text, RQ_WORDS.surveillance);

        const items = [];
        items.push(r.asked && r.causes
          ? obs("strength", "FINDING THE CAUSE", "You asked what's getting in the way before deciding what it means. Capability, motivation, workload and unclear priorities need different fixes.")
          : obs("consider", "FINDING THE CAUSE", "Ask before you diagnose: is Brooks stuck on the law, buried in other work, or unsure what matters most?"));
        items.push(r.safe
          ? obs("strength", "MAKING IT NORMAL TO ASK", "You made it normal not to know yet. A new attorney who worries about looking inexperienced needs to hear that asking is expected.")
          : obs("consider", "MAKING IT NORMAL TO ASK", "Brooks stopped asking questions in week two. Tell Brooks that asking is part of the job, and who to ask besides you."));
        items.push(r.followUp
          ? obs("strength", "A FOLLOW-UP YOU BOTH KNOW", "You agreed on a next check-in. A one-on-one is developmental when both of you know what happens next.")
          : obs("consider", "A FOLLOW-UP YOU BOTH KNOW", "End with a small, dated next step: a first cut of the exemption analysis by Monday, and fifteen minutes to go over it."));
        if (r.surveillance) {
          items.push(obs("caution", "TRACKING OR WATCHING?", "Daily reports or copying you on everything track the person instead of the work. The guide warns against surveillance and needless reporting."));
        }
        return {
          title: "Leadership Check: The One-on-One",
          items,
          closing: "<strong>From the discussion guide.</strong><p>What information surfaced in one-on-ones that never appeared in the meeting or the tracker?</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.brooks;
        if (r.asked && (r.causes || r.safe)) {
          return { speakers: [{ id: "brooks", name: "1LT Brooks", lines: [
            "\"Honestly, ma'am, I'm stuck on whether one exemption applies to the investigation summaries. I didn't want to ask again after the last time I asked something basic.\"",
            "\"I've rewritten the analysis four times.\""
          ] }],
            note: "It takes you ten minutes to walk through the exemption. Brooks takes notes and asks two more questions." };
        }
        return { speakers: [{ id: "brooks", name: "1LT Brooks", lines: ["\"It's coming along, ma'am. I'll have it to you soon.\""] }],
          note: "Brooks leaves. You still don't know why it has taken three weeks." };
      },
      continueLabel: "Friday →"
    },

    /* ---------- DECISION 06: THE OPERATING RHYTHM ---------- */
    {
      id: "rhythm",
      label: "DECISION POINT 06 · FRIDAY · ADOPT, MODIFY, STOP",
      title: "The smallest system that works",
      intro: [
        "The week is over and everything went out, some of it on time. Next week will look the same unless something changes.",
        "Use the guide's four office-management commitments. One sentence each, with a reason."
      ],
      recall: [
        { label: "What would have caught Tuesday's changes", value: ctx => ctx.v("collision", "sooner") }
      ],
      fields: [
        { id: "tasking", type: "textarea", rows: 2, min: 20, label: "1. Tasking and ownership: where is work captured, assigned, reviewed and closed, and who decides what you review?" },
        { id: "calendar", type: "textarea", rows: 2, min: 20, label: "2. Calendar and battle rhythm: which calendar is the one everyone trusts, and which recurring meeting covers the next 7 to 14 days?" },
        { id: "visibility", type: "textarea", rows: 2, min: 20, label: "3. Visibility and escalation: which two or three signs flag late work or a review backlog, and who acts on them?" },
        { id: "develop", type: "textarea", rows: 2, min: 20, label: "4. Feedback and development: how will you hold one-on-ones and coach?" },
        { id: "stop", type: "text", optional: true, label: "Optional: one thing you'll stop doing" }
      ],
      submitLabel: "Set the Rhythm",
      errorMessage: "Write one sentence for each of the four commitments.",
      analyze(ctx) {
        const r = ctx.record.rhythm;
        ["tasking", "calendar", "visibility", "develop", "stop"].forEach(f => { r[f] = ctx.v("rhythm", f); });
        r.reasons = ["tasking", "calendar", "visibility", "develop"].filter(f => has(r[f], RQ_WORDS.reason)).length;
        r.oneSource = has(r.tasking + " " + r.calendar, RQ_WORDS.oneSource);
        r.cadence = has(r.calendar, RQ_WORDS.cadence);
        r.indicators = has(r.visibility, RQ_WORDS.indicators);
        r.responder = has(r.visibility, RQ_WORDS.responder);
        r.oneOnOnes = has(r.develop, RQ_WORDS.oneOnOnes) && has(r.develop, RQ_WORDS.cadence);
        r.stopped = r.stop.length >= 5;
        r.surveillance = has(r.tasking + " " + r.visibility + " " + r.develop, RQ_WORDS.surveillance);

        const items = [];
        items.push(r.oneSource
          ? obs("strength", "ONE PLACE FOR THE WORK", "Work and dates live in one place everyone trusts. That's what would have caught Tuesday.")
          : obs("consider", "ONE PLACE FOR THE WORK", "Name the one tracker and the one calendar that count. Competing trackers are how a Thursday suspense hides."));
        items.push(r.cadence
          ? obs("strength", "A CADENCE", "Your recurring meeting has a day and a length. A small, regular sync beats a long, irregular one.")
          : obs("consider", "A CADENCE", "Give the meeting a day and a length: what's the smallest cadence that covers the next two weeks?"));
        items.push(r.indicators && r.responder
          ? obs("strength", "EARLY WARNING", "You chose signs that flag trouble early and named who acts on them. A tracker is useful only when someone uses it to decide.")
          : obs("consider", "EARLY WARNING", "Pick two or three signs, such as anything waiting for review more than two days, and say who acts when one turns up."));
        items.push(r.oneOnOnes
          ? obs("strength", "ONE-ON-ONES", "Regular one-on-ones are where Brooks's question would have surfaced in week two instead of week three.")
          : obs("consider", "ONE-ON-ONES", "How often, and with whom? The guide calls one-on-ones a high-leverage channel for coaching and accountability."));
        items.push(r.reasons >= 3
          ? obs("strength", "A REASON FOR EACH", "Most of your commitments come with a reason. Practices without reasons tend to become ritual.")
          : obs("consider", "A REASON FOR EACH", "The guide asks for a reason behind each practice. Add a \"because\": it's how you'll know later whether it still earns its time."));
        if (r.surveillance) {
          items.push(obs("caution", "VISIBILITY OR MICROMANAGEMENT?", "Part of your system tracks people's every step. Track the work, its constraints and its timeliness, not every minute of the people doing it."));
        }
        return {
          title: "Leadership Check: The Minimum Viable System",
          items,
          closing: "<strong>From the discussion guide.</strong><p>High output management is not whether we hold meetings or build dashboards; it is whether our people deliver better output.</p>"
        };
      },
      continueLabel: "Close Out →"
    },

    /* ---------- REFLECTION ---------- */
    {
      id: "reflection",
      label: "REFLECTION JOURNAL · EXERCISE 6",
      title: "Your next legal office",
      intro: [
        "The guide's final prompt, for the office you'll lead next, not Park's."
      ],
      fields: [
        { id: "routine", type: "textarea", rows: 5, min: 20, label: "What one management routine would you introduce in your next legal office, and what visible result would tell you it works?" },
        { id: "ownHabit", type: "textarea", rows: 3, optional: true, label: "Optional: When have your own tasking, review or meeting habits created a bottleneck?" }
      ],
      submitLabel: "Complete Exercise 6",
      errorMessage: "Take another moment with the journal entry before completing the exercise.",
      analyze(ctx) {
        ctx.record.reflection.routine = ctx.v("reflection", "routine");
        ctx.record.reflection.ownHabit = ctx.v("reflection", "ownHabit");
        return null;
      },
      final: true
    }
  ],

  storyNotes(ctx) {
    const notes = [];
    const did = {
      rewrite: "Rewrote Thompson's draft personally",
      markup: "Marked the two problems and gave Thompson's draft back",
      sit: "Went through Thompson's draft with Thompson",
      approve: "Sent Thompson's draft without fixing the two problems"
    }[ctx.v("draft", "choice")];
    if (did) notes.push({ storyline: "park-perfectionism", key: "draftReview", label: "What Park did with Thompson's 15-6 draft", value: did + "." });
    if (ctx.v("rhythm", "tasking")) notes.push({ storyline: "park-perfectionism", key: "reviewRhythm", label: "How Park's section captures, assigns and reviews work", value: ctx.v("rhythm", "tasking") });
    if (ctx.v("rhythm", "calendar")) notes.push({ storyline: "park-perfectionism", key: "battleRhythm", label: "Park's section calendar and weekly sync", value: ctx.v("rhythm", "calendar") });
    if (ctx.v("rhythm", "develop")) notes.push({ storyline: "park-perfectionism", key: "coachingPlan", label: "How Park holds one-on-ones and coaches", value: ctx.v("rhythm", "develop") });
    return notes;
  },

  aar: ctx => exercise6AAR(ctx)
});

/* =========================================
   PRIVATE LEADERSHIP AAR — EXERCISE 6
   ========================================= */

function exercise6AAR(ctx) {
  const r = ctx.record;
  const q = r.queue, s = r.sync, c = r.collision, d = r.draft, b = r.brooks, m = r.rhythm;
  const goodRhythm = m.oneSource && m.cadence && (m.indicators || m.oneOnOnes);

  let headline, pattern, intent, consequence, question;

  if (d.rewrote && (c.rescuedAll || s.choice === "desk")) {
    headline = "Rescued the cases, kept the bottleneck";
    pattern = "When the week got tight, the work came back to your desk: you worked the stack and rewrote the draft yourself.";
    intent = "You wanted every product to be right and on time, and you knew you could make it right fastest.";
    consequence = "This week's products went out. Next week's will wait at the same desk, and Thompson, Cho and Brooks will keep learning that the work moves through you.";
    question = "If you were away for two weeks, which of this week's products would have gone out on time?";
  } else if (m.surveillance || b.surveillance) {
    headline = "Visibility that watches people";
    pattern = "You made the work visible, and parts of your system track the people more than the work.";
    intent = "You wanted no more surprises like Tuesday.";
    consequence = "Thompson already hears detailed supervision as mistrust. Reporting that watches people tends to get compliance and lose candor.";
    question = "Which of your indicators would still be useful if nobody reported to you more than once a week?";
  } else if (!q.namedSelf && d.rewrote) {
    headline = "Busy, not leveraged";
    pattern = "You saw a busy section, and the review stage, where most of the work was waiting, stayed out of view.";
    intent = "You wanted a section that delivers, and you put in the hours to make it happen.";
    consequence = "More hours from you won't fix a queue that waits on you. The constraint has to change, not the effort.";
    question = "What would your work table look like if your review took a day instead of a week?";
  } else if ((d.coached || d.choice === "sit") && goodRhythm && (q.namedSelf || c.delegated)) {
    headline = "Built leverage, not heroics";
    pattern = "You saw that the work was waiting on you, gave the review back instead of rewriting, and set a small rhythm that shows the whole week.";
    intent = "You wanted the section to produce more without you being the reason every product is right.";
    consequence = "The section's output can now grow faster than your hours. The test is the first week that something urgent tempts you to rewrite it yourself.";
    question = "Which will be harder to keep: the weekly rhythm, or not rewriting?";
  } else if (d.choice === "approve") {
    headline = "Let go without a net";
    pattern = "You stepped back from the review, and a finding that wasn't tied to the evidence went to the commander.";
    intent = "You wanted to stop being the bottleneck and show Thompson trust.";
    consequence = "Trust and review aren't opposites. Without a lighter, targeted check, the section's quality, which was its strength, takes the hit.";
    question = "What's the smallest review that would have caught the third finding?";
  } else {
    headline = "System in progress";
    pattern = "You took steps to see the work and change how it moves, and the rhythm is still taking shape.";
    intent = "You wanted the section to deliver more reliably.";
    consequence = "Whether next week is different depends on whether the rhythm survives a busy Tuesday.";
    question = "What one result next Friday would tell you the system is working?";
  }

  const checklist = [
    ["Saw that the review stage was the bottleneck", q.namedSelf],
    ["Noticed work that wasn't on the tracker", q.namedTracker],
    ["Ran the sync on priorities, owners and review dates", s.choice === "queue"],
    ["Named who records the sync's decisions", s.logged],
    ["Matched review to the attorney and the task", c.delegated],
    ["Raised the Thursday conflict while there was time", c.negotiated],
    ["Gave Thompson specific feedback instead of a rewrite", d.coached && d.specific],
    ["Asked Brooks what was getting in the way", b.asked && b.causes],
    ["Agreed on a follow-up without daily reporting", b.followUp && !b.surveillance],
    ["Set one source of truth and a regular cadence", m.oneSource && m.cadence]
  ];

  const quote = text => `<blockquote class="student-evidence"><p>${escapeHTML(text)}</p></blockquote>`;
  const panel = (heading, content) => `<div class="analysis-item"><span>${heading}</span><p>${content}</p></div>`;
  const rhythmList = [
    ["Tasking and ownership", m.tasking],
    ["Calendar and battle rhythm", m.calendar],
    ["Visibility and escalation", m.visibility],
    ["Feedback and development", m.develop],
    ["What you'll stop", m.stop]
  ].filter(([, v]) => v).map(([k, v]) => `<li><strong>${k}:</strong> ${escapeHTML(v)}</li>`).join("");

  return `
    <p class="section-label">EXERCISE 6 COMPLETE · PRIVATE LEADERSHIP REFLECTION</p>
    <div class="summary-heading">${headline}</div>
    <p class="small-text">This reflection is for you. It is not a grade or an evaluation submitted to faculty.</p>

    <div class="analysis-list">
      <div class="analysis-item"><span>WHERE YOU SAID THE WORK WAS WAITING</span>${quote(q.waiting)}</div>
      <div class="analysis-item"><span>WHAT YOU SAID TO CPT THOMPSON</span>${quote(d.text)}</div>
      <div class="analysis-item"><span>WHAT YOU SAID TO 1LT BROOKS</span>${quote(b.text)}</div>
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
      <div class="analysis-item">
        <span>YOUR OPERATING RHYTHM</span>
        <ul>${rhythmList}</ul>
      </div>
      ${panel("CONNECTION TO THE LEADERSHIP CURRICULUM", "High output management in practice: the guide asks leaders to compare office practices and their tradeoffs, to see how calendars, battle rhythms, meetings and communication affect output, to clarify ownership and find bottlenecks, and to pick a lean set of routines to adopt, modify or stop.")}
      ${panel("SAVED TO THE STORYLINES", "What you did with Thompson's draft and the rhythm you set are saved to Park's storyline, so a later exercise can come back to how much the section now decides on its own.")}
    </div>

    <div class="reflection-card">
      <p class="section-label">YOUR OWN REFLECTION</p>
      <p><strong>The routine I would introduce, and how I'll know it works:</strong></p>
      <p>${escapeHTML(r.reflection.routine)}</p>
      ${r.reflection.ownHabit ? `<p><strong>When my own habits created the bottleneck:</strong></p><p>${escapeHTML(r.reflection.ownHabit)}</p>` : ""}
    </div>

    <div class="feedback-principle">
      <p>"Choose a few repeatable habits, give someone ownership, measure the result, and keep improving."</p>
    </div>

    <p class="small-text">This analysis uses selected language patterns and decisions, not full natural-language understanding. The observations are hypotheses for reflection, not definitive conclusions about your leadership.</p>
  `;
}
