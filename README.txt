Leadership Decision Lab — World Hub v14 (reading library added)

HOW TO OPEN
Unzip the folder and keep its folders together (css, js, scenarios, portraits,
img, fonts). Open index.html in Chrome. No server or internet connection needed.
All 40 portraits are already in the portraits folder, so there's nothing to copy.
The solo Lab works exactly as before. Only the group session needs the Lab to be
online (see below).

NEW IN v14
- Reading library. Every exercise's debrief, solo and group, now ends with two
  free readings from the leadership library, Army-site readings first. A new
  page, library.html (the "Reading library" button on the home page), lists all
  54 readings three ways: by exercise, by course lesson and by topic.
- Readings on Army sites (Army University Press, The Army Lawyer, Army War
  College Press, Army.mil, DTIC) are marked "Army site". Outside sites may be
  blocked on the Army network. Every link was checked on 22 Dec 2026.
- The list lives in js/readings-data.js, built from the library's Markdown list
  by dev/build-readings.mjs. To change readings, edit the list and run:
    node dev/build-readings.mjs readings-for-lab.md dev/readings-verified-urls.txt
  Only links listed in dev/readings-verified-urls.txt are kept, so add a new
  link there after you've opened it.
- Everything here is static, so it also works from the unzipped folder and on
  a static host.

NEW IN v13
- Group exercise 3, What Kim Saw: every seat decides. SFC Wallace corrects a
  real mistake (a docket notice with the wrong arraignment date) loudly, in
  front of the Military Justice section, and PFC Lane walks out. Four seats:
  MAJ Ellis (heard it through an open door, and had removed SFC Wallace's
  review of docket notices), SFC Wallace (had just taken an angry call from
  the judge's clerk), CPT Kim (heard from PFC Lane in the stairwell about
  asking to move sections) and SGM Carter (gave SFC Wallace a second chance
  and a warning). Three decision points: the hour after the bullpen, Friday's
  counseling and conversations, and the next mistake two weeks later.
  Topics: holding the standard, correcting without crushing, speaking up as
  a peer and following through. It draws on the orientation's "Wallace's
  development" storyline. PFC Lane is added for this exercise; there is no
  facilitator guide for it yet.
- New files: netlify/lib/scenarios/g03-what-kim-saw.mjs and
  dev/simulate-kim.mjs.

NEW IN v12
- Group exercise 2, The Packet That Went Out Wrong: every seat decides. A
  separation packet reached the 2d Brigade commander with the wrong date and
  another Soldier's counseling statements. Four seats: MAJ Nolan (the BJA,
  who sent it around the NCOIC), SSG Simmons (the NCOIC whose quality check
  was skipped), CPT Bennett (initialed the legal review after noticing the
  dates) and SGT Torres (prepared it and flagged the folder in the tracker).
  Three decision points: the commander's call and the 0830 meeting, the fix
  and a second rush packet, and the NCOIC conversation. Topics: owning a
  mistake, blame-free inquiry, the NCO channel and speaking up. It draws on
  the orientation's "2d Brigade friction" storyline; there is no facilitator
  guide for it yet.
- New files: netlify/lib/scenarios/g02-the-packet.mjs and
  dev/simulate-packet.mjs.

NEW IN v11
- Group exercise 1, The Surge: every seat decides. 2d Brigade deploys in
  twelve days and the CG wants its legal readiness station run and its
  pending UCMJ actions and separations closed first. Four seats: LTC Bell
  (leads the surge), MAJ Whitaker (1st Brigade, the team that always says
  yes), MAJ Nolan (2d Brigade, deploying, fixes things alone) and MAJ Chen
  (3d Brigade, new, with a tired team). At each of three decision points
  every seat commits its own answer; nobody sees another seat's answer
  until the facilitator shows them. Each player gets their own feedback and,
  at the end, their own scorecard ("what an observer would look for"); the
  facilitator sees all four. The group AAR shows who carried the surge,
  which private facts came out in time, and every seat's own AAR answers.
  The story draws on four orientation storylines: headquarters and brigades,
  1st Brigade's success problem, 2d Brigade friction and 3d Brigade trust.
  There is no facilitator guide for it yet.
- The Surge's story, private notes and feedback rules live on the server
  (netlify/lib/scenarios/g01-the-surge.mjs), not in the page, so a player
  can't read another seat's notes or the scoring rules from the page code.
  Edit that file to change the story or the keywords; it works like the
  solo scenario files.
- The facilitator now picks the exercise when starting a session: The Surge
  or Who Owns It. Who Owns It works as before.
- New files: js/group-ensemble.js, netlify/lib/ensemble.mjs,
  netlify/lib/ensemble-kit.mjs, netlify/lib/scenarios/g01-the-surge.mjs and
  dev/simulate-surge.mjs (a 4-seat test of the server).

WHAT WAS NEW IN v10
- Group session (pilot, Exercise 7 only): several people on different
  computers play Who Owns It together. One person is the facilitator; up to
  four players take the seats of MAJ Ellis, CPT Reed, CPT Martinez and CPT Kim,
  and anyone else can watch as an observer. Each seat gets private notes only
  that player sees. The team talks, the Ellis player commits each decision
  for the group, the facilitator shows the feedback when ready, and the
  session ends with the exercise's AAR plus "How the group worked": who spoke
  at each decision and which private facts came out before Ellis decided.
  See GROUP-SESSION-GUIDE.txt for how a session runs.
- Open it from the "Group session" button on the welcome page, or group.html.
- It needs the Lab to be on a web address with its small room server
  (Netlify Functions and Netlify Blobs). Opened from a file on your computer,
  the group page says so and the solo Lab still works.
- Plain web pages only: screens check for news every 3 seconds. No installs,
  no CAC, no accounts. A player gives only a seat and, if they want, a
  display name. Rooms close themselves after 12 hours; "Close the room"
  erases a room's messages and answers right away.
- New files: group.html, js/group.js, css/group.css,
  scenarios/group07-who-owns-it.js (the seats, private notes and hidden
  facts), netlify/functions/room.mjs and netlify/lib/room-core.mjs (the room
  server), netlify.toml, package.json, 404.html, and dev/ (a local test
  server and a 6-player test; the dev folder is blocked once online).

TRYING THE GROUP SESSION ON ONE COMPUTER (for whoever maintains the Lab)
Needs Node.js 20 or newer. In this folder run:
  npm install
  npm run local
Then open http://localhost:8888/group.html in several browser windows (use
private windows so each one is a different player). "node dev/simulate.mjs"
runs the 6-player test of Who Owns It, and "node dev/simulate-surge.mjs"
runs the 4-seat test of The Surge, and "node dev/simulate-packet.mjs" the
4-seat test of The Packet That Went Out Wrong, and "node dev/simulate-kim.mjs"
the 4-seat test of What Kim Saw.

PUTTING IT ONLINE
The live Lab is a Netlify site connected to the private GitHub repository
leadership-decision-lab. Every change pushed to its main branch publishes
the site within a minute or two. Netlify reads netlify.toml, installs
@netlify/blobs and runs the room server at /api/room. Avoid publishing while
a group session is running.

WHAT WAS NEW IN v9
- Exercise 7, Who Owns It (delegation): you play MAJ Jordan Ellis four
  months in, with CPT Reed, CPT Martinez, CPT Kim and COL Hart. There is no
  facilitator guide for delegation in the GDP Seminars folder yet, so this
  story is proposed from row 7 of the scenario map. It draws on commander's
  intent and mission orders, and on task-relevant maturity from the High
  Output Management block.
  Seven steps: turn COL Hart's one-line email into intent, choose who owns
  the case, tell the person who didn't get it why, hand it off with decision
  rights and check-ins, take COL Hart's call on day 6 when news reached the
  CG's aide first, decide what to do with a charging recommendation that
  isn't the one you'd have made, and the reflection journal.
  It saves who got the case, how the hand-off held up and the check-ins to
  Ellis's storyline. When a delegation guide is written, swap its questions
  into the "From the scenario" closings and the AAR's curriculum panel.

WHAT WAS NEW IN v8
- Exercise 6, The Review Queue: you play MAJ Allison Park, Chief of
  Administrative and Civil Law, with CPT Cho, CPT Thompson, 1LT Brooks and
  LTC Bell. Built from the High Output Management in Practice facilitator
  guide. The guide is a group discussion, so the story comes from the
  scenario map and the guide's own backup examples (two Friday deadlines,
  a date that changes while the chief is away, a backlog despite full
  schedules).
  Seven steps over one week: find where the work is waiting, run the Monday
  sync, handle two suspenses that both land on Thursday, decide what to do
  with Thompson's draft instead of rewriting it, a one-on-one with Brooks,
  set the section's operating rhythm with the guide's four commitments, and
  the reflection journal. The AAR uses an observer checklist taken from the
  guide's look-fors.
  It saves what Park did with the draft and the rhythm Park set to Park's
  storyline, for a later exercise to come back to.
- On the welcome page, "The Model" is now a flow chart of six boxes.

WHAT WAS NEW IN v7
- Exercise 4, What They See: you play MAJ Jordan Ellis a few weeks in, with
  CPT Kim, SFC Wallace, a junior paralegal and SGM Carter. Built from the
  External Self-Awareness and Self-Management discussion guide (Johari Window,
  asking for feedback, managing your reaction).
  Seven steps: how you think the section sees you, ask CPT Kim for honest
  feedback, hear it without explaining it away, settle yourself before you
  act, talk with SFC Wallace about the bullpen correction, repair the process
  and pick a feedback habit, and the reflection journal. The AAR uses an
  observer checklist taken from the guide's objectives.
  It opens with a "Previously in the OSJA" note from Exercises 1 and 2 when
  those were played first, and saves its own notes to the Ellis and Wallace
  storylines.
  The junior paralegal has no name and isn't on the roster yet. To name them,
  edit the "paralegal" cast entry near the top of
  scenarios/exercise04-what-they-see.js.
- The command briefing look: deep navy with a faint map-contour background,
  gold accents, a crest in the top bar, exercises shown as case-file folders,
  portraits in gold frames, a serif font for headings and condensed capitals
  for labels. Everything it needs is in the zip (css/briefing.css, img/,
  fonts/), so it still works offline.
  To go back to the plain look, delete this line in index.html:
  <link rel="stylesheet" href="css/briefing.css">
  The crest (img/crest.svg) is a generic shield, not a real insignia; replace
  the file to use your own. The fonts are free under the SIL Open Font
  License (the OFL files are in fonts/).

WHAT WAS NEW IN v6
- "Seminars" are now called "Exercises" everywhere players see them: the
  Assignment Board, the exercise headings, the profile buttons, the AAR and
  this file. The exercise files were renamed too (exercise01-..., exercise02-...).
  Saved progress from v5 still works, because each exercise keeps its id.
- A progress bar sits at the top of every exercise and stays there while
  you scroll. It shows one segment per step, which step you're on, how many
  steps are left, and "Exercise complete" at the end. New exercises get it
  automatically.
- Exercise 1, Values You Can See: you play MAJ Jordan Ellis in the first
  week as Chief of Military Justice, with CPT Davis, CPT Martinez and
  CPT Kim. Built from the Core Values discussion guide.
  Six steps: name three core values, say what someone would see you do and
  pick a keystone habit, open your first section meeting, decide what to do
  when CPT Davis brushes off CPT Martinez in front of the team, talk with
  Davis afterward, and the reflection journal. The AAR checks whether the
  values you named showed up in what you said and did.
  What students decide is saved to the Ellis storyline, and Exercise 2 now
  opens with a "Previously in the OSJA" note of the values and keystone habit
  when Exercise 1 was played first.
- Edit the wording or keyword lists in scenarios/exercise01-core-values.js.

WHAT WAS NEW IN v5: EXERCISE 5, THE FIRST 90 DAYS
- You play MAJ Emily Chen, a first-time BJA in 3d Brigade, with SSG McKenzie,
  CPT Harris and the 3d BCT paralegals. Built from The First 90 Days
  Facilitator Guide and Student Handout.
- Eight steps: your first instinct, diagnosing the team, a 30-60-90-day plan,
  purpose and decision rights, the Day 12 team meeting, your reply, the Day 20
  inject and the reflection journal. The AAR uses the guide's observer rubric.
- Its "Previously in the OSJA" reads the 2d Brigade notes from Exercise 3.

WHAT WAS NEW IN v4: PEOPLE BY SECTION AND UNIT
- Meet the OSJA follows the orientation's layout: Division Headquarters and
  the Brigade Legal Teams, each with its leaders on top.
- Select anyone to open their full profile: portrait, bio, ongoing situation
  and exercise buttons. To move someone or rename a row, edit orgLayout at
  the bottom of js/people-profiles.js.

WHAT WAS NEW IN v3: MEET THE OSJA
- A profile card for each of the 40 people. Filter by section or search by
  name. Bios are in js/people-profiles.js.

HOW TO ADD OR REPLACE A PORTRAIT
1. Save the picture in the portraits folder, named with the person's short id,
   for example portraits/hart.jpg for COL Hart. portraits/FILE-NAMES.txt lists
   all 40 file names. Use lowercase, exactly as listed.
   portraits/PORTRAIT-PROMPTS.txt has an image-generator prompt for each person.
2. Square pictures work best. JPG is preferred; a PNG with the same name
   (portraits/hart.png) also works.
3. Reload the page. Until a picture is there, the card shows initials.

WHAT WAS NEW IN v2
- Each exercise is its own file in /scenarios. The shared engine
  (js/engine.js) runs all of them, so a new exercise is a new data file.
- Progress saves automatically in this browser. Close the tab mid-exercise
  and Resume picks up where you left off. "Start over" resets one exercise;
  "Erase all saved progress" on the hub resets everything.
- What students decide is saved as storyline notes, shown under Ongoing
  situations, and later exercises can read them.
  Saved progress lives only in this browser on this computer.

HOW TO ADD AN EXERCISE
1. Copy scenarios/TEMPLATE.js and rename it (for example exercise08-team-culture.js).
2. Fill it in. The comments explain each part.
3. Add one line to index.html beside the other exercise scripts:
   <script defer src="scenarios/exercise08-team-culture.js"></script>

FILES
index.html                   the page
css/style.css                layout and the plain look
css/briefing.css             the command briefing look (fonts and colors)
img/                         background pattern and crest
fonts/                       the three fonts and their licenses
js/world-data.js             the 40 people, groups and storylines
js/people-profiles.js        bios for the Meet the OSJA cards
js/landing.js                the Meet the OSJA cards and portraits
portraits/                   all 40 portraits (see FILE-NAMES.txt)
js/engine.js                 plays any exercise; progress bar, saving and storyline notes
js/hub.js                    headquarters hub and assignment board
scenarios/exercise01-core-values.js     Exercise 1 (Values You Can See)
scenarios/exercise02-*.js               Exercise 2 and its AAR
scenarios/exercise03-disc.js            Exercise 3 (DISC)
scenarios/exercise04-what-they-see.js   Exercise 4 (What They See)
scenarios/exercise05-first-90-days.js   Exercise 5 (The First 90 Days)
scenarios/exercise06-review-queue.js    Exercise 6 (The Review Queue)
scenarios/exercise07-who-owns-it.js     Exercise 7 (Who Owns It)
scenarios/TEMPLATE.js        blank, commented template (not loaded)

Keep World Hub v8 (leadership-sandbox-v8.zip) as a backup.
