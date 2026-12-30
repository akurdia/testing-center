# Setting up your exam in Portico

Portico is the testing center’s scheduler. You set your exam up in it, the center approves it, your students book their own times, and proctors check them in. Portico then opens the exam for each student on their seat’s computer, for their booked time only, and closes it when they leave.

This page is the how-to. What the center does for you, and the steps and deadlines for a quarter, are in [Information for instructors](instructor-info.html).

Portico has short videos for instructors at [porticotest.com/help/instructors](https://porticotest.com/help/instructors).

## Signing in

Go to [porticotest.com](https://porticotest.com) and sign in with your NetID. Your course is under **My courses** once the testing center has added it with you as its instructor. If you don’t see it, write to \[center contact\].

**Your roster:** send the center your class list (an export from Canvas or CAESAR) before the quarter starts, and again if it changes a lot. Students can only see and book exams in courses they are on the roster for.

## Before you start: your exam in its tool

Portico opens exams in other tools; it doesn’t hold questions. Get the exam ready there first.

### Socratic Test

- Make the exam in Socratic Test as usual, and turn on **Testing Room Only** for it. That exam then opens only from the testing room, through Portico.
- You need to be the course’s owner in Socratic Test, an instructor collaborator, or the exam’s creator if it is in no course. A TA can’t set up a testing room exam.
- Every student needs a Socratic Test account. Portico’s **Check this exam** (below) lists anyone Socratic Test can’t find.
- If Socratic Test pauses the exam’s clock while its AI replies, Portico books extra **time for AI replies** for each student. Choosing the exam from Socratic Test (below) fills this in for you.

### PrairieLearn

The testing center runs its own PrairieLearn, at pl.porticotest.com, because the hosted PrairieLearn can’t be opened and closed by Portico. Ask \[center contact\] to bring your course over; nothing changes in your questions.

- In PrairieLearn, the exam must be an Exam assessment with an access rule that names an examUuid, and no dates or time limit. Portico sets the times. For example, in `infoAssessment.json`:

```
"allowAccess": [{ "mode": "Exam", "examUuid": "97953ff9-44d2-402e-8980-62e36f19fe67", "credit": 100 }]
```

- An assessment you brought from hosted PrairieLearn, which PrairieTest scheduled, already has one. Keep it.
- Students don’t need to have used PrairieLearn before. Portico makes their account when they check in, and signs them in at their seat.

### Paper

Have the exam as one PDF, up to 10 MB. You upload it to Portico, and proctors print it on the day.

## Making the exam

1. Under **My courses**, press **New exam**.
2. **Title**, and **Length in minutes**: the standard time. Students with extra time get theirs on top of it.
3. **Taken:** “On a computer, in exam tools” or “On paper.”
4. **Rooms:** Tech EG20.
5. **When students can start:** the **First day** and the time **From**, and the **Last day** and the time students must start **Starting before**. Times are the room’s time (Chicago).
6. **For students:** what to bring and what’s allowed. Students see it with their booking and in their reminders.
7. **Parts:** where the exam opens. An exam in one tool has one part. See the next section.
8. Press **Create exam.** It is saved as a draft, which students can’t see.

### The part

- **Socratic Test:** choose Socratic Test as the part’s exam tool, then press **Choose from Socratic Test** and pick your exam. Portico fills in the exam ID, and for an exam of one part, its title, length, time for AI replies, and when students can start. Check what it filled in.
- **PrairieLearn:** choose PrairieLearn, then press **Choose from PrairieLearn** and pick the assessment. Portico fills in its link and title, and the examUuid its access rule already names. If it names none, Portico makes one: copy it into the assessment’s access rule.
- **Paper:** there are no parts. Upload the PDF once the exam is created.

## Who takes it

By default, everyone in the course takes the exam. Under **Who takes it**, you can choose **Only the students chosen here**, or **Everyone but the students chosen here**. Paste a list of NetIDs or emails to tick them.

Use **Everyone but** for students who take the exam at AccessibleNU. They don’t see it in Portico, and don’t show as not having booked.

## Extra time

Accommodation letters come to you, so you enter your students’ extra time in Portico. Under **My courses**, press **Extra time** beside the course. For each student, choose standard time, time and a quarter, time and a half, double time, or something else. Or paste a list from a spreadsheet: an ID or email, then a time (such as 1.5 or 150%). Look it over, then save.

- If Socratic Test has different extra time for some students, choosing the exam from Socratic Test lists them, and takes Socratic Test’s for the course in one step.
- When you change a student’s extra time, their bookings ahead are lengthened where the room has space. Portico emails them. If a booking can’t be lengthened, Portico asks the student to choose another time.
- Extra time set in Portico applies only in the testing room.
- **Accessible seats** are the testing center’s to set. Tell the center about any student whose letter asks for one.
- **A student whose accommodation the room can’t provide** takes the exam at AccessibleNU. Arrange it with them, and leave the student out under **Who takes it**.

## Submitting it for approval

- **Room for it** shows the seat time your students need, extra time included, beside what the room has free during your window.
- Press **Submit for approval.** The testing center approves it, or sends it back saying what to change. While it waits, **Withdraw it** lets you change it, and you submit it again after.
- Once approved, students can see and book it, and you are emailed. From then on, the window, length, room and parts are the testing center’s to change, since students may have booked on those terms. You can still rename it, change **For students**, change the exam itself in its tool, and replace a paper exam’s PDF.

## Before the window opens

- On the exam’s page, press **Check this exam.** Portico asks Socratic Test or PrairieLearn whether anything would stop the exam opening, without changing anything there. It lists what’s ready, what to look at, and what to fix. For Socratic Test, it says whether the exam is there, marked Testing Room Only, and which students have no account.
- Take the exam once yourself in the testing room, as a student would, before its window opens. Ask \[center contact\] for a time.

## During and after the window

Your exam’s page updates as students check in and out.

- **Bookings** shows each student’s time and whether they are booked, in the room, or finished, with their extra time. Each booking’s **History** says what happened and who did it, from booking to check-out.
- **Not booked yet** lists students who still have to book, and anyone who missed the time they booked.
- **Incidents** lists what proctors reported during your course’s sittings. You are also emailed each one.
- **Download the bookings** and **Download who hasn’t booked** give spreadsheets.
- **A makeup, or a student who missed the window:** beside the student, **A window of their own** gives them days of their own to book in. Portico emails them. **Book a time** books a time for them.

Seats, and which students need an accessible seat, stay with the testing center. You don’t see them.
