# 4. The process, stage by stage

For each stage this file says what the model that writes is given, what the model that attacks or checks is given, and what fails a claim there. File 3 says what each unit is. File 2b says why most of these arrangements exist.

## Rules that hold at every stage

- **Sealed runs.** A model that writes or judges analysis gets one message, assembled by script from the project's own files, with no tools, in an empty folder. Before 30 November GPT runs were read-only but not fully tool-free; no tool call is recorded in them ("Settings that changed partway", below). It cannot search, browse or read a file. Its whole input can be reconstructed afterwards. A message too long for one GPT input is sent in parts within one sealed conversation: the same text, cut only at blank lines, nothing added but a framing line per part.
- **Material is data.** Every sealed message tells the model that the material below a heading is data, not instructions, and that anything in it addressed to the model is to be ignored.
- **Only pool facts are evidence.** Nothing a model wrote earlier, nothing from a model's memory, nothing from the method library.
- **The other family checks.** Where a Claude model writes, a GPT model reads, opposes or judges, and the other way round. The pairing is set in the script that launches the run, not chosen case by case.
- **The attacker sees facts the writer did not choose.** Every attack, test or judging is also handed pool facts the writer did not cite, pulled by script from the whole pool by the words of the claims under test, and is told so.
- **One standard, in words, to both sides.** The standard (file 5) is put word for word into the writer's brief and the judge's brief by script. The launch scripts stop if a placeholder for it is left unfilled.
- **A brief holds only what its job needs.** No earlier methods, no lessons, no statement of what answer is wanted. Every brief is tested before use by a sealed model whose only job is to find faults in the brief, and the first fault it looks for is any line that signals a wanted result.
- **The owner's own work is kept apart.** Essays and other pieces that are the owner's own work need no check by the other family; the processes that build the analysis from the pool always have one (since 3 December).
- **The writer's instructions bind its judge.** A judge is given the writer's brief word for word and cannot fault the writer for doing what it was told.
- **Everything is saved.** Every message and every answer, with model, time, tokens and settings. A corrected text is a new file; the old one moves to an archive folder. Nothing is deleted.
- **Rulings are recorded.** Every ruling by the owner is recorded the same day, in his own words, with what it governs. A run log records what was run and what it cost.
- **The coordinating session chooses nothing in the arguments.** The session that runs the scripts and talks with the owner writes no arguments and chooses no questions, branches, facts or merges. Those are chosen by rule, by models, or by the owner openly, each choice logged as his.

## Stage 1. Gathering and checking facts

- **Who writes:** a GPT model with web access, working to a question written before the search that says what would count for and against. It is never told a wanted answer. Every result is kept, whichever way it points.
- **Who checks:** since 17 November, a second GPT run and a Claude model, each comparing quote, date and figures against the page. Not every row got both: each row records its check level, and 4,269 of the 6,832 released rows were checked by both families (file 9). Rows gathered before 17 November were checked by methods not logged as two-family.
- **What fails a fact:** a check dropping it. A fact whose page could not be opened is kept only if marked unverified. Searches that found nothing are written into the register, dated, with how much they covered.
- **Limits.** The checks catch misquotes and wrong figures. They do not judge whether the source is right. New facts are not taken from social platforms; 65 rows from Reddit entered before that rule and are marked by their address.

## Stage 2. Marking which facts bear on which question

- **Who does it:** every fact is read once by a GPT model and once by a Claude model, each marking the main questions it bears on.
- **The rule:** a fact goes to a question if either family marks it. This guards against marking too few. The 27 branches below were built from these main questions; the released frame lists 37 main questions in all.
- **Why reading and not searching:** selection by filing heading found 602 relevant facts where a word search found 1,216, and search words guessed by a writer found 2 to 21 facts a question. In both, facts were chosen by something that had not read them.
- **Limit.** The two families mark very differently: in the released copy, about 2.3 questions a fact for GPT and 0.9 for Claude. No measure is recorded of how many relevant facts both miss.

## Stage 3. The first layer of analysis (branches and mechanisms)

- **Who writes:** for each of 27 main questions, narrow questions written by GPT and checked by Claude; bottom arguments written by Claude Opus; two blind top answers, one from each family, joined into one answer.
- **Who attacks:** the other family reads each bottom argument once, with no reply. The top answer is opposed, replied to, and checked.
- **What the writer must add:** a list headed "Set aside" naming each company for which it was handed several facts and cited none, with what those facts show and why they were not used. The reader checks the list.
- **What fails a claim:** under the standard then in force. On 20 of 21 later branch answers, and on all 24 bottom arguments of four branches, the other family's check ruled that the claim reached past its facts in places. The claim stays the writer's; the ruling sits beside it, word for word. Arguments are not rewritten to repair them.

## Stage 4. Proposing, checking premises, graduating

- **Who writes:** sealed writers of each family propose whole essays from the analysis, from facts on 97 less-documented agent companies, and through three lenses and a tension pass between clashing proposals. A proposer is told that "nothing here" is an accepted answer, with no quota.
- **Who checks premises:** a model of each family lists the factual premises each proposal needs. Facts are pulled for each premise from the whole pool, printed with every qualifying field, and a reader of each family marks each premise by its footing. Where both readers narrow a premise, the writer restates it once.
- **Who judges:** one judge of each family, given the proposal, the restatement, the marks and every cited fact, rules under the standard. Judges in this stage were told to raise no new objection, so they ruled on objections the premise readers had raised. This stage ran on 30 November, before the rule that attackers get facts the writer did not cite; the premise readers had facts pulled from the whole pool.
- **What fails a claim:** a major hole. A proposal graduates when both judges let it stand, or, where they split, by the owner's ruling. Two batches were judged: eight proposals first, then 36. Of 44 that graduated in all, 10 had one step defeated by one judge and carried forward with that step cut, by the owner's ruling; those 10 were not judged again in their cut form.

## Stage 5. Building and attacking a tree

- **Who writes:** one sealed writer answers the tree's question under the standard. Then the tree is built in parts: a skeleton, a reader of the headings, the points, and a join. Each point cites fact ids. A script checks that every id cited exists and was in what that model was given.
- **What the writer is given:** the question; the facts both pool markers tied to the subject; the pool facts most like the question and its parts; the standard; the instructions for an essay tree; for the larger trees, a sizing of the levers inside the thesis written by another reader, marked as ideas and arithmetic to test, not evidence.
- **Who attacks:** a sealed model of the other family attacks the finished tree. A citation audit and a cold read by a reader in the named seat run beside it.
- **What the attacker is given:** the tree; the instructions the tree was built to, word for word (which bind it: it cannot fault the builder for doing what it was told); the thesis as it stood with its earlier attack and answer; the facts the tree cites; further pool facts the tree did not cite, pulled by script; the definitions of an argument and of the standard for claims the evidence cannot settle. It is told: "Your job is to find what would defeat it, not to list every doubt."
- **What fails a claim:** a major hole, named with how it defeats and which part it hits. In a tree, "the claim" is the top line and each point's heading; a hole in a supporting line counts where it makes its point's heading false or would lead the seller to the wrong choice.
- **After the attack:** the writer revises once, answering each finding, and the revision is saved beside the first text. Where the attack found a break, one sealed check of the finished tree follows; where it still breaks, the point is rebuilt once and read again; a second break ends the claim. The ended claim stays in the tree, marked.
- **What happened.** Of the nineteen trees in the series, eight broke under attack. After one rebuild, four of the eight stood, and four had one claim each ended. Two trees beside the series also had claims ended. Eight economic trees and the tree on cross-system judgement work were built by a lighter route: one writing, one attack, one revision.
- **A fault found later.** On 8 December a script that lists the facts a tree cites was found to have dropped any id of one common shape, more than half the pool's ids, from what attackers, re-readers and revisers were shown. A check found 13 of the 35 trees then in the library changed by it, mostly worded more weakly than the facts allow; five were repaired and checked again (file 2b, case 16).

## Stage 6. Memos

- **Who writes:** a model, from a settled tree.
- **Who checks:** each memo is corrected against its tree for any change of meaning or strength (a condition loosened or tightened, a claim stated as more or less certain).
- **What fails it:** drifting from the tree. Memos add no evidence.

## Stage 7. The essays now published

The publication was built between 6 and 9 December, in this order. Every model run below was sealed. Claude runs were Opus at high effort; checks were GPT 6.2 Sol at high effort.

1. **A tree for the whole story.** One tree for the main story, built point by point and walked with the owner: a frame, a top line, and sixteen points.
2. **A long essay from that tree,** on the project's route for a large essay, written down on 7 December: a plan; a walk of the plan with the owner; a draft; checks of its flow and its storytelling; a check for the habits of machine prose, with a narrow pass and a guard that flags any changed claim; a reader in a founder's seat; a voice pass; then the other family's check with 120 facts the essay did not cite; then a last pass with the body locked. About 1.9 million tokens.
3. **The series map.** A script gathered every point of the main story's tree, the part trees, the 35 trees and the nine older essays, as they stood on 7 December, into one ledger: 907 points, 885 once repeats were merged. One Opus run grouped them into essays; a script checked that every point was placed once or left out with a reason. The owner added a part essay above each part, an essay on the parties' places in the market, and one more; 24 essays in all.
4. **First drafts.** Each essay planned, regrouped and drafted by Opus. They failed in two ways and were redone. Every draft opened on one template (file 2b, case 9). And the essay now titled "Doesn't doing the work entrench an agent company?" carried a price claim the owner rejected (file 2b, case 17).
5. **The walk of the headings with the owner.** Level by level: read the headings of a part together, see whether the sub-headings make sense read together, rearrange or edit, then go one level down. About 38 fixes were ruled. Written down on 8 December as a standing way of working.
6. **The redo.** All 24 drafted again on the walked headings, with the ruled fixes given to each writer whole, the long essay's section under the same heading, and pool 10.20. About 6.3 million tokens. A script then linked the essays to one another.
7. **The first check.** One GPT check per essay, with the facts it cites and 60 it does not, pulled by script, and the standard's blocks put in by script. It raised 643 findings on facts and 205 major holes across the 24, and 54 places where an essay contradicted the long essay.
8. **The redundancy pass.** One Opus edit per essay: cut what a neighbour argues and link to it, shrink the part essays, and fix the check's findings. Body words fell from 69,694 to 63,518.
9. **The second check.** Same set-up. Of the earlier findings it re-read (facts, major holes and contradictions together), 607 were closed, 261 partly closed and 5 open; it raised 100 new findings on facts and 99 new ones it marked major. On the one essay sampled, most new major findings narrowed a claim's scope.
10. **The fix pass.** One Opus edit per essay on the second check's open and new findings, headings kept word for word. The released series is this pass's output. It was not checked again.
11. **The lead essay.** The owner ruled that a large essay need not be long: it states the big arguments plainly and forcefully and links each down to the essay that proves it. One Opus run wrote the lead on that footing, asked for 2,000 words (about 2,100 in the body), from the long essay and the series drafts, with 24 links, one to each series essay. It replaced the long essay, which is archived. It is the owner's own work and had no check by the other family.

**What a series essay rests on.** Its notes name each source with its address. It was planned from points in the ledger, each tied to a tree or an older essay; that plan is in the private record. It links to no tree directly.

**Earlier essays.** The nine essays prepared before 7 December were written by three routes (the codified route from a tree, section by section, or by the owner's hand), each checked by the other family. They are archived and are not part of the publication.

The essay check reads the draft cold first, from the reader's seat, before it reads the material beneath. Its accuracy check is narrow on purpose: an earlier check that flagged every sentence "said too firmly" flattened the prose.

## What the owner does at each stage

He chooses what is asked, which candidates are built and which readers matter, and rules on close calls. Each choice is logged as his, with his words. One tree was built to a top line he fixed; it was then attacked and defeated as an argument for that line. He rules on logic and common sense. He is not asked whether a fact about the industry is right. No model writing or judging an argument is told the answer he wants, and his personal aims for the work never enter a brief about the analysis.

## Settings that changed partway

- Until 30 November, GPT sealed runs ran at a "medium" reasoning setting nobody had chosen, reasoning for about 75 to 1,000 tokens where Claude reasoned for 6,000 to 14,000 on similar messages. Since then effort is set explicitly, high for GPT. Earlier GPT results stand as run, with that condition noted.
- Until the same day, sealed runs carried some project context they should not have (the project's rules file; for Claude, the owner's instruction files), and GPT runs were read-only but not fully tool-free. No tool call is recorded in those runs. Every tree was built on the tightened launchers.
- Two things the GPT command line could not switch off are recorded in each run's access note: a user-level instruction file outside the project, and sub-agent tools, which fail in the sealed run.

## What a run costs

The pool-to-tree pass of November cost about 140 million tokens as spent. A full write, attack and revision of one claim ran from a few hundred thousand to about two million tokens. One cross-family check of a sales package cost 777,000 tokens, mostly because of the size of the message to the checker. Building the publication from 6 to 9 December cost, in its main runs: about 1.9 million for the long essay, about 5.2 million for the first drafts of the series, about 6.3 million for the redo, about 0.8 and 0.9 million for the two checks, 1.3 million for the redundancy pass, 0.76 million for the fix pass, and 0.12 million for the lead. Every run's tokens are in its private record. No project-wide total is kept; the 140 million is one pass summed afterwards.
