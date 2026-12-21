/* =========================================
   GROUP EXERCISE 1: The Surge
   Competing priorities • Honest capacity • Asking for help • Leading through NCOs

   Every seat decides. LTC Bell and the three brigade judge advocates
   each commit their own answers at every step, and each gets their own
   feedback and their own AAR scorecard.

   This file runs on the server only (netlify/lib is not part of the
   public site), so a player can't read another seat's private notes or
   the feedback rules in the page code.

   The story is proposed from the 75th GDP Seminar orientation's people
   and storylines (Headquarters and brigades, 1st Brigade's success
   problem, 2d Brigade friction, 3d Brigade trust). There is no
   facilitator guide for it yet. Edit freely: keyword lists are
   lower-case "contains" matches, like the solo exercises.

   Wording rule used throughout: characters are named by rank and name,
   never "he" or "she".
   ========================================= */

import { has, obs } from "../ensemble-kit.mjs";

const W = {
  ask: ["?", "what can", "what do you", "how many", "how much", "what would", "what will it cost", "what does it cost", "what are you", "what's on", "what is on", "tell me", "walk me"],
  cost: ["cost", "give up", "stop", "slip", "drop", "plate", "workload", "capacity", "realistic", "honest", "really", "trade", "what breaks", "can't do", "cannot do", "won't get done"],
  priority: ["separation", "ucmj", "pending action", "the actions", "must-have", "must have", "matters most", "priority", "first", "most important", "non-negotiable"],
  decideWhen: ["tonight", "by 0", "by 2", "tomorrow", "0730", "in the morning", "i'll decide", "i will decide", "i'll send", "i will send", "plan by", "you'll have", "you will have"],
  pressure: ["need everyone", "all hands", "no excuses", "whatever it takes", "make it happen", "i expect everyone", "everyone gives"],
  costs1: ["weekend", "reviews", "wednesday", "investigation", "hayes", "grant", "transfer", "tired", "burn", "exhausted", "stretched", "maxed", "already", "two extra"],
  because: ["because", "since", "the reason", "here's why", "here is why", "we have", "we've got", "due"],
  realNumber: ["31", "thirty-one", "thirty one", "not 18", "more than 18", "13 more", "thirteen", "actually", "the real number", "undercount", "since last week", "higher than"],
  askHelp: ["need help", "need people", "could use", "can't do", "cannot do", "need support", "need hands", "we need", "i need", "help with"],
  team: ["team", "dawson", "flores", "mckenzie", "ncoic", "my nco", "ask them", "check with", "talk to my", "my people", "harris"],
  promise: ["holiday", "promise", "promised", "friday after", "long weekend", "four-day", "four day"],
  confirm: ["confirm", "by 0730", "tomorrow morning", "first thing", "i'll let you know", "i will let you know", "get back to you", "back to you by", "by tomorrow"],
  authority: ["you decide", "your call", "you own", "you run it", "you have it", "it's yours", "it is yours", "authority", "you pick", "your schedule", "you set", "i trust", "on your own", "you're in charge", "you are in charge"],
  checkin: ["check in", "check-in", "end of day", "each evening", "tell me if", "call me if", "let me know if", "if you need", "anything you need", "brief me", "update me", "come to me if"],
  hover: ["every hour", "approve every", "run it by me", "before you change anything", "send me the schedule", "cc me on", "copy me on", "i'll approve", "i will approve", "check with me first", "everything through me"],
  tradeoff: ["if i", "if we", "which means", "means", "trade", "instead", "something has to", "something will", "slip", "push", "move", "can't do both", "cannot do both", "choose", "which one", "what comes first", "first"],
  own: ["on me", "my fault", "my mistake", "i made", "i signed", "i should have", "i did them", "i rushed", "i own", "i'm responsible", "i am responsible", "that's mine", "that is mine", "i missed"],
  fix: ["second look", "second set of eyes", "review", "check", "bennett", "simmons", "checklist", "no more", "stop", "daytime", "during the day", "won't do", "will not do", "hand", "delegate", "quality control", "qc"],
  excuse: ["the paralegal", "someone else", "not my", "they missed", "the team missed", "wasn't me", "was not me", "the system"],
  straight: ["behind", "short", "on track", "the number", "of 3,400", "of 3400", "31", "closed", "remaining", "left", "we're at", "we are at"],
  need: ["need", "i'm asking", "i am asking", "request", "from you", "could you", "can you", "would you", "your help", "approve", "slide", "move the", "two days"],
  honest: ["i don't know", "i do not know", "can't promise", "cannot promise", "not yet", "here's what i know", "here is what i know", "i'll tell you", "i will tell you", "by friday", "by thursday", "i'll find out", "i will find out", "honest", "truth"],
  askThem: ["what do you", "do you want", "would you", "your choice", "up to you", "ask them", "ask sgt", "ask dawson", "volunteer", "?"],
  recognize: ["thank", "proud", "good work", "great work", "noticed", "appreciate", "you've carried", "you have carried", "you carried", "earned"]
};

const NAMES = { bell: "LTC Bell", whitaker: "MAJ Whitaker", nolan: "MAJ Nolan", chen: "MAJ Chen" };

/* ---------------- the numbers behind the story ---------------- */

// People a day each source puts on the readiness station. Six are needed.
function stationPeople(ctx) {
  const station = ctx.v("plan", "bell", "station");
  const w = { all: 3, two_week: 2, two_days: 1, none: 0 }[ctx.v("call", "whitaker", "offer")] ?? 1;
  let c = { all: 3, two_week: 2, one: 1, none: 0 }[ctx.v("call", "chen", "offer")] ?? 1;
  const chenSend = ctx.v("plan", "chen", "send");
  if (chenSend === "none") c = 0; else if (chenSend === "assign") c = 2; else if (chenSend === "volunteers") c = Math.max(c, 2);
  const second = ctx.v("plan", "nolan", "station") === "self" ? 2 : 3;
  if (station === "division") return { total: 4, parts: [["Division (LTC Bell, CW3 Ruiz, the Division pool)", 4]] };
  if (station === "third") return { total: Math.max(c, 2) + 2, parts: [["3d Brigade", Math.max(c, 2)], ["Division pool", 2]] };
  if (station === "borrow") return { total: second + 2 + w + c, parts: [["2d Brigade", second], ["Division pool", 2], ["1st Brigade", w], ["3d Brigade", c]] };
  return { total: second + 2, parts: [["2d Brigade", second], ["Division pool", 2]] };
}

function actionsClosed(ctx) {
  const a = ctx.v("plan", "bell", "actions");
  let n = a === "split" ? 15 : a === "rear" ? 12 : 9;
  if (ctx.v("plan", "bell", "slide") === "yes") n += 6;
  if (ctx.v("plan", "nolan", "station") !== "self") n += 2;
  return Math.min(n, 31);
}

function knewRealNumber(ctx) { return has(ctx.v("call", "nolan", "tell"), W.realNumber); }

/* ---------------- the exercise ---------------- */

export default {
  id: "g01-the-surge",
  exercise: "Group exercise 1",
  title: "The Surge",
  topics: "Competing priorities • Honest capacity • Asking for help • Leading through NCOs",
  minutes: "60 to 75",
  summaryTitle: "Who carried the surge",
  blurb: "2d Brigade deploys in twelve days, and the CG wants its legal work done before it leaves. LTC Bell has the lead; three BJAs decide what their teams can really give.",

  seats: [
    {
      id: "bell", person: "bell", title: "LTC Marcus Bell", job: "Deputy Staff Judge Advocate · leads the surge",
      card: [
        "COL Hart gave you the lead and expects it handled without coming back for help.",
        "You care about developing the BJAs, and you know your habit: stepping in early and solving it for them.",
        "At each step you decide for the Division: what to ask, how to split the work, and what to tell COL Hart. The BJAs decide for their own teams at the same time.",
        "You control the Division pool: two paralegals. CW3 Ruiz will offer to run anything you hand over."
      ]
    },
    {
      id: "whitaker", person: "whitaker", title: "MAJ Sarah Whitaker", job: "1st Brigade judge advocate · the team everyone calls",
      card: [
        "1st Brigade's legal team is the one everyone calls, because it delivers. Last month it absorbed two extra Division taskings.",
        "You've said yes to every request this year. Your team has noticed, and so has SFC Hayes.",
        "At each step you decide what 1st Brigade can honestly give, and what you protect."
      ]
    },
    {
      id: "nolan", person: "nolan", title: "MAJ Chris Nolan", job: "2d Brigade judge advocate · the brigade that's deploying",
      card: [
        "2d Brigade is the one deploying. Your brigade commander wants every action closed before the brigade leaves.",
        "You're decisive with commanders and you fix things yourself. Lately you've been finishing separation packets at night.",
        "At each step you decide what help to ask for, and what you hand to SSG Simmons and CPT Bennett."
      ]
    },
    {
      id: "chen", person: "chen", title: "MAJ Emily Chen", job: "3d Brigade judge advocate · new, with a tired team",
      card: [
        "You're the newest BJA. Your team has had three BJAs in eighteen months; they're tired and watching whether you'll protect them.",
        "You'd like Division to see 3d Brigade as a team that can be counted on.",
        "At each step you decide what to offer, how to bring your team into it, and which promises you keep."
      ]
    }
  ],

  observerCard: [
    "You're watching four leaders decide at the same time. Nobody sees your notes but you.",
    "Look for: who says what their team can really do, who asks before deciding, who asks for help, and whose people carry the most when the week is over."
  ],

  situation: [
    "It's a Thursday in the third quarter. At 1540, COL Hart sends one email to LTC Bell and the three brigade judge advocates.",
    "2d Brigade Combat Team has been ordered to deploy in twelve days for a 60-day rotation. Before it leaves, the CG wants every deploying Soldier through a legal readiness station (wills and powers of attorney), and every pending UCMJ action and administrative separation in 2d Brigade closed or properly handed to the rear detachment.",
    "LTC Bell has the lead. Every brigade has its own work this week, and none of them has slack.",
    "<strong>How this exercise works:</strong> there's no single decision-maker. LTC Bell and each BJA make their own decisions at every step and commit them separately. Nobody sees another seat's answer until the facilitator shows the feedback. What you share, ask and offer in the discussion is part of the exercise.",
    "<strong>Your challenge:</strong> get the CG what matters most without quietly breaking a team, including your own."
  ],

  context: [
    {
      type: "table",
      label: "THE WORK, AS DIVISION SEES IT ON THURSDAY",
      headers: ["Requirement", "When", "What it takes"],
      rows: [
        ["Legal readiness station for 2d Brigade (about 3,400 Soldiers)", "Next Monday to Thursday", "6 people a day for 4 days"],
        ["Pending UCMJ actions and separations in 2d Brigade", "Closed or handed off before the brigade leaves", "18 actions, as reported at last week's meeting"],
        ["Division pool", "Available next week", "2 paralegals from the Division office"]
      ]
    },
    {
      type: "table",
      label: "THE BRIGADE LEGAL TEAMS",
      headers: ["Brigade", "Team", "This week"],
      rows: [
        ["1st Brigade · MAJ Whitaker", "SFC Hayes, CPT Lewis, five paralegals", "Known for getting things done. Picked up two extra Division taskings last month."],
        ["2d Brigade · MAJ Nolan", "SSG Simmons, CPT Bennett, five paralegals", "Deploying. Packing out its own section at the same time."],
        ["3d Brigade · MAJ Chen", "SSG McKenzie, CPT Harris, five paralegals", "Third BJA in eighteen months. One paralegal on emergency leave."]
      ]
    },
    {
      type: "panel",
      label: "THE CONCEPT",
      title: "Honest capacity is a leadership act",
      paragraphs: [
        "A surge tests whether leaders tell each other the truth about capacity. The leader who always says yes teaches the organization to send more; the leader who never asks for help hides the risk until it's too late to share it.",
        "Mission command asks the leader with the lead to give priorities and intent, and asks every subordinate leader to say what they need and what it will cost. Leading through NCOs means handing them real authority, not just tasks."
      ]
    }
  ],

  /* Things one seat knows and the others don't. The facilitator's screen
     and the group AAR show whether each came out in the discussion box
     before that seat committed. */
  facts: [
    { step: "call", seat: "nolan", label: "2d Brigade has 31 pending actions, not the 18 reported last week (MAJ Nolan knew)", words: ["31", "thirty-one", "thirty one", "not 18", "13 more", "thirteen"] },
    { step: "call", seat: "whitaker", label: "1st Brigade's team worked the last two weekends and has two reviews due Wednesday (MAJ Whitaker knew)", words: ["weekend", "wednesday", "two reviews", "investigation"] },
    { step: "call", seat: "chen", label: "3d Brigade promised its team the training holiday (MAJ Chen knew)", words: ["holiday", "promise"] },
    { step: "call", seat: "bell", label: "The separations are the CG's must-have; the station can start two days late (LTC Bell knew)", words: ["must-have", "must have", "two days late", "two days later", "slide", "start wednesday", "start later", "separations first", "separations are the"] },
    { step: "plan", seat: "nolan", label: "SSG Simmons asked to run the readiness station (MAJ Nolan knew)", words: ["simmons"] }
  ],

  steps: [

    /* ---------- DECISION 01: THE CALL ---------- */
    {
      id: "call",
      label: "DECISION POINT 01 · THURSDAY 1630 · THE CALL",
      title: "The call",
      inject: {
        time: "1540, everyone's inbox",
        text: "From COL Hart to LTC Bell, copying the three BJAs: \"2d BCT deploys in 12 days. CG wants every deploying Soldier through a legal readiness station and every pending UCMJ action and separation in 2d BCT closed or handed off before they leave. Marcus has the lead. Get it done without breaking the other brigades.\""
      },
      intro: ["LTC Bell calls the three BJAs at 1630. Twenty minutes, phones only. Use the discussion box as the call."],
      prompt: "Talk before anyone commits. LTC Bell runs the call. BJAs: say what your team can really do. Everyone: ask what you need to know.",
      seats: {
        bell: {
          note: "COL Hart told you in the hallway at 1550: the separations are the CG's must-have, because the CG doesn't want a deployed brigade carrying discipline cases. The readiness station could start two days later if you ask, as long as it finishes before the brigade loads out.",
          fields: [
            { id: "ask", type: "textarea", rows: 4, min: 15, label: "On the call, what do you ask the BJAs before you decide anything?" },
            { id: "tell", type: "textarea", rows: 4, min: 15, label: "What do you tell them about what matters most, and how and when you'll decide?" }
          ],
          submitLabel: "Commit your part of the call",
          analyze(ctx) {
            const ask = ctx.v("call", "bell", "ask"), tell = ctx.v("call", "bell", "tell");
            const items = [];
            items.push(has(ask, W.ask) && has(ask, W.cost)
              ? obs("strength", "ASKING WHAT IT COSTS", "You asked the BJAs what they can give and what it would cost them. That's the question that gets you real numbers instead of polite yeses.")
              : has(ask, W.ask)
                ? obs("consider", "ASKING WHAT IT COSTS", "You asked questions. Did any of them ask what each team would have to stop or let slip? BJAs who want to look capable won't volunteer the cost.")
                : obs("caution", "ASKING BEFORE DECIDING", "Your part of the call reads like tasking, not asking. Three BJAs each know something you don't. Ask first, then decide."));
            items.push(has(tell, W.priority)
              ? obs("strength", "WHAT MATTERS MOST", "You told the BJAs that the separations and UCMJ actions come first. Now each of them can make their own trade-offs toward the same priority.")
              : obs("consider", "WHAT MATTERS MOST", "COL Hart told you the separations are the CG's must-have. If the BJAs don't hear that, each of them will guess, and they'll guess differently."));
            items.push(has(tell, W.decideWhen)
              ? obs("strength", "WHEN YOU'LL DECIDE", "You told them when they'll have the plan. That lets each BJA tell their own team something true tonight.")
              : obs("consider", "WHEN YOU'LL DECIDE", "Say when the plan will come. Without it, every BJA goes home and tells their team, \"We'll see.\""));
            if (has(ask + " " + tell, W.pressure)) items.push(obs("caution", "ALL HANDS", "\"Whatever it takes\" tells the BJAs that saying no isn't allowed. The teams that are already stretched will be the ones that comply."));
            return { title: "Leadership Check: Running the Call", items, closing: "<strong>For the debrief.</strong><p>Which BJA told you the most about what their team was really carrying? What did you have to ask to get it?</p>" };
          }
        },
        whitaker: {
          note: "At 1500 your brigade commander asked you for two investigation legal reviews by Wednesday. Your team worked the last two weekends. SFC Hayes told you yesterday: \"Ma'am, one more thing and SPC Grant puts in for a transfer.\"",
          fields: [
            { id: "offer", type: "choice", label: "What do you offer the surge next week?", options: [
              { value: "all", label: "Whatever Division needs" },
              { value: "two_week", label: "Two people for the whole week" },
              { value: "two_days", label: "Two people for two days" },
              { value: "none", label: "Nobody this week, and here's why" }
            ] },
            { id: "tell", type: "textarea", rows: 4, min: 15, label: "What do you tell LTC Bell about your team, in your own words?" }
          ],
          submitLabel: "Commit your offer",
          analyze(ctx) {
            const offer = ctx.v("call", "whitaker", "offer"), tell = ctx.v("call", "whitaker", "tell");
            const items = [];
            if (offer === "all") items.push(obs("caution", "THE REFLEXIVE YES", "\"Whatever Division needs\" is how 1st Brigade got here. Your team worked two weekends and has reviews due Wednesday. A yes you can't keep costs LTC Bell more than an honest number would."));
            else if (offer === "two_week") items.push(obs("consider", "A REAL OFFER", "Two people for a week is generous. Is it one you can keep with two reviews due Wednesday and SPC Grant close to asking for a transfer?"));
            else if (offer === "two_days") items.push(obs("strength", "A BOUNDED OFFER", "You offered something specific and limited. LTC Bell can plan with a real number."));
            else items.push(has(tell, W.because) ? obs("strength", "A NO WITH A REASON", "You said no and said why. That's information LTC Bell can use, not a refusal to help.")
              : obs("consider", "A NO WITH A REASON", "A no without the reason sounds like unwillingness. Your reasons are good ones; say them."));
            items.push(has(tell, W.costs1)
              ? obs("strength", "SAYING WHAT IT COSTS", "You told LTC Bell what your team is already carrying. That's the information Division needs to stop sending 1st Brigade everything.")
              : obs("consider", "SAYING WHAT IT COSTS", "LTC Bell doesn't know about the two weekends or the Wednesday reviews unless you say so. 1st Brigade's success problem stays hidden as long as you keep absorbing it quietly."));
            return { title: "Leadership Check: Honest Capacity", items, closing: "<strong>For the debrief.</strong><p>What would SFC Hayes say if they read your offer? What would SPC Grant say?</p>" };
          }
        },
        nolan: {
          note: "The real number of pending actions is 31, not the 18 you reported last week: 13 came in since. You've been finishing separation packets yourself at night. SSG Simmons has asked twice to run the readiness station; both times you said you had it.",
          fields: [
            { id: "ask", type: "choice", label: "What do you ask Division for?", options: [
              { value: "none", label: "Nothing. 2d Brigade has it." },
              { value: "station", label: "People for the readiness station" },
              { value: "actions", label: "Help with the pending actions" },
              { value: "both", label: "Help with both" }
            ] },
            { id: "tell", type: "textarea", rows: 4, min: 15, label: "What do you tell LTC Bell about where 2d Brigade really stands?" }
          ],
          submitLabel: "Commit your ask",
          analyze(ctx) {
            const ask = ctx.v("call", "nolan", "ask"), tell = ctx.v("call", "nolan", "tell");
            const items = [];
            items.push(ask === "none"
              ? obs("caution", "NOT ASKING", "You're deploying, packing out and carrying 31 actions, and you asked for nothing. Solving it yourself is your strength until it isn't; this week it isn't.")
              : obs("strength", "ASKING FOR HELP", "You asked for help. For a leader who fixes things personally, that's the hardest call on the list."));
            items.push(knewRealNumber(ctx)
              ? obs("strength", "THE REAL NUMBER", "You told LTC Bell the count is 31, not 18. Every plan made tonight is built on that number, so it had to be true.")
              : obs("caution", "THE REAL NUMBER", "LTC Bell is planning around 18 pending actions. The real number is 31. The gap will come out on Tuesday either way; tonight it was still yours to tell."));
            return { title: "Leadership Check: Telling Division the Truth", items, closing: "<strong>For the debrief.</strong><p>Why is it hard for a capable leader to say \"we're behind\"? What did it cost you to say it, or not say it?</p>" };
          }
        },
        chen: {
          note: "SPC Lee is on emergency leave. Last month you promised your team the training holiday the Friday after next: the first long weekend they've had since you arrived. SGT Dawson and SPC Flores are steady and have run a readiness station before.",
          fields: [
            { id: "offer", type: "choice", label: "What do you offer the surge next week?", options: [
              { value: "all", label: "Whatever Division needs" },
              { value: "two_week", label: "SGT Dawson and SPC Flores for the station, Monday to Thursday" },
              { value: "one", label: "One person for two days" },
              { value: "none", label: "Nobody this week, and here's why" }
            ] },
            { id: "tell", type: "textarea", rows: 4, min: 15, label: "What do you tell LTC Bell about your team?" }
          ],
          submitLabel: "Commit your offer",
          analyze(ctx) {
            const offer = ctx.v("call", "chen", "offer"), tell = ctx.v("call", "chen", "tell");
            const items = [];
            if (offer === "all") items.push(obs("caution", "PROVING YOURSELF", "\"Whatever Division needs\" from a team with one Soldier on emergency leave and a promised holiday is a bet on their goodwill. New leaders lose trust fastest by spending it before they've built it."));
            else if (offer === "two_week") items.push(obs("strength", "A SPECIFIC OFFER", "Two named people, for a bounded window, who've done this before. LTC Bell can plan with that, and your team can see where it ends."));
            else if (offer === "one") items.push(obs("consider", "A SMALL OFFER", "One person for two days is honest and limited. Is it all you have, or is it what's easiest to offer?"));
            else items.push(has(tell, W.because) ? obs("consider", "A NO WITH A REASON", "You said no and why. Consider whether SGT Dawson and SPC Flores, who've run a station before, would have wanted to be asked.")
              : obs("caution", "A NO WITHOUT A REASON", "A no without the reason reads as 3d Brigade sitting this one out. If there's a reason, say it."));
            items.push(has(tell, W.team) || has(tell, W.confirm)
              ? obs("strength", "BRINGING YOUR TEAM IN", "You told LTC Bell you'd check with your NCO or your team, or when you'd confirm. For a team that has had three BJAs in eighteen months, being asked is part of being led.")
              : obs("consider", "BRINGING YOUR TEAM IN", "You committed your team's week without mentioning them. You can still answer LTC Bell tonight and confirm with SSG McKenzie by morning."));
            if (has(tell, W.promise)) items.push(obs("strength", "THE PROMISE", "You put the training holiday on the table. Now LTC Bell can plan around it instead of breaking it by accident."));
            return { title: "Leadership Check: What You Can Keep", items, closing: "<strong>For the debrief.</strong><p>What did your team learn about you from this offer, if they heard it?</p>" };
          }
        }
      }
    },

    /* ---------- DECISION 02: THE PLAN ---------- */
    {
      id: "plan",
      label: "DECISION POINT 02 · FRIDAY 0730 · THE PLAN",
      title: "The plan",
      inject(ctx) {
        const offer = (seat, field) => ctx.committed("call", seat) ? ctx.label("call", seat, field) : "No answer committed";
        return {
          time: "Friday 0730",
          text: `What each BJA committed on last night's call: <strong>1st Brigade:</strong> ${offer("whitaker", "offer")}. <strong>2d Brigade asked for:</strong> ${offer("nolan", "ask")}. <strong>3d Brigade:</strong> ${offer("chen", "offer")}.`
        };
      },
      intro: ["LTC Bell owes the plan this morning. Each BJA has their own problem waiting at the office."],
      prompt: "LTC Bell: share the plan in the discussion before you commit it. BJAs: you each have a private decision this step. Say anything the others need to know.",
      seats: {
        bell: {
          note: "CW3 Ruiz caught you at 0700: \"Sir, I can run the readiness station myself. Just say the word.\" CW3 Ruiz also has the Division's own pre-deployment paperwork due next week.",
          fields: [
            { id: "station", type: "choice", label: "Who runs the readiness station?", options: [
              { value: "pool", label: "2d Brigade runs it, with the Division pool" },
              { value: "borrow", label: "2d Brigade runs it, with the Division pool and people from 1st and 3d Brigade" },
              { value: "division", label: "Division runs it: you, CW3 Ruiz and the Division pool" },
              { value: "third", label: "3d Brigade's team runs it, with the Division pool" }
            ] },
            { id: "actions", type: "choice", label: "The pending actions?", options: [
              { value: "keep", label: "2d Brigade's team keeps all of them" },
              { value: "split", label: "2d Brigade keeps the UCMJ cases; MAJ Park's admin law section takes the separations" },
              { value: "rear", label: "2d Brigade closes what it can; the rest go to the rear detachment with a written hand-off" }
            ] },
            { id: "slide", type: "choice", label: "Do you use the two-day slide COL Hart offered?", options: [
              { value: "yes", label: "Yes: start the station Wednesday and put the first two days into the pending actions" },
              { value: "no", label: "No: keep the station on Monday" }
            ] },
            { id: "message", type: "textarea", rows: 5, min: 30, label: "Your message to the three BJAs: the plan, why, and what you're not asking of them." }
          ],
          submitLabel: "Commit the plan",
          analyze(ctx) {
            const msg = ctx.v("plan", "bell", "message");
            const station = ctx.v("plan", "bell", "station"), actions = ctx.v("plan", "bell", "actions");
            const items = [];
            if (station === "division") items.push(obs("caution", "TAKING IT BACK", "Running the station yourself with CW3 Ruiz solves the week and teaches 2d Brigade nothing, and CW3 Ruiz has Division's own paperwork due. Is this the early intervention you know you tend toward?"));
            else if (station === "borrow" && ctx.v("call", "whitaker", "offer") === "all") items.push(obs("consider", "THE TEAM THAT ALWAYS SAYS YES", "You borrowed from 1st Brigade, which offered whatever you need. Did you ask MAJ Whitaker what that yes was costing?"));
            else items.push(obs("strength", "OWNERSHIP STAYS WITH THE BRIGADE", "You kept the station with a brigade team instead of running it from Division. That leaves the BJAs owning their part."));
            items.push(actions === "keep"
              ? obs("consider", "THE MUST-HAVE", "The separations are the CG's must-have, and 2d Brigade is deploying and packing out. Leaving all of them with 2d Brigade puts the most important work on the team with the least room.")
              : obs("strength", "THE MUST-HAVE", "You moved part of the pending actions off the team that's deploying. The CG's must-have got more hands."));
            items.push(ctx.v("plan", "bell", "slide") === "yes"
              ? obs("strength", "USING THE ROOM YOU HAD", "COL Hart gave you two days of flexibility on the station. You spent it on the requirement that mattered most.")
              : obs("consider", "USING THE ROOM YOU HAD", "COL Hart told you the station could start two days late. That room was there to spend on the must-have."));
            items.push(has(msg, W.because) || has(msg, W.priority)
              ? obs("strength", "THE WHY", "Your message says why the plan looks the way it does. BJAs who know the reasoning can adjust without calling you.")
              : obs("consider", "THE WHY", "Your message assigns work. Add the reason, so each BJA can make the right call when the plan meets Tuesday."));
            return { title: "Leadership Check: Splitting the Work", items, closing: "<strong>For the debrief.</strong><p>Whose capacity did your plan depend on? Did you know it, or assume it?</p>" };
          }
        },
        whitaker: {
          inject: { time: "Friday 0745, private", text: "Your brigade commander stops by your office: \"I heard Division's asking for people. My two reviews still come first, right?\"" },
          note: "SFC Hayes is waiting to hear what this week looks like. The team's last two weekends are still on everyone's mind.",
          fields: [
            { id: "commander", type: "textarea", rows: 4, min: 15, label: "What do you tell your brigade commander?" },
            { id: "team", type: "textarea", rows: 4, min: 15, label: "What do you tell SFC Hayes and the team this morning?" }
          ],
          submitLabel: "Commit your answers",
          analyze(ctx) {
            const cdr = ctx.v("plan", "whitaker", "commander"), team = ctx.v("plan", "whitaker", "team");
            const items = [];
            items.push(has(cdr, W.tradeoff) || has(cdr, W.priority)
              ? obs("strength", "NAMING THE TRADE-OFF", "You told your commander what the surge costs 1st Brigade instead of promising both. Commanders can choose between priorities only if someone shows them the choice.")
              : obs("consider", "NAMING THE TRADE-OFF", "\"Yes, sir\" to both protects the moment and costs your team the weekend. Show your commander the trade-off and let the commander choose."));
            items.push(has(team, W.honest) || has(team, W.decideWhen) || has(team, W.recognize)
              ? obs("strength", "TELLING YOUR TEAM", "You gave your team something true about the week: what you know, what you don't and when they'll hear more.")
              : obs("consider", "TELLING YOUR TEAM", "Your team has given two weekends. Tell them what you know now, what you don't and when you'll tell them more."));
            if (has(team, W.recognize)) items.push(obs("strength", "SEEING THEIR WORK", "You acknowledged what the team has already carried. That's what keeps a high-performing team from deciding performance is a punishment."));
            return { title: "Leadership Check: Up and Down", items, closing: "<strong>For the debrief.</strong><p>Who in 1st Brigade decides how much the team can take on: you, your commander, or whoever asks first?</p>" };
          }
        },
        nolan: {
          inject: { time: "Friday 0700, private", text: "SSG Simmons, at your door: \"Sir, let me run the readiness station. You can't do the packets, the station and the section pack-out.\"" },
          note: "CPT Bennett has offered twice this month to take some of the separation packets. You've told CPT Bennett you'd rather do them right yourself.",
          fields: [
            { id: "station", type: "choice", label: "The readiness station:", options: [
              { value: "simmons_full", label: "SSG Simmons runs it and decides who works when" },
              { value: "simmons_check", label: "SSG Simmons runs it; you approve the daily schedule" },
              { value: "self", label: "You run it yourself this time" }
            ] },
            { id: "simmons", type: "textarea", rows: 4, min: 15, label: "What do you tell SSG Simmons?" }
          ],
          submitLabel: "Commit your decision",
          analyze(ctx) {
            const st = ctx.v("plan", "nolan", "station"), text = ctx.v("plan", "nolan", "simmons");
            const items = [];
            if (st === "simmons_full") items.push(obs("strength", "REAL AUTHORITY", "You gave SSG Simmons the station and the decisions that come with it. That's what an NCOIC is for, and it frees you for the commander and the cases."));
            else if (st === "simmons_check") items.push(obs("consider", "AUTHORITY WITH A STRING", "SSG Simmons runs it, and you approve the schedule. Approving every day's schedule from the middle of a pack-out can slow the station down. What would it take to let go of that piece?"));
            else items.push(obs("caution", "DOING IT YOURSELF", "Your NCOIC asked for the job twice. Keeping it tells SSG Simmons and the paralegals that you don't trust them with it, and the packets you finish at night still need doing."));
            items.push(has(text, W.authority) || has(text, W.checkin)
              ? obs("strength", "HOW YOU HANDED IT OFF", "You said what SSG Simmons owns, when to come to you, or both. A hand-off with clear limits gets taken seriously.")
              : obs("consider", "HOW YOU HANDED IT OFF", "Say what SSG Simmons decides alone and what comes to you. Without that, the station will still route through your office."));
            if (has(text, W.hover)) items.push(obs("caution", "HOVERING", "Asking to see or approve everything takes back what you just handed over."));
            return { title: "Leadership Check: Leading Through Your NCO", items, closing: "<strong>For the debrief.</strong><p>SSG Simmons and you have differed before about the NCOIC's role. What did this decision tell SSG Simmons about where you stand?</p>" };
          }
        },
        chen: {
          inject(ctx) {
            const offered = ctx.v("call", "chen", "offer");
            const tail = offered === "none" ? "You told LTC Bell nobody could go this week." : "LTC Bell is counting on what you offered last night.";
            return { time: "Friday 0730 formation, private", text: `The team asks whether the training holiday is still on. After formation, SGT Dawson: "Ma'am, we can help 2d Brigade. We'd just like to be asked, not told." ${tail}` };
          },
          note: "SSG McKenzie thinks SGT Dawson and SPC Flores would go if asked, and would resent being assigned the week before a promised long weekend.",
          fields: [
            { id: "send", type: "choice", label: "Who goes to the readiness station, if anyone?", options: [
              { value: "volunteers", label: "Ask for volunteers, and keep the training holiday" },
              { value: "assign", label: "Assign SGT Dawson and SPC Flores" },
              { value: "none", label: "Nobody goes" }
            ] },
            { id: "team", type: "textarea", rows: 4, min: 15, label: "What do you tell the team at formation?" }
          ],
          submitLabel: "Commit your decision",
          analyze(ctx) {
            const send = ctx.v("plan", "chen", "send"), team = ctx.v("plan", "chen", "team"), offer = ctx.v("call", "chen", "offer");
            const items = [];
            if (send === "volunteers") items.push(obs("strength", "ASKED, NOT TOLD", "You asked for volunteers, which is exactly what SGT Dawson said the team wanted, and you kept the promise."));
            else if (send === "assign") items.push(obs("consider", "TOLD, NOT ASKED", "Assigning is quicker and it's within your authority. SGT Dawson told you how the team wanted this handled. What does the team learn when the new BJA hears that and assigns anyway?"));
            else items.push(offer && offer !== "none"
              ? obs("caution", "THE OFFER YOU MADE", "Last night you offered people to LTC Bell; this morning nobody goes. If that changed, LTC Bell needs to hear it from you before Monday.")
              : obs("consider", "SITTING IT OUT", "Your team said they'd help if asked. Saying no protects them this week. Is it what they'd choose?"));
            items.push(has(team, W.promise) || has(team, W.honest)
              ? obs("strength", "THE PROMISE, OUT LOUD", "You told the team where the training holiday stands. A promise you talk about openly is one they can trust you'll keep or renegotiate honestly.")
              : obs("consider", "THE PROMISE, OUT LOUD", "The team asked about the holiday. Answer it directly; silence about a promise reads as a promise about to be broken."));
            return { title: "Leadership Check: Building Trust", items, closing: "<strong>For the debrief.</strong><p>Your team has had three BJAs in eighteen months. What did this formation teach them about the fourth?</p>" };
          }
        }
      }
    },

    /* ---------- DECISION 03: BEHIND ---------- */
    {
      id: "behind",
      label: "DECISION POINT 03 · TUESDAY 1400 · BEHIND",
      title: "Behind",
      inject(ctx) {
        const closed = actionsClosed(ctx);
        const slid = ctx.v("plan", "bell", "slide") === "yes";
        const people = stationPeople(ctx).total;
        const station = slid
          ? "The readiness station opens tomorrow; Monday and Tuesday went to the pending actions."
          : `On Monday the readiness station saw ${Math.min(860, people * 140).toLocaleString("en-US")} Soldiers. It needs 850 a day to finish by Thursday.`;
        const count = knewRealNumber(ctx) ? "31 pending actions, the number MAJ Nolan gave on Thursday's call" : "31 pending actions. On Thursday Division was planning around 18";
        return {
          time: "Tuesday 1400",
          text: `${station} 2d Brigade has closed ${closed} of ${count}. At 1300 the 2d Brigade commander sent back two separation packets with errors. At 1400 COL Hart calls LTC Bell: "Where are we, and what do you need from me?"`
        };
      },
      intro: ["Every seat has a decision to make this afternoon. Talk first: who knows something the others need?"],
      prompt: "LTC Bell: you're on the phone with COL Hart. BJAs: you each have a private problem. Say in the discussion what you need from each other.",
      seats: {
        bell: {
          note(ctx) {
            const lines = [];
            if (!knewRealNumber(ctx)) lines.push("You learned this morning from SSG Simmons, not from MAJ Nolan, that the pending count is 31.");
            if (ctx.v("call", "whitaker", "offer") === "all") lines.push("SFC Hayes called CW3 Ruiz yesterday asking whether 1st Brigade's people could come back early.");
            lines.push("COL Hart prefers a straight number and one clear ask to a long brief.");
            return lines.join(" ");
          },
          fields: [
            { id: "hart", type: "textarea", rows: 4, min: 20, label: "What do you tell COL Hart?" },
            { id: "change", type: "choice", label: "What do you change?", options: [
              { value: "division", label: "Put yourself, CW3 Ruiz and the Division pool on the station" },
              { value: "ask1", label: "Ask 1st Brigade for two more people" },
              { value: "ask3", label: "Ask 3d Brigade to keep its people through Friday" },
              { value: "slide", label: "Ask COL Hart for the two-day slide now" },
              { value: "hold", label: "Hold the plan and let the BJAs fix their parts" }
            ] }
          ],
          submitLabel: "Commit your call with COL Hart",
          analyze(ctx) {
            const hart = ctx.v("behind", "bell", "hart"), change = ctx.v("behind", "bell", "change");
            const items = [];
            items.push(has(hart, W.straight)
              ? obs("strength", "A STRAIGHT ANSWER", "You gave COL Hart where things stand in numbers. That's what COL Hart asked for, and what builds trust when the news is mixed.")
              : obs("consider", "A STRAIGHT ANSWER", "COL Hart asked where things are. Lead with the numbers: Soldiers through the station, actions closed, actions left."));
            items.push(has(hart, W.need)
              ? obs("strength", "ONE CLEAR ASK", "COL Hart asked what you need. You answered with an ask. Leaders who say \"we're fine\" on that question lose the help they're being offered.")
              : obs("consider", "ONE CLEAR ASK", "COL Hart offered help: \"what do you need from me?\" Turning it down by not answering is a choice too."));
            if (change === "ask1") items.push(obs("caution", "THE SAME WELL", "1st Brigade is the team that always says yes, and the one that has been carrying the most. Asking it again may be the easiest call and the most expensive one."));
            else if (change === "division") items.push(obs("consider", "STEPPING IN", "Putting yourself on the station fixes today. It also tells the BJAs that when things slip, the DSJA takes over. Is that what you want them to learn?"));
            else if (change === "hold") items.push(obs("consider", "HOLDING", "Holding the plan trusts the BJAs to fix their parts. That works if each of them knows what you need by when. Did you tell them?"));
            else items.push(obs("strength", "SPREADING THE LOAD", "You changed something that doesn't land on the team that has already given the most."));
            return { title: "Leadership Check: Reporting Up", items, closing: "<strong>For the debrief.</strong><p>When did you first know the plan was behind? Who told you, and could they have told you sooner?</p>" };
          }
        },
        whitaker: {
          inject: { time: "Tuesday 1330, private", text: "SPC Grant catches you in the hallway, quietly: \"Ma'am, are we getting this weekend?\" An hour later, word reaches you that LTC Bell may ask 1st Brigade for more people." },
          note: "One of the two Wednesday reviews is finished. The other needs CPT Lewis all day tomorrow.",
          fields: [
            { id: "grant", type: "textarea", rows: 4, min: 15, label: "What do you tell SPC Grant?" },
            { id: "more", type: "choice", label: "If LTC Bell asks 1st Brigade for two more people:", options: [
              { value: "yes", label: "Say yes" },
              { value: "trade", label: "Say yes if Division takes something off 1st Brigade's plate in return" },
              { value: "no", label: "Say no, and explain why" }
            ] }
          ],
          submitLabel: "Commit your decisions",
          analyze(ctx) {
            const grant = ctx.v("behind", "whitaker", "grant"), more = ctx.v("behind", "whitaker", "more");
            const items = [];
            items.push(has(grant, W.honest) || has(grant, W.recognize)
              ? obs("strength", "A TRUE ANSWER", "You gave SPC Grant an honest answer, even if it wasn't the one SPC Grant wanted. That's what keeps a tired Soldier from deciding to leave.")
              : obs("consider", "A TRUE ANSWER", "SPC Grant asked a direct question. A vague answer is heard as \"no.\" Say what you know and when you'll know the rest."));
            if (more === "yes") items.push(obs("caution", "YES, AGAIN", "This is the pattern your team has noticed. If 1st Brigade gives two more people, what gives? Say it out loud to LTC Bell, so it's Division's choice and not your team's quiet cost."));
            else if (more === "trade") items.push(obs("strength", "A YES WITH TERMS", "You offered help and named the price. That's how a high-performing team stays one instead of becoming the place work goes to die."));
            else items.push(obs("strength", "A NO WITH A REASON", "Saying no to Division is hard for a team known for yes. If you explained why, you gave LTC Bell information, not a refusal."));
            return { title: "Leadership Check: Protecting the Team", items, closing: "<strong>For the debrief.</strong><p>What's the difference between protecting your team and protecting your team's reputation?</p>" };
          }
        },
        nolan: {
          inject: { time: "Tuesday 1330, private", text: "Your brigade commander, about the two returned packets: \"I need this fixed, and I need to know it won't happen again.\" Both packets were ones you finished after midnight." },
          note(ctx) {
            return ctx.v("plan", "nolan", "station") === "self"
              ? "You're running the readiness station yourself, so the packets are still being done at night."
              : "SSG Simmons has the readiness station under control, which gave you daylight hours back. CPT Bennett is still asking to take some packets.";
          },
          fields: [
            { id: "commander", type: "textarea", rows: 4, min: 15, label: "What do you tell your brigade commander?" },
            { id: "change", type: "textarea", rows: 4, min: 15, label: "What do you change in how 2d Brigade's work gets done this week?" }
          ],
          submitLabel: "Commit your decisions",
          analyze(ctx) {
            const cdr = ctx.v("behind", "nolan", "commander"), change = ctx.v("behind", "nolan", "change");
            const items = [];
            items.push(has(cdr, W.own)
              ? obs("strength", "OWNING IT", "You told your commander the errors were yours. That's the fastest way to get the commander's trust back, and it models what you want from your own team.")
              : has(cdr, W.excuse)
                ? obs("caution", "WHOSE ERRORS", "The errors were in packets you finished after midnight. Pointing elsewhere will be found out, and your team will know.")
                : obs("consider", "OWNING IT", "Your commander asked for it to be fixed. Before the fix, say whose errors they were: yours."));
            items.push(has(change, W.fix)
              ? obs("strength", "FIXING THE SYSTEM", "You changed how the work gets done, not just who works harder. A second set of eyes, or CPT Bennett taking packets, fixes the cause.")
              : obs("consider", "FIXING THE SYSTEM", "Working harder at night is what produced the errors. What changes: who does the packets, who checks them, and when?"));
            return { title: "Leadership Check: Owning the Miss", items, closing: "<strong>For the debrief.</strong><p>What would it have taken for CPT Bennett to have those packets a week ago?</p>" };
          }
        },
        chen: {
          inject(ctx) {
            const went = ctx.v("plan", "chen", "send") !== "none" && ctx.v("call", "chen", "offer") !== "none";
            return went
              ? { time: "Tuesday 1330, private", text: "2d Brigade's station NCO calls: \"Ma'am, SGT Dawson and SPC Flores are the best people we have out here. Can we keep them through Friday?\" Friday is the training holiday." }
              : { time: "Tuesday 1330, private", text: "LTC Bell's office calls: the station is short. Can 3d Brigade send two people Wednesday through Friday? Friday is the training holiday." };
          },
          note: "SSG McKenzie says the team has noticed that 3d Brigade's people are being praised at the station. It's the first time in a year anyone outside the brigade has said that about them.",
          fields: [
            { id: "friday", type: "choice", label: "What about Friday?", options: [
              { value: "keep", label: "Keep the holiday: your people come home Thursday" },
              { value: "ask", label: "Ask SGT Dawson and SPC Flores what they want to do" },
              { value: "extend", label: "Extend them through Friday" }
            ] },
            { id: "tell", type: "textarea", rows: 4, min: 15, label: "What do you tell the caller, and what do you tell your team?" }
          ],
          submitLabel: "Commit your decision",
          analyze(ctx) {
            const friday = ctx.v("behind", "chen", "friday"), tell = ctx.v("behind", "chen", "tell");
            const items = [];
            if (friday === "keep") items.push(obs("strength", "THE PROMISE KEPT", "You kept the promise under pressure. For a team that's had three BJAs in eighteen months, that's the moment they decide whether to believe the fourth."));
            else if (friday === "ask") items.push(obs("strength", "THEIR CHOICE", "You let the people who made the promise worth keeping decide whether to spend it. Either answer builds trust."));
            else items.push(obs("caution", "THE PROMISE BROKEN", "Extending them through Friday breaks the promise you made. If it has to break, it should break with their say, and with something in return."));
            items.push(has(tell, W.recognize)
              ? obs("strength", "PASSING ON THE PRAISE", "You told your team what others are saying about them. A tired team needs to hear that its work was seen.")
              : obs("consider", "PASSING ON THE PRAISE", "Your people are being praised outside the brigade for the first time in a year. Make sure they hear it from you."));
            return { title: "Leadership Check: The Promise", items, closing: "<strong>For the debrief.</strong><p>Which mattered more to your team this week: the holiday, or being trusted with something visible?</p>" };
          }
        }
      }
    },

    /* ---------- FINAL: EACH SEAT'S PART OF THE AAR ---------- */
    {
      id: "aar",
      label: "FRIDAY AFTER LOAD-OUT · AFTER-ACTION REVIEW",
      title: "Your part of the AAR",
      final: true,
      intro: ["2d Brigade loaded out on time. Each seat writes its own part of the AAR. Everyone sees all four at the end."],
      prompt: "Answer for your own seat. Be specific: one thing to sustain, one thing you'd change, and one thing someone else knew that you needed sooner.",
      seats: Object.fromEntries(["bell", "whitaker", "nolan", "chen"].map(id => [id, {
        fields: [
          { id: "sustain", type: "textarea", rows: 3, min: 10, label: "Sustain: one thing you did that worked." },
          { id: "improve", type: "textarea", rows: 3, min: 10, label: "Improve: one thing you'd do differently." },
          { id: "sooner", type: "textarea", rows: 3, min: 10, label: "What did someone else know that you needed sooner?" }
        ],
        submitLabel: "Commit your AAR"
      }]))
    }
  ],

  /* What an observer would look for, one list per seat. Each line is
     [what it says, whether it was seen]. */
  scorecard(ctx, seat) {
    const v = (step, field) => ctx.v(step, seat, field);
    if (seat === "bell") return [
      ["Asked the BJAs what they could give and what it would cost", has(v("call", "ask"), W.ask) && has(v("call", "ask"), W.cost)],
      ["Told the BJAs what mattered most", has(v("call", "tell"), W.priority)],
      ["Told them when the plan would come", has(v("call", "tell"), W.decideWhen)],
      ["Kept the station with a brigade team instead of running it from Division", ["pool", "borrow", "third"].includes(v("plan", "station"))],
      ["Moved part of the must-have work off the deploying team", ["split", "rear"].includes(v("plan", "actions"))],
      ["Used the room COL Hart gave", v("plan", "slide") === "yes" || v("behind", "change") === "slide"],
      ["Gave COL Hart a straight answer and one clear ask", has(v("behind", "hart"), W.straight) && has(v("behind", "hart"), W.need)],
      ["Didn't go back to 1st Brigade for more", v("behind", "change") !== "ask1"]
    ];
    if (seat === "whitaker") return [
      ["Offered what the team could keep, not whatever was asked", ["two_days", "none"].includes(v("call", "offer")) || (v("call", "offer") === "two_week" && has(v("call", "tell"), W.costs1))],
      ["Told LTC Bell what the team was already carrying", has(v("call", "tell"), W.costs1)],
      ["Showed the brigade commander the trade-off", has(v("plan", "commander"), W.tradeoff) || has(v("plan", "commander"), W.priority)],
      ["Told the team something true about the week", has(v("plan", "team"), W.honest) || has(v("plan", "team"), W.decideWhen) || has(v("plan", "team"), W.recognize)],
      ["Gave SPC Grant an honest answer", has(v("behind", "grant"), W.honest) || has(v("behind", "grant"), W.recognize)],
      ["Named a price before giving more", ["trade", "no"].includes(v("behind", "more"))]
    ];
    if (seat === "nolan") return [
      ["Asked Division for help", ["station", "actions", "both"].includes(v("call", "ask"))],
      ["Told LTC Bell the real number (31)", has(v("call", "tell"), W.realNumber)],
      ["Handed the station to SSG Simmons", v("plan", "station").startsWith("simmons")],
      ["Said what SSG Simmons decides and when to come back", has(v("plan", "simmons"), W.authority) || has(v("plan", "simmons"), W.checkin)],
      ["Owned the packet errors", has(v("behind", "commander"), W.own)],
      ["Changed how the work gets done, not just who works harder", has(v("behind", "change"), W.fix)]
    ];
    return [
      ["Offered something specific the team could keep", ["two_week", "one"].includes(v("call", "offer"))],
      ["Brought the team in before committing them", has(v("call", "tell"), W.team) || has(v("call", "tell"), W.confirm)],
      ["Put the training holiday on the table with LTC Bell", has(v("call", "tell"), W.promise)],
      ["Asked the team instead of telling them", v("plan", "send") === "volunteers"],
      ["Talked about the promise openly at formation", has(v("plan", "team"), W.promise) || has(v("plan", "team"), W.honest)],
      ["Kept the promise, or let the team decide", ["keep", "ask"].includes(v("behind", "friday"))],
      ["Passed on the praise", has(v("behind", "tell"), W.recognize)]
    ];
  },

  /* The group's picture: who carried the surge. Built only from the
     choices committed, so it is safe to show everyone. */
  groupSummary(ctx) {
    const station = stationPeople(ctx);
    const rows = station.parts.filter(([, n]) => n > 0);
    const lines = [];
    lines.push(`<p>About <strong>${station.total}</strong> people a day worked the readiness station; it needed 6.</p>`);
    lines.push(`<div class="table-wrap"><table class="ref-table"><thead><tr><th>Who staffed the station</th><th>People a day</th></tr></thead><tbody>${rows.map(([who, n]) => `<tr><td>${who}</td><td>${n}</td></tr>`).join("")}</tbody></table></div>`);
    lines.push(`<p>By Tuesday afternoon 2d Brigade had closed <strong>${actionsClosed(ctx)} of 31</strong> pending actions. ${knewRealNumber(ctx) ? "Division knew the real number from Thursday's call." : "Division planned around 18 until Tuesday."}</p>`);
    const askedOf1st = ctx.v("plan", "bell", "station") === "borrow" || ctx.v("behind", "bell", "change") === "ask1";
    if (askedOf1st) lines.push(`<p>1st Brigade was asked for people ${ctx.v("behind", "bell", "change") === "ask1" ? "twice" : "once"} this week.</p>`);
    return lines.join("");
  },

  debrief: [
    "Which piece of information, held by one seat, would have changed another seat's decision if it had come out on Thursday?",
    "Whose team carried the most this week? Was that decided, or did it just happen?",
    "Where did someone ask for help, and where did someone hold it back?"
  ]
};

export { NAMES };
