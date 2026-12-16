"use strict";

/* =========================================
   EXERCISE 1: Values You Can See
   Core Values • Keystone Habits • Respect Under Pressure
   Player: MAJ Jordan Ellis (Chief of Military Justice)
   Source: ADL GDP Seminar Leader Guide - Core Values (learning objectives
   and discussion questions). The guide is discussion-based; the vignette
   follows the scenario map (row 1): Ellis's first section meeting with
   CPT Davis, CPT Martinez and CPT Kim.
   ========================================= */

/* Keyword lists for the feedback. Edit freely; matching is lower-case
   "contains", so "respect" matches respect, respected and respectful. */
const CV_WORDS = {
  armyValues: ["loyalty", "duty", "respect", "selfless service", "selfless", "honor", "honour", "integrity", "personal courage", "courage"],
  letGo: ["let go", "cut", "drop", "gave up", "give up", "left off", "narrow", "chose", "choose", "because", "overlap", "really", "matters most", "came down"],
  observable: ["i ", "i'll", "i will", "ask", "listen", "show up", "on time", "answer", "return", "admit", "say", "tell", "thank", "credit",
    "check", "follow up", "follow through", "meet", "write", "call", "walk", "door", "every", "each", "when ", "before", "after", "first"],
  adjectiveOnly: ["be honest", "be respectful", "be fair", "be kind", "be humble", "be a good", "being honest", "being respectful", "being fair"],
  habitRhythm: ["every", "each", "daily", "weekly", "morning", "end of the day", "before", "after", "friday", "monday", "once a", "twice", "first thing", "start of"],
  effort: ["hardest", "harder", "most effort", "most intentional", "struggle", "difficult", "easiest", "easier", "comes natural", "naturally", "takes work"],
  expectations: ["expect", "you can count on", "you'll see", "you will see", "what you can expect", "i will", "i'll", "i ask", "i need", "standard", "we will", "we'll"],
  invite: ["tell me", "what do you", "what are you", "your input", "your thoughts", "questions", "push back", "pushback", "disagree", "candid",
    "honest with me", "speak up", "what am i missing", "come see me", "door is open", "hear from you", "i want to hear", "i'd like to hear", "feedback"],
  accountable: ["hold me", "call me out", "tell me when i", "if i don't", "if i do not", "if i fall short", "hold each other", "hold ourselves", "hold all of us"],
  philosophy: ["my leadership philosophy", "my philosophy", "my style", "about me", "i'm the kind of leader", "i am the kind of leader"],
  heardConcern: ["martinez", "sophia", "finish", "go ahead", "go on", "your point", "keep going", "witness", "tracker", "concern", "say more",
    "let's hear", "let us hear", "hear the rest", "back to", "what were you", "what you were saying", "two cases", "both cases", "check"],
  correctBehavior: ["hold on", "hang on", "let her finish", "let him finish", "let them finish", "let sophia finish", "let martinez finish",
    "let's let", "let us let", "interrupt", "cut off", "cut her off", "cut him off", "we don't", "we do not", "not how we", "that's not how",
    "that is not how", "respect", "every concern", "every voice", "everyone gets", "everybody gets", "in this section", "here we", "we hear"],
  shame: ["unprofessional", "rude", "out of line", "disrespectful", "arrogant", "you're being", "you are being", "jerk", "embarrass",
    "toxic", "bully", "immature", "childish", "shut up", "knock it off", "that was uncalled", "who do you think", "smart-ass", "attitude"],
  specificBehavior: ["cut", "interrupt", "laugh", "comment", "said", "when you", "in the meeting", "this morning", "in front of", "brushed", "dismiss",
    "waved", "non-issue", "process brief", "talked over", "the way you"],
  impact: ["martinez", "sophia", "the section", "the team", "everyone", "others", "people", "junior", "stop raising", "stop speaking", "speak up",
    "raise", "quiet", "shut down", "watched", "saw", "heard", "trust", "safe", "next time someone"],
  curiosity: ["what was going on", "help me understand", "what's your read", "what is your read", "how did you see", "how do you see", "your view",
    "your side", "walk me through", "what happened", "tell me", "what were you", "why did", "what do you think", "?"],
  strengths: ["you're good", "you are good", "strong", "confident", "experience", "litigator", "in court", "trial", "value you", "value your",
    "need you", "respect your", "talent", "skill", "best", "lead", "influence", "people listen", "people follow"],
  forward: ["going forward", "from now on", "next time", "next meeting", "in the future", "expect", "standard", "i need you", "i'm asking you",
    "i am asking you", "can i count", "will you", "help me", "set the example", "set the tone", "model"],
  followUp: ["martinez", "sophia", "follow up", "follow-up", "check in", "talk with", "talk to", "thank", "raise it", "your point", "the tracker", "witness"],
  thanked: ["thank", "appreciate", "good catch", "glad you", "right to raise", "keep raising", "keep bringing", "that's what i want", "that is what i want"]
};

function cvValueWords(ctx) {
  return ["value1", "value2", "value3"]
    .map(id => ctx.v("values", id).toLowerCase().replace(/[^a-z\s-]/g, "").trim())
    .filter(Boolean);
}

// Did the text mention one of the player's own values (or the first word of it)?
function cvMentionsValues(ctx, text) {
  const t = String(text || "").toLowerCase();
  return cvValueWords(ctx).some(v => {
    if (t.includes(v)) return true;
    const first = v.split(/\s+/)[0];
    return first.length >= 4 && t.includes(first.slice(0, Math.max(4, first.length - 2)));
  });
}

registerScenario({
  id: "s01-core-values",
  number: 1,
  exercise: "Exercise 1",
  title: "Values You Can See",
  topics: "Core Values • Keystone Habits • Respect Under Pressure",
  when: "Quarter 1 · Ellis's third day as Chief of Military Justice",
  boardBlurb: "Name the values you lead by, then find out what they cost when CPT Davis brushes off a concern from CPT Martinez at Ellis's first section meeting.",
  player: "ellis",
  playerName: "MAJ Jordan Ellis",
  storylines: ["ellis-transition"],

  /* Role notes are not shown to students. They will become each
     character's AI instructions later. */
  cast: [
    {
      id: "ellis",
      part: "Player; new Chief of Military Justice, three days into the job",
      roleNotes: [
        "The values Ellis states are the player's own, named in Decision Point 01.",
        "The test is whether a value named at the start of the meeting is lived out when it costs something twenty minutes later."
      ]
    },
    {
      id: "davis",
      part: "Trial counsel; brushes off a colleague's concern in front of the section",
      roleNotes: [
        "Confident litigator, sometimes dismissive (orientation). Not malicious: sees process talk as slowing down the work and is used to being the loudest voice in the room.",
        "If corrected respectfully in the room: accepts it with a short \"Fair enough\" and offers to check personally.",
        "If corrected with labels or sarcasm in front of everyone: goes quiet and defensive, and later says that feedback belongs in private.",
        "If nothing is said: treats it as an ordinary meeting, and is surprised to be called in afterward."
      ]
    },
    {
      id: "martinez",
      part: "Trial counsel; raises a real concern and stops when dismissed",
      roleNotes: [
        "Methodical and strong with witnesses, less comfortable in aggressive exchanges (orientation).",
        "The concern is real: two cases on the section tracker show rescheduled dates with no note that the witnesses were told.",
        "If given the floor again, finishes the point calmly. If not, says \"It's fine, we can talk about it another time\" and raises nothing else."
      ]
    },
    {
      id: "kim",
      part: "Trial counsel and experienced informal leader; tells Ellis what the room noticed",
      roleNotes: [
        "Experienced informal leader (orientation). Watches how Ellis handles the moment and says so plainly afterward, without taking sides."
      ]
    }
  ],

  situation: [
    "You are MAJ Jordan Ellis. Three days ago you became Chief of Military Justice for the 22d Infantry Division OSJA, your first field-grade leadership assignment after the Graduate Course.",
    "This morning is your first full meeting with the section's trial counsel. You plan to open by telling them what matters to you and what they can expect from you, then work through the trial calendar before it goes to the SJA.",
    "Before you write a word of that opening, this exercise asks two questions from the Core Values discussion guide: What do you actually value? And if your values were invisible, what would someone see you do that proves they exist?",
    "<strong>Your challenge:</strong> Name your core values, decide what they look like in practice, and then live them out when the meeting tests one of them."
  ],

  characterCard: {
    id: "davis",
    label: "PERSON OF INTEREST",
    details: [
      ["Role", "Trial counsel in your section."],
      ["From the orientation", "Confident litigator; sometimes dismissive."],
      ["What you don't know yet", "How the section usually runs its meetings, and how others feel about it."]
    ]
  },

  context: [
    {
      type: "table",
      label: "IN THE ROOM",
      headers: ["Trial counsel", "From the orientation"],
      rows: [
        ["CPT Lauren Kim", "Experienced informal leader."],
        ["CPT Aaron Davis", "Confident litigator; sometimes dismissive."],
        ["CPT Sophia Martinez", "Methodical, strong with witnesses; less comfortable in aggressive exchanges."]
      ],
      note: "The rest of the section's trial counsel are there too."
    },
    {
      type: "panel",
      label: "THE CONCEPT",
      title: "Core values and keystone habits",
      paragraphs: [
        "Knowing your core values helps you lead from a centered, authentic place. Values you can name are easier to act on when you're tired, rushed or under pressure.",
        "A keystone habit is a small action you repeat that makes a value visible and pulls other good habits along with it. It is how a value stops being a word on a slide."
      ]
    }
  ],

  newRecord: () => ({
    values: { list: [], distinct: false, allArmy: false, letGoThoughtful: false, experienced: "" },
    behaviors: { observable: 0, adjectiveOnly: false, habit: "", habitRhythm: false, effortNamed: false },
    opening: { text: "", namedValues: false, expectations: false, invited: false, accountable: false, philosophyOnly: false },
    moment: { choice: "", words: "", heardConcern: false, correctedBehavior: false, shamed: false, valueAtStake: false },
    davis: { text: "", specific: false, impact: false, linkValue: false, curiosity: false, strengths: false, forward: false,
      labeled: false, followUp: "", followedUp: false, thanked: false },
    reflection: { tested: "", compromised: "" }
  }),

  steps: [

    /* ---------- DECISION 01: NAME YOUR VALUES ---------- */
    {
      id: "values",
      label: "DECISION POINT 01 · YOUR CORE VALUES",
      title: "Narrow the list to three",
      intro: [
        "In this exercise, Ellis's values are yours. Pick the three you would actually lead by, not the three that sound best.",
        "A value can be one word or a short phrase: respect, candor, family, excellence, service, curiosity, fairness."
      ],
      fields: [
        { id: "value1", type: "text", min: 3, label: "Core value 1" },
        { id: "value2", type: "text", min: 3, label: "Core value 2" },
        { id: "value3", type: "text", min: 3, label: "Core value 3" },
        { id: "letGo", type: "textarea", rows: 3, min: 20, label: "How did you narrow your list? What did you have to let go of to get to three?" },
        { id: "experienced", type: "text", min: 3, label: "Which of the three do you most want others to experience when they work with you?" }
      ],
      errorMessage: "Name three values, say what you let go of, and pick the one you most want others to experience.",
      analyze(ctx) {
        const r = ctx.record.values;
        r.list = cvValueWords(ctx);
        r.distinct = new Set(r.list).size === 3;
        r.allArmy = r.list.length === 3 && r.list.every(v => CV_WORDS.armyValues.some(a => v.includes(a)));
        const letGo = ctx.v("values", "letGo");
        r.letGoThoughtful = letGo.length >= 40 || has(letGo, CV_WORDS.letGo);
        r.experienced = ctx.v("values", "experienced");

        const items = [];
        items.push(r.distinct
          ? obs("strength", "THREE VALUES", "You committed to three. Fewer values are easier to remember under pressure, and easier for others to see.")
          : obs("consider", "THREE VALUES", "Two of your values look alike. If they overlap, what is the third thing you would not give up?"));
        if (r.allArmy) {
          items.push(obs("consider", "YOURS OR THE ARMY'S", "All three are Army Values, which you already share with every Soldier. Ask which of them is most yours, and what you would add that is personal."));
        }
        items.push(r.letGoThoughtful
          ? obs("strength", "WHAT YOU LET GO", "You named what you gave up to get to three. The values you cut tell you something about the ones you kept.")
          : obs("consider", "WHAT YOU LET GO", "Say what you cut and why. Clarity usually comes from what you are willing to put second."));
        items.push(obs("consider", "THE ONE OTHERS EXPERIENCE",
          `You picked ${escapeHTML(r.experienced || "one value")}. Hold on to it: the meeting is about to show whether people experience it from Ellis.`));
        return {
          title: "Leadership Check: Your Values",
          items,
          closing: "<strong>From the discussion guide.</strong><p>How did you narrow your list of values? What did you have to let go of to find clarity?</p>"
        };
      },
      continueLabel: "Make Them Visible →"
    },

    /* ---------- DECISION 02: MAKE THEM VISIBLE ---------- */
    {
      id: "behaviors",
      label: "DECISION POINT 02 · IF YOUR VALUES WERE INVISIBLE",
      title: "What would someone see you do?",
      intro: ["For each value, write a behavior someone could watch you do. Start with a verb: \"I ask...\", \"I return...\", \"I tell...\""],
      recall: [
        { label: "Value 1", value: ctx => ctx.v("values", "value1") },
        { label: "Value 2", value: ctx => ctx.v("values", "value2") },
        { label: "Value 3", value: ctx => ctx.v("values", "value3") }
      ],
      fields: [
        { id: "show1", type: "text", min: 10, label: "What someone would see you do that proves value 1" },
        { id: "show2", type: "text", min: 10, label: "What someone would see you do that proves value 2" },
        { id: "show3", type: "text", min: 10, label: "What someone would see you do that proves value 3" },
        { id: "habit", type: "text", min: 10, label: "One keystone habit: a small action you will repeat that keeps these values in view",
          placeholder: "For example: every Friday, I ask one person what I could do better." },
        { id: "effort", type: "textarea", rows: 3, min: 20, label: "Which value is easiest for you to live out, and which takes the most deliberate effort? Why?" }
      ],
      errorMessage: "Give a behavior for each value, a keystone habit, and which value is easiest and hardest for you.",
      analyze(ctx) {
        const r = ctx.record.behaviors;
        const shows = ["show1", "show2", "show3"].map(id => ctx.v("behaviors", id));
        r.observable = shows.filter(s => has(s, CV_WORDS.observable)).length;
        r.adjectiveOnly = shows.some(s => has(s, CV_WORDS.adjectiveOnly) && s.length < 40);
        r.habit = ctx.v("behaviors", "habit");
        r.habitRhythm = has(r.habit, CV_WORDS.habitRhythm);
        r.effortNamed = has(ctx.v("behaviors", "effort"), CV_WORDS.effort);

        const items = [];
        items.push(r.observable >= 3 && !r.adjectiveOnly
          ? obs("strength", "VISIBLE BEHAVIOR", "Each value has something a person could watch you do. That is what lets others experience a value instead of hearing about it.")
          : obs("consider", "VISIBLE BEHAVIOR", "Some of your answers describe a quality (\"be respectful\") rather than an action. What would a Soldier see you do on an ordinary Tuesday?"));
        items.push(r.habitRhythm
          ? obs("strength", "KEYSTONE HABIT", "Your habit has a rhythm, so you will know whether you kept it.")
          : obs("consider", "KEYSTONE HABIT", "Give the habit a when: every morning, each Friday, before every meeting. A habit without a rhythm is an intention."));
        items.push(r.effortNamed
          ? obs("strength", "WHERE IT TAKES EFFORT", "You know which value you live easily and which one you have to work at. The hard one is the one most likely to slip under pressure.")
          : obs("consider", "WHERE IT TAKES EFFORT", "Name the value that takes you the most deliberate effort. That's the one to watch in the next few minutes."));
        return {
          title: "Leadership Check: Values in Practice",
          items,
          closing: "<strong>From the discussion guide.</strong><p>If your values were invisible, what would someone observe in your daily life that proves they exist?</p>"
        };
      },
      continueLabel: "Day 3: The Section Meeting →"
    },

    /* ---------- PHASE 03: THE OPENING ---------- */
    {
      id: "opening",
      label: "PHASE 03 · DAY 3 · YOUR FIRST SECTION MEETING",
      title: "Tell them what matters",
      intro: [
        "The trial counsel are seated: CPT Kim, CPT Davis, CPT Martinez and the rest of the section's attorneys. The trial calendar is on the screen behind you.",
        "You have about three minutes before the calendar. Tell them what matters to you, what they can expect from you, and what you will ask of them. Speak to these people, not to a slide."
      ],
      recall: [
        { label: "Your three values", value: ctx => cvValueWords(ctx).join(", ") },
        { label: "Your keystone habit", value: ctx => ctx.v("behaviors", "habit") }
      ],
      fields: [
        { id: "words", type: "textarea", rows: 8, label: "What do you say?" }
      ],
      submitLabel: "Say It",
      validate(ctx) {
        if (ctx.v("opening", "words").length < 100) {
          return { feedback: { title: "Give the section more to go on.", items: [
            obs("consider", "YOUR OPENING", "Name what matters to you, what they will see you do because of it, what you will ask of them, and how they can tell you when you fall short.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const r = ctx.record.opening;
        const text = ctx.v("opening", "words");
        r.text = text;
        r.namedValues = cvMentionsValues(ctx, text);
        r.expectations = has(text, CV_WORDS.expectations);
        r.invited = has(text, CV_WORDS.invite) || (text.includes("?") && has(text, ["what", "how"]));
        r.accountable = has(text, CV_WORDS.accountable);
        r.philosophyOnly = has(text, CV_WORDS.philosophy) && !r.invited && !r.expectations;

        const items = [];
        items.push(r.namedValues
          ? obs("strength", "YOUR VALUES", "You told the section what you value, in your own words. Now they know what to watch for.")
          : obs("consider", "YOUR VALUES", "You didn't name the values you chose in Decision Point 01. People can't hold you to values they haven't heard."));
        items.push(r.expectations
          ? obs("strength", "WHAT THEY CAN EXPECT", "You turned values into expectations, yours and theirs.")
          : obs("consider", "WHAT THEY CAN EXPECT", "Say what they will see you do, and what you will ask of them. That is the bridge from a value to a standard."));
        items.push(r.invited || r.accountable
          ? obs("strength", "TWO-WAY", "You gave them a way to tell you when you fall short. That makes your values something they can hold you to.")
          : obs("consider", "TWO-WAY", "Invite them to tell you when what you do doesn't match what you said. A new chief rarely hears that unless asked."));
        if (r.philosophyOnly) {
          items.push(obs("caution", "ABOUT YOU", "Much of the opening is about your leadership philosophy. Bring it back to what the section will see and what you need from them."));
        }
        return {
          title: "Observer Feedback: Your Opening",
          items,
          closing: "<strong>Words set the standard. The next hour tests it.</strong><p>The section will judge your values by what you do the first time one of them costs something.</p>"
        };
      },
      response: {
        note: "Heads nod. CPT Kim asks how you want to run the weekly calendar review, and the meeting turns to the trial calendar."
      },
      continueLabel: "Twenty Minutes Later →"
    },

    /* ---------- INJECT: THE MOMENT ---------- */
    {
      id: "moment",
      label: "INJECT · TWENTY MINUTES LATER",
      title: "Ten seconds to decide",
      inject: {
        time: "Same meeting",
        text: "As the calendar review wraps up, CPT Martinez raises a concern about two cases. CPT Davis cuts in before Martinez finishes. A couple of people laugh. Martinez stops mid-sentence and looks down at the tracker. CPT Kim looks at you."
      },
      speakers: [
        { id: "martinez", name: "CPT Martinez", lines: ["\"Before this goes up to the SJA, two of the rescheduled cases on the tracker don't show that the witnesses were told about the new dates. I'd like us to confirm...\""] },
        { id: "davis", name: "CPT Davis", lines: ["\"Sophia, the witnesses always show. Can we not turn every meeting into a process brief? We've got real cases to get through.\""] }
      ],
      recall: [
        { label: "The value you most want others to experience", value: ctx => ctx.v("values", "experienced") }
      ],
      fields: [
        { type: "heading", text: "What do you do?" },
        { id: "choice", type: "choice", options: [
          { value: "now", label: "Address CPT Davis's comment now, in the room" },
          { value: "redirect", label: "Give the floor back to CPT Martinez without naming the comment" },
          { value: "later", label: "Let it pass in the room and talk with CPT Davis privately afterward" },
          { value: "moveon", label: "Move on; it's a small moment in a busy meeting" }
        ] },
        { id: "said", type: "textarea", rows: 3, min: 15, label: "What exactly do you say next, in the room?", showIf: "choice" }
      ],
      submitLabel: "Commit",
      errorMessage: "Choose what you do, then write what you say next in the room.",
      analyze(ctx) {
        const r = ctx.record.moment;
        r.choice = ctx.v("moment", "choice");
        r.words = ctx.v("moment", "said");
        r.heardConcern = has(r.words, CV_WORDS.heardConcern);
        r.correctedBehavior = has(r.words, CV_WORDS.correctBehavior);
        r.shamed = has(r.words, CV_WORDS.shame);
        r.valueAtStake = cvValueWords(ctx).some(v => has(v, ["respect", "dignit", "fair", "inclus", "voice", "candor", "candid", "trust", "care", "team", "humil", "honest", "courage", "integrity"]));

        const items = [];
        if (r.choice === "now" || r.choice === "redirect") {
          items.push(r.heardConcern
            ? obs("strength", "THE CONCERN", "You got Martinez's point back on the table. The concern was real, and now everyone knows real concerns get heard here.")
            : obs("consider", "THE CONCERN", "Make sure Martinez gets to finish. Correcting the comment without hearing the concern still leaves the concern unheard."));
        } else {
          items.push(obs("caution", "THE CONCERN", "Martinez's concern was cut off and stays unheard in the room. If it was real, the section now goes to the SJA without checking it."));
        }
        if (r.choice === "now") {
          items.push(r.shamed
            ? obs("caution", "THE PERSON OR THE BEHAVIOR", "Your words label CPT Davis in front of the section. Correct the behavior, not the person. A public label makes Davis defend an identity instead of changing a habit.")
            : obs("strength", "IN THE ROOM", "You set the standard where everyone saw it broken, without making it about Davis's character. That is how a value becomes a norm."));
        }
        if (r.choice === "redirect") {
          items.push(r.correctedBehavior
            ? obs("strength", "A LIGHT TOUCH", "You redirected and still made the standard clear. The room heard it without anyone being put on the spot.")
            : obs("consider", "A LIGHT TOUCH", "Redirecting protects the moment. The room may still wonder whether you noticed the comment, so plan to address it with Davis directly."));
        }
        if (r.choice === "later") {
          items.push(obs("consider", "PRIVATE ONLY", "Correcting in private protects Davis's dignity. The section, and Martinez, saw the moment but won't see the correction. Think about how they will know where you stand."));
        }
        if (r.choice === "moveon") {
          items.push(obs("caution", "THE FIRST TEST", r.valueAtStake
            ? "Twenty minutes ago you named values this moment touches. Saying nothing is also a message, and the section heard it."
            : "Saying nothing is also a message. The section now knows what happens when someone's concern gets brushed off in front of you."));
        }
        return {
          title: "Leadership Analysis: When a Value Costs Something",
          items,
          closing: "<strong>From the discussion guide.</strong><p>Which value do you most want others to experience when they interact with you, and what behavior makes that happen?</p>"
        };
      },
      response(ctx) {
        const r = ctx.record.moment;
        const speakers = [];
        let note = "";
        if ((r.choice === "now" || r.choice === "redirect") && !r.shamed) {
          speakers.push({ id: "martinez", name: "CPT Martinez", lines: ["\"Two cases on the tracker show rescheduled dates with no note that the witnesses were told. I'd like us to confirm before the calendar goes to the SJA.\""] });
          speakers.push({ id: "davis", name: "CPT Davis", lines: ["\"Fair enough. One of them is mine. I'll check it today.\""] });
          note = "The meeting ends a few minutes later. Two more people raise questions before it does.";
        } else if (r.choice === "now" && r.shamed) {
          speakers.push({ id: "martinez", name: "CPT Martinez", lines: ["\"Two of the rescheduled cases don't show witness contact. I'd like us to confirm before it goes up.\""] });
          speakers.push({ id: "davis", name: "CPT Davis", lines: ["\"Roger.\""] });
          note = "CPT Davis says nothing else for the rest of the meeting. The room is very quiet.";
        } else {
          speakers.push({ id: "martinez", name: "CPT Martinez", lines: ["\"It's fine. We can talk about it another time.\""] });
          note = "The meeting moves on. Nobody raises another concern before it ends.";
        }
        return { speakers, note };
      },
      continueLabel: "After the Meeting →"
    },

    /* ---------- DECISION 05: AFTER THE MEETING ---------- */
    {
      id: "davis",
      label: "DECISION POINT 05 · AFTER THE MEETING",
      title: "The conversation with CPT Davis",
      intro: [
        "On the way out, CPT Kim stops at your door: \"For what it's worth, everyone was watching what you did with that more than anything you said at the start.\"",
        "Later that morning you ask CPT Davis to come by your office. Davis sits down across from you."
      ],
      recall: [
        { label: "Your three values", value: ctx => cvValueWords(ctx).join(", ") },
        { label: "What you did in the room", value: ctx => ctx.label("moment", "choice") }
      ],
      fields: [
        { id: "talk", type: "textarea", rows: 7, label: "What do you say to CPT Davis?" },
        { id: "martinez", type: "textarea", rows: 3, optional: true, label: "Optional: do you follow up with CPT Martinez? If so, what do you say?" }
      ],
      submitLabel: "Have the Conversation",
      validate(ctx) {
        if (ctx.v("davis", "talk").length < 60) {
          return { feedback: { title: "Say more to CPT Davis.", items: [
            obs("consider", "THE CONVERSATION", "Describe what happened, the effect it had, what you expect going forward, and ask for Davis's view.")
          ] } };
        }
        return null;
      },
      analyze(ctx) {
        const r = ctx.record.davis;
        const text = ctx.v("davis", "talk");
        r.text = text;
        r.specific = has(text, CV_WORDS.specificBehavior);
        r.impact = has(text, CV_WORDS.impact);
        r.linkValue = cvMentionsValues(ctx, text) || has(text, ["respect", "value", "matters to me", "standard"]);
        r.curiosity = has(text, CV_WORDS.curiosity);
        r.strengths = has(text, CV_WORDS.strengths);
        r.forward = has(text, CV_WORDS.forward);
        r.labeled = has(text, CV_WORDS.shame);
        r.followUp = ctx.v("davis", "martinez");
        r.followedUp = r.followUp.length >= 15 && has(r.followUp, CV_WORDS.followUp);
        r.thanked = has(r.followUp, CV_WORDS.thanked);

        const items = [];
        items.push(r.specific
          ? obs("strength", "THE BEHAVIOR", "You described what happened in the meeting, not who Davis is. A specific moment is something Davis can change.")
          : obs("consider", "THE BEHAVIOR", "Name the moment: what Davis said and when. Sentences about behavior land better than adjectives about character."));
        if (r.labeled) {
          items.push(obs("caution", "LABELS", "Part of your conversation labels Davis (\"rude\", \"unprofessional\" and the like). Labels invite a defense of the person; a described behavior invites a change."));
        }
        items.push(r.impact
          ? obs("strength", "THE EFFECT", "You connected the comment to its effect on Martinez and the section. That's the reason the behavior matters.")
          : obs("consider", "THE EFFECT", "Say what the comment did: a real concern stopped, and the section learned something about raising concerns."));
        items.push(r.curiosity
          ? obs("strength", "DAVIS'S VIEW", "You asked for Davis's side. Davis may know something about the section you don't, three days in.")
          : obs("consider", "DAVIS'S VIEW", "Ask what was going on for Davis. You'll learn whether this was a bad moment or a habit, and Davis will feel heard too."));
        items.push(r.forward
          ? obs("strength", "GOING FORWARD", "You said what you expect next time. Davis leaves knowing the standard.")
          : obs("consider", "GOING FORWARD", "End with what you expect from here: what Davis does the next time a colleague raises a concern."));
        if (r.strengths) {
          items.push(obs("strength", "WHAT DAVIS BRINGS", "You named something Davis does well. Confident litigators often set the tone in a room; that influence can work for the section."));
        }
        items.push(r.followedUp
          ? obs("strength", "CPT MARTINEZ", r.thanked
            ? "You followed up with Martinez and thanked Martinez for raising the concern. That's what makes the next concern more likely."
            : "You followed up with Martinez. Consider thanking Martinez for raising the concern, so the next one comes forward too.")
          : obs("consider", "CPT MARTINEZ", "Martinez raised a real concern and was cut off. A short follow-up tells Martinez that raising it was the right call."));
        return {
          title: "Observer Feedback: The Follow-Up",
          items,
          closing: "<strong>Respect is enforced in small moments.</strong><p>Respect is also one of the Army Values. A standard that is named but not upheld becomes a slogan.</p>"
        };
      },
      continueLabel: "Close Out →"
    },

    /* ---------- REFLECTION ---------- */
    {
      id: "reflection",
      label: "REFLECTION JOURNAL · EXERCISE 1",
      title: "Your values, this season",
      fields: [
        { id: "tested", type: "textarea", rows: 5, min: 20, label: "Which of your core values feels most tested in your current season of life, and how are you responding?" },
        { id: "compromised", type: "textarea", rows: 3, optional: true, label: "Optional: Have you ever compromised one of your values? What did you learn from that experience?" }
      ],
      submitLabel: "Complete Exercise 1",
      errorMessage: "Take another moment with the journal entry before completing the exercise.",
      analyze(ctx) {
        ctx.record.reflection.tested = ctx.v("reflection", "tested");
        ctx.record.reflection.compromised = ctx.v("reflection", "compromised");
        return null;
      },
      final: true
    }
  ],

  storyNotes(ctx) {
    const notes = [
      { storyline: "ellis-transition", key: "coreValues", label: "The core values Ellis named", value: ["value1", "value2", "value3"].map(id => ctx.v("values", id).trim()).filter(Boolean).join(", ") },
      { storyline: "ellis-transition", key: "keystoneHabit", label: "Ellis's keystone habit", value: ctx.v("behaviors", "habit") }
    ];
    if (ctx.v("moment", "choice")) {
      const did = {
        now: "Addressed Davis's comment in the room",
        redirect: "Gave the floor back to Martinez without naming the comment",
        later: "Let it pass in the room and talked with Davis privately",
        moveon: "Moved on without addressing it"
      }[ctx.v("moment", "choice")];
      notes.push({ storyline: "ellis-transition", key: "firstMeetingMoment", label: "When Davis brushed off Martinez's concern at Ellis's first section meeting", value: did });
    }
    return notes;
  },

  aar: ctx => exercise1AAR(ctx)
});

/* =========================================
   PRIVATE LEADERSHIP AAR — EXERCISE 1
   ========================================= */

function exercise1AAR(ctx) {
  const r = ctx.record;
  const v = r.values, b = r.behaviors, o = r.opening, m = r.moment, d = r.davis;
  const values = cvValueWords(ctx);

  const labeled = m.shamed || d.labeled;
  const inRoom = m.choice === "now" || m.choice === "redirect";
  const goodPrivate = d.specific && d.forward && !d.labeled;

  let headline, pattern, intent, consequence, question;

  if (m.choice === "moveon") {
    headline = "Named, not yet lived";
    pattern = "You told the section what you value, and twenty minutes later a colleague's concern was brushed off in front of you and the meeting moved on.";
    intent = "You may have wanted to keep a first meeting on track, avoid embarrassing anyone on day three, or see whether it was a pattern before reacting.";
    consequence = "The section learns more from that moment than from your opening. Martinez learns that concerns can be laughed off here, and so does everyone who watched.";
    question = "What would it have cost you to say one sentence in the room? What did it cost Martinez that you didn't?";
  } else if (labeled) {
    headline = "Right standard, wrong target";
    pattern = "You acted on your values, but your words aimed at who Davis is rather than what Davis did.";
    intent = "You wanted the section to know the behavior was unacceptable, and you wanted it to be unmistakable.";
    consequence = "Davis is likely to defend an identity instead of changing a habit, and the room may remember the sting more than the standard.";
    question = "How would you correct the same moment using only a description of what was said and the effect it had?";
  } else if (inRoom && goodPrivate && (d.followedUp || m.heardConcern)) {
    headline = "Values you can see";
    pattern = "You named your values, acted on one of them the first time it cost something, and followed up privately with a specific, forward-looking conversation.";
    intent = "You wanted the section to experience your values, not just hear them, and you wanted Davis to stay a valued member of the team.";
    consequence = "The section saw a concern heard and a standard held without anyone humiliated. That makes the next concern more likely to come forward. The test is whether you do it again when you're tired.";
    question = "Which part of this was hardest for you, and how will your keystone habit help you do it on a bad day?";
  } else if (m.choice === "later") {
    headline = "Fixed in private, unseen in public";
    pattern = "You protected Davis's dignity by handling it one-on-one. The section saw the comment but not your response to it.";
    intent = "Praise in public, correct in private is a sound instinct, especially three days into a new job.";
    consequence = goodPrivate
      ? "Davis heard the standard clearly. Martinez and the rest of the room may not know you noticed, unless you close that loop."
      : "Davis may not take much from the conversation, and the room never saw you respond. The standard stays unclear to everyone.";
    question = "How could you uphold the standard in the room without putting Davis on the spot, so the people who saw the moment also see your response?";
  } else {
    headline = "A value in progress";
    pattern = "You acted on the moment, and the follow-up conversation is still taking shape.";
    intent = "You wanted to hear the concern and keep the meeting moving.";
    consequence = "Whether the section experiences your values depends on what Davis and Martinez each take from the next conversation.";
    question = "If CPT Kim described your first section meeting to someone else, what would Kim say you value?";
  }

  const checklist = [
    ["Named three core values and what was let go to get there", v.distinct && v.letGoThoughtful],
    ["Described each value as a behavior someone could see", b.observable >= 3 && !b.adjectiveOnly],
    ["Set a keystone habit with a clear rhythm", b.habitRhythm],
    ["Told the section the values and the expectations behind them", o.namedValues && o.expectations],
    ["Invited the section to say when Ellis falls short", o.invited || o.accountable],
    ["Made sure Martinez's concern was heard", inRoom && m.heardConcern && !m.shamed],
    ["Addressed Davis's behavior without labeling Davis", (inRoom || m.choice === "later") && !labeled && (d.specific || m.correctedBehavior)],
    ["Followed up with Martinez", d.followedUp]
  ];

  const quote = text => `<blockquote class="student-evidence"><p>${escapeHTML(text)}</p></blockquote>`;
  const panel = (heading, content) => `<div class="analysis-item"><span>${heading}</span><p>${content}</p></div>`;

  return `
    <p class="section-label">EXERCISE 1 COMPLETE · PRIVATE LEADERSHIP REFLECTION</p>
    <div class="summary-heading">${headline}</div>
    <p class="small-text">This reflection is for you. It is not a grade or an evaluation submitted to faculty.</p>

    <div class="analysis-list">
      <div class="analysis-item"><span>THE VALUES YOU NAMED</span><p>${escapeHTML(values.join(", "))}</p></div>
      <div class="analysis-item"><span>WHAT YOU SAID IN THE ROOM</span>${quote(m.words)}</div>
      <div class="analysis-item"><span>WHAT YOU SAID TO CPT DAVIS</span>${quote(d.text)}</div>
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
      ${panel("CONNECTION TO THE LEADERSHIP CURRICULUM", "Core values: The Core Values guide's objectives are to discover and clarify your core values, so you lead from a centered and authentic place, and to build keystone habits that help you live them.")}
      ${panel("YOUR KEYSTONE HABIT", `${escapeHTML(b.habit)}${b.habitRhythm ? "" : " <em>Give it a when, so you'll know whether you kept it.</em>"}`)}
      ${panel("SAVED TO ELLIS'S STORYLINE", "Your three values, your keystone habit and what you did in the meeting are saved, so later exercises with Ellis can come back to them.")}
    </div>

    <div class="reflection-card">
      <p class="section-label">YOUR OWN REFLECTION</p>
      <p><strong>The value most tested in this season of my life:</strong></p>
      <p>${escapeHTML(r.reflection.tested)}</p>
      ${r.reflection.compromised ? `<p><strong>A time I compromised a value, and what I learned:</strong></p><p>${escapeHTML(r.reflection.compromised)}</p>` : ""}
    </div>

    <div class="feedback-principle">
      <p>"If your values were invisible, what would someone observe in your daily life that proves they exist?"</p>
    </div>

    <p class="small-text">This analysis uses selected language patterns and decisions, not full natural-language understanding. The observations are hypotheses for reflection, not definitive conclusions about your leadership.</p>
  `;
}
