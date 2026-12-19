---
title: 'Code audit: what it checks and what you get'
description: What a code audit checks in a web app, the signs yours needs one, and what you should get back. One page in plain words, with the fixes in order.
published: 2026-11-05
updated: 2026-12-19
service: take-over-an-app
relatedArticles:
  - fix-or-rebuild-an-inherited-web-app
  - how-to-take-over-a-codebase-from-a-developer-who-left
imageAlt: A magnifying glass identifies a cracked module beside a short report with three priorities
faq:
  - question: How much should an app audit cost?
    answer: It depends on the size of the app, so there is no single number. What matters more is that the price is agreed before it starts, and that you can stop after it and keep the note.
  - question: Do I need a code audit before scaling my app?
    answer: It's a good time for one. A fault in access rules or payments reaches more people as you grow, and it is cheaper to fix before you spend money on bringing them in.
  - question: Do I need to be technical to read the audit?
    answer: No. It should be written for the person who pays for the app. If a risk isn't about your customers or your money, it shouldn't be at the top of the list.
  - question: Should the person who audits the app also fix it?
    answer: They can, but you don't have to decide that up front. A good note is clear enough for any developer to pick up the fixes from it.
---

A good code audit gives you one page in plain words: what works, what could hurt your customers or your money, whether to keep, fix or rebuild, and the fixes in order with a price on each. If you can't make a decision from it, it isn't finished.

Your app is stuck. Maybe it was built with an AI tool and breaks once real customers use it, or the developer stopped replying. Either way, someone has to look at the code before anyone can tell you what to do next.

That look is the audit. This is when you need one, what it checks and what you should get back, whoever does it. If you want one now, [this is how mine works](/services/take-over-an-app/).

## Signs your app needs a code audit

- Every fix, or every new prompt, breaks something else.
- Customers tell you about failures before any tool does.
- The developer has left and nobody can explain how the app is deployed.
- An AI tool wrote the app and nobody has checked who can read the data.
- You are about to spend money on growth or a large feature, and nobody can say whether the app will cope.

You don't need an audit for one bug when you already know where it is. Pay for that fix instead.

## What a code audit checks

Whoever does it should read the code and also use the app as a new customer would. These are the things to look at:

- **Access.** Who can read and change each record, and whether the database enforces it or the screen only hides it.
- **Secrets.** Whether API keys sit in the browser code or in the repository's history.
- **The data model.** Whether the tables match how the business works.
- **The main flow.** Sign up, do the main thing, pay, on a phone and on a laptop.
- **Payments.** Whether the payment provider confirms each payment to the server, or the app trusts what the browser says.
- **Failures.** What a customer sees when a login expires or one part of a page breaks.
- **Deployment.** Whether a developer can run the app, ship a change and undo it, and whether there are backups.
- **Dependencies and tests.** Which libraries are out of support, and what the tests cover.

If an AI tool built your app, start with access. It's the most common security problem I find in those apps. The [vibe coding security checklist](/blog/vibe-coded-app-security-checklist/) has the checks you can run yourself.

## One page, in plain words

The audit is for you, not for another developer. You should be able to read it in five minutes and forward it to a co-founder or an investor without explaining it. [Here is a real one](/blog/code-audit-report-example/), from an audit of my own app.

If you get twenty pages of tool output or a list of library versions, the work isn't finished. Someone still has to turn it into decisions.

## What works

Start with what is fine. Most stuck apps have more working parts than it feels like when something breaks. The solid parts are the ones you don't have to pay for again.

## What is risky, for your customers

"Technical debt" doesn't tell you anything. A useful note says what could happen to your customers or your business. For example:

- Customers get logged out and can't sign back in.
- Someone sees the wrong data, or another customer's data.
- Payments fail, or go through twice.
- A deploy takes the site down and nobody knows how to roll it back.
- The domain or the code sits in someone else's account.

Each risk should say how likely it is and how bad it would be. That's what lets you put them in order.

## Keep, fix or rebuild

The note should give a clear answer, with the reasons. Most of the time the answer is to keep the app and fix the worst parts. Sometimes one part needs replacing. A full rebuild should be rare, and whoever suggests one should show you why. [Fix or rebuild](/blog/fix-or-rebuild-an-inherited-web-app/) has the signs I look for.

## The fixes in order, each with a price

The note should rank the fixes by how much they hurt users and put a price on each one, so you can decide what to do now and what can wait.

When I audited the frontend of an AI platform for real-estate investors, I ranked the problems that way and fixed them in that order. One of them was expired sessions. A user whose login had expired got an empty page, with no message and no way back to sign-in. One shared handler fixed it on every page. The [case study](/work/real-estate-platform-audit/) has the rest of the list.

## What it shouldn't need

You don't have to hand over production data or payment keys for an audit. Read access to the repository and the hosting dashboard is enough to start, and nothing in production should change while it happens.

You also shouldn't be locked in. The price should be agreed before it starts, and you should be able to stop after it, keep the note and give it to any developer.

## Questions to ask before you agree to one

- What will I get at the end, and how long is it?
- Is the price fixed?
- What access do you need, and what can stay with me?
- Can I stop after the audit and keep the note?

## How I do it

When I take over an app, I start with this audit. I read the code, the deployment and the data model, and I run the app. You get the one-page note for a fixed price, and you can stop there. If you want me to carry on, the fixes go in as pull requests, and nothing reaches production without your OK.

[Taking over an app](/services/take-over-an-app/) has the details. If your app is stuck, tell me in the form below what it does and what's going wrong.
