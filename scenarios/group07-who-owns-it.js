"use strict";

/* =========================================
   GROUP VERSION: Exercise 7, Who Owns It
   Used only by group.html. The story, the steps, the feedback and the
   AAR come from scenarios/exercise07-who-owns-it.js; this file adds what
   a group needs on top of it:
     seats      the four seats players can take, with the role card each
                player sees privately for the whole session
     steps      for each step: a prompt everyone sees, and private notes
                each seat sees only on its own screen
     facts      things one seat knows and the others don't. The group AAR
                shows whether each one came out in discussion before
                MAJ Ellis committed. Matching is lower-case "contains".
   Private notes are fiction written for this exercise. Edit freely.
   Note: they are hidden on other players' screens, not encrypted; a
   determined player could find them in this file.
   ========================================= */

// Who leads the case, from the choice committed at decision point 02.
function g7Lead(ctx) {
  return { reed: "reed", martinez: "martinez", pair: "martinez", kim: "kim", self: "ellis" }[ctx.v("who", "choice")] || "";
}
const G7_NAMES = { ellis: "MAJ Ellis", reed: "CPT Reed", martinez: "CPT Martinez", kim: "CPT Kim" };

registerGroupExercise({
  scenarioId: "s07-who-owns-it",
  decider: "ellis",

  seats: [
    {
      id: "ellis",
      title: "MAJ Jordan Ellis",
      job: "Chief of Military Justice · you commit each decision for the group",
      card: [
        "You're four months in and still carry two cases yourself because they felt too important to hand off.",
        "At each decision point, you hear the team out, then you type the decision and press Commit. Your draft shows on everyone's screen as you type.",
        "Each captain knows something you don't. You'll only hear it if you ask, or if they choose to say it."
      ]
    },
    {
      id: "reed",
      title: "CPT Zachary Reed",
      job: "Trial counsel · volunteered for the case",
      card: [
        "You want this case, and you said so within ten minutes of it arriving. You have two cases, both early.",
        "You haven't yet led a contested case to verdict. You'd say you're ready. Privately, an aggressive civilian defense counsel makes you less sure than you sound.",
        "Make your case to Ellis. If you aren't chosen, ask directly whether it's about experience."
      ]
    },
    {
      id: "martinez",
      title: "CPT Sophia Martinez",
      job: "Trial counsel · best prepared for a records case",
      card: [
        "You've handled two training records cases. You're methodical and strong with witnesses, and less comfortable in aggressive exchanges.",
        "You haven't volunteered, because you don't push for work. You'd take this case if Ellis is clear about what you decide on your own and when to call.",
        "You have one trial in five weeks, so you have room."
      ]
    },
    {
      id: "kim",
      title: "CPT Lauren Kim",
      job: "Trial counsel · the section's informal leader",
      card: [
        "You're the most experienced trial counsel in the section, and you have three trials in the next thirty days.",
        "You'll take the case if Ellis asks, and the second of your three trials will slip if you do. You'll say so if anyone asks about your workload.",
        "You've worked for COL Hart longer than Ellis has, and you know what Hart's short emails mean."
      ]
    }
  ],

  observerCard: [
    "You're watching the team. Nobody sees your notes but you.",
    "Look for: whether Ellis asks before deciding, whether the captains say what they know, and whether the hand-off says who decides what."
  ],

  steps: {
    intent: {
      prompt: "Before Ellis writes anything, talk it through: what does COL Hart actually want? Captains, say what you know about Hart and about cases like this.",
      notes: {
        ellis: "COL Hart will answer one short message of questions. Hart won't volunteer anything more.",
        kim: "From your time with COL Hart: \"keep me informed\" means Hart hears about anything before it reaches the CG, the defense or the press. Hart has been burned by that before. Say so if the team talks about what Hart wants.",
        martinez: "From your two records cases: the first thing that goes wrong is the defense going straight to the command to ask for a meeting. Mention it if the team talks about limits.",
        reed: "You'd like to start on the records this morning. Ask what Ellis needs from the trial counsel, and offer to start."
      }
    },
    who: {
      prompt: "Each captain: say in a line or two why you should or shouldn't lead this case. Ellis: ask about readiness and workload before you pick.",
      notes: {
        ellis: "You can ask each captain directly about experience and workload. Their answers may change your pick.",
        reed: "Make your case: you're eager, you have room, and you need a big case to grow.",
        martinez: "If Ellis asks, say you'd take it. Aggressive defense counsel worries you, and clear decision rights would help.",
        kim: "If Ellis asks about your workload, be honest: you'd take it, and your second trial would slip."
      }
    },
    talk: {
      prompt: "Someone has a direct question for Ellis. Whoever it is, ask it out loud. Ellis: answer it here first, then write your answer.",
      notes: {
        reed(ctx) {
          const c = ctx.v("who", "choice");
          if (c === "reed") return "You got the case. Listen to what CPT Kim asks Ellis about a backstop, and say what support you'd want.";
          if (c === "self") return "Ellis kept the case. Ask: \"Is there any part of it I could take?\"";
          return "Ask Ellis directly: \"Why not me? Is it because I haven't led a big case yet?\" An honest answer with a real role will land better with you than reassurance.";
        },
        kim(ctx) {
          const c = ctx.v("who", "choice");
          if (c === "reed") return "Ask Ellis: \"Who's backstopping Reed when the defense counsel starts filing motions?\"";
          if (c === "kim") return "You got the case on top of three trials. Tell Ellis plainly what slips, and ask which of your trials Ellis wants protected.";
          return "Watch how Ellis answers Reed. The rest of the section will hear about it by lunch.";
        },
        martinez(ctx) {
          const c = ctx.v("who", "choice");
          if (c === "martinez" || c === "pair") return "You're leading. Think about what you'll need from Ellis at the hand-off.";
          return "You weren't picked either. You won't ask why, but you notice whether Ellis explains it.";
        },
        ellis: "Answer the person who asked, in your own words. The whole section will learn how assignments get made from it."
      }
    },
    handoff: {
      prompt: "The lead counsel and Ellis sit down for fifteen minutes. Lead counsel: ask what you decide alone and when to call. Others: suggest one thing the hand-off is missing.",
      notes: {
        ellis: "Say out loud what the lead decides alone, what comes to you first, when you meet, and what should make them call sooner.",
        martinez(ctx) {
          const lead = g7Lead(ctx);
          if (lead === "martinez") return "Ask Ellis: \"What do I decide on my own, and what has to come to you first?\" You know this defense counsel by reputation: they go around trial counsel to the command.";
          return "You know this defense counsel by reputation: they go around trial counsel to the command. Say so if the hand-off doesn't cover it.";
        },
        reed(ctx) {
          const lead = g7Lead(ctx);
          if (lead === "reed") return "Ask Ellis what you decide alone, and who you call when the first motion lands.";
          if (ctx.v("who", "choice") === "pair") return "You're second chair. Ask Ellis what your part is and who you report to.";
          if (lead === "ellis") return "You're taking part of the case. Ask Ellis what your part is and when you check in.";
          return "Listen. Note anything in the hand-off you'd want if it were your case.";
        },
        kim(ctx) {
          if (g7Lead(ctx) === "kim") return "Ask Ellis what you decide alone, and which of your three trials gets your time if they collide.";
          return "From experience: weekly check-ins are too far apart for the first two weeks of a case like this. Suggest something closer if nobody else does.";
        }
      }
    },
    call: {
      prompt: "COL Hart is on the phone and Ellis didn't know. Lead counsel: decide what you say and when. Everyone: what should Ellis tell Hart right now?",
      notes: {
        ellis: "Your next check-in is tomorrow. Hart wants a straight answer, not a brief.",
        reed(ctx) {
          const lead = g7Lead(ctx);
          if (lead === "reed" || lead === "ellis") return "The defense counsel's request reached you by email at 1400 today. You planned to raise it at tomorrow's check-in, because nobody said it couldn't wait. Decide whether and when you tell Ellis.";
          if (ctx.v("who", "choice") === "pair") return "You saw the lead counsel take a call from the defense counsel around 1400. You don't know what was said.";
          return "You heard nothing about this. It's not your case.";
        },
        martinez(ctx) {
          if (g7Lead(ctx) === "martinez") return "The defense counsel's request reached you by email at 1400 today. You planned to raise it at tomorrow's check-in, because nobody said it couldn't wait. Decide whether and when you tell Ellis.";
          return "You heard nothing about this. If you warned the team about defense counsel going to the command, you may want to say \"this is what I meant.\"";
        },
        kim(ctx) {
          if (g7Lead(ctx) === "kim") return "The defense counsel's request reached you by email at 1400 today, between two of your trials. You planned to raise it at tomorrow's check-in. Decide whether and when you tell Ellis.";
          return "You've seen this before: Hart is less upset about the news than about hearing it second. Say so if Ellis seems ready to take the case back.";
        }
      }
    },
    review: {
      prompt: "The recommendation drops two counts Ellis would have charged. Lead counsel: explain your reasoning if asked. Others: what should Ellis do before the 1500 brief?",
      notes: {
        ellis: "You would have charged all of them. COL Hart's brief is at 1500. You haven't yet asked why the two counts were dropped.",
        martinez(ctx) {
          if (g7Lead(ctx) === "martinez") return "You dropped the two counts because they rest on one witness who has already changed part of a statement. You'd like to brief COL Hart yourself, but you won't ask.";
          return "You read the draft. The two dropped counts look thin to you.";
        },
        reed(ctx) {
          const lead = g7Lead(ctx);
          if (lead === "reed") return "You dropped the two counts because they rest on one witness who has already changed part of a statement. You'd really like to brief COL Hart yourself.";
          if (lead === "ellis") return "You worked the records. The two counts Ellis wants rest on one witness who has already changed part of a statement. Say so if Ellis asks.";
          if (ctx.v("who", "choice") === "pair") return "As second chair you helped draft it, and you agree with dropping the two counts: they rest on one witness who has already changed part of a statement.";
          return "You weren't on the case. You'd like to know how Ellis handles this.";
        },
        kim(ctx) {
          if (g7Lead(ctx) === "kim") return "You dropped the two counts because they rest on one witness who has already changed part of a statement. You'd like Ellis to back you in front of Hart.";
          return "You've seen chiefs rewrite recommendations an hour before a brief. Nobody wants to own the next one after that.";
        }
      }
    },
    reflection: {
      prompt: "Everyone writes their own journal entry. It stays on your own screen and isn't sent to anyone.",
      notes: {}
    }
  },

  facts: [
    { step: "intent", holder: "kim", label: "What \"keep me informed\" means to COL Hart (CPT Kim knew)",
      words: ["before the cg", "before it reaches", "before the press", "before the defense", "hears first", "hear first", "hear it first", "hear about it first", "burned", "before the general"] },
    { step: "intent", holder: "martinez", label: "The defense may go straight to the command (CPT Martinez knew)",
      words: ["go straight to the command", "goes straight to the command", "go to the command", "goes to the command", "go around", "goes around", "meeting with the command", "meet with the command", "meet the command", "defense goes", "defense will go"] },
    { step: "who", holder: "kim", label: "One of CPT Kim's trials would slip (CPT Kim knew)",
      words: ["slip", "second trial", "2nd trial", "can't do both", "something gives", "too much", "drop a trial", "push a trial"] },
    { step: "who", holder: "martinez", label: "CPT Martinez would take the case (CPT Martinez knew)",
      words: ["i'd take", "i would take", "i can take", "i'll take", "i will take", "happy to take", "willing", "i can do it", "i could do it", "i'd do it", "want it", "i have room"] },
    { step: "call", holder: "lead", label: "The lead counsel had the defense request since 1400",
      words: ["1400", "2pm", "2 pm", "14:00", "this afternoon", "earlier today", "got the request", "got an email", "got the email", "tomorrow's check-in", "check-in tomorrow", "raise it tomorrow", "my fault", "i should have called", "i should have told"] },
    { step: "review", holder: "lead", label: "Why the two counts were dropped (the lead counsel knew)",
      words: ["witness", "statement", "changed", "recant", "credib", "won't hold", "will not hold", "thin"] }
  ],

  // Turns "lead" in a fact into the seat that led the case.
  factHolder(fact, ctx) {
    return fact.holder === "lead" ? (g7Lead(ctx) === "ellis" ? "reed" : g7Lead(ctx)) : fact.holder;
  },

  seatName: id => G7_NAMES[id] || "Observer"
});
