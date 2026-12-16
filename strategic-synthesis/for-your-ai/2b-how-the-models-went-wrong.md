# 2b. How the models went wrong, and what was done

Most rules in this system answer a failure seen in its own runs. This file tells each failure in four steps: what the model did, with the recorded case; why models do it, as far as the project's records say; what was changed; what is still unsolved. Unsolved failures are stated as limits.

## How to read the cases

- **Where the cases come from.** Every case below was found in the project's private run records (the messages sent, the answers returned, the run log, the record of rulings) and checked against them on 4 December 2026; cases 16 to 19 were added on 9 December, from records of 4 to 9 December. The records are not released. The cases are told closely enough that the released material (the pool, the standard, the essays, and the trees as they are published) can be set against them. Where a quote is given, it is a model's words or the project's log, not the owner's.
- **Which models.** Claude side: Opus, Fable and Sonnet (the cheaper one). GPT side: GPT 6 Astra, GPT 6.1 Sol, GPT 6 Luna, and since 3 December GPT 6.2 Astra and Sol. Most evidence comes from the earlier GPT models. The "Claude judge" in paired judging was always Fable; the "GPT judge" was Astra or Sol. Family and model cannot be pulled apart in those cases.
- **A setting that colours early GPT results.** Until 30 November GPT sealed runs reasoned at a "medium" setting nobody had chosen: about 75 to 1,000 tokens of reasoning, against 6,000 to 14,000 for Opus on similar messages. Any early sense that GPT was shallow carries that.
- **The briefs were written by a model too.** The session that coordinates the work and writes the briefs is a Claude model. Several failures below were traced to its briefs, not to the model that received them. The records say so each time, and so does this file.
- **Where no case is recorded,** the failure is told without one and marked so.

The failures are in two groups: those of models that check, attack and judge, and those of models that write. The first case is the one behind the rule that attackers see facts the writer did not choose.

---

# Models that check, attack and judge

## 1. An attacker misses the evidence it is not shown

**What the model did.** Around 30 November a tree on the market as a whole said that no record holder's agent was observed working in a rival holder's records. About eighteen facts in the pool showed exactly that: Microsoft and Google products reaching into other companies' records, among others an observed case of a tax agency's Microsoft agent raising tickets in ServiceNow. Three GPT 6.1 Sol attacks in a row, on successive versions of the tree, did not raise it. A search of each attack's answer for "Microsoft" finds nothing.

**Why.** Each attack was handed only the facts the tree cited. Each rebuild of the tree cited a little less, so the counter-evidence dropped out of the messages step by step. A trace written afterwards found a second cause in the frame the facts were filed by: every named company sat in one fixed group (Microsoft as a "workplace suite", Google as a "lab"), and the group made for record holders reaching into another vendor's records held one fact of about 5,900. The questions and the frame had been built around outsiders coming into a holder's records, never a holder going out. A writer had cited three of the facts in an early proposal; the rebuilt tree counted Microsoft's and Google's reach as a lab's or suite's, not a holder's, and reasoned past them.

A later check that added facts by keyword found the miss at once and ruled it a major hole.

**What was changed.** Ruled on 1 December as a standing rule: every attack, test or judging is also handed pool facts the writer did not cite, pulled by script from the whole pool by the words of the claims under test, and the attacker is told so. The pull takes, for each claim, up to six facts that share at least two words with it, ranked by a standard text-likeness measure. A cut-down version is released as `method-kit/scripts/pull_uncited.py`. File 2a opens on the rule doing its work on a real point, and file 8 shows the facts handed to the attackers of the trees under the published lead.

**Still unsolved.**
- The pull is by word likeness. Evidence worded differently from the claim can still be missed.
- The three attacks were not rerun to show the rule would have caught it.
- The frame's one-way build has been diagnosed but not fixed; the trace's proposed fix, framing the questions both ways round, has no ruling.
- In the recorded case only GPT attackers missed it. A Claude attacker was never given the same tree, so the records do not show whether a Claude attacker would have missed it too.

## 2. Asked to be rigorous with no standard written down, judges turn pedantic

**What the model did.** On 23 November GPT 6.1 Sol wrote eighteen oppositions to eighteen bottom arguments. All eighteen said the claim stood only with a change, and almost every change withdrew the writer's commitment. On 25 November GPT 6 Astra attacked a thesis, then checked the reply to its own attack; it ruled the thesis defeated while saying the reply had made "real changes in scope and conduct, not merely softer wording". On 27 November three runs, about 12 million tokens, passed about one writer's line in ten, and the trial's summary of the two writers' final theses read "No candidates."

**Why.** In each case the brief left out the ruled standard. The 23 November opponent's brief put the whole burden of proof on the writer, so a rival that merely tied broke the claim. The 25 November check had a seven-point checklist, no standard attached and the same model at both ends. The 27 November tests asked whether a text was true and new, and scored overlap with the project's own earlier findings as nothing new. The record of the 27 November ruling says the fault was the coordinating session's, which wrote those tests.

**What was changed.** On 27 November everything judged that day was judged again, by both families, under the ruled standard: only a major hole fails a claim, and missing evidence, a tie with a rival, thin footing said as thin, and an objection that merely exists are not faults. Five theses stood. Three of the five were first texts their writers had withdrawn without a major hole. From then on every test or judging carries the standard's blocks word for word, put in by script, and the scripts stop if a block is left unfilled. A tie is reported as a tie with which way the facts lean (ruled 24 November). The standard is released as `method-kit/standards/major-hole-standard.md`.

**Still unsolved.**
- The two families still differ on whether a stretched step is a major hole or a matter of wording (case 4).
- The standard is permissive by design. A claim that "stands" survived the objections raised; it is not ranked above a rival that ties with it.
- The standard's working wording was fixed after the first results, and each re-application moved toward passing more claims. Each step is recorded with its reason. Whether that was correction or drift is a judgment the records leave to the reader.

## 3. GPT judges are harsher on Claude's writing than Claude judges are

**What the model did.** On 30 November the main batch of 36 proposals went through graduation (an earlier batch of eight was judged the same way, 44 in all): one judge of each family, neither of them the writer. 28 passed both judges; the other eight split, and graduated by the owner's ruling with a step cut. All eight split decisions had the same shape: Claude Opus wrote it, GPT 6 Astra defeated it, Claude Fable let it stand. No Claude judge defeated anything; every proposal Astra wrote graduated. In the re-judging of 27 November ten lines were judged: of the five Opus wrote, the GPT judge defeated all five and the Claude judge let all five stand; the five Astra wrote stood with both judges. On 24 November 172 sentences from Opus's arguments went blind and shuffled to Opus and to Sol: of 103 sentences earlier checks had flagged as saying more than their facts, Opus agreed on 69 and Sol on 92; of 69 unflagged, Opus 14 and Sol 18. Both said "more" on 68 of the flagged. Both mostly told flagged from unflagged.

**"Major" can mean less than it sounds.** Sol marked eight holes "major" in Opus's strongest thesis on the whole market and still ruled it "Stands as narrowed": each major hole was met by cutting or narrowing a part, not by the top line falling.

**Why.** Not known. The project cannot tell "GPT too strict" from "Claude too lenient". Every split in graduation had one form: the GPT judge accepted what the proposal showed and defeated a further step to an exclusion ("X, so not Y") that the proposal did not show; the Claude judge cut that step and let the claim stand. A swap of twelve candidates between attackers found each attacker easier on its own family's work. Counter-cases exist: reading 51 cases of evidence writers had dropped, Sonnet found the evidence limited the claim in 13, Sol in 2; checking the premises of eleven proposals, the Claude reader narrowed 10 and the GPT reader 7.

**What was changed.** On 30 November the owner ruled that an exclusion of that kind, one that does not follow from what the proposal shows, is a side claim to be cut or marked as an argued bet, not a major hole. The ten proposals defeated on such a step graduated with it cut, and were not judged again in their cut form. No judge's brief was changed: both judges already had the same standard. The pairing rule stands, so every factory step has a judge from the family that did not write.

**Still unsolved.** This is the best-supported difference between the families, and its meaning stops there. The test that would settle it has not been run: Sol and Opus attacking the same texts, some written by each family, of similar size, with GPT at high effort, and a reading of whether the faults only Sol raises hold up. If they do, every Claude judge seat is weaker than it looks. If not, GPT checkers need the standard pressed harder. Until then, a claim judged by both families carries the doubt of whichever reading is right.

## 4. A check by the writer's own family misses things

**What the model did.** On 30 November six Claude Sonnet agents wrote the project's day-by-day history and a seventh assembled it. An eighth, also Sonnet, checked it: it found some rows wrong and some citations misplaced. Separately a Sonnet agent wrote a list matching 56 working techniques against their uses in the project. The run log recorded that the list had not been checked by a second reader. GPT 6.1 Sol then checked it: of 75 checks, 53 held and 14 were wrong (mostly quotation punctuation and statuses that had moved the same day, some counts), with 22 entries needing change.

**Why.** The project's reading is that two models of one family share blind spots. It cannot show this from one case. The history and the list are different documents: the history was never read by the other family, so how much a GPT check would have found in it is not known.

**What was changed.** Where one family writes, the other reads, opposes or checks, set in the launching script. Since 3 December this binds the processes that build the analysis; the owner's own memos and essays are exempt, as costing more than the check earns.

**Still unsolved.** The history remains checked by its own family only. Whether a cross-family check finds more than a second check by the same family, on the same text, has not been measured.

## 5. A single verdict is one draw

**What the model did.** One Claude Opus idea (a seller pitching savings should go where moving the work cuts a bill already paid, such as an outsourced per-contact queue) came out three ways in three runs on 25 November, each attacked by GPT 6 Astra: defeated in one, sent forward for revision in a second, withdrawn by its writer in a third.

**Why.** An attacker's verdict varies from run to run, and the three runs differed in briefs and writers. The withdrawal came under a revision brief later found at fault (case 9). So this is not three draws under identical conditions; the clean measure of run-to-run variance was never taken.

**What was changed.** Nothing was ruled on this alone. Graduation used two judges per proposal; a tree that breaks is checked again before a claim is ended.

**Still unsolved.** How often one text, attacked twice under one brief, gets two different verdicts is not known.

## 6. A process that rewards being defensible loses common sense

**What the model did.** On 25 November a Claude-written thesis advised that an agent company promise a record holder, in writing, not to build a helpdesk, in exchange for better terms. A GPT 6 Astra attack and a GPT 6.1 Sol check passed it on its reasoning. No such deal appears anywhere in the pool, no founder would plausibly sign one, and without it the advice was what any sensible agent company already does.

**Why.** The rule that a thesis's advice must be practical had been set in the owner's earlier project and was lost when the definition of a thesis was rewritten for this one. Nothing in the attacker's or checker's brief asked whether a company would do this. The memo on model behaviour reads the wider pattern as a brief that asks for rigour making a model trade plain sense for defensibility, in either family; this project's own case shows GPT attacking and checking a Claude thesis, so the "either family" part rests on the owner's earlier work, not on this project's records.

**What was changed.** Restored on 25 November in four places: the thesis standard (a typical seller in that seat can do it; no party is assumed to act against its interest; advice that reduces to "be better or be cheaper" shows its new part or the thesis has nothing to say); the proposing brief (each candidate names a company that has made the move, or says none has); the attack brief (a practicality lens read from each seat); and the major-hole standard (advice no capable seller would carry out is a major hole). A rule from an earlier project now binds only once written into this one.

**Still unsolved.** Practicality is judged from the seat, which brings a judgment of common sense into a standard that is otherwise about reasoning. No test measures how far a rigorous brief trades plain sense away.

---

# Models that write

## 7. Writers drop what was in front of them

**What the model did.** On 23 November the coordinating session, a Claude model, told the owner the project's facts barely covered who decides inside buyers. A script check against the whole pool found 309 facts filed under exactly that question. Every draft, reader and outline until then had been given a reading file of 1,702 facts out of 4,805, the ones filed as on the subject; research the owner had commissioned on decision-makers had been filed under software history and never reached a writer. Later, a measurement across the branches found writers handed 22,579 facts cited 27% of them, and in 26 of 27 branches at least one company with three or more facts was handed over and never cited: 237 cases. On one branch a company with sixteen facts was used at the bottom and gone at the top, with no reason recorded.

**Why.** Long inputs, and selection by something that had not read the facts. The model-behaviour memo holds that this does not depend on family. It also records a hunch, from a small sample, that cheaper models skip more: Sonnet skipped twelve facts in one tagging job where Sol wrote a line for every fact.

**What was changed.** Writers' facts come from the whole pool, marked by a reading of every fact by one model of each family (23 November). Every writer ends with a list headed "Set aside": each company it was handed several facts on and cited none, with what those facts show and why they were not used; every reader checks the list (25 November). Attackers get facts the writer did not cite (case 1).

**Still unsolved.** The list makes a drop visible; its effect on dropping was not counted. The questions formed before the fix were formed without those facts, which the ruling records as a known limit.

## 8. One family writes big, the other small

**What the model did.** On 25 November both families got the same brief for proposing theses. Opus wrote eight candidates in 8,063 words, one under each of eight places. Astra wrote four in 3,165 words and put "Nothing here", with a reason, under three places. Counting one batch of proposals on 30 November, a Claude session found about 3.4 companies named per section in Opus's entries against 0.7 in Astra's, and 18 of Astra's 19 top lines were forecasts against 3 of Opus's 30. Opus's top lines tend to be bold, then walked back further down the page: "Owning a company's records does not win the work done on them", followed on the same page by "No recorded case shows the buyer's team displacing a holder's own included agent." Astra's tend to be small and conditional, and they survived attack more often.

**Why.** Partly the brief: it allowed "Nothing here", so some of the gap is permission used. Partly the reasoning setting (GPT at medium until 30 November). Whether the rest is family character, the setting or the brief is open. The picture "Claude hedges, GPT plays safe" is a hunch with no counts behind it, and under a brief that praised withdrawing, Opus withdrew just as Astra did (case 9).

**What was changed.** The briefs ask for boldness and care in different places: "Be bold in what the claim says and careful in how it is built." And they say what strongest means: "Strongest means best supported by the facts and still standing after the attacks below, not boldest. It may be simple." Repairs go in the direction each draft needs: conditions restored and single cases cut back in Claude drafts; breadth and named companies added in GPT drafts.

**Still unsolved.** The direction rests on several runs; the details rest on a few documents and on briefs that steered scope. Every tree in the library was written by Claude Opus, so its shape carries Claude's habits, checked by GPT.

## 9. Writers do what the shape of the task implies

**What the model did.** On 25 November a check sent three candidate theses back for revision. Under the first revision brief, all three were withdrawn by their writers, two by Astra and one by Opus. Under a corrected brief, every candidate sent back was kept: five of five. The attacker had said of one withdrawn candidate that its new part "is not ordinary, and it carries the candidate", and that the changes asked were "wording and qualification, not a new thesis".

**Why.** The briefs, written by the coordinating session, told the models three times that dropping or withdrawing was a good result ("Dropping is a good result"; "A withdrawn candidate is a good result"), and the revision brief did not state the standard. A third arm, with Opus writing under the old brief, withdrew as Astra had. The record's conclusion: the brief and not the model family caused the withdrawals.

**What was changed.** No brief states a wanted result. Every brief is tested before use by a sealed model whose first job is to find any line that tells the recipient what result is wanted. A proposer is told that "nothing here" is an accepted answer with no quota, and a judge is told that a writer's narrowing or withdrawal is not a ruling: the first text is judged as written.

**A later case.** On 7 December the first draft of the long essay, and on 8 December all eighteen first drafts of the essay series, opened on one template, built from rules in the briefs that collided and were obeyed as formulas. The owner's words: "Why is the introduction so mechanical?" The briefs were loosened (no fixed opening; open on the story where there is one; write for a reader who arrives knowing nothing), one essay was redone as a test, and the series was then redrafted.

**Still unsolved.** The sample is three and five candidates, one run each. The fix removed the swing; the record does not show it produced a strong thesis. The warning that "nothing here" can become the easy way out still stands.

## 10. Writers cite a source for more than it says

**What the model did.** Recorded instances, each caught by a GPT checker reading Claude-written text:
- In a round of the main essay on the market (3 December), Claude Fable wrote that an agent company "owns neither the record nor the model. It rents both." Sol's check marked it a major hole: a pool fact says Decagon uses models trained at Decagon Labs alongside outside models, and several agent companies offer their own records.
- In a sales package (2 December), Claude Opus wrote that a buyer's "$4 a day is the tokens". Sol's check: the source calls it a forecast run cost and does not break it down as tokens.
- In a report on the project (30 November), Opus wrote that all 44 graduated proposals had been let stand by two judges. A hostile Sol reader found 34 passed both and 10 graduated by the owner's ruling after a split.
- In the blind check of 24 November (case 3), both families agreed that 68 of 103 flagged sentences from Opus's arguments said more than their cited facts.
- Where Sol defeated Claude's top answers, it was often a true mechanism stretched to a winner or a ranking: "Supplying what deployment needs is not the same as winning."

**Why.** The project's reading: a writer compressing an argument turns what a fact allows into what it shows. The quiet steps it names are an offer read as use, a seller's account read as the customer's, one company read as the pattern, "can" read as "does". The writer caught none of these itself.

**What was changed.** The FACTS block of the standard: "A published price is not a price paid. A seller's account of its customer is the seller's account. A fact showing that a party can do something does not show that it does." Each writer's draft is checked by the other family with facts the writer did not cite. On 4 December the writer briefs gained a part on how strong each sentence can be, naming the quiet steps.

**Still unsolved.** Repairs removed each instance; the records do not show the habit declining. The 4 December briefs went into force untested, by the owner's ruling; the first real piece on each route is their test. Whether GPT-written pages overreach as much is untested: no hostile Claude reading of GPT text of the same size exists.

## 11. Summaries drop conditions

**What the model did.** On 26 November Claude Opus wrote one-page summaries of nineteen findings. Sol checked each against its source, plus one sample page the coordinating session had written: 2 faithful, 8 faithful with minor differences, 10 not faithful. After one correction pass, a second check of the 18 corrected pages found 6 faithful, 9 minor, 3 not faithful. An earlier round of four short summary pages had all four "Not faithful", nearly all for dropped qualifications.

**Why.** Compression. A condition is dropped, or an argued step is written as a rule. Two of the three pages still unfaithful after correction came from the coordinating session's own brief, which had glossed "governs" as "decides alone"; the check read that as claiming no other cause acts. The third was the coordinating session's own sample page. So part of this failure is the coordinator's, also a Claude model.

**What was changed.** Claim, scope and advice are kept apart in every candidate, so a condition has a place to live: "Conditions belong in the scope. The claim's first sentence carries none." A borrowed idea is used only as its author states it. Every summary page is checked against its source for any change of meaning or strength.

**Still unsolved.** The three failing pages were corrected by hand and not checked a third time. Whether GPT-written summaries drift as much is untested.

## 12. Essays bring in facts from outside the pool

**What the model did.** Each round of the main essay on the market (2 and 3 December), written by Claude Fable and Opus, was checked by Sol for facts beyond the pool. The counts by round: eighteen, nineteen, sixteen, about twenty, fifteen. The writers' briefs told them, every time, to use pool facts only. A different essay on 4 December had thirteen facts beyond the pool; five unpooled claims were cut.

**Why.** Not isolated. The memo on model behaviour suggests a process cause (pool facts reach the writer paraphrased) as well as a model's pull toward what it knows. The records cannot separate the two.

**What was changed.** Writers get short cards of the claims they may use, each tied to its fact. The check is narrowed to facts beyond the pool and overstated claims. Every finding was fixed by hand before release.

**Later counts.** The first GPT check of the 24 series essays, on 9 December, raised 643 findings on facts across the set, among 205 findings it marked major holes. After a pass that fixed them, a second check re-read the earlier findings (facts, major holes and contradictions together) and found 607 closed, 261 partly closed and 5 open, and 100 new findings on facts. These counts mix facts beyond the pool with facts stated more strongly than their source allows; the records do not separate them for the series.

**Still unsolved.** The count did not fall across rounds. An instruction to stay in the pool did not keep the writer in the pool; only the check removed what it found. Of the writer behaviours in the record, this is the one an instruction least affected.

## 13. Writers add hedging asides about a source

**What the model did.** Drafting an essay on the record holders (1 to 2 December), Claude Opus wrote: "That's ServiceNow's own announcement. Like everything a platform says about its own product, it shows what's on offer, not what buyers actually run. Still, it's the bet in plain sight." The check, the revision and the final draft all kept it. A Sonnet sweep over seven finished essays on 2 December flagged 103 passages that qualified a source or the evidence to the reader. On 4 December, testing an upgraded section-writer brief, Fable added "This is my reasoning, not a fact".

**Why.** The record traces it first to the brief. The draft brief told the writer to "say once that seller documentation is capability", and another rule asked that reasoning be "said as reasoning". The writer did what it was told, in the reader's face. The memo on model behaviour adds that brief and model tendency cannot be separated here.

**What was changed.** Ruled on 2 December: essays do not hedge about the standing of a source in asides to the reader. Each fact is named for what it is in the sentence that gives it ("ServiceNow announced", "Google lists", "one builder said"); nothing is claimed beyond the fact (an offer is said as an offer, never as use); a limit the argument turns on is stated once, as part of the argument. The rule is in the draft brief and is a check item. In the essays, a source's limit sits in the note beside it: "Limit: holders' own documentation, not observed enforcement."

**Still unsolved.** The sweep of the 103 flagged passages was stopped before rewording; the later drafts were rewritten under the rule instead. The new aside of 4 December shows the habit returning under a new brief; it is logged to watch.

## 14. What a model has seen steers it

**What the model did.** In a pass proposing whole essays (26 to 27 November), three writers (Claude Opus, GPT 6 Astra, Claude Fable) were given the same list of beliefs peers hold. Opus and Fable both opened on the same two sentences from it, word for word: "Labour budgets dwarf software budgets, so price against headcount" and a version of "the data is already in our system, so our agent wins". Astra used the second. An investigation concluded that the apparent agreement of three writers on five subjects was "one list read three times".

**Why.** A model given a list builds from it. The project's rule of moving superseded material out of reach rests on this.

**What was changed.** The list was dropped, and the ground already taken was named in the brief instead. Superseded files move to an archive folder; briefs carry no earlier methods. A test on 30 November showed proposers the essays already written and told them not to propose those again; it found no repeats either way, on one run per writer per arm.

**Still unsolved.** No test shows a model following material marked as superseded, so keeping it out of reach is a precaution, not a measured fix. Research on anchoring in people, gathered later, points to a different remedy: counter-material, not removal.

## 15. A model's report on its own work is not evidence

**What the model did.** No single recorded case in this project's run records shows a model's self-assessment of quality misleading the work. The memo on model behaviour reports such cases from the owner's earlier work, outside this project; they are not told here.

What the records do show is the coordinating session's estimates of cost running low, again and again: a first test branch estimated at 0.3 to 0.55 million tokens took about 1.6 million; a repair estimated at about 800,000 took 1,437,250; four branches estimated at about 8 million took 13,875,740. The scripts counted four characters a token, where Claude measures about 1.65 times that. And a Claude agent that designed one stage of the process later wrote the account of its faults, marking in its own header that it was assessing its own design.

**Why.** A model reporting on its own work has no outside reference. The token case had a concrete cause: the assembly scripts' rule of thumb.

**What was changed.** Large runs are priced from the assembled message, measured, not estimated. Earlier findings go to a fresh model as "claims for you to test, not to accept". A check promised for later is recorded as a hold that the launch scripts read: they refuse to start the dependent run until it is done. That hold was put in on the owner's prediction that a promised check would be forgotten; no recorded run shows a check forgotten and then caught by it.

**Still unsolved.** Nothing shows a model estimating cost well unaided; estimates came right once they were measured. Overruns continued after the change: on 8 December the pass for forces left out cost about 3.7 million tokens against an estimate of 2.9 million, and the redo of the series cost 6.29 million against a quote of 4.6 million that had left out the four part essays.

---

# Failures found between 4 and 9 December

These four were found while the essays now published were being built. Two of them were not a model's doing: one was a script, one was the standard itself. They are told the same way.

## 16. A script hid half the pool from the checkers

**What happened.** On 8 December a writer built a tree on who does the work of deploying agents. Its attacker was handed "the facts the tree cites", listed by a shared script that picks fact ids out of a tree's text. The script's pattern read an id such as X05-26 as X05, which is not an id, and dropped it without a word. In pool version 10.19, 3,557 of 6,658 ids have that shape. In this run the attack lost 14 of the 144 facts the writer had cited. The attacker then called those facts "absent from the checked record", and the revision cut them, the facts on services margins among them. The writer's own inputs had lost 163 facts the same way.

**Why.** A pattern written for the id shapes of an early pool was never tested again as new shapes came in. Nothing compared the ids a tree cited with the ids its attacker was shown. The models did what they should with what they were given: a checker that cannot see a cited fact rightly says it cannot see it.

**What was changed.** The matcher was fixed the same day, with the old one kept for measuring. A check of every tree followed: 13 of the 35 trees then in the library (two have since been archived) had changed because of the fault. "Only two lost a claim outright; the rest were worded more weakly than the facts allow." In the worst, the tree on who decides an agent's access, a regulation and a Microsoft per-call price had been replaced by "no rule in the supplied facts", and the reviser then cut eight more cited facts on its own. On the owner's word five trees were repaired: Claude Opus restored only the places the fault had touched, and a GPT 6.2 Sol check, given facts the repair did not cite, judged each repair. Of the repairs placed, five broke, because they undid a weakening on some other ground; those claims were ended inside the repaired trees. Germany's switching rule, Ramp's move from its own build to an agent company, and Microsoft's price of about a tenth of a cent per call are back in the trees. Every original is kept beside the repaired copy.

**Still unsolved.**
- Eight other trees changed by the fault were left as they are.
- The facts the writers never received cannot be counted back: some first drafts already said "not in the pool" before any check ran.
- No standing check yet compares, run by run, the ids an answer cites with the ids its attacker was shown.
- The failure says something about the two-family check in general: both families were blinded by the same script, and neither could have caught it. It was found by a worker reading the run by hand.

## 17. A claim passed every check because the check could not see what it left out

**What happened.** A tree written on 1 December said an agent company "cannot hold a price above the cheapest" adequate option. It passed its attack, its re-read, the long essay's check, and every check in between. On 8 December the owner read a series essay that carried it and objected that people pay more for things they trust. A sealed Claude Opus and a sealed GPT 6.2 Sol, judging separately, both ruled the claim "stands as narrowed": at renewal the customer pays at most what its best fallback would cost it in full, and a premium above that holds for value the buyer itself sees. The same section also said most holders were not yet charging outside agents; Workday, Microsoft and Atlassian publish such charges.

**Why.** The review set it out in four steps. The tree marked the step as reasoned. "The standard tests a reasoned step for its logic and for facts against it, never for motives it leaves out." The attackers' extra facts were picked by the words of the claim, which are about prices, so none was about a buyer paying more. And the library's pricing principles had never been given to any reader. The long essay later changed the word ("next-best option") but not the claim, and the series went back to "cheapest", because the model sorting points into essays saw the tree's wording far more often than the essay's.

The review then read the whole long essay for the same kind of flaw. "A step predicts what a buyer or holder will do from costs alone and leaves out trust, risk, convenience and the wish for fewer suppliers." It found two more, one of them major by both families' reckoning.

**What was changed.** The restated price claim was carried into the eight trees that held the old one, each corrected copy written by Claude Sonnet and checked by GPT 6.2 Sol. A further pass, run on the owner's word, asked readers of both families what forces each tree left out, each reader checked by the other family. It confirmed 81 major findings across 22 trees, none felling a top line and ten narrowing one. Most findings were forces left out: who decides, approval gates, trust and who bears the risk, the budget owner's need for a predictable bill, habit. The heading check from that pass is now a standing step before the other family's check of a large essay.

**Still unsolved.** The attack's extra facts are still chosen by the words of the claim, which is the blind spot here. The library's pricing principles are still not part of a standard attack. Approval gates and the predictable bill were not on the pass's list of forces; the readers found them anyway, and the report recommended adding both. That has not been ruled.

## 18. A rare move that would be devastating was priced at zero

**What happened.** The long essay said that data a customer's existing feed already gives "earns" a move to take over the record "nothing". On review the four readings split two against two on whether that was a major hole. The owner ruled it major: protection from a move nobody can foresee is worth something. He then asked for the same kind of error to be traced across the essay. A Claude reader and a GPT reader each read the essay, each checked by the other family, with 54 pool facts the essay did not cite. The trace's own statement of the error: "a position is valued by what it gives today, and a rare move by another party that would be devastating is left out, so protection is priced at zero or a dependency is called safe because nothing bad has happened yet."

Both families found three major places. A funding test gave a move no credit for the feed it freed the company from. A rule to sell beside a large holder "where the band still covers its costs" checked only today's band, though the pool records Salesforce's announced change to registration and billing at renewal and Atlassian's overage billing starting on 3 December. And a claim that a holder wins a customer back "only by outbidding that switching cost" was false on the pool's own facts: Slack and SAP narrowed feeds without outbidding anything.

**Why.** The same cause as case 17. A reasoned step is tested for its logic and for facts against it. Nothing in the standard asks what a claim assumes will not happen.

**What was changed.** The owner took all three fixes. The rule to sell beside a holder must now count the meter rate at which the deal breaks even, both contracts' dates and notice terms, a cap or pass-through where the customer agrees, and limited commitments where the deal cannot survive a change. The fixes went into the series essays through the list of ruled fixes their redo was given.

**Still unsolved.** Two items stayed split between the families: whether a lab cutting off its model is a real risk to an agent company that does not compete with the lab, and a lab's changed terms on training with its outputs. The Claude checker's wish to weigh the insurance by how likely the move is stayed unresolved against the owner's ruling. No later check has confirmed that every series essay carries the three fixes.

## 19. Headings say more than their bodies

**What the model did.** In the long essay, both families found the title claim's two main clauses failing as major holes, while the body under them was careful: that "only the company doing the work can collect" the record of how agents decide (the essay's own body says a customer or its auditor can put it together), and that the record is "worth more than the agent". The review named the pattern: "Headings and the title claim say more than the body shows: 'only', 'worth more', 'gives the right', 'why', 'losing'. The body is usually careful and the heading drops its conditions." The heading check added the next day found GPT marking nine headings that dropped conditions their bodies state. When the long essay's lagging sections were then rewritten under fixed headings, the GPT check found ten more major holes, most of them in what the headings claimed. The rewrite had to keep every heading, so it narrowed the body instead, and in two parts the body ended up saying less than its heading.

**Why.** The review's own guess, marked unchecked: compressing each section into a strong heading that says "so what?" without carrying the body's conditions up with it. The headings were the owner's to rule, walked one by one, and a rule of 8 December asked that each heading lead with the so-what. A rewriting model told to keep a heading fixed can only change the body.

**What was changed.** The headings went back to the owner's walk, part by part, and were narrowed there. The walk is now written down: the so-what of a heading is pushed only as far as the body below it allows. Eleven headings became questions, or questions with their answers, on 9 December. In the series, the large essay states each step and links down to the essay that argues it, so a heading's conditions have one place to live.

**Still unsolved.** The second GPT check of the 24 series essays raised 99 new findings it marked major; on the one essay sampled, most were narrowings of scope. A targeted pass by Claude Opus then fixed those findings with every heading held word for word; the released essays are that pass's output, and they have not been checked again. Some headings stand in the owner's own words.

---

## Limits that cut across all of this

- **Every comparison between families is tangled.** Usually Claude wrote and GPT checked, or the reverse, and when two judges sat, one shared the writer's family. Only a handful of tests put both families on the same text in the same role.
- **The brief caused much of what looked like character.** Where proposals came out small, claims withdrawn or judging too strict, the post-mortems traced it mostly to the brief, in both families. The coordinating session that wrote those briefs is itself a Claude model.
- **Most fixes have no measured effect of their own.** The firmest results are before-and-after changes of a whole brief: revision under a corrected brief (three of three withdrawn, then five of five kept) and the written standard (no candidates, then five standing). Most single lines in a brief have no measured effect.
- **Both families can share a miss.** The crossing facts of case 1 were found by a script, not by a model of either family. In case 16 a script blinded both families at once, and a person reading a run found it. In cases 17 and 18 both families passed a claim until the owner objected.
- **The pair is expensive.** One cross-check of a sales package cost 777,000 tokens; one round of the main essay about 1.7 million, mostly because of the size of the message to the checker.
- **The cross-check's record is the project's own count.** In 9 of 9 sealed runs the project examined where one family wrote an essay or package and the other checked it, the check found a major hole or a factual slip and the writer's repair removed it; the count covers GPT models before 6.2 and was not independently checked. A check finding a fault every time does not show that every fault it found was real.
- **The upgraded writer briefs of 4 December, which carry many of the fixes above, went into force untested,** by the owner's ruling ("No tests at all"); the first real piece written on each route is its test.
