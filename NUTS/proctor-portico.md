# Using Portico at the desk

Portico is the testing center’s scheduler. Students book their exam time in it. At the desk, you scan their ID card, and Portico gives them a seat at random. It opens their exam on that seat’s computer for their booked time, and closes it when you check them out or their time runs out. Every step is kept in the booking’s history, with the name of the proctor who did it.

This page covers what you do in Portico. What to do in the room, and in what order, is in the [proctor instructions](proctor-instructions.html).

Portico has short videos for proctors at [porticotest.com/help/proctors](https://porticotest.com/help/proctors). In the videos, students sign in to Portico at their seat. In EG20 they don’t: each seat’s computer shows its own screen and opens the exam by itself.

## Signing in

1. On the desk computer, go to [porticotest.com](https://porticotest.com) and sign in with your NetID. You need a proctor account; the coordinator makes it before your first shift.
2. In the top bar, open **Proctor desk**, and choose Tech EG20 if it asks.
3. At the end of your shift, sign out. The desk computer is shared.

## The desk at a glance

- **The card field**, at the top, says “Scan or swipe a student ID card.” Below it, **Ready** means a scan will be read. Even after you click somewhere else on the desk, a scan goes to the card field. Card reading pauses while a dialog is open or while you type in another field, so close the dialog first.
- **The room’s plan** shows every seat with its student and their time left. Select a seat to see its sitting and act on it.
- **Live**, beside the room’s name, means the desk updates by itself as things happen. “Checking every 5 seconds” means the live connection is down; the desk still works.
- Above the plan: **More time for everyone** and **The day’s list**.
- On the side: **Arriving in the next hour**, **Paper exams today** and **Forgot their card?** **Not closed on a platform** appears only when it has something in it.

The plan’s legend:

| On the plan | Means |
| --- | --- |
| Working | Checked in, with more than 5 minutes left |
| Under 5 minutes left | Amber |
| Over time | Red. Their exam has closed; check them out. |
| Platform not confirmed | A red outline, and “!” on the plan. Their exam didn’t open (or close) on its platform. |
| Paper exam seat | A dashed outline: a seat at the paper table |
| Out of order | Nobody is seated there |
| Accessible | The accessibility symbol. Given first to students who need it. |

A seat that says “Waiting” has a student checked in before their exam starts.

## Checking a student in

Scan the student’s card. Here is what the desk can say, and what to do.

| The desk says | What to do |
| --- | --- |
| The student’s name, and **Seat** with a number in large type | They are checked in. Check the name against their card, then tell them their seat. |
| Accessible seat assigned. | Nothing more. They have the accessible seat they need. |
| Paper exam: hand them a printed copy. | Hand them a copy of that exam (see “Paper exams” below). |
| A platform’s name and a problem, in red, then “Select the seat to retry.” | Their exam didn’t open. Send them to their seat anyway, then see “When something goes wrong” below. |
| … is already checked in | The same card was read twice. Do nothing. Scanning it again after two minutes checks them out, so never scan a seated student’s card to look them up. |
| This card isn’t linked to anyone yet | The first time Portico sees this card. Check their photo ID carefully, type their name or NetID, and press **Link card** beside the right student. That checks them in, and their card works from then on. |
| … has no exam starting here now, with their nearest booking | Too early, too late, or the wrong day. The message says when check-in opens and closes. Don’t use **Check in to nearest booking** for a late student. |
| They have no booking in this room. | They haven’t booked, or booked another room. |
| Seat now for an exam (with its length) | Offered when that exam is open for them now and a seat is free for their whole time. It books them from now and checks them in, in one step. |
| Move a student to a seat, then check in another | Someone who needs an accessible seat has arrived, and a student who doesn’t need one has the last one. Press the button: it moves the first student and checks the new one in. Tell the moved student their new seat. |
| Every seat this exam can use is taken right now. | The room is full. Ask the student to wait, and seat them as soon as someone leaves. |

**Forgot their card?** Check another photo ID first. Then type their name or NetID under **Forgot their card?**, and press **Check in** beside them.

**A student calls to say they can’t come.** Under **Arriving in the next hour**, press **Cancel** beside their name, then **Cancel the booking**. Portico emails them.

## At the seat

Each seat’s computer shows that seat’s screen. While the seat is free, it says “Seat 4” and “Hand the proctor your student ID at the front desk.”

When you check a student in to that seat, the screen shows “This is (their name)’s exam. If it isn’t yours, tell the proctor.” It then opens their exam by itself, as soon as the exam may open. The student doesn’t sign in to anything.

- **Before their start time,** the screen counts down: “Starts at 2:00 PM. It opens by itself in 4:12.” Some exams open right away into the exam’s own waiting room, which starts on time.
- **When their time is up,** the screen says “Time’s up. Your exam has closed. Go to the front desk with your ID to check out.”
- **Someone else’s name on the screen:** the student is at the wrong seat. Send them to theirs. If you checked them in to the wrong seat, select the seat and use **Move to another seat** to choose the right one.
- **“Ask the proctor to confirm it at the desk”:** the screen was opened again while a student was checked in there, usually because the computer restarted. Go to the seat and look. If it is that seat’s own computer, select the seat at the desk and press **It’s this seat’s screen**, and the exam reappears. If anything looks wrong (a laptop, another computer), don’t confirm it; call the coordinator.

## Socratic Test exams

In Socratic Test, an AI examiner asks the student questions about their reasoning, and the student answers them.

- **Opening:** the seat’s screen opens Socratic Test by itself, already signed in as the student. It may open a few minutes early into Socratic Test’s waiting room, which starts their exam at their booked time.
- **The clock:** many Socratic Test exams pause their clock while the AI is replying. For those, the seat’s screen shows “Ends by” and a time instead of a countdown, and Socratic Test shows the student their own clock. That clock often shows less time left than the desk. Both are right: the desk counts to the latest the exam can end, which is when the seat is free.
- **Extra time** you give reaches Socratic Test within about a minute.
- **Finishing:** Socratic Test shows “Exam Complete” and “You’re signed out. Check out at the testing room’s desk.” The student comes to the desk to check out. **Back to the Testing Room** returns the computer to the seat’s screen.
- **Checking out** ends the student’s Socratic Test exam at once, wherever they are in it. If a student was checked out before their exam began, Socratic Test records nothing, and **Undo check-out** opens it again.
- **If Socratic Test says it can’t find the student or the exam,** don’t let them take it any other way. Report an incident (“A technical problem”), saying what the screen said, and call the coordinator, who contacts the instructor.

## PrairieLearn exams

The testing center runs its own PrairieLearn, at pl.porticotest.com. Students don’t need to have used it before: Portico makes their account when you check them in.

- **Opening:** PrairieLearn exams open at the booked start time, not before. Until then, the seat’s screen counts down. At the start, it opens PrairieLearn by itself, already signed in as the student. The student starts the exam there.
- **Only the exam opens.** While they are checked in, PrairieLearn is in Exam mode for them: their other courses and homework are closed.
- **The clock:** PrairieLearn shows “Time remaining.” It follows Portico, so extra time you give reaches it.
- **Answers count once saved.** Remind students to save each answer in PrairieLearn as they go.
- **Back to the testing room:** a button at the bottom left of every PrairieLearn page takes the computer back to the seat’s screen.
- **Finishing:** the student finishes in PrairieLearn, as their instructor asked, then checks out at the desk. Checking out closes the exam (their saved work is kept), and signs them out of PrairieLearn at that seat.
- **Moving seats:** Portico signs them out of PrairieLearn at the old seat. The new seat’s screen signs them in again, and their saved answers are still there.

## Paper exams

Paper exams are booked and checked in like any other. Their seats are at the paper table, drawn with a dashed outline on the plan.

1. **Before the session:** under **Paper exams today**, each paper exam shows the testing center’s notes for proctors (what students may bring), how many students are booked today, and its PDF. Print a copy for each student, plus spares.
2. **At check-in:** the desk says “Paper exam: hand them a printed copy.” Hand them one, and tell them when their time ends (the desk shows it).
3. **During:** Portico can’t close a paper exam, so you do. Watch the paper seats on the plan, and collect each exam when its time runs out.
4. **At check-out:** scan their card. The desk says “Collect their exam, then upload its scan under Paper exams today.” Collect every page and their scratch paper.
5. **Scanning:** scan each student’s work into one PDF (up to 30 MB). Under **Paper exams today**, press **Scans** for that exam, then **Upload scan** beside the student’s name. Each student has one scan; uploading again replaces it. **View** opens it to check.

The testing center and the course’s instructors download all of an exam’s scans at once. Keep printed exams out of sight, and count them in and out.

## During a sitting

Select a seat to see its sitting: the exam, the time, when the student checked in, any extended time, and whether each part is open on its platform (“Access open,” “Opens at …,” “Not confirmed,” “Done”). **What happened** lists the sitting’s history.

| Button | What it does |
| --- | --- |
| **Add 5 minutes**, **Add 10 minutes**, **Other amount** | Adds time to the end of this student’s exam, on its platform too. If another student is booked into every free seat during those minutes, the desk asks first. **Give the time anyway** means someone arriving then may wait for a seat. |
| **Move to another seat** | Moves the student to any free seat, or one you choose. Portico signs them out at the old seat; do what the desk says about other sites. |
| **Report an incident** | Records what you saw in the sitting’s history: the kind and what happened. The course’s instructors are emailed it. It can’t be edited. |
| **Seat out of order** | For a broken computer: moves the student to another free seat first, then takes the seat out of use. On a free seat, **Back in service** returns it. |
| **Retry platform** | Shown when a platform didn’t confirm. Tells it again. |
| **Check out** | Ends the sitting: their exam closes everywhere, and the seat is free. |

**More time for everyone,** above the plan, gives every seated student the same minutes, or everyone sitting one exam, with a reason that each sitting’s history keeps. Use it after a fire alarm or a network drop.

## Checking a student out

Scan their card again, or select their seat and press **Check out**. The desk says “(Name) checked out. Seat 4 is free. Their exam is closed.”

- **Checked out by mistake** (the wrong student, a card read twice, a student who hadn’t finished): press **Undo check-out** on that message, or scan their card again and press it then. This works until their booked time is up. They go back to their seat, or another one, until the end they had, and their exam opens again.
- **A platform didn’t confirm the exam closed:** press **Retry platform**. The student also stays under **Not closed on a platform**, so you can retry from there after they have left.
- **Checking out ends the student’s exam for good,** and counts as their sitting for that exam. Don’t check out a student who is still working, except as the proctor instructions say.

## When something goes wrong

| What happens | What to do |
| --- | --- |
| A seat has a red outline: “Platform not confirmed” | Select the seat. Its line in red says which platform, and why. Ask the student whether the exam is open on their screen. If PrairieLearn or Socratic Test is down, carry on checking students in: Portico records each sitting. When it is back, press **Retry platform** on each seat, or use **More time for everyone**, then **Reach the rest**. Give the time lost, with the reason. |
| Portico doesn’t load | Use the printed day’s list. Write down who arrives and when, seat people by hand, and call the coordinator. Exams already open keep working. When Portico is back, check students in from **Forgot their card?**, and give them back time lost. |
| A fire alarm, or the room’s network drops | Afterwards, **More time for everyone**: the minutes lost, and why (“Fire alarm, 10:40 to 10:55”). The desk names any student whose extra time runs into a full room; seat others as people leave. |
| A computer breaks | Select the seat, then **Seat out of order**. The student moves to a free seat, and their exam opens there. Add 5 minutes. **Back in service** when it’s fixed. |
| A seat’s screen says “Ask the proctor to confirm it at the desk” | See “At the seat” above. |
| A student needs a makeup, or missed the window | Their instructor gives them a window of their own in Portico, and they book in it as usual. You do nothing at the desk. |

## The day’s list

**The day’s list** shows every booking in the room that day, with extra time, accessible seats, seats and statuses, and a column for notes. Print it at the start of every shift.
