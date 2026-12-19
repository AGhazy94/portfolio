---
title: 'Supabase RLS in a Lovable app: a pre-launch check'
description: 'The Supabase row level security checks I run on a Lovable app before launch, from every table and every action to team data, views, storage and the secret key.'
published: 2026-11-29
updated: 2026-12-04
service: take-over-an-app
relatedArticles:
  - vibe-coded-app-security-checklist
  - how-to-take-a-lovable-app-to-production
imageAlt: 'A database table with a lock on every row; a hand with a blue key reaches only its own row while another hand stops at a different row'
faq:
  - question: Is the Supabase key in my Lovable app's code a problem?
    answer: The publishable key (called "anon" on older projects) is fine to be public, as long as row level security is on and the rules are right. The secret key (the older "service_role" key) never is, because it skips every database rule.
  - question: What happens when RLS is on but a table has no rules?
    answer: Nobody can read or write that table through the app, so its lists come back empty. The data is safe and the feature doesn't work. The fix is a rule for each action that says who is allowed, never one that lets everyone in.
  - question: Can I check RLS myself, without a developer?
    answer: The first pass, yes. Lovable lists every rule and flags a table without one, and the two-account test in this article needs no code. Whether the rules match your business is harder, and someone who knows the app has to read them.
---

In a Lovable app, row level security (RLS) in Supabase decides which rows each user can read and change. Before launch I check that it's on for every table, that each rule names the user and doesn't stop at "signed in", and that nothing skips the rules.

Most Lovable apps use Supabase. In Supabase, the browser talks to the database directly, so these rules are the only thing standing between one user and another user's data.

Tools like Lovable are good at building screens. They're less careful about who's allowed to see what. The app looks right and works in the demo, so nobody notices until a curious user opens the developer tools.

This is the list I go through. You can run most of it yourself.

## 1. RLS is on for every table

Lovable shows every rule under More, then Database, Manage and Policies. I go through the tables one at a time.

[Supabase's docs](https://supabase.com/docs/guides/database/postgres/row-level-security) say to turn RLS on for every table the app can reach. A table without it can be read and written by any role that has access to it. Supabase's [Security Advisor](https://supabase.com/docs/guides/observability/advisors) lists those tables, and Lovable's [database security check](https://docs.lovable.dev/features/security) flags a table with no per-row rules.

## 2. RLS is on, but the table has no rules

Nobody gets any rows through the app, so lists come back empty.

A rule that lets everyone in makes the lists work again and puts you back where you started. Lovable's check flags that one too. I look for rules whose whole condition is `true`.

## 3. Rules that only check for a signed-in user

In the apps I review, database access is the most common problem. The screen hides other users' data, but the database still gives it to anyone signed in.

The rule checks that someone is signed in and stops there. So any customer who signs up can read every other customer's rows, and the app never shows it, because the screens only ask for the user's own.

A good rule compares the row's owner with the person asking. In Supabase that means the row's `user_id` against `auth.uid()`.

## 4. A rule for each action

Reading, adding, changing and deleting each get their own rule. Insert and update rules have to be there too, not just read rules. I often find tables where any signed-in user can edit any row.

## 5. Team data

The rules have to match the business. A user sees their own rows, a team member sees their team's rows, and nobody sees everything.

For team data the rule looks the person up in a membership table. Only someone who knows the app can tell that a sales rep shouldn't see the finance table.

## 6. Fields a user shouldn't change

RLS works on rows. It doesn't decide which columns a user can change inside a row they're allowed to edit. Supabase covers that [separately](https://supabase.com/docs/guides/database/postgres/column-level-security).

So if the profile row a user can edit also holds their plan or their role, they can change those as well. Fields like that belong in a table only your server writes to. It's the same rule as payments. The paid status should only change when the payment provider tells your server.

## 7. What skips the rules

These skip RLS:

- The secret key (the older "service_role" key) skips every database rule, so it never goes in the browser
- In Supabase a view ignores the rules of the table under it unless it's set up to respect them
- A database function set to run as its owner gives anyone who can call it what the owner can see

The publishable key (called "anon" on older projects) is [fine to be public](https://supabase.com/docs/guides/getting-started/api-keys).

## 8. Storage buckets

Storage buckets have [their own rules](https://supabase.com/docs/guides/storage/security/access-control), separate from the tables. I check that private files are in a private bucket and that one user can't list or download another user's files. A file in a public bucket opens for anyone who has its link.

## A test you can run yourself

Make two accounts. Sign in as one user, copy a request from the network tab, and change the ID to another user's. If you get their data back, the rules are wrong.

Then run Lovable's security checks and fix what they find. [Lovable says itself](https://docs.lovable.dev/features/security) that the checks can't promise complete security. They also don't know your business rules.

## If you want me to check yours

I run this list on your real app as part of my audit. You get back the holes I found, ranked by how much damage each could do, with a cost to fix each one.

[Taking over an app](/services/take-over-an-app/) has the details, and the [vibe coding security checklist](/blog/vibe-coded-app-security-checklist/) covers keys, sign-in and payments. If you think something's already leaking, tell me in the form below and I'll look at that first.
