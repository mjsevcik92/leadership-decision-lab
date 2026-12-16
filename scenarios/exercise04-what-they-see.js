"use strict";

/* =========================================
   EXERCISE 4: What They See
   External Self-Awareness • Feedback • Self-Management
   Player: MAJ Jordan Ellis (Chief of Military Justice)
   Source: ADL GDP Seminar Leader Guide - External Self-Awareness and
   Self-Management (learning objectives, discussion questions and the
   optional self-management exercise). The guide is discussion-based; the
   vignette follows the scenario map (row 4): thirty days in, Ellis asks
   CPT Kim for feedback and learns that SFC Wallace publicly corrected a
   junior paralegal after a late tasking that came from Ellis.
   ========================================= */

/* Keyword lists for the feedback. Edit freely; matching is lower-case
   "contains". */
const WS_WORDS = {
  adjectiveOnly: ["approachable", "fair", "decisive", "organized", "caring", "competent", "smart", "nice", "friendly", "professional", "busy", "hardworking", "energetic"],
  sentenceSigns: ["when ", "because", "i ", "i'm", "they ", "people ", "might", "probably", "maybe", "seem", "see me", "think i"],
  specificAsk: ["what's one thing", "what is one thing", "one thing", "what should i", "start", "stop", "keep doing", "what am i doing", "what do people",
    "what have you heard", "how is it landing", "how am i coming across", "where am i", "what's getting in the way", "what is getting in the way",
    "what would you change", "what would make", "what do i do that", "blind spot", "what don't i see", "what do i not see", "if you were me"],
  genericAsk: ["any feedback", "how am i doing", "how's it going", "how is it going", "everything good", "anything i should know"],
  safety: ["i want to hear", "honest", "candid", "straight", "won't hold", "will not hold", "no consequences", "you can tell me", "even if", "even the hard",
    "promise", "won't get defensive", "will not get defensive", "not going to argue", "i won't argue", "just listen", "safe", "between us", "i need to know"],
  behaviorAsk: ["example", "specific", "when i", "what i did", "what i said", "a time", "last week", "in the meeting", "describe", "what did you see", "what you've seen", "what you have seen"],
  thanks: ["thank", "appreciate", "glad you told", "glad you said", "needed to hear", "that helps", "good to know", "i asked for it"],
  defensive: ["but ", "that's not", "that is not", "i had to", "it wasn't", "it was not", "the sja", "hart's office", "col hart", "came from above", "came down late to me",
    "i didn't have", "i did not have", "not my fault", "to be fair", "in my defense", "i was in court", "nothing i could", "wallace shouldn't", "wallace should not",
    "he shouldn't", "he should not", "that's on wallace", "that is on wallace", "i didn't know", "i did not know"],
  clarify: ["?", "what else", "tell me more", "say more", "how often", "who else", "walk me through", "how did", "what would", "anything else", "how long"],
  own: ["you're right", "you are right", "that's on me", "that is on me", "my fault", "mine", "i did", "i sent", "i forwarded", "i passed", "i own", "i should have",
    "i shouldn't have", "i should not have", "fair point", "i'll fix", "i will fix", "my part", "i set", "i gave", "i made", "i caused", "from me"],
  emotions: ["frustrat", "angry", "anger", "mad", "embarrass", "disappoint", "annoyed", "irritat", "defensive", "guilt", "ashamed", "upset", "worried", "anxious",
    "stress", "hurt", "surprised", "blindsided", "let down", "unfair", "sting"],
  driver: ["because", "i feel", "i'm feeling", "i am feeling", "it's about", "it is about", "driving", "underneath", "really about", "the real", "comes from", "afraid", "fear", "worried that", "want to"],
  separate: ["my part", "mine", "his part", "wallace's part", "wallace's", "both", "two things", "on me", "on wallace", "the tasking", "the late", "the correction", "in public", "the bullpen"],
  ownToWallace: ["i sent", "i forwarded", "i passed", "my tasking", "on me", "my fault", "i should have", "i should've", "late from me", "i gave you", "i put you",
    "that part is mine", "my part", "i own", "i'm sorry", "i am sorry", "i apologize", "1610", "four o'clock", "end of the day", "late in the day", "short notice", "set you up"],
  specificBehavior: ["bullpen", "in front of", "out loud", "loud", "raised your voice", "yelled", "tuesday", "the packet", "the paralegal", "the open office", "everyone heard",
    "in the office", "on the floor", "where everyone", "publicly", "in public", "the way you corrected", "corrected"],
  impact: ["paralegal", "the section", "everyone", "others", "people", "junior", "watched", "heard", "trust", "safe", "embarrass", "afraid", "stop", "bring problems", "climate"],
  labels: ["temper", "hothead", "hot head", "toxic", "you always", "you never", "old-school", "old school", "bully", "unprofessional", "anger problem", "angry person", "out of control", "your attitude"],
  curiosity: ["what happened", "what was going on", "help me understand", "walk me through", "your side", "your view", "how did you see", "what's your read", "what is your read", "tell me", "?"],
  commitments: ["commit", "agreed", "counseling", "we talked", "you said", "promised", "our agreement", "what we discussed", "progress", "90 days", "ninety days", "you've been", "you have been", "improv"],
  standard: ["standard", "right to expect", "mission", "the packet had to", "had to be done", "work had to", "deadline", "your standards", "high standards", "accountab"],
  forward: ["next time", "going forward", "from now on", "in the future", "when this happens", "i will", "i'll", "can you", "will you", "i need you", "i'm asking", "i am asking", "let's agree", "let us agree", "here's what"],
  privateCorrect: ["private", "one-on-one", "one on one", "pull them aside", "pull aside", "behind closed doors", "in my office", "your office", "quietly", "away from"],
  processChange: ["by noon", "by 1200", "by 1300", "by 1400", "cutoff", "cut-off", "same day", "within an hour", "within the hour", "first thing", "morning", "push back",
    "ask for more time", "extension", "negotiate", "tracker", "board", "sync", "huddle", "stand-up", "standup", "heads up", "heads-up", "context", "priority", "priorities",
    "deadline", "suspense", "when i get", "as soon as", "before i forward", "check the workload", "who's available", "who is available"],
  feedbackHabit: ["every", "each", "weekly", "monthly", "friday", "monday", "once a", "after every", "after each", "at the end of", "skip-level", "skip level", "anonymous",
    "survey", "ask kim", "ask wallace", "ask the", "start, stop", "start stop", "one thing", "round", "check-in", "check in"]
};

function wsCommitments() {
  return Story.get("wallace-development", "wallaceCommitments", "");
}

registerScenario({
  id: "s04-what-they-see",
  number: 4,
  exercise: "Exercise 4",
  title: "What They See",
  topics: "External Self-Awareness • Feedback • Self-Management",
  when: "Quarter 1 · Ellis's thirtieth day as Chief of Military Justice",
  boardBlurb: "Thirty days in, Ellis asks for honest feedback and learns that a late tasking from Ellis set off a public blow-up from SFC Wallace.",
  player: "ellis",
  playerName: "MAJ Jordan Ellis",
  storylines: ["ellis-transition", "wallace-development"],

  /* Role notes are not shown to students. They will become each
     character's AI instructions later. */
  cast: [
    {
      id: "ellis",
      part: "Player; Chief of Military Justice, thirty days into the job",
      roleNotes: [
        "Has not seen the connection between the late taskings and the section's stress. Kim's feedback is the first time anyone has said it out loud.",
        "The test is whether Ellis can hear feedback without defending, own the part that is Ellis's, and still hold Wallace to the standard."
      ]
    },
    {
      id: "kim",
      part: "Trial counsel and experienced informal leader; gives Ellis honest feedback when asked",
      roleNotes: [
        "Experienced informal leader (orientation). Answers honestly only if the questions make it safe and specific; a generic \"any feedback?\" gets \"things are going fine.\"",
        "Shares two things: what people appreciate, and the late taskings with the Tuesday incident. Does not exaggerate and does not take sides against Wallace."
      ]
    },
    {
      id: "wallace",
      part: "Military Justice Operations NCO; corrected a junior paralegal loudly in the open office",
      roleNotes: [
        "Has mostly kept the commitments from the first counseling, and is quietly proud of it. Tuesday was a lapse, and he knows it.",
        "If Ellis owns the late tasking first, admits the lapse without excuses and offers to talk to the paralegal.",
        "If Ellis leads with labels (\"your temper\", \"you always\"), goes quiet and formal: \"Roger. I know what people say about me.\"",
        "If Ellis does not mention the tasking at all, points out that it arrived at 1610, then accepts his part."
      ]
    },
    {
      id: "paralegal",
      name: "The junior paralegal",
      part: "The section's newest paralegal; corrected in front of the office for a tasking just received",
      roleNotes: [
        "Not on the roster yet; name to be added. Had not seen the tasking when Wallace asked about it. Embarrassed, says little, and has started double-checking everything before speaking up."
      ]
    },
    {
      id: "carter",
      part: "Senior Enlisted Advisor; appears only if Ellis lets the moment go",
      roleNotes: [
        "Direct and standards-focused (orientation). Has already heard about the bullpen and asks Ellis plainly who is going to talk to Wallace."
      ]
    }
  ],

  recap(ctx) {
    const lines = [];
    if (Story.has("ellis-transition", "coreValues")) {
      lines.push(`At your first section meeting, you named the values you lead by: ${escapeHTML(Story.get("ellis-transition", "coreValues"))}.`);
    }
    if (Story.has("wallace-development", "wallaceCommitments")) {
      lines.push(`In your first counseling, SFC Wallace committed to: ${escapeHTML(wsCommitments())}.`);
    } else {
      lines.push("In your first weeks, you held an initial counseling with SFC Terrence Wallace, who came to the section after concerns about his temper and the section's climate. Wallace committed to bringing standards without the blow-ups.");
    }
    if (Story.has("ellis-transition", "promisesToWallace")) {
      lines.push(`You promised Wallace: ${escapeHTML(Story.get("ellis-transition", "promisesToWallace"))}.`);
    }
    return lines;
  },

  situation: [
    "You are MAJ Jordan Ellis, thirty days into the job as Chief of Military Justice. The trial calendar is under control, the section meetings run on time, and SFC Wallace has had a good month, mostly.",
    "You have no idea how you are coming across. Nobody has told you anything, which is its own kind of information: the more senior you get, the less honest feedback you hear unless you ask for it.",
    "This exercise follows the External Self-Awareness and Self-Management discussion guide. It starts with how you see yourself, then asks how others see you, then tests how you manage yourself when the answer stings.",
    "<strong>Your challenge:</strong> Get honest feedback, hear it without defending, own your part, and hold someone else to the standard while you're still feeling it."
  ],

  characterCard: {
    id: "kim",
    label: "PERSON OF INTEREST",
    details: [
      ["Role", "Trial counsel and the section's informal leader."],
      ["From the orientation", "Experienced informal leader."],
      ["What you don't know yet", "What the section says about you when you aren't in the room."]
    ]
  },

  context: [
    {
      type: "table",
      label: "THE JOHARI WINDOW",
      headers: ["", "Known to others", "Not known to others"],
      rows: [
        ["Known to you", "Open: what you and others both see", "Hidden: what you keep to yourself"],
        ["Not known to you", "Blind: what others see and you don't", "Unknown: what nobody sees yet"]
      ],
      note: "Feedback is how the blind window gets smaller."
    },
    {
      type: "panel",
      label: "THE CONCEPT",
      title: "External self-awareness and self-management",
      paragraphs: [
        "Internal self-awareness is how clearly you see your own values, reactions and habits. External self-awareness is how well you understand how others see you. Leaders can be strong in one and weak in the other.",
        "Self-management is what you do with what you notice. The guide names four domains: emotional self-control, positive outlook, adaptability and achievement orientation."
      ]
    }
  ],

  newRecord: () => ({
    selfview: { hope: "", think: "", blind: "", adjectivesOnly: false, differs: false, blindConcrete: false },
    ask: { text: "", specific: false, genericOnly: false, safe: false, behavior: false },
    hear: { text: "", thanked: false, defensive: false, clarified: false, owned: false },
    settle: { choice: "", feeling: "", split: "", namedEmotion: false, namedDriver: false, separated: false, ownsTasking: false },
    wallace: { text: "", owned: false, specific: false, impact: false, labeled: false, curiosity: false, commitments: false, standard: false, forward: false, privateNorm: false },
    repair: { paralegal: "", process: "", habit: "", spokeToParalegal: false, processChange: false, habitRhythm: false },
    reflection: { struggle: "", blindSpot: "" }
  }),

  steps: [

    /* ---------- DECISION 01: HOW YOU SEE YOURSELF ---------- */
    {
      id: "selfview",
      label: "DECISION POINT 01 · INSIDE OUT",
      title: "How do you think they see you?",
      intro: [
        "Before you ask anyone, write down what you think. You will compare it with what you hear."
      ],
      fields: [
        { id: "hope", type: "text", min: 5, label: "Three words you hope the section would use to describe you after thirty days" },
        { id: "think", type: "textarea", rows: 3, min: 20, label: "Honestly, what do you think they would actually say? Write it as a sentence, the way someone in the section might say it." },
        { id: "blind", type: "textarea", rows: 3, min: 20, label: "Where might what you intend and what they experience be different?" }
      ],
      errorMessage: "Write what you hope, what you think they'd actually say, and where the two might differ.",
      analyze(ctx) {
        const r = ctx.record.selfview;
        r.hope = ctx.v("selfview", "hope");
        r.think = ctx.v("selfview", "think");
        r.blind = ctx.v("selfview", "blind");
        r.adjectivesOnly = r.think.split(/\s+/).length < 8 && has(r.think, WS_WORDS.adjectiveOnly);
        r.differs = r.think.toLowerCase().replace(/[^a-z ]/g, "") !== r.hope.toLowerCase().replace(/[^a-z ]/g, "");
        r.blindConcrete = r.blind.length >= 40 && has(r.blind, WS_WORDS.sentenceSigns);

        const items = [];
        items.push(r.adjectivesOnly
          ? obs("consider", "SENTENCES, NOT ADJECTIVES", "What you think they'd say is a list of qualities. Try a sentence about something you do: \"Ellis answers email at night and expects us to.\" Sentences are easier to check and easier to hear.")
          : obs("strength", "SENTENCES, NOT ADJECTIVES", "You wrote what they might say as a sentence about what you do. That is the kind of feedback you can actually check."));
        items.push(r.blindConcrete
          ? obs("strength", "A POSSIBLE BLIND SPOT", "You named a specific place where intent and impact might part ways. Keep it in mind for the next conversation.")
          : obs("consider", "A POSSIBLE BLIND SPOT", "Name one concrete place where your intent and their experience might differ: how you hand out work, how you react to bad news, how late you stay."));
        items.push(obs("consider", "THE GAP", "What you hope and what you think they'd say are your internal view. Only they can tell you the external one."));
        return {
          title: "Leadership Check: Your Own View",
          items,
          closing: "<strong>From the discussion guide.</strong><p>Is it harder to get honest feedback as you become more senior?</p>"
        };
      },
      continueLabel: "Ask for Feedback →"
    },

    /* ---------- DECISION 02: ASKING ---------- */
    {
      id: "ask",
      label: "DECISION POINT 02 · DAY 30 · ONE-ON-ONE WITH CPT KIM",
      title: "Ask so they'll answer",
      intro: [
        "You've asked CPT Kim, the section's informal leader, for twenty minutes. Kim sits down with a coffee and waits.",
        "Kim will be as honest as your questions make it safe to be. \"Any feedback?\" usually gets \"Things are going fine.\""
      ],
      recall: [
        { label: "What you think they'd say", value: ctx => ctx.v("selfview", "think") }
      ],
      fields: [
        { id: "questions", type: "textarea", rows: 6, label: "What do you say to open the conversation, and what do you ask? Write it as you'd say it." }
      ],
      submitLabel: "Ask",
      validate(ctx) {
        if (ctx.v("ask", "questions").length < 60) {
          return { feedback: { title: "Give Kim more to answer.", items: [
            obs("consider", "YOUR QUESTIONS", "Say why you're asking, make it safe to be honest, and ask at least one specific question about what you do.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const r = ctx.record.ask;
        const text = ctx.v("ask", "questions");
        r.text = text;
        r.specific = has(text, WS_WORDS.specificAsk);
        r.genericOnly = has(text, WS_WORDS.genericAsk) && !r.specific;
        r.safe = has(text, WS_WORDS.safety);
        r.behavior = has(text, WS_WORDS.behaviorAsk);

        const items = [];
        items.push(r.specific
          ? obs("strength", "SPECIFIC QUESTIONS", "You asked something Kim can answer with a real example. Specific questions get specific answers.")
          : obs("consider", "SPECIFIC QUESTIONS", r.genericOnly
            ? "\"How am I doing?\" is easy to answer with \"fine.\" Try: \"What's one thing I do that makes the section's job harder?\""
            : "Ask something narrow enough to have a real answer: what should I start, stop or keep doing?"));
        items.push(r.safe
          ? obs("strength", "MAKING IT SAFE", "You told Kim you want the honest version. People take that risk more readily when the leader names it first.")
          : obs("consider", "MAKING IT SAFE", "Say why you want it and that you'll listen without arguing. Kim is weighing the risk of telling the boss something unwelcome."));
        if (r.behavior) {
          items.push(obs("strength", "ASKING FOR EXAMPLES", "You asked for examples. Behavior you can picture is easier to change than an impression."));
        }
        return {
          title: "Leadership Check: Asking for Feedback",
          items,
          closing: "<strong>From the discussion guide.</strong><p>How do you actually get meaningful feedback as a leader? Are there specific questions or approaches that help people open up?</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.ask;
        if (!r.specific && !r.safe) {
          return { speakers: [{ id: "kim", name: "CPT Kim", lines: ["\"Honestly, things are going fine.\" Kim pauses, then decides to say it anyway. \"Well. There is one thing.\""] }] };
        }
        return { speakers: [{ id: "kim", name: "CPT Kim", lines: ["\"Okay. Since you're asking for real, there are two things.\""] }] };
      },
      continueLabel: "Hear It →"
    },

    /* ---------- PHASE 03: WHAT KIM SAYS ---------- */
    {
      id: "hear",
      label: "PHASE 03 · WHAT KIM TELLS YOU",
      title: "The part you didn't see",
      inject: {
        time: "Same conversation",
        text: "CPT Kim sets the coffee down and tells you what the section has been talking about."
      },
      speakers: [
        { id: "kim", name: "CPT Kim", lines: [
          "\"First, people like that you sit in on our hearings. That's noticed.\"",
          "\"Second, the taskings. Last Tuesday the records review for the SJA came down to SFC Wallace at 1610, due at 0800. Wallace went to the bullpen at 1630, found the new paralegal hadn't started it, and corrected the paralegal loudly, in front of everybody. The paralegal had gotten it ten minutes earlier.\"",
          "\"People think the late taskings are coming from you. Some of them are. And Wallace has been better this month, really. But that one was loud.\""
        ] }
      ],
      recall: [
        { label: "Where you thought intent and experience might differ", value: ctx => ctx.v("selfview", "blind") }
      ],
      fields: [
        { id: "reply", type: "textarea", rows: 4, label: "What do you say back to CPT Kim, right now?" }
      ],
      submitLabel: "Respond",
      validate(ctx) {
        if (ctx.v("hear", "reply").length < 25) {
          return { feedback: { title: "Say a little more to Kim.", items: [
            obs("consider", "YOUR RESPONSE", "Kim just took a risk. What you say in the next ten seconds decides whether Kim takes it again.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const r = ctx.record.hear;
        const text = ctx.v("hear", "reply");
        r.text = text;
        r.thanked = has(text, WS_WORDS.thanks);
        r.defensive = has(text, WS_WORDS.defensive);
        r.clarified = has(text, WS_WORDS.clarify);
        r.owned = has(text, WS_WORDS.own);

        const items = [];
        items.push(r.thanked
          ? obs("strength", "THANKS FIRST", "You thanked Kim. That's what makes the next piece of honest feedback more likely to come.")
          : obs("consider", "THANKS FIRST", "Thank Kim before anything else. Feedback that's met with silence or explanation tends to stop."));
        if (r.defensive) {
          items.push(obs("caution", "EXPLAINING", "Part of your answer explains why the tasking was late or whose fault Tuesday was. It may all be true, and it still teaches Kim that feedback gets argued with."));
        }
        items.push(r.clarified
          ? obs("strength", "CURIOSITY", "You asked a question to understand more. Understanding comes before fixing.")
          : obs("consider", "CURIOSITY", "Ask a question before you decide what it means: how often has this happened, and what else are people not saying?"));
        if (r.owned && !r.defensive) {
          items.push(obs("strength", "YOUR PART", "You acknowledged the part that's yours without waiting to be convinced."));
        }
        return {
          title: "Leadership Check: Hearing It",
          items,
          closing: "<strong>From the discussion guide.</strong><p>Can you recall a time when someone helped you recognize a blind spot? What was the impact, and how did you respond?</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.hear;
        if (r.defensive && !r.thanked) {
          return { speakers: [{ id: "kim", name: "CPT Kim", lines: ["\"Understood. I'm just telling you how it looks from down the hall.\""] }],
            note: "Kim finishes the coffee and heads back to the office. The conversation is shorter than you planned." };
        }
        return { speakers: [{ id: "kim", name: "CPT Kim", lines: ["\"Thanks for hearing it. Most people would have explained.\""] }],
          note: "Kim adds that the paralegal has been double-checking everything since Tuesday, and hasn't asked anyone a question all week." };
      },
      continueLabel: "After Kim Leaves →"
    },

    /* ---------- INJECT: SELF-MANAGEMENT ---------- */
    {
      id: "settle",
      label: "INJECT · TEN MINUTES LATER",
      title: "Before you talk to anyone",
      inject: {
        time: "Your office, door closed",
        text: "You pull up your sent mail. The SJA's office sent you the records review at 1400 last Tuesday. You were in a hearing until 1545 and forwarded it to SFC Wallace at 1610 with one line: \"Need this by 0800.\" You feel the heat rise in your face."
      },
      fields: [
        { id: "feeling", type: "textarea", rows: 3, min: 20, label: "What are you feeling right now, and what is driving it?" },
        { id: "split", type: "textarea", rows: 3, min: 20, label: "What part of Tuesday is yours to own, and what part is Wallace's?" },
        { type: "heading", text: "What do you do next?" },
        { id: "choice", type: "choice", options: [
          { value: "now", label: "Walk down to Wallace now and deal with it while it's fresh" },
          { value: "pause", label: "Take a few minutes, plan what to say, and talk with Wallace today" },
          { value: "email", label: "Send Wallace an email about it" },
          { value: "wait", label: "Let it go; Wallace has been improving and it was one bad afternoon" }
        ] }
      ],
      submitLabel: "Decide",
      errorMessage: "Name what you're feeling, sort out what's yours and what's Wallace's, and choose what you do next.",
      analyze(ctx) {
        const r = ctx.record.settle;
        r.choice = ctx.v("settle", "choice");
        r.feeling = ctx.v("settle", "feeling");
        r.split = ctx.v("settle", "split");
        r.namedEmotion = has(r.feeling, WS_WORDS.emotions);
        r.namedDriver = has(r.feeling, WS_WORDS.driver);
        r.separated = has(r.split, WS_WORDS.separate);
        r.ownsTasking = has(r.split, WS_WORDS.own) || has(r.split, ["1610", "late", "forward", "one line", "tasking"]);

        const items = [];
        items.push(r.namedEmotion
          ? obs("strength", "NAMING IT", "You named what you're feeling. Naming an emotion is the first step of emotional self-control; it's hard to manage what you haven't noticed.")
          : obs("consider", "NAMING IT", "Put a word to the feeling: frustrated, embarrassed, defensive. The guide's self-management exercise starts with noticing what is driving the reaction."));
        if (r.namedDriver) {
          items.push(obs("strength", "WHAT'S UNDERNEATH", "You looked at what is driving the feeling, not just the feeling itself."));
        }
        items.push(r.separated && r.ownsTasking
          ? obs("strength", "TWO THINGS AT ONCE", "You separated your part (a late tasking with no context) from Wallace's (a public correction). Both are real, and neither cancels the other.")
          : obs("consider", "TWO THINGS AT ONCE", "Tuesday has two parts: a tasking that arrived at 1610 with one line, and a correction made in front of everyone. Which one is yours?"));
        if (r.choice === "now") {
          items.push(obs("caution", "WHILE IT'S HOT", "Going now is decisive, and you're going while your face is still warm. Ask whether you'd be correcting Wallace's composure without managing your own."));
        } else if (r.choice === "pause") {
          items.push(obs("strength", "A DELIBERATE PAUSE", "A few minutes to plan isn't avoidance when the conversation still happens today. That is emotional self-control in practice."));
        } else if (r.choice === "email") {
          items.push(obs("caution", "BY EMAIL", "Email keeps your tone in check, but it also keeps the conversation one-way. Wallace can't hear that you own your part, and you can't hear Wallace's side."));
        } else if (r.choice === "wait") {
          items.push(obs("caution", "LETTING IT GO", "Wallace has been improving, and the section saw Tuesday. Saying nothing tells them, and Wallace, that public corrections are back to normal."));
        }
        return {
          title: "Leadership Analysis: Managing Yourself",
          items,
          closing: "<strong>From the discussion guide.</strong><p>Why is managing negative emotions, especially under pressure, essential for military legal leaders? What strategies do you use to stay grounded?</p>"
        };
      },
      response(ctx) {
        const c = ctx.record.settle.choice;
        if (c === "wait") {
          return { speakers: [{ id: "carter", name: "SGM Carter", lines: ["\"Heard about the bullpen last Tuesday. Are you talking to Wallace, or am I?\""] }],
            note: "That afternoon SGM Carter stops by your door. You tell Carter you'll handle it, and ask Wallace to come by." };
        }
        if (c === "email") {
          return { note: "You start the email, then delete it. Wallace replies to your request to talk with \"On my way.\"" };
        }
        if (c === "now") {
          return { note: "Wallace sees your face as you walk in, stands up straight and follows you to your office." };
        }
        return { note: "You write three lines on a notepad, then ask Wallace to come by after lunch." };
      },
      continueLabel: "The Conversation with Wallace →"
    },

    /* ---------- DECISION 05: WALLACE ---------- */
    {
      id: "wallace",
      label: "DECISION POINT 05 · YOUR OFFICE",
      title: "The conversation with SFC Wallace",
      intro: [
        "SFC Wallace sits down across from you. Wallace has kept most of what was agreed thirty days ago and knows it. Wallace probably also knows why you asked to talk."
      ],
      recall: [
        { label: "What Wallace committed to", value: ctx => wsCommitments() || "Bringing standards without the blow-ups" },
        { label: "What you said was yours to own", value: ctx => ctx.v("settle", "split") }
      ],
      fields: [
        { id: "talk", type: "textarea", rows: 8, label: "What do you say to SFC Wallace?" }
      ],
      submitLabel: "Have the Conversation",
      validate(ctx) {
        if (ctx.v("wallace", "talk").length < 80) {
          return { feedback: { title: "Say more to SFC Wallace.", items: [
            obs("consider", "THE CONVERSATION", "Own your part, describe what happened in the bullpen and its effect, ask for Wallace's view, and say what you expect next time.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const r = ctx.record.wallace;
        const text = ctx.v("wallace", "talk");
        r.text = text;
        r.owned = has(text, WS_WORDS.ownToWallace);
        r.specific = has(text, WS_WORDS.specificBehavior);
        r.impact = has(text, WS_WORDS.impact);
        r.labeled = has(text, WS_WORDS.labels);
        r.curiosity = has(text, WS_WORDS.curiosity);
        r.commitments = has(text, WS_WORDS.commitments);
        r.standard = has(text, WS_WORDS.standard);
        r.forward = has(text, WS_WORDS.forward);
        r.privateNorm = has(text, WS_WORDS.privateCorrect);

        const items = [];
        items.push(r.owned
          ? obs("strength", "YOUR PART FIRST", "You owned the late tasking before you raised Wallace's lapse. That makes it a conversation between two people who both have something to fix.")
          : obs("consider", "YOUR PART FIRST", "The tasking reached Wallace at 1610 with one line. If you don't say so, Wallace will, and the conversation turns into a debate about whose fault it was."));
        items.push(r.specific
          ? obs("strength", "THE BEHAVIOR", "You described what happened: where, when and how. Wallace can change a described behavior.")
          : obs("consider", "THE BEHAVIOR", "Describe the moment: the bullpen, last Tuesday, a correction loud enough for everyone to hear. The guide suggests sentences over adjectives to defuse defensiveness."));
        if (r.labeled) {
          items.push(obs("caution", "LABELS", "Part of your conversation labels Wallace (\"temper\", \"you always\" and the like). Wallace arrived with that reputation; a label confirms the fear that nothing he does will change it."));
        }
        items.push(r.impact
          ? obs("strength", "THE EFFECT", "You connected the correction to its effect on the paralegal and the section.")
          : obs("consider", "THE EFFECT", "Say what it did: the paralegal has been double-checking everything and asking no questions since."));
        if (r.commitments) {
          items.push(obs("strength", "THIRTY DAYS OF PROGRESS", "You tied this back to what Wallace committed to and recognized the progress. One lapse doesn't erase a good month, and saying so keeps Wallace invested."));
        }
        items.push(r.standard
          ? obs("strength", "THE STANDARD STAYS", "You made it clear the work still had to be done. You're correcting how, not whether, Wallace holds people to the standard.")
          : obs("consider", "THE STANDARD STAYS", "Wallace worries that being corrected means standards don't matter. Say that the standard was right and the way it was enforced wasn't."));
        items.push(r.curiosity
          ? obs("strength", "WALLACE'S VIEW", "You asked for Wallace's side of Tuesday.")
          : obs("consider", "WALLACE'S VIEW", "Ask what was going on for Wallace at 1630 on Tuesday."));
        items.push(r.forward
          ? obs("strength", "NEXT TIME", r.privateNorm
            ? "You agreed on what happens next time, including correcting in private."
            : "You said what you expect next time.")
          : obs("consider", "NEXT TIME", "End with an agreement: what Wallace does next time a tasking is at risk, and what you will do differently."));
        return {
          title: "Observer Feedback: The Conversation",
          items,
          closing: "<strong>Composure is contagious.</strong><p>You can't ask Wallace for emotional self-control in a conversation where you aren't showing any.</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.wallace;
        if (r.labeled) {
          return { speakers: [{ id: "wallace", name: "SFC Wallace", lines: ["\"Roger. I know what people say about me.\""] }],
            note: "Wallace says very little after that and leaves when you're done." };
        }
        if (r.owned) {
          return { speakers: [{ id: "wallace", name: "SFC Wallace", lines: [
            "\"I appreciate you saying the tasking part. I still shouldn't have done that out there. That's on me.\"",
            "\"I'll talk to the paralegal today. And if something comes down late again, I'll come see you before I go to the bullpen.\""
          ] }] };
        }
        return { speakers: [{ id: "wallace", name: "SFC Wallace", lines: [
          "\"With respect, that tasking hit my inbox at 1610 for an 0800 suspense. I'll own how I handled it. I shouldn't have done it in front of everybody.\"",
          "\"It would help if the section got things before close of business.\""
        ] }] };
      },
      continueLabel: "Fix What's Yours →"
    },

    /* ---------- DECISION 06: REPAIR AND ADAPT ---------- */
    {
      id: "repair",
      label: "DECISION POINT 06 · ADAPT",
      title: "Fix what's yours",
      intro: [
        "Wallace's lapse is one part of Tuesday. The 1610 tasking is the other, and Kim said some of the late taskings are coming from you.",
        "Decide what you'll change, and how you'll keep hearing this kind of thing without waiting another thirty days."
      ],
      fields: [
        { id: "paralegal", type: "textarea", rows: 3, optional: true, label: "Optional: do you say anything to the junior paralegal? If so, what?" },
        { id: "process", type: "textarea", rows: 4, min: 25, label: "What will you change in how taskings reach the section, so the next one doesn't land at 1610?" },
        { id: "habit", type: "textarea", rows: 3, min: 20, label: "How will you keep getting honest feedback, and from whom?" }
      ],
      submitLabel: "Commit",
      errorMessage: "Say what you'll change about taskings and how you'll keep getting feedback.",
      analyze(ctx) {
        const r = ctx.record.repair;
        r.paralegal = ctx.v("repair", "paralegal");
        r.process = ctx.v("repair", "process");
        r.habit = ctx.v("repair", "habit");
        r.spokeToParalegal = r.paralegal.length >= 15;
        r.processChange = has(r.process, WS_WORDS.processChange);
        r.habitRhythm = has(r.habit, WS_WORDS.feedbackHabit);

        const items = [];
        items.push(r.processChange
          ? obs("strength", "ADAPTABILITY", "You changed something about how work reaches the section, not just how people react to it.")
          : obs("consider", "ADAPTABILITY", "Name a concrete change: a same-day cutoff, asking the SJA's office for more time, or a quick look at who's available before you forward."));
        items.push(r.habitRhythm
          ? obs("strength", "FEEDBACK AS A HABIT", "Your plan has a rhythm and a source. Feedback you ask for regularly arrives before it becomes a story in the bullpen.")
          : obs("consider", "FEEDBACK AS A HABIT", "Give it a when and a who: every other Friday, one question to one person. Otherwise the next blind spot waits for someone brave."));
        if (r.spokeToParalegal) {
          items.push(obs("strength", "THE PARALEGAL", "You closed the loop with the person who took the hit. A word from the chief tells the newest member of the section that speaking up is still safe."));
        } else {
          items.push(obs("consider", "THE PARALEGAL", "Wallace may talk to the paralegal, and a short word from you would also tell the newest member of the section where you stand."));
        }
        return {
          title: "Leadership Check: Adapt and Follow Through",
          items,
          closing: "<strong>From the discussion guide.</strong><p>Achievement orientation keeps us focused on the mission, not the discomfort. What helps you stay mission-focused when morale dips?</p>"
        };
      },
      continueLabel: "Close Out →"
    },

    /* ---------- REFLECTION ---------- */
    {
      id: "reflection",
      label: "REFLECTION JOURNAL · EXERCISE 4",
      title: "Your own self-management plan",
      intro: [
        "From the guide's self-management exercise: notice what's driving the difficulty, consider your choices and reactions, and make a plan that includes practice and feedback."
      ],
      fields: [
        { id: "struggle", type: "textarea", rows: 5, min: 20, label: "Where do you struggle most to manage yourself? What drives it, and what is your plan, including how you'll practice and who will give you feedback?" },
        { id: "blindSpot", type: "textarea", rows: 3, optional: true, label: "Optional: When did someone help you see a blind spot? How did you respond?" }
      ],
      submitLabel: "Complete Exercise 4",
      errorMessage: "Take another moment with the journal entry before completing the exercise.",
      analyze(ctx) {
        ctx.record.reflection.struggle = ctx.v("reflection", "struggle");
        ctx.record.reflection.blindSpot = ctx.v("reflection", "blindSpot");
        return null;
      },
      final: true
    }
  ],

  storyNotes(ctx) {
    const notes = [];
    const w = ctx.record.wallace;
    const choice = ctx.v("settle", "choice");
    const did = {
      now: "Went straight to Wallace while still upset",
      pause: "Paused to plan, then talked with Wallace the same day",
      email: "Started with an email, then talked with Wallace",
      wait: "Let it go until SGM Carter asked who was talking to Wallace"
    }[choice];
    if (did) notes.push({ storyline: "wallace-development", key: "bullpenCorrection", label: "How Ellis handled Wallace's public correction at day 30", value: did + (w.owned ? ", and owned the late tasking" : "") + "." });
    if (ctx.v("repair", "process")) notes.push({ storyline: "ellis-transition", key: "taskingChange", label: "What Ellis changed about how taskings reach the section", value: ctx.v("repair", "process") });
    if (ctx.v("repair", "habit")) notes.push({ storyline: "ellis-transition", key: "feedbackHabit", label: "How Ellis keeps getting honest feedback", value: ctx.v("repair", "habit") });
    return notes;
  },

  aar: ctx => exercise4AAR(ctx)
});

/* =========================================
   PRIVATE LEADERSHIP AAR — EXERCISE 4
   ========================================= */

function exercise4AAR(ctx) {
  const r = ctx.record;
  const s = r.selfview, a = r.ask, h = r.hear, st = r.settle, w = r.wallace, p = r.repair;

  let headline, pattern, intent, consequence, question;

  if (h.defensive && !w.owned) {
    headline = "Explained instead of heard";
    pattern = "When Kim told you about the late taskings, your first move was to explain them, and the conversation with Wallace didn't mention your part.";
    intent = "You wanted Kim and Wallace to understand the pressure you were under. That pressure was real.";
    consequence = "Kim learns that feedback gets argued with, so less of it will come. Wallace hears a correction from someone who didn't acknowledge setting it up.";
    question = "What would have changed if you had said \"thank you, that's on me\" before saying anything else?";
  } else if (w.labeled || (st.choice === "now" && !w.owned)) {
    headline = "Right lapse, heated delivery";
    pattern = "Wallace's public correction was a real lapse, and you addressed it while your own frustration was still in charge.";
    intent = "You wanted Wallace to know that public corrections are not acceptable, and you didn't want to let it sit.";
    consequence = "Wallace may hear that you see a temper instead of a month of progress. It's hard to ask for composure without showing it.";
    question = "What would a ten-minute pause have changed about what you said, and how you said it?";
  } else if (w.owned && w.specific && !h.defensive) {
    headline = "Owned your part first";
    pattern = "You heard hard feedback without defending, owned the late tasking, and still held Wallace to the standard with a specific, private conversation.";
    intent = "You wanted to fix the cause, not just the symptom, and keep Wallace invested in a month of real progress.";
    consequence = "Kim is more likely to tell you the next thing. Wallace has a reason to believe a lapse can be fixed without a label. The test is whether the tasking change holds when you're busy.";
    question = "Which was harder: hearing it from Kim, or owning it to Wallace? What does that tell you about your own self-management?";
  } else if (st.choice === "wait") {
    headline = "Waited until someone else raised it";
    pattern = "You decided to let the moment go, and it took SGM Carter's question to start the conversation.";
    intent = "You wanted to protect a month of progress and not turn one bad afternoon into a setback for Wallace.";
    consequence = "The section saw Tuesday and then saw nothing happen. If Carter hadn't asked, the paralegal and Wallace would both have drawn their own conclusions.";
    question = "What would it have taken for you to raise it yourself, the same day you heard it?";
  } else if (!w.owned) {
    headline = "Fixed Wallace, not the cause";
    pattern = "You addressed Wallace's behavior, and the late tasking that set it up stayed out of the conversation.";
    intent = "You wanted to hold Wallace to the commitment from the first counseling.";
    consequence = "Wallace's part may improve, but the 1610 taskings will keep putting the section under the same pressure.";
    question = "Where else might your own habits be creating the conditions you then correct in others?";
  } else {
    headline = "Feedback in progress";
    pattern = "You heard the feedback and started to act on it, and the plan is still taking shape.";
    intent = "You wanted to understand how the section sees you and fix what's yours.";
    consequence = "Whether this changes anything depends on whether the next tasking still lands at 1610.";
    question = "If CPT Kim described you to someone in thirty more days, what would you want Kim to say has changed?";
  }

  const checklist = [
    ["Wrote how the section might see Ellis as sentences, not adjectives", !s.adjectivesOnly && s.blindConcrete],
    ["Asked Kim specific questions and made it safe to answer", a.specific && a.safe],
    ["Thanked Kim and didn't argue with the feedback", h.thanked && !h.defensive],
    ["Named the feeling and what was driving it", st.namedEmotion],
    ["Paused before the conversation with Wallace", st.choice === "pause"],
    ["Owned the late tasking to Wallace", w.owned],
    ["Described Wallace's behavior without labels", w.specific && !w.labeled],
    ["Kept the standard and agreed on next time", w.standard && w.forward],
    ["Changed how taskings reach the section", p.processChange],
    ["Set a regular way to keep getting feedback", p.habitRhythm]
  ];

  const quote = text => `<blockquote class="student-evidence"><p>${escapeHTML(text)}</p></blockquote>`;
  const panel = (heading, content) => `<div class="analysis-item"><span>${heading}</span><p>${content}</p></div>`;

  return `
    <p class="section-label">EXERCISE 4 COMPLETE · PRIVATE LEADERSHIP REFLECTION</p>
    <div class="summary-heading">${headline}</div>
    <p class="small-text">This reflection is for you. It is not a grade or an evaluation submitted to faculty.</p>

    <div class="analysis-list">
      <div class="analysis-item"><span>HOW YOU THOUGHT THEY SAW YOU</span>${quote(s.think)}</div>
      <div class="analysis-item"><span>WHAT YOU SAID TO CPT KIM</span>${quote(h.text)}</div>
      <div class="analysis-item"><span>WHAT YOU SAID TO SFC WALLACE</span>${quote(w.text)}</div>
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
      ${panel("CONNECTION TO THE LEADERSHIP CURRICULUM", "External self-awareness and self-management: the guide's objectives are to understand the difference between internal and external self-awareness, to grow external self-awareness through tools like the Johari Window, and to practice the four domains of self-management: emotional self-control, positive outlook, adaptability and achievement orientation.")}
      ${panel("WHAT YOU'LL CHANGE", escapeHTML(p.process))}
      ${panel("SAVED TO THE STORYLINES", "How you handled Wallace's lapse, what you changed about taskings and how you'll keep getting feedback are saved, so later exercises with Ellis and Wallace can come back to them.")}
    </div>

    <div class="reflection-card">
      <p class="section-label">YOUR OWN REFLECTION</p>
      <p><strong>Where I struggle to manage myself, and my plan:</strong></p>
      <p>${escapeHTML(r.reflection.struggle)}</p>
      ${r.reflection.blindSpot ? `<p><strong>A blind spot someone helped me see:</strong></p><p>${escapeHTML(r.reflection.blindSpot)}</p>` : ""}
    </div>

    <div class="feedback-principle">
      <p>"Is it harder to get honest feedback as you become more senior?"</p>
    </div>

    <p class="small-text">This analysis uses selected language patterns and decisions, not full natural-language understanding. The observations are hypotheses for reflection, not definitive conclusions about your leadership.</p>
  `;
}
