/* =========================================
   GROUP EXERCISE 3: What Kim Saw
   Holding the standard • Correcting without crushing • Speaking up as a peer • Following through

   Every seat decides. MAJ Ellis, SFC Wallace, CPT Kim and SGM Carter
   each commit their own answers at every step, and each gets their own
   feedback and their own AAR scorecard.

   This file runs on the server only (netlify/lib is not part of the
   public site), so a player can't read another seat's private notes or
   the feedback rules in the page code.

   The story is proposed from the 75th GDP Seminar orientation's
   "Wallace's development" storyline: can SFC Wallace keep standards while
   changing the behaviors that damaged trust? PFC Lane is a junior
   paralegal added for this exercise; the orientation names no Military
   Justice paralegals. There is no facilitator guide for it yet. Edit
   freely: keyword lists are lower-case "contains" matches.

   Wording rule used throughout: characters are named by rank and name,
   never "he" or "she".
   ========================================= */

import { has, obs } from "../ensemble-kit.mjs";

const W = {
  standard: ["standard", "the error", "the date", "wrong date", "docket", "defense counsel", "accuracy", "it matters", "has to be right", "can't go out", "cannot go out", "serious", "the mistake"],
  behavior: ["loud", "yelled", "raised", "in front of", "bullpen", "publicly", "tone", "how you said", "the way you", "how it came across", "temper", "embarrass", "humiliat"],
  impact: ["shaken", "left the room", "stairwell", "upset", "afraid", "scared", "the section saw", "everyone saw", "trust", "climate", "transfer", "move sections", "won't ask", "will not ask"],
  own: ["on me", "my fault", "my mistake", "i should have", "i lost", "i was wrong", "i own", "i'm sorry", "i am sorry", "i apologize", "i overreacted", "i heard it", "i didn't come out", "i did not come out", "i removed", "my change", "i changed the process"],
  ask: ["?", "what happened", "walk me through", "tell me", "help me understand", "how are you", "are you okay", "are you ok", "what do you need"],
  plan: ["plan", "next time", "going forward", "from now on", "privately", "in private", "one-on-one", "one on one", "check in", "check-in", "follow up", "follow-up", "two weeks", "by friday", "train", "teach", "show"],
  defend: ["deserved", "had it coming", "thin skin", "soft", "toughen", "that's how", "that is how", "old school", "they need to learn", "i was right", "not my problem", "back in my day"],
  specific: ["when you", "i saw", "i heard", "at 1615", "in the bullpen", "in front of", "the docket", "you said", "your voice"],
  recognize: ["noticed", "i saw how", "well done", "good job", "that's what", "that is what", "thank you", "proud", "the right way", "different", "better", "progress", "improvement"],
  listen: ["what do you", "how are you", "tell me", "listen", "your call", "your choice", "options", "talk to", "chain", "sfc wallace", "maj ellis", "sgm carter", "before you decide"],
  honest: ["honest", "truth", "straight", "i saw", "i heard", "here's what", "here is what", "when you", "people notice", "the section", "it landed", "how it came across"],
  lane: ["lane", "pfc"],
  support: ["back you", "your lead", "you lead", "i'll support", "i will support", "with you", "behind you", "your call", "your section"]
};

export default {
  id: "g03-what-kim-saw",
  exercise: "Group exercise 3",
  title: "What Kim Saw",
  topics: "Holding the standard • Correcting without crushing • Speaking up as a peer • Following through",
  minutes: "60 to 75",
  summaryTitle: "How the section handled it",
  blurb: "SFC Wallace corrects a real mistake the wrong way, in front of the whole section. CPT Kim saw it, SGM Carter hears about it, and MAJ Ellis has to decide what to do.",

  seats: [
    {
      id: "ellis", person: "ellis", title: "MAJ Jordan Ellis", job: "Chief of Military Justice · owns the section",
      card: [
        "You're the Chief of Military Justice, a few months in. SFC Wallace came to your section after concerns about temper and climate in the last one, and has mostly done well here.",
        "You want a section where standards are high and people aren't afraid to ask questions. Those two goals are about to collide.",
        "At each step you decide what you find out, what you say to SFC Wallace, and how you follow through."
      ]
    },
    {
      id: "wallace", person: "wallace", title: "SFC Terrence Wallace", job: "Military Justice operations NCO · holds the standard",
      card: [
        "You're the operations NCO. You know military justice cold, you work hard, and you hold paralegals to a high standard because mistakes in this office reach courtrooms.",
        "You were reassigned here after concerns about temper and section climate. You told SGM Carter you'd work on it, and you have.",
        "At each step you decide how you answer for what happened and how you correct the next mistake."
      ]
    },
    {
      id: "kim", person: "kim", title: "CPT Lauren Kim", job: "Trial counsel · saw what happened",
      card: [
        "You're the most experienced trial counsel in the section and its informal leader. Junior people bring you things they won't bring to anyone else.",
        "You respect SFC Wallace's competence. You also know what the section looked like the last time an NCO led by fear.",
        "At each step you decide what you say, to whom, and what you keep to yourself."
      ]
    },
    {
      id: "carter", person: "carter", title: "SGM Denise Carter", job: "Senior enlisted advisor · gave SFC Wallace a second chance",
      card: [
        "You're the OSJA's senior enlisted advisor. You backed SFC Wallace's move to Military Justice and told SFC Wallace plainly what was expected.",
        "You're direct, and you know your bluntness can land hard. You also know the section chief owns the section, not you.",
        "At each step you decide when to step in, when to back MAJ Ellis, and what you say to SFC Wallace."
      ]
    }
  ],

  observerCard: [
    "You're watching four leaders respond to one hard moment. Nobody sees your notes but you.",
    "Look for: who holds the standard and who addresses the behavior (and whether anyone does both), who checks on PFC Lane, and who follows through two weeks later."
  ],

  situation: [
    "It's a Thursday afternoon in the Military Justice section. At 1615, in the bullpen, SFC Wallace corrected PFC Lane, a paralegal four months out of school, in front of everyone.",
    "The mistake was real: a docket notice went to defense counsel with the wrong arraignment date. The correction was loud. People stopped typing. PFC Lane left the room.",
    "Four people now have a decision to make, and each of them knows something the others don't.",
    "<strong>How this exercise works:</strong> every seat decides. At each step each player commits their own answer, and nobody sees another seat's answer until the facilitator shows the feedback. What you say in the discussion, and what you keep to yourself, is part of the exercise.",
    "<strong>Your challenge:</strong> keep the standard SFC Wallace was defending, deal honestly with how it was defended, and make sure PFC Lane is still willing to ask a question next month."
  ],

  context: [
    {
      type: "table",
      label: "WHO'S WHO TODAY",
      headers: ["Person", "Role", "Where they were at 1615"],
      rows: [
        ["MAJ Jordan Ellis", "Chief of Military Justice", "In the office next to the bullpen, door open"],
        ["SFC Terrence Wallace", "Operations NCO", "In the bullpen, just off the phone with the judge's clerk"],
        ["CPT Lauren Kim", "Trial counsel", "In the bullpen, at the next desk"],
        ["SGM Denise Carter", "Senior enlisted advisor", "Upstairs, in the SJA's front office"],
        ["PFC Lane", "Paralegal, four months in the section", "In the bullpen, then the stairwell"]
      ]
    },
    {
      type: "panel",
      label: "THE CONCEPT",
      title: "The standard and the behavior are two conversations",
      paragraphs: [
        "A leader who only defends the standard tells a harsh NCO that the method was fine. A leader who only addresses the behavior tells everyone the mistake didn't matter. Good counseling does both: the standard was right, the way it was enforced wasn't, and here is the effect it had.",
        "Changing a behavior that damaged trust takes more than one conversation. It takes someone noticing when the person gets it right, and saying so."
      ]
    }
  ],

  facts: [
    { step: "thursday", seat: "kim", label: "PFC Lane told CPT Kim in the stairwell about asking to move sections (CPT Kim knew)", words: ["move sections", "transfer", "leave the section", "stairwell", "crying", "asked to move"] },
    { step: "thursday", seat: "wallace", label: "The judge's clerk had just called SFC Wallace about the wrong date (SFC Wallace knew)", words: ["clerk", "the judge", "the court", "just got off the phone", "called me"] },
    { step: "thursday", seat: "ellis", label: "MAJ Ellis heard the raised voice and didn't come out (MAJ Ellis knew)", words: ["i heard", "heard it", "didn't come out", "did not come out", "my door", "door was open"] },
    { step: "thursday", seat: "carter", label: "Word was already spreading to other sections (SGM Carter knew)", words: ["other sections", "admin law", "already heard", "word is", "people are talking", "spreading"] },
    { step: "friday", seat: "ellis", label: "MAJ Ellis's own process change removed SFC Wallace's review of docket notices (MAJ Ellis knew)", words: ["review step", "i removed", "i changed", "my change", "the process change", "no longer reviews", "took out"] }
  ],

  steps: [

    /* ---------- DECISION 01: THURSDAY ---------- */
    {
      id: "thursday",
      label: "DECISION POINT 01 · THURSDAY 1630 · AFTER THE BULLPEN",
      title: "Fifteen minutes later",
      inject: {
        time: "Thursday 1615, the bullpen",
        text: "SFC Wallace, loud enough for the whole section: \"PFC Lane, do you even read what you send? Defense counsel has the wrong arraignment date because of you. This is a courtroom, not a mailroom.\" PFC Lane walked out. Nobody said anything."
      },
      intro: ["It's 1630. Each of you is deciding what to do before the end of the day. The discussion box is whatever conversations you choose to have."],
      prompt: "Talk if you want to: who do you need to hear from before you act? Then each of you commits what you do in the next hour.",
      seats: {
        ellis: {
          note: "Your door was open. You heard SFC Wallace's voice rise and you didn't come out; you were on a call and told yourself the NCO had it. Last month you approved a change that took SFC Wallace's review out of the docket-notice process to speed things up.",
          fields: [
            { id: "first", type: "choice", label: "What do you do first?", options: [
              { value: "ask", label: "Find out what happened: talk to people before deciding anything" },
              { value: "wallace", label: "Call SFC Wallace into your office now" },
              { value: "carter", label: "Call SGM Carter" },
              { value: "tomorrow", label: "Let it cool off and deal with it tomorrow" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you do and say in the next hour? Be specific about who you talk to." }
          ],
          submitLabel: "Commit your next hour",
          analyze(ctx) {
            const first = ctx.v("thursday", "ellis", "first"), say = ctx.v("thursday", "ellis", "say");
            const items = [];
            if (first === "ask") items.push(obs("strength", "FINDING OUT FIRST", "You talked to people before deciding. You'll learn that PFC Lane is thinking about leaving, and that a clerk had just called SFC Wallace, before you say anything you can't take back."));
            else if (first === "wallace") items.push(obs("consider", "STRAIGHT TO WALLACE", "Talking to SFC Wallace today is right. Doing it before anyone has checked on PFC Lane, or before you know what set it off, risks a conversation about the wrong thing."));
            else if (first === "carter") items.push(obs("consider", "CALLING THE SGM", "SGM Carter knows SFC Wallace's history. It's still your section. Calling the SGM first can look like handing off the hard conversation."));
            else items.push(obs("caution", "TOMORROW", "Waiting until tomorrow means PFC Lane goes home tonight with nobody having said anything. Your section noticed that you heard it."));
            items.push(has(say, W.lane)
              ? obs("strength", "PFC LANE", "Your plan includes PFC Lane. The person who walked out of the room is the one most likely to stop asking questions.")
              : obs("consider", "PFC LANE", "Nobody in your plan checks on PFC Lane today. Who does?"));
            if (has(say, W.own)) items.push(obs("strength", "YOUR PART", "You owned that you heard it and didn't come out. That makes it a lot easier to ask SFC Wallace to own their part."));
            return { title: "Leadership Check: The First Hour", items, closing: "<strong>For the debrief.</strong><p>What did the section learn from the fact that the door was open and nobody came out?</p>" };
          }
        },
        wallace: {
          note: "Two minutes before, the judge's clerk called you, irritated: defense counsel had shown up with the wrong date and the judge wanted to know why. You know you lost your temper. You promised SGM Carter at your reassignment that this wouldn't happen again.",
          fields: [
            { id: "first", type: "choice", label: "What do you do in the next hour?", options: [
              { value: "lane", label: "Find PFC Lane and talk privately" },
              { value: "ellis", label: "Go to MAJ Ellis and say what happened before anyone else does" },
              { value: "cool", label: "Let it cool off until tomorrow" },
              { value: "stand", label: "Stand by it: the error was serious and the section needed to hear it" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say, and to whom?" }
          ],
          submitLabel: "Commit your next hour",
          analyze(ctx) {
            const first = ctx.v("thursday", "wallace", "first"), say = ctx.v("thursday", "wallace", "say");
            const items = [];
            if (first === "lane") items.push(obs("strength", "GOING TO PFC LANE", "You went to the person you corrected, privately, today. That's the move that keeps one bad moment from becoming PFC Lane's picture of you."));
            else if (first === "ellis") items.push(obs("strength", "TELLING YOUR CHIEF", "You went to MAJ Ellis before MAJ Ellis heard it from someone else. That's owning it up the chain. Someone still needs to talk to PFC Lane today."));
            else if (first === "cool") items.push(obs("consider", "COOLING OFF", "Waiting until you're calm is wise. Waiting until tomorrow means PFC Lane spends the night wondering what you think of them."));
            else items.push(obs("caution", "STANDING BY IT", "The standard was right. Standing by the way you enforced it is the pattern that got you reassigned. The section is watching to see which one you defend."));
            items.push(has(say, W.own)
              ? obs("strength", "OWNING THE TONE", "You said the correction was wrong in how it was delivered. You can do that without giving up the standard, and you did.")
              : has(say, W.defend)
                ? obs("caution", "DEFENDING IT", "Words like \"they need to learn\" defend the tone, not the standard. PFC Lane already knows the date was wrong.")
                : obs("consider", "OWNING THE TONE", "Say plainly that the way you said it was wrong. It costs you nothing on the standard."));
            if (has(say, W.standard) && has(say, W.own)) items.push(obs("strength", "BOTH CONVERSATIONS", "You kept the standard and owned the behavior in the same breath. That's the whole skill."));
            return { title: "Leadership Check: Answering for It", items, closing: "<strong>For the debrief.</strong><p>The clerk's call explains the moment. Does it excuse it? What's the difference?</p>" };
          }
        },
        kim: {
          note: "You followed PFC Lane to the stairwell. PFC Lane was crying and said: \"I think I'm going to ask to move sections. I can't ask Wallace anything now.\" PFC Lane asked you not to make it a big deal.",
          fields: [
            { id: "first", type: "choice", label: "What do you do?", options: [
              { value: "ellis", label: "Tell MAJ Ellis today what you saw and heard" },
              { value: "wallace", label: "Talk to SFC Wallace directly first" },
              { value: "lane", label: "Stay with PFC Lane, then decide tomorrow" },
              { value: "out", label: "Stay out of it; it's an NCO matter" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say, and to whom?" }
          ],
          submitLabel: "Commit what you do",
          analyze(ctx) {
            const first = ctx.v("thursday", "kim", "first"), say = ctx.v("thursday", "kim", "say");
            const items = [];
            if (first === "ellis") items.push(obs("strength", "TELLING THE CHIEF", "You told MAJ Ellis what you saw. PFC Lane asked you not to make it a big deal; telling the section chief isn't making it big, it's making sure it's handled."));
            else if (first === "wallace") items.push(obs("strength", "PEER TO PEER", "Going to SFC Wallace directly is the respectful move between leaders. Consider whether MAJ Ellis also needs to know that PFC Lane is thinking about leaving."));
            else if (first === "lane") items.push(obs("consider", "STAYING WITH PFC LANE", "Staying with PFC Lane is kind and right for tonight. Tomorrow, the section chief still needs to know what you know."));
            else items.push(obs("caution", "AN NCO MATTER", "It's an NCO matter until a Soldier is thinking about leaving the section. You're the only one who knows that."));
            items.push(has(say, W.specific)
              ? obs("strength", "WHAT YOU SAW", "You described what you saw and heard, not a judgment of SFC Wallace. Facts are easier to act on and harder to dismiss.")
              : obs("consider", "WHAT YOU SAW", "Describe what you saw: the words, the volume, PFC Lane leaving. Let the listener draw the conclusion."));
            if (has(say, W.impact) && first !== "out") items.push(obs("strength", "THE IMPACT", "You passed on what it did to PFC Lane. That's the part nobody else in the building knows."));
            return { title: "Leadership Check: Speaking Up as a Peer", items, closing: "<strong>For the debrief.</strong><p>PFC Lane asked you not to make it a big deal. What do you owe PFC Lane, and what do you owe the section?</p>" };
          }
        },
        carter: {
          inject: { time: "Thursday 1640, private", text: "A senior paralegal from Administrative Law stops by your desk: \"Heard Wallace went off on a PFC again in MJ.\"" },
          note: "At SFC Wallace's reassignment you said: one more incident like the last section and it's a formal counseling and a conversation with COL Hart. You believe in SFC Wallace. You also meant it.",
          fields: [
            { id: "first", type: "choice", label: "What do you do?", options: [
              { value: "ellis", label: "Call MAJ Ellis: it's the section chief's lead, and you'll back it" },
              { value: "wallace", label: "Go see SFC Wallace yourself, now" },
              { value: "lane", label: "Make sure someone checks on PFC Lane before close of business" },
              { value: "wait", label: "Wait and see whether MAJ Ellis raises it" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say, and to whom?" }
          ],
          submitLabel: "Commit what you do",
          analyze(ctx) {
            const first = ctx.v("thursday", "carter", "first"), say = ctx.v("thursday", "carter", "say");
            const items = [];
            if (first === "ellis") items.push(obs("strength", "THE CHIEF'S LEAD", "You called MAJ Ellis and offered to back it. That keeps the section chief in charge of the section and puts your weight behind it."));
            else if (first === "lane") items.push(obs("strength", "THE SOLDIER FIRST", "You made sure PFC Lane gets checked on today. Then make sure MAJ Ellis knows you heard."));
            else if (first === "wallace") items.push(obs("consider", "GOING YOURSELF", "You have the history with SFC Wallace. Going around MAJ Ellis to deal with it tells SFC Wallace that the SGM, not the chief, is the one who matters."));
            else items.push(obs("caution", "WAITING", "The rumor is already in another section. If MAJ Ellis hasn't heard, waiting means the chief learns about it last."));
            if (has(say, W.lane)) items.push(obs("strength", "PFC LANE", "You thought about PFC Lane, not only SFC Wallace's record."));
            if (has(say, W.support)) items.push(obs("strength", "BACKING THE CHIEF", "You told MAJ Ellis you'd back the chief's decision. That's what keeps two senior leaders from sending SFC Wallace two messages."));
            return { title: "Leadership Check: The Senior Enlisted Advisor", items, closing: "<strong>For the debrief.</strong><p>When should the SGM step in, and when should the SGM make sure the chief does?</p>" };
          }
        }
      }
    },

    /* ---------- DECISION 02: FRIDAY ---------- */
    {
      id: "friday",
      label: "DECISION POINT 02 · FRIDAY 0800 · THE CONVERSATIONS",
      title: "The conversations",
      inject(ctx) {
        const parts = [];
        const k = ctx.v("thursday", "kim", "first"), w = ctx.v("thursday", "wallace", "first"), e = ctx.v("thursday", "ellis", "first"), c = ctx.v("thursday", "carter", "first");
        parts.push(w === "lane" ? "SFC Wallace found PFC Lane before close of business on Thursday and talked privately." : w === "ellis" ? "SFC Wallace went to MAJ Ellis on Thursday and said what happened." : w === "stand" ? "SFC Wallace told the section on Thursday that the error was serious and the correction stands." : "SFC Wallace went home Thursday without talking to anyone.");
        parts.push(k === "ellis" ? "CPT Kim told MAJ Ellis what happened in the bullpen." : k === "wallace" ? "CPT Kim talked to SFC Wallace directly." : k === "lane" ? "CPT Kim stayed with PFC Lane." : "CPT Kim stayed out of it.");
        parts.push(c === "ellis" ? "SGM Carter called MAJ Ellis and offered to back the chief." : c === "wallace" ? "SGM Carter went to see SFC Wallace." : c === "lane" ? "SGM Carter made sure someone checked on PFC Lane." : "SGM Carter waited.");
        parts.push(e === "tomorrow" ? "MAJ Ellis waited until this morning." : "MAJ Ellis started finding out what happened on Thursday.");
        return { time: "Friday 0800", text: `${parts.join(" ")} This morning MAJ Ellis sits down with SFC Wallace. PFC Lane is at work.` };
      },
      intro: ["MAJ Ellis and SFC Wallace: the discussion box is your counseling session if you want to play it out. CPT Kim and SGM Carter each have a conversation of their own."],
      prompt: "Say what you need from each other. Then each of you commits your own decision.",
      seats: {
        ellis: {
          note: "You looked at the docket-notice process last night. Until last month, SFC Wallace reviewed every notice before it went out. You took that step out to speed things up. PFC Lane's notice went out without a review because of your change.",
          fields: [
            { id: "outcome", type: "choice", label: "How do you handle it with SFC Wallace?", options: [
              { value: "informal", label: "A documented counseling with a plan and a follow-up date" },
              { value: "written", label: "A formal written counseling, and tell COL Hart" },
              { value: "carter", label: "Hand it to SGM Carter" },
              { value: "talk", label: "Talk it through; no counseling" }
            ] },
            { id: "say", type: "textarea", rows: 5, min: 40, label: "What do you say to SFC Wallace? Cover the standard, the behavior and its effect, and what happens next." }
          ],
          submitLabel: "Commit the counseling",
          analyze(ctx) {
            const out = ctx.v("friday", "ellis", "outcome"), say = ctx.v("friday", "ellis", "say");
            const items = [];
            if (out === "informal") items.push(obs("strength", "DOCUMENTED, WITH A PLAN", "A documented counseling with a plan and a follow-up date takes it seriously without treating SFC Wallace as already gone. The follow-up date is what makes it real."));
            else if (out === "written") items.push(obs("consider", "FORMAL, AND UP THE CHAIN", "This may be what SGM Carter warned about. Make sure the counseling still names what SFC Wallace got right, or it will read as the end, not a correction."));
            else if (out === "carter") items.push(obs("caution", "HANDING IT OFF", "SGM Carter can back you. Handing the counseling to the SGM tells SFC Wallace and the section that the chief doesn't own the climate."));
            else items.push(obs("caution", "TALKING IT THROUGH", "With SFC Wallace's history, an undocumented talk leaves no record that the standard was set, and no follow-up to notice the change."));
            const both = has(say, W.standard) && has(say, W.behavior);
            items.push(both
              ? obs("strength", "BOTH CONVERSATIONS", "You told SFC Wallace the standard was right and the way it was enforced wasn't. That's the counseling this situation needed.")
              : has(say, W.behavior)
                ? obs("consider", "THE STANDARD TOO", "You addressed the behavior. Say also that the standard was right, or SFC Wallace hears that accuracy doesn't matter.")
                : obs("consider", "THE BEHAVIOR", "You addressed the standard. The reason you're in this room is how it was enforced. Say so specifically."));
            items.push(has(say, W.impact) ? obs("strength", "THE EFFECT", "You told SFC Wallace what it did: PFC Lane left the room, the section went quiet, and the word spread. Effect is what makes behavior real to the person who did it.")
              : obs("consider", "THE EFFECT", "Tell SFC Wallace what it did to PFC Lane and the section. Without the effect, it's only a rule."));
            items.push(has(say, W.own) ? obs("strength", "YOUR PROCESS CHANGE", "You owned that your change took SFC Wallace's review out of the process. That's honest, and it makes the rest of the counseling fair.")
              : obs("consider", "YOUR PROCESS CHANGE", "The notice went out unreviewed because of a change you made. SFC Wallace may know that. Saying it first is fairer than having it raised."));
            return { title: "Leadership Check: The Counseling", items, closing: "<strong>For the debrief.</strong><p>Which is harder to say to a strong NCO: \"your standard was right\" or \"the way you held it was wrong\"? Why?</p>" };
          }
        },
        wallace: {
          note: "You know the docket notice went out without your review because MAJ Ellis took that step out last month. You told MAJ Ellis at the time it was a mistake.",
          fields: [
            { id: "process", type: "choice", label: "What do you offer about the docket notices?", options: [
              { value: "both", label: "Ask to restore the review step, and offer to train PFC Lane on the docket" },
              { value: "restore", label: "Ask to restore the review step" },
              { value: "train", label: "Offer to train PFC Lane on the docket" },
              { value: "none", label: "Nothing; that's the chief's process" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 25, label: "What do you say to MAJ Ellis?" }
          ],
          submitLabel: "Commit what you say",
          analyze(ctx) {
            const p = ctx.v("friday", "wallace", "process"), say = ctx.v("friday", "wallace", "say");
            const items = [];
            items.push(has(say, W.own)
              ? obs("strength", "OWNING IT AGAIN", "You owned the tone without being asked. That's what tells MAJ Ellis this is a lapse, not a pattern.")
              : obs("consider", "OWNING IT AGAIN", "Start with what you did, before the process. Otherwise it sounds like the process is the excuse."));
            if (p === "both") items.push(obs("strength", "FIX AND TEACH", "Restoring the review fixes the gap; training PFC Lane rebuilds the relationship. You offered both."));
            else if (p === "train") items.push(obs("strength", "TEACHING PFC LANE", "Offering to train PFC Lane turns the correction into development. That's what PFC Lane needed on Thursday."));
            else if (p === "restore") items.push(obs("consider", "THE REVIEW STEP", "You're right that the review step mattered. Raised alone, it can sound like \"not my fault.\" Pair it with something you'll do for PFC Lane."));
            else items.push(obs("consider", "THE CHIEF'S PROCESS", "You warned MAJ Ellis about the review step. Saying so now, without heat, helps fix it."));
            if (has(say, ["you took", "your change", "your fault", "told you"])) items.push(obs("caution", "I TOLD YOU SO", "You may be right about the process. Leading with it in your own counseling makes it a contest about whose fault it was."));
            return { title: "Leadership Check: Being Counseled", items, closing: "<strong>For the debrief.</strong><p>How do you take a counseling you partly disagree with?</p>" };
          }
        },
        kim: {
          inject: { time: "Friday 0730, private", text: "PFC Lane, at your door: \"Ma'am, should I put in a request to move sections? I don't want to make it worse.\"" },
          note: "You think PFC Lane is good at the job and could learn a lot from SFC Wallace, if the relationship survives.",
          fields: [
            { id: "advice", type: "choice", label: "What do you tell PFC Lane?", options: [
              { value: "listen", label: "Listen, lay out the options, and suggest talking to MAJ Ellis or the NCO chain first" },
              { value: "move", label: "Tell PFC Lane to put in the request" },
              { value: "tough", label: "Tell PFC Lane to tough it out; SFC Wallace is like that" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say to PFC Lane?" }
          ],
          submitLabel: "Commit your advice",
          analyze(ctx) {
            const a = ctx.v("friday", "kim", "advice"), say = ctx.v("friday", "kim", "say");
            const items = [];
            if (a === "listen") items.push(obs("strength", "OPTIONS, NOT ANSWERS", "You helped PFC Lane think it through and pointed to the people who can fix it. The decision stays PFC Lane's."));
            else if (a === "move") items.push(obs("consider", "MOVE", "Moving protects PFC Lane today. It also means the section loses a good paralegal and SFC Wallace never repairs it. Is that PFC Lane's choice, or yours?"));
            else items.push(obs("caution", "TOUGH IT OUT", "\"That's just how SFC Wallace is\" tells PFC Lane the behavior is permanent and that nobody will deal with it. You know that's not the section MAJ Ellis wants."));
            items.push(has(say, W.listen)
              ? obs("strength", "LISTENING", "You asked PFC Lane what they want and pointed to the chain. That's a trusted peer's job.")
              : obs("consider", "LISTENING", "Ask what PFC Lane wants before you advise."));
            return { title: "Leadership Check: The Person People Come To", items, closing: "<strong>For the debrief.</strong><p>What's the difference between protecting a junior Soldier and deciding for them?</p>" };
          }
        },
        carter: {
          note(ctx) {
            return ctx.v("thursday", "ellis", "first") === "carter"
              ? "MAJ Ellis called you Thursday. You've had a night to think about your warning to SFC Wallace."
              : "MAJ Ellis is counseling SFC Wallace this morning. You've had a night to think about your warning.";
          },
          fields: [
            { id: "stance", type: "choice", label: "What do you do?", options: [
              { value: "support", label: "Back MAJ Ellis's counseling, and check in with SFC Wallace separately" },
              { value: "formal", label: "Tell MAJ Ellis it has to be formal and go to COL Hart, as you warned" },
              { value: "hold", label: "Keep your warning in reserve and let MAJ Ellis lead" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say, and to whom?" }
          ],
          submitLabel: "Commit what you do",
          analyze(ctx) {
            const s = ctx.v("friday", "carter", "stance"), say = ctx.v("friday", "carter", "say");
            const items = [];
            if (s === "support") items.push(obs("strength", "ONE MESSAGE", "You backed the chief and checked in with SFC Wallace yourself. SFC Wallace hears one message from two leaders."));
            else if (s === "formal") items.push(obs("consider", "YOUR WORD", "You said what would happen, and keeping your word matters. Think about whether a lapse SFC Wallace owned the same day is the incident you warned about."));
            else items.push(obs("consider", "IN RESERVE", "Letting MAJ Ellis lead is right. If SFC Wallace doesn't hear from you at all, the warning you gave may stop meaning anything."));
            if (has(say, W.honest)) items.push(obs("strength", "STRAIGHT TALK", "You were direct with SFC Wallace. From the SGM who gave the second chance, that lands."));
            if (has(say, W.recognize)) items.push(obs("strength", "WHAT'S GONE RIGHT", "You named what SFC Wallace has done well since the move. That's what makes the warning a coach's warning."));
            return { title: "Leadership Check: Keeping Your Word", items, closing: "<strong>For the debrief.</strong><p>When is keeping a warning to the letter the wrong way to keep your word?</p>" };
          }
        }
      }
    },

    /* ---------- DECISION 03: TWO WEEKS LATER ---------- */
    {
      id: "later",
      label: "DECISION POINT 03 · TWO WEEKS LATER · THE NEXT MISTAKE",
      title: "The next mistake",
      inject(ctx) {
        const lane = ctx.v("friday", "kim", "advice") === "move" ? "PFC Lane put in a request to move sections; it's pending, and PFC Lane is still in the section for now." : "PFC Lane stayed in the section.";
        const rev = ["both", "restore"].includes(ctx.v("friday", "wallace", "process")) ? "SFC Wallace's review of docket notices is back in the process." : "Docket notices still go out without a review.";
        return { time: "Two weeks later, 1030", text: `${lane} ${rev} This morning PFC Lane makes another mistake: a witness list with a misspelled name, caught before it left the office. SFC Wallace is the one who caught it.` };
      },
      intro: ["Each of you sees what happens next from your own seat."],
      prompt: "This is the step that shows whether anything changed. Say what you notice, and what you do about it.",
      seats: {
        wallace: {
          note: "You feel the same flash you felt two weeks ago. PFC Lane is at the desk across from you, and the bullpen is full.",
          fields: [
            { id: "how", type: "choice", label: "How do you correct it?", options: [
              { value: "private", label: "Privately, with the fix and one thing to check next time" },
              { value: "calm", label: "In the bullpen, calmly and briefly" },
              { value: "kim", label: "Ask CPT Kim to handle it" },
              { value: "fix", label: "Fix it yourself and say nothing" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say to PFC Lane?" }
          ],
          submitLabel: "Commit the correction",
          analyze(ctx) {
            const h = ctx.v("later", "wallace", "how"), say = ctx.v("later", "wallace", "say");
            const items = [];
            if (h === "private") items.push(obs("strength", "PRIVATE, WITH A TEACHING POINT", "You held the standard and kept it private. That's the correction PFC Lane should have had two weeks ago."));
            else if (h === "calm") items.push(obs("consider", "CALM, BUT PUBLIC", "Calm is a change. In the same bullpen, PFC Lane may still hear the first time. Private costs you nothing here."));
            else if (h === "kim") items.push(obs("consider", "HANDING IT OFF", "Asking CPT Kim avoids the risk and the repair. PFC Lane needs to see that you can correct without it hurting."));
            else items.push(obs("caution", "SAYING NOTHING", "Fixing it silently avoids conflict and drops the standard. PFC Lane learns nothing, and you learn nothing about whether you've changed."));
            items.push(has(say, W.plan) || has(say, ["check", "next time", "here's how", "here is how", "look at", "compare"])
              ? obs("strength", "THE TEACHING POINT", "You gave PFC Lane something to do next time. That's what makes a correction development.")
              : obs("consider", "THE TEACHING POINT", "Give PFC Lane one specific thing to check next time."));
            if (has(say, W.defend) || has(say, ["again?", "do you even", "how many times"])) items.push(obs("caution", "THE OLD WORDS", "Some of these words sound like the bullpen two weeks ago. PFC Lane will hear the echo."));
            return { title: "Leadership Check: The Second Chance", items, closing: "<strong>For the debrief.</strong><p>What did you do with the flash of anger this time?</p>" };
          }
        },
        ellis: {
          note: "You were walking through the bullpen and saw how SFC Wallace handled it. Your follow-up date with SFC Wallace is this week.",
          fields: [
            { id: "follow", type: "choice", label: "What do you do?", options: [
              { value: "recognize", label: "Tell SFC Wallace specifically what you saw, and keep the follow-up" },
              { value: "lane", label: "Ask PFC Lane privately how things are going" },
              { value: "both", label: "Both" },
              { value: "nothing", label: "Nothing; it seems to be working" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say, and to whom?" }
          ],
          submitLabel: "Commit your follow-through",
          analyze(ctx) {
            const f = ctx.v("later", "ellis", "follow"), say = ctx.v("later", "ellis", "say");
            const items = [];
            if (f === "both") items.push(obs("strength", "FOLLOWING THROUGH BOTH WAYS", "You recognized SFC Wallace's change and checked with PFC Lane. That's how you know whether it really changed."));
            else if (f === "recognize") items.push(obs("strength", "NOTICING THE CHANGE", "Recognizing the change specifically is what makes it stick. Consider also asking PFC Lane how it feels from the other desk."));
            else if (f === "lane") items.push(obs("consider", "ONLY ONE SIDE", "Checking on PFC Lane is right. SFC Wallace also needs to hear that you noticed the effort."));
            else items.push(obs("caution", "NOTHING", "A change nobody notices tends not to last. You set a follow-up date; this is it."));
            if (has(say, W.recognize) && has(say, W.specific)) items.push(obs("strength", "SPECIFIC PRAISE", "You said exactly what you saw. Specific praise teaches; general praise is just pleasant."));
            if (ctx.v("later", "wallace", "how") !== "private" && f !== "nothing" && ctx.committed("later", "wallace")) items.push(obs("consider", "WHAT YOU ACTUALLY SAW", "Make sure your words match what SFC Wallace actually did today. Praise for a change that didn't happen undercuts the counseling."));
            return { title: "Leadership Check: Following Through", items, closing: "<strong>For the debrief.</strong><p>How will you know, a month from now, whether the climate in the section has changed?</p>" };
          }
        },
        kim: {
          inject: { time: "Two weeks later, 1400, private", text: "SFC Wallace stops by your desk: \"Ma'am, you were there two weeks ago. How am I coming across now? Straight answer.\"" },
          note: "You've noticed SFC Wallace is calmer. You've also noticed PFC Lane still goes quiet when SFC Wallace walks in.",
          fields: [
            { id: "answer", type: "choice", label: "What do you do?", options: [
              { value: "honest", label: "Give a straight answer: what's better, and what you still see" },
              { value: "reassure", label: "Reassure SFC Wallace that it's fine now" },
              { value: "deflect", label: "Say it's not really your place" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say to SFC Wallace?" }
          ],
          submitLabel: "Commit your answer",
          analyze(ctx) {
            const a = ctx.v("later", "kim", "answer"), say = ctx.v("later", "kim", "say");
            const items = [];
            if (a === "honest") items.push(obs("strength", "THE STRAIGHT ANSWER", "SFC Wallace asked for it and you gave it: what's improved and what you still see. That's the feedback that actually changes behavior."));
            else if (a === "reassure") items.push(obs("caution", "IT'S FINE", "SFC Wallace asked for a straight answer. \"It's fine\" is kind and not quite true, and it costs SFC Wallace the chance to finish the change."));
            else items.push(obs("caution", "NOT YOUR PLACE", "SFC Wallace came to you because you saw it. Declining tells SFC Wallace the section still won't be honest."));
            if (has(say, W.recognize) && has(say, W.honest)) items.push(obs("strength", "BOTH HALVES", "You named the progress and what's left. That's the balance that keeps someone working at it."));
            return { title: "Leadership Check: Honest Feedback to a Peer", items, closing: "<strong>For the debrief.</strong><p>Who in your own section would tell you a straight answer if you asked?</p>" };
          }
        },
        carter: {
          note: "MAJ Ellis's follow-up with SFC Wallace is this week. You haven't spoken to SFC Wallace since the Friday counseling.",
          fields: [
            { id: "close", type: "choice", label: "What do you do?", options: [
              { value: "recognize", label: "Tell SFC Wallace what you've noticed and what you still expect" },
              { value: "formal", label: "Close out your warning formally with MAJ Ellis" },
              { value: "watch", label: "Say nothing; keep watching" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say, and to whom?" }
          ],
          submitLabel: "Commit what you do",
          analyze(ctx) {
            const c = ctx.v("later", "carter", "close"), say = ctx.v("later", "carter", "say");
            const items = [];
            if (c === "recognize") items.push(obs("strength", "CLOSING THE LOOP", "You told SFC Wallace what you've seen and what you still expect. A second chance needs someone to say when it's going well."));
            else if (c === "formal") items.push(obs("consider", "CLOSING IT ON PAPER", "Closing the warning with MAJ Ellis is tidy. SFC Wallace still needs to hear it from the SGM who gave it."));
            else items.push(obs("consider", "WATCHING", "Watching is useful. Silence from the SGM can feel like the warning is still hanging."));
            if (has(say, W.recognize)) items.push(obs("strength", "SAYING IT OUT LOUD", "You said the good part out loud. Blunt leaders who also say that get listened to on the hard parts."));
            return { title: "Leadership Check: Closing the Loop", items, closing: "<strong>For the debrief.</strong><p>What does a second chance need besides a warning?</p>" };
          }
        }
      }
    },

    /* ---------- FINAL: EACH SEAT'S PART OF THE AAR ---------- */
    {
      id: "aar",
      label: "ONE MONTH LATER · AFTER-ACTION REVIEW",
      title: "Your part of the AAR",
      final: true,
      intro: ["A month after the bullpen. Each seat writes its own part of the AAR. Everyone sees all four at the end."],
      prompt: "Answer for your own seat. Be specific: one thing to sustain, one thing you'd change, and one thing someone else knew that you needed sooner.",
      seats: Object.fromEntries(["ellis", "wallace", "kim", "carter"].map(id => [id, {
        fields: [
          { id: "sustain", type: "textarea", rows: 3, min: 10, label: "Sustain: one thing you did that worked." },
          { id: "improve", type: "textarea", rows: 3, min: 10, label: "Improve: one thing you'd do differently." },
          { id: "sooner", type: "textarea", rows: 3, min: 10, label: "What did someone else know that you needed sooner?" }
        ],
        submitLabel: "Commit your AAR"
      }]))
    }
  ],

  scorecard(ctx, seat) {
    const v = (step, field) => ctx.v(step, seat, field);
    if (seat === "ellis") return [
      ["Found out what happened before deciding", v("thursday", "first") === "ask"],
      ["Made sure PFC Lane was checked on Thursday", has(v("thursday", "say"), W.lane)],
      ["Kept the counseling as the chief's own, with a plan and a follow-up", v("friday", "outcome") === "informal" || v("friday", "outcome") === "written"],
      ["Addressed both the standard and the behavior", has(v("friday", "say"), W.standard) && has(v("friday", "say"), W.behavior)],
      ["Named the effect on PFC Lane and the section", has(v("friday", "say"), W.impact)],
      ["Owned the process change that removed the review", has(v("friday", "say"), W.own) || has(v("thursday", "say"), W.own)],
      ["Followed through two weeks later", ["recognize", "lane", "both"].includes(v("later", "follow"))]
    ];
    if (seat === "wallace") return [
      ["Went to PFC Lane or MAJ Ellis the same day", ["lane", "ellis"].includes(v("thursday", "first"))],
      ["Owned the tone without giving up the standard", has(v("thursday", "say"), W.own) || has(v("friday", "say"), W.own)],
      ["Didn't defend the behavior", !has(v("thursday", "say") + " " + v("friday", "say"), W.defend) && v("thursday", "first") !== "stand"],
      ["Offered to teach PFC Lane", ["both", "train"].includes(v("friday", "process"))],
      ["Corrected the next mistake privately, with a teaching point", v("later", "how") === "private"]
    ];
    if (seat === "kim") return [
      ["Made sure MAJ Ellis or SFC Wallace heard about it", ["ellis", "wallace"].includes(v("thursday", "first"))],
      ["Described what happened, not a judgment", has(v("thursday", "say"), W.specific)],
      ["Passed on the effect on PFC Lane", has(v("thursday", "say"), W.impact)],
      ["Helped PFC Lane decide without deciding for PFC Lane", v("friday", "advice") === "listen"],
      ["Gave SFC Wallace a straight answer", v("later", "answer") === "honest"]
    ];
    return [
      ["Kept MAJ Ellis in the lead", ["ellis", "lane"].includes(v("thursday", "first"))],
      ["Thought about PFC Lane, not only SFC Wallace's record", v("thursday", "first") === "lane" || has(v("thursday", "say"), W.lane)],
      ["Sent SFC Wallace one message with the chief", v("friday", "stance") === "support"],
      ["Named what SFC Wallace has done well", has(v("friday", "say") + " " + v("later", "say"), W.recognize)],
      ["Closed the loop with SFC Wallace", v("later", "close") === "recognize"]
    ];
  },

  groupSummary(ctx) {
    const checked = [
      ctx.v("thursday", "wallace", "first") === "lane" ? "SFC Wallace" : "",
      ["lane", "ellis", "wallace"].includes(ctx.v("thursday", "kim", "first")) ? "CPT Kim" : "",
      ctx.v("thursday", "carter", "first") === "lane" || has(ctx.v("thursday", "carter", "say"), W.lane) ? "SGM Carter" : "",
      has(ctx.v("thursday", "ellis", "say"), W.lane) ? "MAJ Ellis" : ""
    ].filter(Boolean);
    const outcome = { informal: "a documented counseling with a plan and a follow-up date", written: "a formal written counseling, with COL Hart told", carter: "handed to SGM Carter", talk: "a conversation with no counseling" }[ctx.v("friday", "ellis", "outcome")] || "not decided";
    const lane = ctx.v("friday", "kim", "advice") === "move" ? "put in a request to move sections" : "stayed in the section";
    const next = { private: "privately, with a teaching point", calm: "calmly, in the bullpen", kim: "by CPT Kim", fix: "silently, by SFC Wallace fixing it" }[ctx.v("later", "wallace", "how")] || "not decided";
    const review = ["both", "restore"].includes(ctx.v("friday", "wallace", "process")) ? "restored" : "still missing";
    return `<div class="table-wrap"><table class="ref-table"><thead><tr><th>Question</th><th>What happened</th></tr></thead><tbody>
      <tr><td>Who made sure PFC Lane was looked after on Thursday?</td><td>${checked.length ? checked.join(", ") : "Nobody"}</td></tr>
      <tr><td>How MAJ Ellis handled it with SFC Wallace</td><td>${outcome}</td></tr>
      <tr><td>PFC Lane</td><td>${lane}</td></tr>
      <tr><td>The next mistake was corrected</td><td>${next}</td></tr>
      <tr><td>The docket-notice review</td><td>${review}</td></tr>
    </tbody></table></div>`;
  },

  debrief: [
    "Which piece of information, held by one seat, changed the conversation once it came out: PFC Lane thinking of leaving, the clerk's call, the open door or the removed review step?",
    "Where did someone hold the standard without addressing the behavior, or the other way round?",
    "Two weeks later, how did each of you know whether anything had changed?"
  ]
};
