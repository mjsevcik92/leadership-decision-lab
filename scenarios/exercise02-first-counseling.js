"use strict";

/* =========================================
   EXERCISE 2: · The First Counseling
   Growth Mindset • Emotional Intelligence • Failing Well
   Player: MAJ Jordan Ellis
   Source: Leader Guide Seminar 2 (Growth Mindset and Failing Well)
   ========================================= */

registerScenario({
  id: "s02-first-counseling",
  number: 2,
  exercise: "Exercise 2",
  title: "The First Counseling",
  topics: "Growth Mindset • Emotional Intelligence • Failing Well",
  when: "Quarter 1 · Ellis's first weeks as Chief of Military Justice",
  boardBlurb: "Meet SFC Terrence Wallace and prepare for a difficult first counseling.",
  player: "ellis",
  playerName: "MAJ Jordan Ellis",
  storylines: ["ellis-transition", "wallace-development"],

  /* Cast: who appears, and private role notes for each character.
     Role notes are not shown to students. They come from the facilitator
     guide and will become each character's AI instructions later. */
  cast: [
    {
      id: "wallace",
      part: "Person of interest",
      roleNotes: [
        "Enters slightly defensive and assumes Ellis has already heard negative stories about him.",
        "Believes his reassignment was unfair and thinks some junior Soldiers interpreted normal accountability as toxicity.",
        "Proud of being an old-school NCO; does not want the new chief to expect him to become soft on standards.",
        "Privately recognizes that his demeanor has caused problems, but will not volunteer that admission immediately."
      ]
    },
    { id: "carter", part: "Offers a view of Wallace" },
    { id: "bell", part: "Offers advice to Ellis" },
    { id: "kim", part: "Offers a view of Wallace" }
  ],

  /* "Previously in the OSJA": shown only when Exercise 1 was played. */
  recap(ctx) {
    if (!Story.has("ellis-transition", "coreValues")) return [];
    const lines = [`At your first section meeting, you told the trial counsel you lead by these values: ${escapeHTML(Story.get("ellis-transition", "coreValues"))}.`];
    if (Story.has("ellis-transition", "keystoneHabit")) {
      lines.push(`Your keystone habit: ${escapeHTML(Story.get("ellis-transition", "keystoneHabit"))}`);
    }
    return lines;
  },

  situation: [
    "You have been Chief of Military Justice for eight days. This is your first field-grade leadership assignment after graduating from the Graduate Course.",
    "Tomorrow morning you will conduct your first substantive one-on-one counseling with SFC Terrence Wallace, your Military Justice Operations NCO.",
    "You want to build a section characterized by competence, accountability, trust, and professional development."
  ],

  characterCard: {
    id: "wallace",
    label: "PERSON OF INTEREST",
    details: [
      ["Strengths", "Hardworking, technically strong, mission-focused."],
      ["History", "Recently reassigned after concerns about his temper, communication, and section climate."],
      ["Self-description", "An old-school NCO who believes in standards and accountability."]
    ]
  },

  context: [
    {
      type: "quotes",
      label: "WHAT YOU HAVE HEARD",
      quotes: [
        { who: "carter", text: "Wallace works hard, knows military justice, and can get hot when frustrated." },
        { who: "bell", text: "Don't let other people's experiences become your entire opinion. Lead the person who shows up." },
        { who: "kim", text: "Wallace is helpful, but junior paralegals can be cautious around him." }
      ]
    }
  ],

  newRecord: () => ({
    initialAssessment: { known: "", assumptions: "", judgmentLanguage: false, uncertaintyLanguage: false },
    preparation: { outcomes: [], questions: [], historyApproach: "", historyReasoning: "", curiosityQuestions: 0 },
    opening: { text: "", curiosity: false, accountability: false, development: false },
    challenge: { text: "", acknowledgment: false, reflection: false, futureFocus: false, freshStart: false, prematureJudgment: false, dismissesSoldiers: false },
    development: { wallaceBehaviors: [], ellisBehaviors: [], successMeasure: "", observableSuccess: false, leaderCoaching: false },
    reflection: { personal: "", transfer: "" }
  }),

  steps: [

    /* ---------- DECISION 01: SELF-AWARENESS ---------- */
    {
      id: "assessment",
      label: "DECISION POINT 01 · SELF-AWARENESS",
      title: "What are you bringing into the room?",
      intro: ["Before meeting Wallace, separate what you know from what you are interpreting."],
      fields: [
        { id: "known", type: "textarea", rows: 4, label: "What do you actually know?", placeholder: "Identify the evidence available to Ellis..." },
        { id: "assumptions", type: "textarea", rows: 4, label: "What might you be assuming?", placeholder: "Identify the conclusions you may already be drawing..." }
      ],
      submitLabel: "Commit & Continue",
      validate(ctx) {
        if (ctx.v("assessment", "known").length < 20 || ctx.v("assessment", "assumptions").length < 20) {
          return { feedback: { title: "Before you commit...", items: [
            obs("consider", "DEVELOP YOUR ASSESSMENT",
              "Identify at least one thing Ellis actually knows and one conclusion Ellis may be tempted to draw.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const known = ctx.v("assessment", "known");
        const assumptions = ctx.v("assessment", "assumptions");
        const record = ctx.record.initialAssessment;
        record.known = known;
        record.assumptions = assumptions;

        record.judgmentLanguage = has(assumptions, [
          "toxic", "anger problem", "bad leader", "bully",
          "intimidat", "can't control", "cannot control",
          "probably is", "clearly", "the problem", "always"
        ]);

        record.uncertaintyLanguage = has(assumptions, [
          "might", "may", "could", "don't know", "do not know",
          "possible", "assuming", "assumption", "not sure",
          "probably assuming"
        ]);

        const items = [];
        items.push(record.judgmentLanguage
          ? obs("caution", "JUDGMENT",
            "Your assumptions contain relatively settled language about Wallace. Notice whether reported conduct is becoming a conclusion about his character.")
          : obs("strength", "EVIDENCE",
            "You have begun separating what others reported from what Ellis can personally establish."));

        items.push(record.uncertaintyLanguage
          ? obs("strength", "SELF-AWARENESS",
            "You explicitly acknowledged uncertainty. The next challenge is maintaining that awareness when the conversation becomes difficult.")
          : obs("consider", "UNCERTAINTY",
            "Consider what Ellis still needs to learn before drawing a conclusion about Wallace's leadership."));

        return {
          title: "Leadership Check: Evidence vs. Interpretation",
          items,
          closing: "<strong>Carry this into the room:</strong><p>The past is relevant evidence—not a final verdict.</p>"
        };
      },
      continueLabel: "Prepare the Counseling →"
    },

    /* ---------- PHASE 02: PREPARATION ---------- */
    {
      id: "prep",
      label: "PHASE 02 · TOMORROW, 0900",
      title: "Prepare to Lead",
      intro: ["You have time to think before Wallace enters your office. What do you want to accomplish, and what do you need to learn?"],
      fields: [
        { type: "heading", text: "Leadership intent" },
        { id: "outcomeOne", type: "text", label: "Desired outcome 1" },
        { id: "outcomeTwo", type: "text", label: "Desired outcome 2" },
        { id: "outcomeThree", type: "text", label: "Desired outcome 3 (optional)", optional: true },
        { type: "heading", text: "Questions for Wallace" },
        { id: "questionOne", type: "text", label: "Question 1" },
        { id: "questionTwo", type: "text", label: "Question 2" },
        { id: "questionThree", type: "text", label: "Question 3 (optional)", optional: true },
        { type: "heading", text: "How will you address Wallace's history?" },
        { id: "historyApproach", type: "choice", options: [
          { value: "direct", label: "Address it directly" },
          { value: "indirect", label: "Approach it indirectly" },
          { value: "wallace", label: "Let Wallace raise it" },
          { value: "avoid", label: "Focus only on a fresh start" }
        ] },
        { id: "historyExplanation", type: "textarea", rows: 4, label: "Explain your reasoning.", showIf: "historyApproach" }
      ],
      submitLabel: "Enter the Counseling Room →",
      validate(ctx) {
        const outcomes = ["outcomeOne", "outcomeTwo", "outcomeThree"].map(id => ctx.v("prep", id)).filter(Boolean);
        const questions = ["questionOne", "questionTwo", "questionThree"].map(id => ctx.v("prep", id)).filter(Boolean);
        if (
          outcomes.filter(x => x.length >= 5).length < 2 ||
          questions.filter(x => x.length >= 5).length < 2 ||
          !ctx.v("prep", "historyApproach") ||
          ctx.v("prep", "historyExplanation").length < 15
        ) {
          return { message: "Identify at least two outcomes, two questions, a history approach, and your reasoning." };
        }
        return null;
      },
      analyze(ctx) {
        const record = ctx.record.preparation;
        record.outcomes = ["outcomeOne", "outcomeTwo", "outcomeThree"].map(id => ctx.v("prep", id)).filter(Boolean);
        record.questions = ["questionOne", "questionTwo", "questionThree"].map(id => ctx.v("prep", id)).filter(Boolean);
        record.historyApproach = ctx.v("prep", "historyApproach");
        record.historyReasoning = ctx.v("prep", "historyExplanation");
        record.curiosityQuestions = record.questions.filter(q =>
          has(q, ["what", "how", "tell me", "help me understand", "your perspective"])
        ).length;
        return null; // No feedback here: straight into the room.
      }
    },

    /* ---------- PHASE 03: OPENING THE COUNSELING ---------- */
    {
      id: "opening",
      label: "PHASE 03 · INITIAL COUNSELING · 0900",
      title: "The Counseling Room",
      speakers: [{ id: "wallace", name: "SFC Terrence Wallace", lines: ["Professional. Guarded. Waiting for you to begin."] }],
      fields: [
        { id: "openingStatement", type: "textarea", rows: 6, label: "What do you say to open the counseling?" }
      ],
      submitLabel: "Say It",
      validate(ctx) {
        if (ctx.v("opening", "openingStatement").length < 40) {
          return { feedback: { title: "Give Wallace more to work with.", items: [
            obs("consider", "OPENING",
              "Say enough to establish a relationship, communicate your intent, and begin the conversation.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const response = ctx.v("opening", "openingStatement");
        const record = ctx.record.opening;
        record.text = response;

        record.curiosity = has(response, [
          "you think", "your perspective", "your thoughts",
          "tell me", "how do you", "what do you",
          "what has", "help me understand", "i'd like to hear"
        ]);
        record.accountability = has(response, [
          "standard", "accountab", "expect", "mission", "responsib"
        ]);
        record.development = has(response, [
          "develop", "grow", "going forward", "moving forward",
          "learn", "improv", "future"
        ]);

        const items = [];
        items.push(record.curiosity
          ? obs("strength", "CURIOSITY",
            "You invited Wallace to contribute his perspective rather than making the counseling entirely one-directional.")
          : obs("consider", "CURIOSITY",
            "Your opening establishes your perspective, but it is less clear whether Wallace has a meaningful opportunity to share his."));
        items.push(record.accountability
          ? obs("strength", "ACCOUNTABILITY",
            "You signaled that development and trust do not replace standards.")
          : obs("consider", "ACCOUNTABILITY",
            "Consider whether Wallace knows what standards and expectations will govern your working relationship."));
        items.push(record.development
          ? obs("strength", "GROWTH MINDSET",
            "Your opening includes a future-oriented or developmental frame.")
          : obs("consider", "GROWTH MINDSET",
            "Your opening could more clearly communicate that Wallace's future performance matters, not simply his past."));

        return { title: "Leadership Analysis: Your Opening", items };
      },
      response: {
        speakers: [{ id: "wallace", name: "SFC Wallace", lines: [
          "\"Roger, Sir/Ma'am.\"",
          "\"I'll be straight with you. I know what people have probably told you about me. I'm an old-school NCO. I believe Soldiers need standards and accountability.\"",
          "\"Apparently some people don't like that anymore.\""
        ] }]
      },
      continueLabel: "Respond →"
    },

    /* ---------- DECISION 03: CHALLENGED NARRATIVE ---------- */
    {
      id: "challenge",
      label: "DECISION POINT 03 · CHALLENGED NARRATIVE",
      title: "What happens to your assumptions under pressure?",
      intro: ["Wallace has offered a defensive explanation. Before responding, revisit what you wrote earlier."],
      recall: [
        { label: "What you knew", value: ctx => ctx.v("assessment", "known") },
        { label: "What you assumed", value: ctx => ctx.v("assessment", "assumptions") }
      ],
      fields: [
        { id: "challengeResponse", type: "textarea", rows: 6, label: "How do you respond to Wallace?" }
      ],
      submitLabel: "Deliver Response",
      validate(ctx) {
        if (ctx.v("challenge", "challengeResponse").length < 40) {
          return { feedback: { title: "Stay in the conversation.", items: [
            obs("consider", "YOUR RESPONSE",
              "Respond to Wallace's defensiveness, the standards issue, and his opportunity to develop.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const response = ctx.v("challenge", "challengeResponse");
        const record = ctx.record.challenge;
        record.text = response;

        record.acknowledgment = has(response, [
          "understand", "hear you", "i hear", "appreciate",
          "important", "standards matter", "accountability matters",
          "agree that"
        ]);
        record.reflection = has(response, [
          "what did you", "what would you", "what do you",
          "what have you", "what could you", "learn",
          "differently", "your role", "your part",
          "how might you"
        ]);
        record.futureFocus = has(response, [
          "going forward", "moving forward", "from here",
          "in this section", "future", "next time",
          "develop", "grow", "change"
        ]);
        record.freshStart = has(response, [
          "clean slate", "fresh start", "forget the past",
          "leave it behind", "doesn't matter what happened"
        ]);
        record.prematureJudgment = has(response, [
          "soldiers were right", "soldiers are right",
          "you are the problem", "your behavior is the problem",
          "you're the problem", "you were wrong",
          "you are toxic", "you're toxic",
          "i know what happened", "clearly your fault"
        ]);
        record.dismissesSoldiers = has(response, [
          "soldiers were wrong", "soldiers are wrong",
          "too sensitive", "they need thicker skin",
          "ignore the complaints", "ignore those soldiers",
          "they just don't like accountability"
        ]);

        const items = [];
        items.push(record.acknowledgment
          ? obs("strength", "ACKNOWLEDGMENT",
            "You recognized Wallace's perspective or the legitimate importance of standards.")
          : obs("consider", "ACKNOWLEDGMENT",
            "Consider whether Wallace heard that you understand the value he places on standards."));
        items.push(record.reflection
          ? obs("strength", "OWNERSHIP",
            "You invited Wallace to examine his own behavior rather than supplying every conclusion for him.")
          : obs("consider", "OWNERSHIP",
            "Your response may be doing most of the interpretive work. What question could require Wallace to examine his own role?"));
        items.push(record.futureFocus
          ? obs("strength", "FUTURE ORIENTATION",
            "You connected the conversation to what Wallace can do differently.")
          : obs("consider", "FUTURE ORIENTATION",
            "Consider how the conversation can move from defending the past to improving future behavior."));
        if (record.prematureJudgment) {
          items.push(obs("caution", "PREMATURE JUDGMENT",
            "You appear to be treating reported concerns as a settled conclusion. Ellis still needs to distinguish allegation, observation, and inference."));
        }
        if (record.dismissesSoldiers) {
          items.push(obs("caution", "ORGANIZATIONAL IMPACT",
            "Your response risks dismissing the experience of the Soldiers Wallace previously led."));
        }
        if (record.freshStart) {
          items.push(obs("consider", "FRESH START",
            "Offering a fresh start can communicate trust, but learning from past behavior still matters."));
        }

        return {
          title: "Leadership Analysis: Under Pressure",
          items,
          closing: "<strong>Growth mindset + accountability</strong><p>Wallace's past matters because there may be something to learn from it. It does not have to permanently define him.</p>"
        };
      },
      response: {
        speakers: [{ id: "wallace", name: "SFC Wallace", lines: [
          "\"I probably could've handled some things differently.\"",
          "\"When I get frustrated, I get loud. And once people start hiding mistakes from you because they don't want the reaction...\"",
          "\"I guess that creates its own problems.\""
        ] }],
        note: "Wallace has offered a moment of reflection. What will you do with it?"
      },
      continueLabel: "Build the Development Plan →"
    },

    /* ---------- DECISION 04: DEVELOPMENT PLAN ---------- */
    {
      id: "development",
      label: "DECISION POINT 04 · 90-DAY HORIZON",
      title: "From Conversation to Commitment",
      intro: ["A developmental counseling should establish what will happen differently and how both people will know whether progress is occurring."],
      fields: [
        { type: "heading", text: "What Wallace will do" },
        { id: "wallaceBehaviorOne", type: "text", label: "Behavior 1" },
        { id: "wallaceBehaviorTwo", type: "text", label: "Behavior 2" },
        { type: "heading", text: "What Ellis will do" },
        { id: "ellisBehaviorOne", type: "text", label: "Leader action 1" },
        { id: "ellisBehaviorTwo", type: "text", label: "Leader action 2" },
        { id: "successMeasure", type: "textarea", rows: 5, label: "What will success look like in 90 days?" }
      ],
      submitLabel: "Commit to the Plan",
      validate(ctx) {
        const wallace = ["wallaceBehaviorOne", "wallaceBehaviorTwo"].map(id => ctx.v("development", id)).filter(Boolean);
        const ellis = ["ellisBehaviorOne", "ellisBehaviorTwo"].map(id => ctx.v("development", id)).filter(Boolean);
        if (!wallace.some(x => x.length >= 5) || !ellis.some(x => x.length >= 5) || ctx.v("development", "successMeasure").length < 20) {
          return { feedback: { title: "Make the plan observable.", items: [
            obs("consider", "DEVELOPMENT",
              "Identify Wallace's behaviors, Ellis's responsibilities, and what progress should look like in 90 days.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const record = ctx.record.development;
        record.wallaceBehaviors = ["wallaceBehaviorOne", "wallaceBehaviorTwo"].map(id => ctx.v("development", id)).filter(Boolean);
        record.ellisBehaviors = ["ellisBehaviorOne", "ellisBehaviorTwo"].map(id => ctx.v("development", id)).filter(Boolean);
        record.successMeasure = ctx.v("development", "successMeasure");

        record.observableSuccess = has(record.successMeasure, [
          "observe", "example", "feedback", "soldier", "paralegal",
          "bring", "report", "trust", "complaint", "specific",
          "document", "weekly", "monthly", "number", "track"
        ]);

        const leaderActions = record.ellisBehaviors.join(" ").toLowerCase();
        record.leaderCoaching = has(leaderActions, [
          "provide feedback", "give feedback", "specific feedback",
          "coach", "mentor", "check-in", "check in",
          "meet weekly", "meet biweekly", "meet every",
          "observe", "review progress", "review incidents",
          "practice", "role-play", "follow up"
        ]);
        record.passiveSupport = has(leaderActions, [
          "available", "open door", "open-door",
          "supportive environment", "positive environment",
          "be supportive", "make him comfortable"
        ]) && !record.leaderCoaching;

        const items = [];
        items.push(record.leaderCoaching
          ? obs("strength", "LEADER RESPONSIBILITY",
            "Your plan identifies a coaching or feedback responsibility for Ellis.")
          : obs("consider", "LEADER RESPONSIBILITY",
            "You identified an action for Ellis. Consider whether it actually helps Wallace improve or primarily monitors compliance."));
        items.push(record.observableSuccess
          ? obs("strength", "90-DAY EVIDENCE",
            "Your measure includes language suggesting evidence that Ellis and Wallace could revisit.")
          : obs("consider", "90-DAY EVIDENCE",
            "Your measure may be difficult to verify. What specific behavior or observation would demonstrate improvement?"));

        return {
          title: "From Intention to Behavior",
          items,
          closing: "<strong>Development is shared work.</strong><p>Wallace owns his behavior. Ellis owns the conditions, feedback, and follow-through that support improvement.</p>"
        };
      }
    },

    /* ---------- REFLECTION ---------- */
    {
      id: "reflection",
      label: "REFLECTION · EXERCISE 2",
      title: "What will you carry forward?",
      fields: [
        { id: "personalReflection", type: "textarea", rows: 5, label: "What was the most difficult leadership tension in this exercise?" },
        { id: "transferReflection", type: "textarea", rows: 5, label: "What will you do differently in your next real leadership conversation?" }
      ],
      submitLabel: "Complete Exercise 2",
      validate(ctx) {
        if (ctx.v("reflection", "personalReflection").length < 20 || ctx.v("reflection", "transferReflection").length < 15) {
          return { message: "Take another moment with both reflections before completing the exercise." };
        }
        return null;
      },
      analyze(ctx) {
        ctx.record.reflection.personal = ctx.v("reflection", "personalReflection");
        ctx.record.reflection.transfer = ctx.v("reflection", "transferReflection");
        return null;
      },
      final: true
    }
  ],

  /* Notes saved for later scenarios (see the storyline keys in js/world-data.js). */
  storyNotes(ctx) {
    const d = ctx.record.development;
    return [
      { storyline: "wallace-development", key: "historyApproach", label: "How Ellis handled Wallace's reassignment", value: ctx.label("prep", "historyApproach") },
      { storyline: "wallace-development", key: "wallaceCommitments", label: "What Wallace committed to", value: d.wallaceBehaviors },
      { storyline: "wallace-development", key: "progressMeasure", label: "What progress should look like at 90 days", value: d.successMeasure },
      { storyline: "ellis-transition", key: "promisesToWallace", label: "What Ellis promised Wallace", value: d.ellisBehaviors }
    ];
  },

  aar: ctx => exercise2AAR(ctx.record)
});
