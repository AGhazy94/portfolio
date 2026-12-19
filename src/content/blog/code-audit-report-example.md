---
title: 'Code audit report example: a real one-page note'
description: A real code audit note from my own unreleased web app. What works, what is risky, keep or rebuild, and the fixes in order with the hours each takes.
published: 2026-12-19
updated: 2026-12-19
service: take-over-an-app
relatedArticles:
  - what-an-app-audit-should-tell-you
  - fix-or-rebuild-an-inherited-web-app
imageAlt: 'A one-page report with a blue switch set to keep, beside an ordered stack of fix cards, each with a small clock'
faq:
  - question: Is this a real audit?
    answer: Yes. I audited my own app on 19 December 2026, before its first release. Every finding was checked in the code or reproduced with a test. A client's note has the same shape, and only the client sees it.
  - question: Why does it give hours instead of prices?
    answer: There is no client here, so there is nothing to quote. On a client's note each fix carries a price, so you can decide what to pay for first.
  - question: Do I get anything besides the one page?
    answer: Yes. The full list of findings comes with it, with the file and line for each one, so any developer can pick up the fixes.
---

This is what a code audit report should look like: one page you can read in five minutes, a clear call on whether to keep the app, and the fixes in order with what each one costs. Below is a real one, from an audit of my own app.

Client notes stay with the client, so I audited an app of mine instead. It's a web app I'm still building, and it hasn't launched. That makes it a fair test: it has the gaps most apps have before their first real users.

## The app

A web app where job seekers keep their applications, and their AI tool (Claude, ChatGPT and others) saves jobs into it. People sign up, upload their CV and get email reminders before deadlines. About 3,800 lines of TypeScript, built to run on Cloudflare with a Postgres database.

I read the code, the database design and the hosting setup. I ran the checks and the tests, and I tried to reach one user's data from a second account.

## My call: keep it, then fix it

Don't rebuild this. The part that holds people's data is sound and tested. What's missing is the work around a launch: backups, a way back into a locked account, and one test run on the real hosting. About 15 to 24 hours before the first real user.

## What works

- One user can't see or change another user's jobs, CV or settings. I tried it from a second account, through the website and through the AI tool. Every attempt was refused.
- Passwords and logins are handled the right way, and repeated wrong guesses are slowed down.
- Connecting an AI tool is safe. Access expires after an hour, and the user can cut it off.
- Saving a job twice, or retrying after a dropped connection, never creates a duplicate.
- The code builds, the checks pass, and all 33 tests pass.

## What is risky

- **The code is on one laptop.** Most of the last six weeks of work was never pushed anywhere. One broken disk and it's gone.
- **It has never run on the real hosting.** Everything was tested on a laptop. The first users could be the ones who find out sign-in doesn't work there.
- **No backups, and CVs aren't covered at all.** If the database is lost, every user loses their history.
- **A user who forgets their password is locked out.** There is no reset. Each case becomes manual work for the owner.
- **No privacy policy, no terms and no way to delete your data,** for an app that stores people's CVs.
- **One bounced email stops reminders for everyone,** for up to a day.
- **The page checks for updates every 5 seconds.** About 20 people keeping it open through a workday would use up the free hosting allowance, and then the app stops for everyone until the next day.
- **If the database goes down, nobody is told.** Users see "Something went wrong" and the owner hears it from them.

## Fixes, in order

Before the first user:

1. Push the code to a private repository. Half an hour.
2. Deploy a test copy on the real hosting and run the launch checklist. 4 to 8 hours.
3. Turn on nightly backups, include the CV files, and test a restore once. 3 to 4 hours.
4. Add password reset. 3 to 5 hours.
5. A privacy policy, terms, and delete-my-data for CVs, jobs and the account. 4 to 6 hours, plus the legal text.

In the first month:

6. Stop one failed email from blocking the rest. 1 to 2 hours.
7. Make the health check test the database and send an alert when it fails. 2 to 3 hours.
8. Check for updates less often, or only while a save is running. 1 to 2 hours.
9. Close smaller gaps. "Log out everywhere" should also disconnect AI tools, the AI tool shouldn't see raw server errors, sign-up should say why it failed, and CV uploads need a cap per user. 3 to 5 hours.
10. Automatic tests and deploys on every change, plus tests for file cleanup, the AI tool's saves and access from a second account. 7 to 11 hours.

Later, about 10 hours: show AI tools by name in settings, end a connection when a stolen token is reused, make reminder dates readable, and clean up old records and dead code.

## What to take from it

The useful part isn't the list of problems. Every app has one. It's the order. The first fix takes half an hour and protects six weeks of work, and the riskiest gaps come before anything cosmetic.

If your developer left or your app is stuck, [this is how my audit works](/services/take-over-an-app/). [What a code audit checks](/blog/what-an-app-audit-should-tell-you/) covers what to ask for, whoever does it.
