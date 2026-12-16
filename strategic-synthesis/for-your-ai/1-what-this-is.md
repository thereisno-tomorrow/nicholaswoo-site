# 1. What this is, what it claims, and what is released

These files are written for a language model. A separate page, written by hand for people, tells the same project as a story; it is not a copy of these files and these files do not depend on it.

## What the system is

It is a way of building positions about one market from checked facts, with language models doing most of the writing and the judging under scripts, and one person ruling on method and logic.

The market is AI agents doing operational work inside the systems where companies keep their records: Salesforce, ServiceNow, Workday, Zendesk and the like. Coding agents, knowledge work outside record systems, and consumer use are outside it.

The work runs bottom up.

- **Facts.** A fact is what one named source said, in its own words, with a link, checked against that source. Several thousand of them make up the pool, the only thing allowed to count as evidence.
- **Arguments.** Models write arguments from the facts. Each argument answers one question with one claim and one reason, says where it stops, faces its strongest rival and says what would show it wrong.
- **Trees.** A tree is a large claim with the points that pay for it beneath, each point citing facts. A model of one family writes it; a model of the other family attacks it, with facts the writer did not choose; the writer revises once; a claim that still breaks after one rebuild is ended and left in the tree, marked.
- **Essays.** Essays are written from the trees, for people. The publication is one lead essay that states each step of the argument and links down to the essay that argues it, and 24 series essays beneath it.

The two model families are Claude (Anthropic) and GPT (OpenAI). Throughout, "the owner" is the one person who runs the project. He rules on logic, method and common sense. He is never asked whether a fact about the industry is right.

## What it claims for its essays

The claim is made only for this market. It is that the essays are directionally right, in this sense:

> The account names the real forces at work and which way they push, so that someone who acts on it moves the right way, even where its sizes, dates and details turn out off.

Three conditions are held together:

1. The cause given is the one actually operating (the root).
2. Power, money or the customer moves toward the party the account says, however fast or far.
3. A decision built on it leaves you better placed than one built on the common view.

It forgives a wrong number, date, named company or detail in one case. It is wrong when the cause is not the one at work, things move the other way, or acting on it leaves you worse off than the common view would.

"How much" is a count: of an essay's main claims, how many have a cause that holds up, and which do not.

The first condition can be judged today from reasoning and facts; the other two only as likely or unlikely until time settles them. Whether the reasoning from the facts to the cause is fair is part of judging the first condition.

## What the claim rests on

These are the reasons the system gives for taking the essays' causes seriously. They are not themselves a showing that any essay is directionally right.

- A position that comes out of this system is **traceable**: from a sentence of the lead essay to the series essay that argues it (a link in the text); from a series essay's claim to its source (a numbered note with the address); from the essay to the tree points it was planned from (recorded only in the private build plan; no released file maps the two); from a tree point to the facts it cites, and from each fact to its source page.
- It has been **tested by a model that did not write it**, from the other model family, which was also handed facts the writer did not cite. Each series essay was checked twice this way, for its facts and for claims stated beyond them. The lead essay, the owner's own work, was not; nor was the last edit of the series essays.
- It has been **judged by a stated standard**, written down in words and put word for word into the writer's brief and the judge's brief. The standard's working wording was settled on 27 November, after the first results (file 2a, joint 6).

Under that standard, "stands" means that no objection raised was found to be a major hole. It does not mean proven, and it does not rank a claim above a rival account that fits as well. A tie is reported as a tie.

Most of the rules behind these three exist because a model did something wrong in an earlier run, and the owner changed the process in answer. Most of those changes have no measured effect of their own (file 2b, the limits at the end). File 2b tells each of those failures: what the model did, with the recorded case; why models do it; what was changed; what is still unsolved.

## What it does not claim

- It does not claim its essays are true in every detail. The sense of "directionally right" above allows sizes, dates and details to be off.
- It does not claim the second and third conditions have been met. No claim has yet been tested against what happened later; time has not settled them.
- No practitioner in the industry has reviewed the claims. Publishing the essays opens them to review and to events.
- The layered method has not been compared with a one-pass answer from the same facts. What the records show is which errors particular steps caught.
- The method has been used on this market only. Nothing here shows it works elsewhere.

## What is released and what is kept private

Released, as files:

| What | Where in the release | What it holds |
|---|---|---|
| The pool | `open-data/` | 6,832 rows, 6,814 of them verified or corrected against their source, a register of 344 searches that found nothing or little, and the frame the facts are sorted by. Licence CC BY 4.0. |
| The method kit | `method-kit/` | The judging standard ("only a major hole fails a claim") in a form for reuse, two small scripts cut down for reuse (one assembles a sealed message from files, one pulls the facts a claim did not cite), and a worked example on real rows. Licence MIT for the scripts. |
| The pages for people | https://nicholaswoo.xyz/strategic-synthesis/ | The owner's own articles about the system: how it was made, the longer account, how he teaches his agents to think (with its procedure), and the standards behind it. |
| The essays | on the site | The current series, "Algernon's enterprise adventure with agents and psychics", which leads the site (file 0); and the 24 series essays these files describe, kept at their addresses as earlier essays. Their prepared lead, "The ground floor and the climb", was not published (file 0). |
| These files | this folder | The documentation for a model. |
| The trees | `main-story/trees/` | The trees under the earlier essays, in full, with fact ids that resolve in the open data (file 7). The trees under the current series are not released (file 0). |

Kept private, described here but not shipped:

- **The pipeline's scripts**, about 250 of them, which assemble messages, launch sealed runs, check citations and save records.
- **The briefs as sent** and the full run records: every message and every answer, with model, time and tokens.
- **The working folder**: the record of rulings, the run log, the unpublished trees, the memos, and the project's own account of its history.

Where these files describe something private, they say what it holds and what it showed. The facts, the standard and the essays can be checked directly; the private run records cannot, from outside.

## The counts, as of 16 December 2026

The site has been live since 10 December. File 0 says what has changed on it since these files were first written.

- The open copy on the site holds 6,832 rows: 6,814 verified or corrected against their source and 18 marked unverified. 4,269 were checked by both model families (file 9).
- 344 searches in the released register of searches that found nothing or little.
- The trees under the earlier essays, listed in file 7 and on the site's trees page.
- The current series: six essays and eleven beneath them. Earlier essays: two earlier leads and the 24 series essays these files describe.

The owner is Nicholas Woo. The site is nicholaswoo.xyz, and that is where to reach him.

## How these files are arranged

The files keep their numbers. The entry file suggests an order that starts from the claims and goes on to the method behind them:

- **The claims and their trail:** the lead essay in `main-story/essays/` and the series in `main-story/series/`; file 8, one passage of the lead traced to the ground; file 7, the tree library.
- **What is claimed:** this file.
- **The method behind the claims:** 2a, the thinking, from a fact to a position; 2b, how the models went wrong, and what was done; 3, the units; 4, the process, stage by stage; 5, the standards and frameworks; 6, how the agents are taught to think; 9, the pool, and how to use the open data.

Anything in these files that is the writer's inference, rather than what the project's records show, is marked "Inference".
