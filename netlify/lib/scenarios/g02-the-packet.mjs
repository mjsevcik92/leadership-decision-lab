/* =========================================
   GROUP EXERCISE 2: The Packet That Went Out Wrong
   Owning a mistake • Blame-free inquiry • The NCO channel • Speaking up

   Every seat decides. MAJ Nolan, SSG Simmons, CPT Bennett and
   SGT Torres each commit their own answers at every step, and each gets
   their own feedback and their own AAR scorecard.

   This file runs on the server only (netlify/lib is not part of the
   public site), so a player can't read another seat's private notes or
   the feedback rules in the page code.

   The story is proposed from the 75th GDP Seminar orientation's
   "2d Brigade friction" storyline: MAJ Nolan and SSG Simmons differ on
   communication, delegation, priorities and the NCOIC role, and MAJ Nolan
   tends to solve problems personally. There is no facilitator guide for
   it yet. Edit freely: keyword lists are lower-case "contains" matches.

   Wording rule used throughout: characters are named by rank and name,
   never "he" or "she".
   ========================================= */

import { has, obs } from "../ensemble-kit.mjs";

const W = {
  ownSelf: ["on me", "my fault", "my mistake", "i made", "i signed", "i should have", "i told", "i pushed", "i sent", "i own", "i'm responsible", "i am responsible", "that's mine", "that is mine", "i missed", "i initialed", "i didn't check", "i did not check", "i didn't read", "i did not read"],
  blame: ["who did", "who made", "whose fault", "who's responsible", "who is responsible", "who sent", "who prepared", "find out who", "someone screwed", "somebody messed", "unacceptable", "heads will", "careless", "sloppy"],
  inquiry: ["what happened", "walk me through", "how did", "where did", "what did we miss", "what got missed", "how it got", "what broke", "the process", "how this", "timeline", "step by step", "what each of us"],
  fix: ["fix", "correct", "pull it back", "pull the packet", "retrieve", "resubmit", "redo", "today", "by noon", "by 1200", "by cob", "corrected packet", "new packet"],
  commander: ["sir", "ma'am", "my section", "my office", "we sent", "we missed", "i'll have", "i will have", "corrected", "by", "won't happen", "will not happen", "changed", "change"],
  excuse: ["the paralegal", "sgt torres", "torres made", "simmons should", "bennett should", "someone else", "not my", "wasn't me", "was not me", "they missed", "the team missed"],
  facts: ["tracker", "flag", "mislabeled", "folder", "note", "dates", "noticed", "assumed", "never saw", "didn't see", "did not see", "training", "wasn't here", "was not here", "went around", "bypass", "came straight"],
  ncoChannel: ["through ssg simmons", "through simmons", "through the ncoic", "through you", "ncoic", "nco channel", "chain", "comes through", "go through", "route", "routed"],
  exception: ["unless", "except", "emergency", "if the commander", "if you're not", "if you are not", "when you're out", "when you are out", "tell you", "copy you", "cc you"],
  respect: ["you were right", "you're right", "you are right", "i hear you", "fair", "i should have", "i went around", "my habit", "i need you", "i trust", "your call", "your section", "you run"],
  propose: ["propose", "suggest", "how about", "what if", "could we", "can we", "sync", "huddle", "10 minutes", "ten minutes", "each morning", "daily", "tracker", "board", "checklist"],
  speakUp: ["i flagged", "my note", "in the tracker", "i noticed", "i saw", "i knew", "i should have stopped", "i should have said", "i told", "it was my packet", "my packet", "i prepared"],
  pushBack: ["can't be done right", "cannot be done right", "not by 1500", "by tomorrow", "need more time", "propose", "instead", "realistic", "if i rush", "qc", "ssg simmons", "check first", "to do it right"],
  honest: ["i don't know", "i do not know", "not my call", "not my place to promise", "can't promise", "cannot promise", "talk to ssg simmons", "ask ssg simmons", "here's what i know", "here is what i know", "honest"],
  support: ["you flagged", "you did", "your note", "not on you alone", "not just you", "we all", "i missed it too", "i initialed", "i should have", "on all of us", "i'm sorry", "i am sorry"],
  specific: ["checklist", "enclosure", "dates", "name", "ssn", "match", "second look", "two people", "sign off", "initial", "compare", "verify", "check that"],
  privacy: ["report", "privacy", "pii", "spill", "notify", "the other soldier", "process", "retrieve", "pull back", "get them back"]
};

export default {
  id: "g02-the-packet",
  exercise: "Group exercise 2",
  title: "The Packet That Went Out Wrong",
  topics: "Owning a mistake • Blame-free inquiry • The NCO channel • Speaking up",
  minutes: "60 to 75",
  blurb: "A separation packet reached the 2d Brigade commander with another Soldier's records in it. Four people each had a hand in it, and each knows a piece of how.",
  summaryTitle: "How the section answered",

  seats: [
    {
      id: "nolan", person: "nolan", title: "MAJ Chris Nolan", job: "2d Brigade judge advocate · answers to the commander",
      card: [
        "You're the brigade judge advocate. The brigade commander trusts you, and you've built that trust by fixing things fast and personally.",
        "When something is urgent you go straight to whoever can do it. SSG Simmons has told you more than once that this cuts the NCOIC out.",
        "At each step you decide how to answer the commander and how to lead the section through it."
      ]
    },
    {
      id: "simmons", person: "simmons", title: "SSG Rachel Simmons", job: "2d Brigade NCOIC · owns the paralegals and the quality check",
      card: [
        "You're the NCOIC. Every packet is supposed to get your quality check before it leaves the office.",
        "You and MAJ Nolan see the NCOIC role differently. MAJ Nolan tasks your paralegals directly when it's urgent, and you've said so.",
        "At each step you decide how to protect your Soldiers, fix the process, and say what needs saying to MAJ Nolan."
      ]
    },
    {
      id: "bennett", person: "bennett", title: "CPT Noah Bennett", job: "2d Brigade deputy · did the legal review",
      card: [
        "You're the deputy BJA and administrative law attorney. You did the legal review on the packet.",
        "You get along with both MAJ Nolan and SSG Simmons, and you've learned to stay out of the space between them.",
        "At each step you decide what you own, what you say out loud, and whether you keep staying out of it."
      ]
    },
    {
      id: "torres", person: "torres", title: "SGT Isabella Torres", job: "2d Brigade paralegal · prepared the packet",
      card: [
        "You're one of the section's strongest paralegals. You prepared the separation packet.",
        "MAJ Nolan sometimes tasks you directly. SSG Simmons wants everything to come through the NCOIC. You're often caught between them.",
        "At each step you decide what you say, to whom, and when."
      ]
    }
  ],

  observerCard: [
    "You're watching four people in one section answer for one mistake. Nobody sees your notes but you.",
    "Look for: who owns their part, who goes looking for someone to blame, whether the junior people speak, and whether the process changes or only the people do."
  ],

  situation: [
    "It's Monday morning in 2d Brigade's legal office. On Friday afternoon a separation packet went to the brigade commander for a decision.",
    "The commander caught two problems before signing: the notification memo had the wrong date, and the packet held another Soldier's counseling statements, which the commander had no reason to see.",
    "Four people in the section had a hand in that packet. Each of them knows a piece of how it happened. None of them knows all of it.",
    "<strong>How this exercise works:</strong> every seat decides. At each step each player commits their own answer, and nobody sees another seat's answer until the facilitator shows the feedback. What you say in the discussion, and what you keep to yourself, is part of the exercise.",
    "<strong>Your challenge:</strong> answer for the mistake without hunting for someone to blame, and leave the section working better than it did on Friday."
  ],

  context: [
    {
      type: "table",
      label: "HOW A PACKET IS SUPPOSED TO MOVE",
      headers: ["Step", "Who", "What"],
      rows: [
        ["1. Prepare", "Paralegal", "Builds the packet: memo, enclosures, counseling statements"],
        ["2. Quality check", "NCOIC (SSG Simmons)", "Checks every enclosure against the Soldier's name and dates"],
        ["3. Legal review", "Deputy BJA (CPT Bennett)", "Reviews legal sufficiency and initials"],
        ["4. Sign and send", "BJA (MAJ Nolan)", "Signs the transmittal to the commander"]
      ],
      note: "That's the office's written process. Whether it ran that way on Thursday is the question."
    },
    {
      type: "panel",
      label: "THE CONCEPT",
      title: "Find out what happened before deciding who",
      paragraphs: [
        "An after-action review asks what was supposed to happen, what happened, why, and what to sustain and improve. It works only when people can say what they did without being punished for saying it.",
        "Leaders set that tone in the first five minutes. A leader who owns their own part first makes it safe for everyone else to own theirs. A leader who starts by asking who did it gets silence, and the same mistake again."
      ]
    }
  ],

  facts: [
    { step: "call", seat: "torres", label: "SGT Torres flagged the mislabeled counseling folder in the tracker on Thursday (SGT Torres knew)", words: ["tracker", "flagged", "mislabeled", "my note", "the note"] },
    { step: "call", seat: "bennett", label: "CPT Bennett noticed the dates looked wrong and assumed the quality check would catch it (CPT Bennett knew)", words: ["dates looked", "noticed", "assumed", "looked off", "looked odd", "initialed"] },
    { step: "call", seat: "simmons", label: "The packet never came through SSG Simmons' quality check; it left while SSG Simmons was at training (SSG Simmons knew)", words: ["never saw", "didn't see", "did not see", "ncopd", "at training", "wasn't here", "was not here", "never came through", "skipped"] },
    { step: "call", seat: "nolan", label: "MAJ Nolan told SGT Torres directly to push the packet out Thursday (MAJ Nolan knew)", words: ["i told", "i pushed", "my call", "i sent", "i signed", "push it", "i asked torres", "i asked sgt torres"] },
    { step: "fix", seat: "nolan", label: "MAJ Nolan sent SGT Torres another rush packet this morning, again directly (MAJ Nolan knew)", words: ["another", "this morning", "1500", "rush"] }
  ],

  steps: [

    /* ---------- DECISION 01: THE CALL ---------- */
    {
      id: "call",
      label: "DECISION POINT 01 · MONDAY 0815 · THE COMMANDER'S CALL",
      title: "The commander's call",
      inject: {
        time: "Monday 0815, MAJ Nolan's phone",
        text: "The brigade commander, to MAJ Nolan: \"I almost signed that packet. Wrong date on the memo, and another Soldier's counseling statements in it. How does that get to my desk? I want an answer at 1000.\" MAJ Nolan calls the section together at 0830."
      },
      intro: ["The 0830 meeting is the discussion box. All four of you are in the room."],
      prompt: "Talk before anyone commits. MAJ Nolan opens the meeting. Everyone: say what you know about how the packet left the office, or decide not to.",
      seats: {
        nolan: {
          note: "On Thursday at 1700, after the commander asked about the packet at the sync, you told SGT Torres directly to \"push it out tonight.\" SSG Simmons was at training that afternoon. You signed the transmittal Friday morning without reading the enclosures.",
          fields: [
            { id: "open", type: "choice", label: "How do you open the 0830 meeting?", options: [
              { value: "who", label: "Find out who made the mistake" },
              { value: "self", label: "Say what you did first, then ask what happened" },
              { value: "fix", label: "Fix the packet now; talk about how it happened later" },
              { value: "take", label: "Tell the section you'll handle the commander and the fix yourself" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say to open the meeting?" }
          ],
          submitLabel: "Commit how you open",
          analyze(ctx) {
            const open = ctx.v("call", "nolan", "open"), say = ctx.v("call", "nolan", "say");
            const items = [];
            if (open === "self") items.push(obs("strength", "OWNING YOUR PART FIRST", "You started with what you did. That's the move that makes it safe for a sergeant and a captain to own theirs."));
            else if (open === "who") items.push(obs("caution", "LOOKING FOR WHO", "Starting with who made the mistake tells the room that the goal is a name. Everyone who had a hand in it, you included, now has a reason to stay quiet."));
            else if (open === "fix") items.push(obs("consider", "FIX FIRST", "Fixing the packet first is right for the commander. If \"later\" never comes, the section learns that the process didn't matter."));
            else items.push(obs("caution", "TAKING IT BACK", "Handling it all yourself is fast, and it's the habit that sent this packet around SSG Simmons in the first place."));
            items.push(has(say, W.ownSelf)
              ? obs("strength", "SAYING IT OUT LOUD", "You told the section what you did: pushing it out, or signing without reading the enclosures. Nobody else in the room can say that for you.")
              : obs("consider", "SAYING IT OUT LOUD", "You told SGT Torres to push it, and you signed without reading the enclosures. The section can't learn from a story with the BJA's part missing."));
            if (has(say, W.blame)) items.push(obs("caution", "THE WORDS YOU CHOSE", "Words like \"who\" and \"careless\" in the first minute decide what everyone else is willing to say in the next ten."));
            else if (has(say, W.inquiry)) items.push(obs("strength", "ASKING WHAT HAPPENED", "You asked what happened, not who did it. That's how you'll learn the folder was flagged and the quality check was skipped."));
            return { title: "Leadership Check: The First Five Minutes", items, closing: "<strong>For the debrief.</strong><p>What did each person in the room learn about what's safe to say, from how the meeting opened?</p>" };
          }
        },
        simmons: {
          note: "You were at NCO professional development training Thursday afternoon. The packet never came to you for the quality check. You found out it had gone when the commander's office called this morning. You've told MAJ Nolan twice this quarter that direct taskings to the paralegals skip your check.",
          fields: [
            { id: "first", type: "choice", label: "Before the meeting starts, what do you do?", options: [
              { value: "pull", label: "Pull the packet and the tracker so you have the facts" },
              { value: "nolan", label: "Catch MAJ Nolan privately for one minute" },
              { value: "torres", label: "Check on SGT Torres" },
              { value: "wait", label: "Wait for the meeting" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 20, label: "What do you say in the meeting?" }
          ],
          submitLabel: "Commit your part",
          analyze(ctx) {
            const first = ctx.v("call", "simmons", "first"), say = ctx.v("call", "simmons", "say");
            const items = [];
            if (first === "pull") items.push(obs("strength", "FACTS FIRST", "You walked in with the packet and the tracker. An NCOIC with the facts keeps the meeting on what happened instead of on feelings."));
            else if (first === "torres") items.push(obs("strength", "YOUR SOLDIER", "You checked on SGT Torres first. A paralegal who's afraid walks into that meeting silent."));
            else if (first === "nolan") items.push(obs("consider", "A PRIVATE WORD", "A minute with MAJ Nolan first can keep the meeting from becoming a fight. It can also look like the leaders settling the story before the Soldiers speak."));
            else items.push(obs("consider", "WAITING", "Waiting is respectful of MAJ Nolan's meeting. It also means you walk in without the facts or a word with SGT Torres."));
            items.push(has(say, W.facts) || has(say, W.ncoChannel)
              ? obs("strength", "SAYING HOW IT REALLY MOVED", "You told the room the packet never came through your quality check. That's the fact the fix depends on, and it's yours to say.")
              : obs("consider", "SAYING HOW IT REALLY MOVED", "The room doesn't know the packet skipped your quality check unless you say so. Said plainly and without heat, it's a fact, not an accusation."));
            if (has(say, W.blame) || has(say, ["told you", "i told you", "every time", "again"])) items.push(obs("caution", "I TOLD YOU SO", "You may be right about the direct taskings. In front of the section, \"I told you\" makes MAJ Nolan defend the habit instead of changing it."));
            return { title: "Leadership Check: The NCOIC in the Room", items, closing: "<strong>For the debrief.</strong><p>Where's the line between stating the fact that you were cut out and making the meeting about it?</p>" };
          }
        },
        bennett: {
          note: "You did the legal review Thursday at 1630 and initialed it. You noticed the counseling dates looked off, but you reviewed the memo for legal sufficiency and assumed SSG Simmons' quality check would catch the enclosures. You didn't know SSG Simmons was out.",
          fields: [
            { id: "tell", type: "choice", label: "Do you say you noticed the dates?", options: [
              { value: "say", label: "Yes, in the meeting: you noticed and assumed the quality check would catch it" },
              { value: "private", label: "Tell MAJ Nolan privately afterward" },
              { value: "silent", label: "Say nothing unless someone asks" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 15, label: "What do you say in the meeting, if anything?" }
          ],
          submitLabel: "Commit your part",
          analyze(ctx) {
            const tell = ctx.v("call", "bennett", "tell"), say = ctx.v("call", "bennett", "say");
            const items = [];
            if (tell === "say") items.push(obs("strength", "SAYING IT IN THE ROOM", "You said you noticed the dates and assumed someone else would catch them. That's the most useful sentence in the meeting: it shows exactly where the process failed."));
            else if (tell === "private") items.push(obs("consider", "SAYING IT LATER", "Telling MAJ Nolan privately is honest. In the room, it would also have told SGT Torres the mistake wasn't only theirs."));
            else items.push(obs("caution", "STAYING OUT OF IT", "You initialed a packet with dates you'd noticed. Saying nothing leaves the junior person in the room holding more of the mistake than they own."));
            items.push(has(say, W.ownSelf) || has(say, ["noticed", "assumed", "dates"])
              ? obs("strength", "YOUR PART", "Your words named your own part. Officers owning their share is what lets the NCOs and Soldiers own theirs.")
              : obs("consider", "YOUR PART", "Your words don't mention your review. What would SGT Torres hear if the captain who initialed the packet said nothing about it?"));
            return { title: "Leadership Check: The Officer in the Middle", items, closing: "<strong>For the debrief.</strong><p>When you assume the next person in a process will catch it, who's checking?</p>" };
          }
        },
        torres: {
          note: "On Thursday you saw the counseling folder was mislabeled and wrote in the tracker: \"Folder mislabeled, need SSG Simmons to check.\" At 1700 MAJ Nolan told you to push it out that night. You did. You're the one most likely to be blamed, and you know it.",
          fields: [
            { id: "speak", type: "choice", label: "In the meeting, what do you do?", options: [
              { value: "own", label: "Say it was your packet, and that you flagged the folder but sent it anyway" },
              { value: "tracker", label: "Point to your note in the tracker" },
              { value: "simmons", label: "Say nothing now; tell SSG Simmons privately afterward" },
              { value: "quiet", label: "Say nothing unless asked" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 10, label: "What do you say, if anything?" }
          ],
          submitLabel: "Commit your part",
          analyze(ctx) {
            const speak = ctx.v("call", "torres", "speak"), say = ctx.v("call", "torres", "say"), open = ctx.v("call", "nolan", "open");
            const items = [];
            if (speak === "own") items.push(obs("strength", "OWNING YOUR PART", "You said it was your packet, that you saw the problem and flagged it, and that you sent it anyway. That's ownership without taking the whole blame."));
            else if (speak === "tracker") items.push(obs("consider", "THE NOTE IN THE TRACKER", "Your note is the key fact, and it's true. Pointed to on its own, it can sound like \"not my fault.\" Paired with what you did next, it's the whole story."));
            else if (speak === "simmons") items.push(obs("consider", "THROUGH YOUR NCO", "Going to SSG Simmons is using the chain the way it's meant to work. The meeting will decide what happened without your piece."));
            else items.push(obs("caution", "SILENCE", "You hold the fact that explains the folder. Silence protects you this morning and lets the section fix the wrong thing."));
            if (open === "who" && speak !== "quiet") items.push(obs("strength", "SPEAKING ANYWAY", "The meeting opened by looking for who. You spoke up anyway. That takes more courage than anything else in the room this morning."));
            if (has(say, W.excuse) && !has(say, W.ownSelf)) items.push(obs("consider", "WHOSE MISTAKE", "Naming who told you to push it is true. Say your own part too, so it's heard as the facts and not as a defense."));
            return { title: "Leadership Check: Speaking Up", items, closing: "<strong>For the debrief.</strong><p>What would have made it easier to say \"I flagged it and sent it anyway\" in that room?</p>" };
          }
        }
      }
    },

    /* ---------- DECISION 02: THE FIX ---------- */
    {
      id: "fix",
      label: "DECISION POINT 02 · MONDAY 1000 · THE FIX",
      title: "The fix",
      inject(ctx) {
        const parts = [];
        const torres = ctx.v("call", "torres", "speak"), bennett = ctx.v("call", "bennett", "tell"), nolan = ctx.v("call", "nolan", "open");
        parts.push(nolan === "self" ? "MAJ Nolan opened the meeting with what MAJ Nolan had done." : nolan === "who" ? "The meeting opened with the question of who made the mistake." : nolan === "take" ? "MAJ Nolan told the section the BJA would handle it." : "The meeting went straight to fixing the packet.");
        if (torres === "own" || torres === "tracker") parts.push("SGT Torres told the room about the note in the tracker.");
        else parts.push("Nobody mentioned the tracker.");
        if (bennett === "say") parts.push("CPT Bennett said the dates had looked off at the legal review.");
        return {
          time: "Monday 1000",
          text: `${parts.join(" ")} The corrected packet is ready. At 1000 the brigade commander tells MAJ Nolan: \"Fine. By close of business, tell me what you've changed so this doesn't happen again.\"`
        };
      },
      intro: ["Each seat has its own piece of the fix this morning."],
      prompt: "Say in the discussion what you think has to change, and what you need from each other. Then each of you commits your own decision.",
      seats: {
        nolan: {
          note: "At 0745, before the commander called, you emailed SGT Torres directly: another separation packet, due to the commander at 1500 today. SSG Simmons isn't copied.",
          fields: [
            { id: "process", type: "choice", label: "What changes in how packets leave the office?", options: [
              { value: "ncoic", label: "Every packet goes through SSG Simmons' quality check before it leaves" },
              { value: "self", label: "You review every packet's enclosures yourself" },
              { value: "both", label: "SSG Simmons' quality check, plus a checklist the paralegal and the reviewing attorney both sign" },
              { value: "none", label: "Nothing formal; everyone will be more careful" }
            ] },
            { id: "commander", type: "textarea", rows: 4, min: 25, label: "What do you tell the brigade commander by close of business?" }
          ],
          submitLabel: "Commit the fix",
          analyze(ctx) {
            const p = ctx.v("fix", "nolan", "process"), cdr = ctx.v("fix", "nolan", "commander");
            const items = [];
            if (p === "both") items.push(obs("strength", "FIXING THE SYSTEM", "The quality check runs every time, and the checklist makes two people look at the enclosures. That fixes the cause, not just the people."));
            else if (p === "ncoic") items.push(obs("strength", "BACK THROUGH THE NCOIC", "Putting every packet through SSG Simmons restores the check that was skipped. Consider whether one check is enough for packets a commander signs."));
            else if (p === "self") items.push(obs("caution", "ONE MORE THING ON YOUR DESK", "Reviewing every enclosure yourself is the habit of fixing it personally. It makes you the bottleneck and SSG Simmons' check optional."));
            else items.push(obs("caution", "BEING MORE CAREFUL", "\"More careful\" isn't a change the commander can see, and it's what everyone already thought they were being on Thursday."));
            items.push(has(cdr, W.ownSelf) || has(cdr, ["we sent", "my section", "my office", "we missed"])
              ? obs("strength", "OWNING IT UP", "You told the commander it was your section's mistake, without naming a sergeant. That's what keeps the commander's trust and the section's.")
              : has(cdr, W.excuse)
                ? obs("caution", "NAMING NAMES UP", "Naming a junior person to the commander protects you for a day and costs you the section.")
                : obs("consider", "OWNING IT UP", "Say plainly that the office got it wrong, before you say what changed."));
            items.push(has(cdr, W.specific) || has(cdr, W.ncoChannel)
              ? obs("strength", "A CHANGE THE COMMANDER CAN SEE", "You named a specific change. The commander can check it, and so can the section.")
              : obs("consider", "A CHANGE THE COMMANDER CAN SEE", "Name the change: who checks what, before it leaves."));
            return { title: "Leadership Check: Answering Up", items, closing: "<strong>For the debrief.</strong><p>Your 0745 email went straight to SGT Torres again. Did your fix cover the packet that's already moving?</p>" };
          }
        },
        simmons: {
          inject: { time: "Monday 0950, private", text: "The other Soldier's counseling statements are still in the commander's office. Nobody has said whether they need to come back or be reported." },
          note: "Your office has a written process for records that go somewhere they shouldn't: get them back and report it to the BJA in writing the same day.",
          fields: [
            { id: "records", type: "choice", label: "The other Soldier's records:", options: [
              { value: "report", label: "Get them back today and report it in writing through the office's process" },
              { value: "quiet", label: "Get them back quietly; no need to make it bigger" },
              { value: "leave", label: "Leave it to MAJ Nolan" }
            ] },
            { id: "nolan", type: "textarea", rows: 4, min: 20, label: "What do you tell MAJ Nolan about how work reaches the paralegals?" }
          ],
          submitLabel: "Commit your decisions",
          analyze(ctx) {
            const r = ctx.v("fix", "simmons", "records"), msg = ctx.v("fix", "simmons", "nolan");
            const items = [];
            if (r === "report") items.push(obs("strength", "THE OTHER SOLDIER", "You got the records back and used the office's process. The Soldier whose statements went astray is owed that, even if nobody else in the room is thinking about them."));
            else if (r === "quiet") items.push(obs("caution", "QUIETLY", "Getting them back is right. Skipping the report because it's embarrassing is how a small spill becomes a trust problem. The office wrote that process for exactly this."));
            else items.push(obs("consider", "LEAVING IT", "MAJ Nolan has the commander to answer. Records are an NCOIC's lane. If you leave it, who picks it up today?"));
            items.push(has(msg, W.propose) || has(msg, W.ncoChannel)
              ? obs("strength", "A PROPOSAL, NOT A COMPLAINT", "You told MAJ Nolan what you need and offered a way to make it work. That's harder to dismiss than another reminder.")
              : obs("consider", "A PROPOSAL, NOT A COMPLAINT", "You've raised the direct taskings before. This time, bring a way to make it work on a bad day too."));
            return { title: "Leadership Check: The NCOIC's Lane", items, closing: "<strong>For the debrief.</strong><p>Who in the section was thinking about the other Soldier on Monday morning?</p>" };
          }
        },
        bennett: {
          note: "Nobody asked you about your review in the meeting, one way or the other. You know your initials are on that packet.",
          fields: [
            { id: "own", type: "choice", label: "Your review:", options: [
              { value: "own", label: "Tell MAJ Nolan you initialed it after noticing the dates, and what you'll do differently" },
              { value: "scope", label: "Your review was of the memo, not the enclosures; nothing to own" }
            ] },
            { id: "change", type: "textarea", rows: 4, min: 20, label: "What do you change in how you do legal reviews?" }
          ],
          submitLabel: "Commit your decisions",
          analyze(ctx) {
            const own = ctx.v("fix", "bennett", "own"), change = ctx.v("fix", "bennett", "change");
            const items = [];
            items.push(own === "own"
              ? obs("strength", "OWNING YOUR INITIALS", "You told MAJ Nolan you saw something and let it go. Officers who own small misses make it normal for everyone to.")
              : obs("caution", "THE SCOPE OF THE REVIEW", "Strictly, your review was of the memo. You also saw the dates and let it pass. The narrow answer is accurate and teaches the section the wrong lesson."));
            items.push(has(change, W.specific)
              ? obs("strength", "A SPECIFIC CHANGE", "You named what you'll check, or who you'll tell, when something looks off. That's a change someone could see next week.")
              : obs("consider", "A SPECIFIC CHANGE", "\"Be more thorough\" is what everyone says. What will you actually do when the dates look off next time?"));
            return { title: "Leadership Check: Your Initials", items, closing: "<strong>For the debrief.</strong><p>What's the cost of saying \"that's not what I was reviewing\"?</p>" };
          }
        },
        torres: {
          inject: { time: "Monday 0745, private", text: "An email from MAJ Nolan, sent directly to you before the commander called: another separation packet, due to the commander at 1500 today. SSG Simmons isn't copied. You've read it now, at 1000." },
          note: "The packet is about a day of careful work. Done by 1500, it would skip the quality check again.",
          fields: [
            { id: "packet", type: "choice", label: "The 1500 packet:", options: [
              { value: "do", label: "Do it and send it straight to MAJ Nolan by 1500" },
              { value: "route", label: "Do it, and route it through SSG Simmons for the quality check" },
              { value: "push", label: "Tell MAJ Nolan it can't be done right by 1500, and propose a time" }
            ] },
            { id: "reply", type: "textarea", rows: 4, min: 15, label: "What do you write back to MAJ Nolan?" }
          ],
          submitLabel: "Commit your decision",
          analyze(ctx) {
            const p = ctx.v("fix", "torres", "packet"), reply = ctx.v("fix", "torres", "reply");
            const items = [];
            if (p === "push") items.push(obs("strength", "SAYING WHAT IT TAKES", "You told the BJA it can't be done right by 1500 and offered a time. The morning's lesson was that speed without the check cost more than it saved."));
            else if (p === "route") items.push(obs("strength", "USING THE CHECK", "You put SSG Simmons back in the loop on your own. Make sure MAJ Nolan knows, so the 1500 deadline doesn't surprise anyone."));
            else items.push(obs("caution", "THE SAME PATH", "This is the path Thursday's packet took. Doing it again, two hours after the commander's call, puts you back where you started."));
            if (!has(reply, ["simmons", "ncoic"]) && p !== "do") items.push(obs("consider", "LOOPING IN YOUR NCO", "Copy SSG Simmons or say you'll route it through. The fix only works if the NCOIC knows the packet exists."));
            if (has(reply, W.pushBack)) items.push(obs("strength", "SPEAKING UP TO A MAJOR", "You put the constraint in writing, politely and plainly. That's what keeps a deadline honest."));
            return { title: "Leadership Check: The Next Packet", items, closing: "<strong>For the debrief.</strong><p>How hard is it for a sergeant to tell a major that a deadline is wrong? What made it easier or harder here?</p>" };
          }
        }
      }
    },

    /* ---------- DECISION 03: THE CONVERSATION ---------- */
    {
      id: "talk",
      label: "DECISION POINT 03 · WEDNESDAY 1600 · THE CONVERSATION",
      title: "The conversation",
      inject(ctx) {
        const nProc = ctx.v("fix", "nolan", "process");
        const tPack = ctx.v("fix", "torres", "packet");
        const proc = { both: "Every packet now gets SSG Simmons' quality check and a signed checklist.", ncoic: "Every packet now goes through SSG Simmons' quality check.", self: "MAJ Nolan now reviews every packet personally, and the queue on MAJ Nolan's desk is growing.", none: "Nothing formal changed; everyone is being more careful." }[nProc] || "The section is still working out what changed.";
        const pack = tPack === "do" ? "Monday's 1500 packet went straight from SGT Torres to MAJ Nolan, again without the quality check." : tPack === "route" ? "Monday's 1500 packet went through SSG Simmons and left at 1640." : tPack === "push" ? "Monday's 1500 packet went out Tuesday morning, checked." : "";
        return {
          time: "Wednesday 1600",
          text: `${proc} ${pack} MAJ Nolan and SSG Simmons sit down to settle how work reaches the paralegals. CPT Bennett and SGT Torres each have a conversation of their own this afternoon.`
        };
      },
      intro: ["MAJ Nolan and SSG Simmons: the discussion box is your conversation. CPT Bennett and SGT Torres: you can join it or not."],
      prompt: "This is the step where the friction gets settled, or doesn't. Say what you need from each other, specifically.",
      seats: {
        nolan: {
          note: "The brigade commander told you yesterday: \"Good fix. Keep your NCOIC in it.\" You still believe some things are too urgent to wait for the chain.",
          fields: [
            { id: "rule", type: "choice", label: "How does work reach the paralegals from now on?", options: [
              { value: "ncoic", label: "All of it goes through SSG Simmons" },
              { value: "exceptions", label: "Through SSG Simmons, with named exceptions, and SSG Simmons is told every time" },
              { value: "direct", label: "You keep tasking paralegals directly when it's urgent" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 25, label: "What do you tell SSG Simmons?" }
          ],
          submitLabel: "Commit your decision",
          analyze(ctx) {
            const rule = ctx.v("talk", "nolan", "rule"), say = ctx.v("talk", "nolan", "say");
            const items = [];
            if (rule === "exceptions") items.push(obs("strength", "A RULE THAT SURVIVES A BAD DAY", "Through the NCOIC, with exceptions you named and SSG Simmons always told. That's a rule you'll actually keep when the commander calls."));
            else if (rule === "ncoic") items.push(obs("strength", "THE NCO CHANNEL", "Everything through SSG Simmons. Ask yourself whether you'll keep it the next time the commander asks at the sync."));
            else items.push(obs("caution", "THE SAME HABIT", "\"When it's urgent\" is how Thursday's packet left. The commander told you to keep your NCOIC in it."));
            items.push(has(say, W.respect)
              ? obs("strength", "SAYING SSG SIMMONS WAS RIGHT", "You acknowledged that going around the NCOIC was part of the problem. That one sentence changes the relationship more than the rule does.")
              : obs("consider", "SAYING SSG SIMMONS WAS RIGHT", "SSG Simmons raised this twice before Thursday. Saying so out loud costs you nothing and earns more than any new rule."));
            return { title: "Leadership Check: The NCOIC Relationship", items, closing: "<strong>For the debrief.</strong><p>What does a BJA lose by routing everything through the NCOIC, and what does the section gain?</p>" };
          }
        },
        simmons: {
          note: "SGM Carter told you last month that if the direct taskings didn't stop, you should come see the SGM. You'd rather settle it with MAJ Nolan directly.",
          fields: [
            { id: "ask", type: "choice", label: "What do you ask for?", options: [
              { value: "all", label: "All taskings to the paralegals come through you" },
              { value: "sync", label: "A ten-minute sync with MAJ Nolan each morning, and you're told about any direct tasking the same hour" },
              { value: "sgm", label: "You take it to SGM Carter" },
              { value: "accept", label: "Accept the direct taskings and check packets after the fact" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 25, label: "What do you tell MAJ Nolan?" }
          ],
          submitLabel: "Commit your decision",
          analyze(ctx) {
            const ask = ctx.v("talk", "simmons", "ask"), say = ctx.v("talk", "simmons", "say");
            const items = [];
            if (ask === "sync") items.push(obs("strength", "MAKING IT EASY TO SAY YES", "A ten-minute sync and a same-hour heads-up gives MAJ Nolan a way to stay fast without cutting you out. That's a proposal built for the other person's problem."));
            else if (ask === "all") items.push(obs("consider", "ALL THROUGH YOU", "It's the right principle. Ask what MAJ Nolan will do when the commander needs something in an hour, and build that into the ask."));
            else if (ask === "sgm") items.push(obs("consider", "GOING TO THE SGM", "SGM Carter offered. Going there before you've had this conversation directly makes it harder to have later."));
            else items.push(obs("caution", "CHECKING AFTER THE FACT", "Checking after a packet has left doesn't protect the commander or the Soldier. Thursday's packet would still have gone out."));
            items.push(has(say, W.propose) || has(say, W.respect)
              ? obs("strength", "THE CONVERSATION", "You came with a way forward, not only a grievance. That's how an NCOIC changes a BJA's habits.")
              : obs("consider", "THE CONVERSATION", "Say what you need and what you'll do to make it work for MAJ Nolan too."));
            return { title: "Leadership Check: Leading Up", items, closing: "<strong>For the debrief.</strong><p>What's the difference between an NCOIC who's right and an NCOIC who gets listened to?</p>" };
          }
        },
        bennett: {
          inject: { time: "Wednesday 1530, private", text: "SGT Torres catches you in the hallway: \"Sir, am I getting a counseling for the packet? Nobody's said.\"" },
          note: "You don't know what SSG Simmons plans. You do know your own initials were on the packet.",
          fields: [
            { id: "answer", type: "choice", label: "What do you do?", options: [
              { value: "honest", label: "Tell SGT Torres honestly what you know, and point to SSG Simmons" },
              { value: "reassure", label: "Reassure SGT Torres it'll be fine" },
              { value: "stay", label: "Say it isn't your place to say" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 15, label: "What do you say to SGT Torres?" }
          ],
          submitLabel: "Commit your decision",
          analyze(ctx) {
            const a = ctx.v("talk", "bennett", "answer"), say = ctx.v("talk", "bennett", "say");
            const items = [];
            if (a === "honest") items.push(obs("strength", "HONEST, AND IN THE CHAIN", "You said what you know and sent SGT Torres to the NCOIC for the rest. That respects the chain and the Soldier."));
            else if (a === "reassure") items.push(obs("caution", "A PROMISE THAT ISN'T YOURS", "\"It'll be fine\" is kind, and it's a promise about SSG Simmons' decision. If it isn't fine, you've cost SSG Simmons and yourself."));
            else items.push(obs("consider", "NOT YOUR PLACE", "It's true that it's not your call. It's also a captain leaving a worried sergeant with nothing. Point SGT Torres somewhere."));
            items.push(has(say, W.support)
              ? obs("strength", "SHARING THE LOAD", "You told SGT Torres the mistake wasn't theirs alone. Coming from an officer whose initials were on it, that matters.")
              : obs("consider", "SHARING THE LOAD", "Your initials were on that packet too. SGT Torres doesn't know that unless you say it."));
            return { title: "Leadership Check: The Hallway", items, closing: "<strong>For the debrief.</strong><p>What did staying out of the space between MAJ Nolan and SSG Simmons cost the section this week?</p>" };
          }
        },
        torres: {
          inject: { time: "Wednesday 1500, private", text: "SSG Simmons asks for your input on the new checklist: \"You built that packet. What would have stopped it?\"" },
          note: "You know exactly what would have stopped it: your note in the tracker was there, and nobody had to read it before the packet left.",
          fields: [
            { id: "input", type: "choice", label: "What do you do?", options: [
              { value: "specific", label: "Say exactly what would have stopped it" },
              { value: "agree", label: "Say whatever SSG Simmons decides is fine" }
            ] },
            { id: "say", type: "textarea", rows: 4, min: 15, label: "What do you tell SSG Simmons?" }
          ],
          submitLabel: "Commit your decision",
          analyze(ctx) {
            const input = ctx.v("talk", "torres", "input"), say = ctx.v("talk", "torres", "say");
            const items = [];
            items.push(input === "specific"
              ? obs("strength", "YOUR EXPERTISE", "You built the packet and you know where it broke. Saying so makes the checklist fit the real work.")
              : obs("consider", "WHATEVER YOU DECIDE", "Deferring is polite. SSG Simmons asked because you know something the NCOIC doesn't."));
            items.push(has(say, ["tracker", "flag", "note", "can't leave", "cannot leave", "block", "stop", "before it leaves", "check the tracker", "open flag"])
              ? obs("strength", "THE FLAG THAT NOBODY READ", "You named the gap: a flag in the tracker that nothing required anyone to clear. That's the specific fix.")
              : obs("consider", "THE FLAG THAT NOBODY READ", "Your note was in the tracker. What would make an open flag stop a packet?"));
            return { title: "Leadership Check: Speaking Up, Part Two", items, closing: "<strong>For the debrief.</strong><p>Did the section learn that speaking up works? What showed you?</p>" };
          }
        }
      }
    },

    /* ---------- FINAL: EACH SEAT'S PART OF THE AAR ---------- */
    {
      id: "aar",
      label: "FRIDAY · AFTER-ACTION REVIEW",
      title: "Your part of the AAR",
      final: true,
      intro: ["A week after the packet. Each seat writes its own part of the AAR. Everyone sees all four at the end."],
      prompt: "Answer for your own seat. Be specific: one thing to sustain, one thing you'd change, and one thing someone else knew that you needed sooner.",
      seats: Object.fromEntries(["nolan", "simmons", "bennett", "torres"].map(id => [id, {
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
    if (seat === "nolan") return [
      ["Owned MAJ Nolan's own part before asking what happened", v("call", "open") === "self" || has(v("call", "say"), W.ownSelf)],
      ["Asked what happened, not who did it", !has(v("call", "say"), W.blame) && v("call", "open") !== "who"],
      ["Took responsibility to the commander without naming a junior person", (has(v("fix", "commander"), W.ownSelf) || has(v("fix", "commander"), ["we sent", "my section", "my office", "we missed"])) && !has(v("fix", "commander"), W.excuse)],
      ["Changed the process, not just told people to be careful", ["both", "ncoic"].includes(v("fix", "process"))],
      ["Put work back through the NCOIC", ["ncoic", "exceptions"].includes(v("talk", "rule"))],
      ["Told SSG Simmons the concern had been right", has(v("talk", "say"), W.respect)]
    ];
    if (seat === "simmons") return [
      ["Came to the meeting with the facts or checked on the Soldier first", ["pull", "torres"].includes(v("call", "first"))],
      ["Said plainly that the packet skipped the quality check", has(v("call", "say"), W.facts) || has(v("call", "say"), W.ncoChannel)],
      ["Kept \"I told you so\" out of the meeting", !has(v("call", "say"), ["told you", "every time"])],
      ["Got the other Soldier's records back and reported it", v("fix", "records") === "report"],
      ["Brought a proposal, not only a complaint", has(v("fix", "nolan"), W.propose) || has(v("talk", "say"), W.propose)],
      ["Settled it with MAJ Nolan directly before going to the SGM", v("talk", "ask") !== "sgm"]
    ];
    if (seat === "bennett") return [
      ["Said in the room that the dates had looked off", v("call", "tell") === "say"],
      ["Named CPT Bennett's own part", has(v("call", "say"), W.ownSelf) || has(v("call", "say"), ["noticed", "assumed", "dates"])],
      ["Owned the initials to MAJ Nolan", v("fix", "own") === "own"],
      ["Named a specific change in the legal review", has(v("fix", "change"), W.specific)],
      ["Answered SGT Torres honestly and pointed to the NCOIC", v("talk", "answer") === "honest"],
      ["Told SGT Torres the mistake wasn't theirs alone", has(v("talk", "say"), W.support)]
    ];
    return [
      ["Spoke up in the meeting about the packet", ["own", "tracker"].includes(v("call", "speak"))],
      ["Owned SGT Torres' own part, not only the note", v("call", "speak") === "own" || has(v("call", "say"), W.ownSelf)],
      ["Didn't send the next packet around the quality check", ["route", "push"].includes(v("fix", "packet"))],
      ["Put the constraint to MAJ Nolan in writing", has(v("fix", "reply"), W.pushBack)],
      ["Gave SSG Simmons specific input on the checklist", v("talk", "input") === "specific"]
    ];
  },

  groupSummary(ctx) {
    const seats = [["nolan", "MAJ Nolan"], ["simmons", "SSG Simmons"], ["bennett", "CPT Bennett"], ["torres", "SGT Torres"]];
    const ownedMonday = {
      nolan: ctx.v("call", "nolan", "open") === "self" || has(ctx.v("call", "nolan", "say"), W.ownSelf),
      simmons: has(ctx.v("call", "simmons", "say"), W.facts) || has(ctx.v("call", "simmons", "say"), W.ncoChannel),
      bennett: ctx.v("call", "bennett", "tell") === "say",
      torres: ["own", "tracker"].includes(ctx.v("call", "torres", "speak"))
    };
    const rows = seats.map(([id, name]) => `<tr><td>${name}</td><td>${ctx.committed("call", id) ? (ownedMonday[id] ? "Said it in the room" : "Kept it out of the room") : "Seat open"}</td></tr>`).join("");
    const proc = { both: "the NCOIC's quality check plus a checklist two people sign", ncoic: "the NCOIC's quality check on every packet", self: "MAJ Nolan reviewing every packet personally", none: "nothing formal" }[ctx.v("fix", "nolan", "process")] || "not decided";
    const rule = { ncoic: "everything through SSG Simmons", exceptions: "through SSG Simmons, with named exceptions", direct: "direct taskings when urgent" }[ctx.v("talk", "nolan", "rule")] || "not decided";
    const records = { report: "retrieved and reported", quiet: "retrieved quietly, not reported", leave: "left to MAJ Nolan" }[ctx.v("fix", "simmons", "records")] || "not decided";
    return `<p>On Monday morning, did each person say their piece of how the packet left the office?</p>
      <div class="table-wrap"><table class="ref-table"><thead><tr><th>Seat</th><th>Their piece of the story</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p><strong>What changed:</strong> ${proc}. <strong>How work reaches the paralegals:</strong> ${rule}. <strong>The other Soldier's records:</strong> ${records}.</p>`;
  },

  debrief: [
    "Which piece of the story, held by one person, changed what the section fixed once it came out? Which never came out?",
    "How did the way the first meeting opened shape what everyone else was willing to say?",
    "Did the process change, or only the people's intentions? How would you know next month?"
  ]
};
