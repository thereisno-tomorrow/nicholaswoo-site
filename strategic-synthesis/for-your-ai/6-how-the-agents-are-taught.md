# 6. How the agents are taught to think

The full account is released as https://nicholaswoo.xyz/strategic-synthesis/how-i-teach-my-agents/, written in the owner's first person, with the procedure beside it in https://nicholaswoo.xyz/strategic-synthesis/how-a-brief-is-built/. This file says what those two hold and how they connect to the failures in file 2b. It adds nothing they do not show.

## The starting point

When the project looked back over several weeks of heavy use of Claude and GPT models on this analysis, the faults that first looked like a model's character traced back, in many recorded cases, to what the brief had asked for. Proposals came out too small, essays flat, writers withdrew good claims, judges faulted everything. In each case a changed brief changed the result. One instance: a revision brief that praised withdrawing got three withdrawals out of three, from either family; the corrected brief, with the same writers, got five of five kept.

So in this project, teaching a model to think means writing the conditions it thinks under. The owner does it at two levels.

- **In conversation**, with a working model, he hands it a move that opens its thinking. Define the word first, then think in the abstract, then converge. Look at the opposite of the problem. Run a pass for blind spots, then run one over that pass. Ask how a human expert would do it. Label an untested idea "Experiment:" so the model treats it as something to try and report on, not a ruling.
- **In the brief** a sealed model receives, he fixes how it judges: the standard written out in words, the evidence it may use, the facts it did not choose, the answers it may give. This level is where the measurable results are.

## Each behaviour and the move against it

The memo pairs ten observed behaviours with the move used against each, quoting the brief that carries it. In short:

| What the models did | The move in the brief |
|---|---|
| Dropped what was in front of them | The writer ends with a list of what it set aside, and every reader checks the list |
| Treated their own report on their work as evidence | Earlier findings go to a fresh model as claims to test; a promised check is a hold the launch scripts enforce |
| Drifted stricter when the standard was unwritten | One standard in words, put by script into the writer's and every judge's brief |
| Did what the shape of the task implied | No wanted result in any brief; "nothing here" is an accepted answer; a writer's withdrawal is not a ruling |
| Saw only the facts they were handed | Every attacker gets pool facts the writer did not cite, pulled by script |
| Were steered by what they had seen | Earlier material is moved out of reach, not marked old |
| Were judged leniently by their own family | The other family checks, set in the launching script |
| Dropped conditions and stretched single cases when summarising | Claim, scope and advice kept apart; a borrowed idea used only as its author states it; pages checked against their source |
| Wrote big (one family) or small (the other) | Boldness asked for in the claim, care in how it is built; "strongest" defined as best supported, not boldest |
| Gave up common sense when asked for rigour | A practicality test in the same standard as the rigour tests |

For each pair the memo also sets out what published research on human reasoning says about related behaviour in people, where a parallel was found. All of it was read as abstracts. It documents the problem in people. None of it tests a remedy on language models; the run records are the only evidence of that, and for most single lines in a brief the records show no effect of the line on its own.

## What the briefs do that the owner's own account does not name

The memo's Part 3 lists moves the briefs carry that the owner's account of his practice does not list, because they were written by the coordinating model sessions from his rulings, tested and revised. Among them: list every chosen number and vary it; read each fact for what it can carry; look at the conduct from another party's seat; before calling a point open, ask what turns on it; build the strongest rival before reading how the writer handled it; follow advice one move further, to the reply of the party it costs; give judges a closed set of verdicts that includes "cannot tell"; read an essay cold, from the reader's seat, before the material beneath it.

## The procedure

https://nicholaswoo.xyz/strategic-synthesis/how-a-brief-is-built/ gives the steps from the first question to the other family's check: write the question and the seat of the person who will act on it; write the standard once, in a shared file; write the writer's brief; write the facing briefs with the same blocks; test the briefs on stand-in material with a sealed model whose only job is to find faults in them; assemble each message by script; add, for every attack, facts the writer did not choose; run it sealed; send it to the other family; save everything. The method kit (`method-kit/`) holds a cut-down version: the standard; a script that assembles one sealed message from a task, the claims and the facts, putting the standard in word for word and stopping if anything is left unfilled; a script that pulls, for each claim, the pool facts most like it in wording that the claim does not cite; and a worked example on real rows of the open data, whose assembled message the scripts reproduce exactly.

Since the memo was written, the writer briefs it describes were upgraded with its findings (4 December) and put into force without tests, by the owner's ruling. One lesson came after it: briefs for the series essays that set rules for an opening produced one template across eighteen drafts, and were loosened (file 2b, case 9).

## Limits

- The memo's account of the owner's conversational moves comes from his own record of his prompts, which is outside this project and not released. Several of those moves were never seen in this project's records; the memo says which.
- The memo's confidence figures ("held at 90%") mean the direction is expected to hold on a fresh run of similar work. The size of any effect is not known.
- What has not been tested: Sol and Opus attacking the same text; GPT runs repeated at high effort over the same early work; whether superseded material still steers a model; any single-line test of the moves in the briefs.
