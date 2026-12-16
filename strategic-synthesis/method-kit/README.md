# Sealed writers, cross-family attackers: a method for research you can trust

How a one-person project built a checked-fact analysis of a market with AI models doing the writing and the judging, and kept the work honest. This is the method, cut down so you can reuse it. It comes with two small scripts and a worked example. It is not the full pipeline of nearly 300 scripts it was built in.

Nothing here makes a claim true. It makes a claim **traceable, tested by someone who did not write it, and judged by a stated standard.**

## The six rules

**1. Only checked facts are evidence.** A fact is what one named source said, with a link, checked against that source. Nothing a model wrote and nothing a model remembers counts, for or against. Keep opinions and forecasts in a separate file. (The open dataset beside this kit is built this way.)

**2. The model that writes or judges is sealed.** One message in, one answer out. No tools, no web, no files, an empty working folder. The message is assembled by script from files you control, so you can see exactly what the model saw and rerun it. The model cannot quietly fetch a fact that flatters its argument.

**3. One family writes, the other attacks.** If a Claude model writes, a GPT model reads, opposes or judges it, and the other way round. Two models of one family share blind spots. Apply this to analysis you want others to rely on; for your own memos and drafts it costs more than it earns.

**4. The attacker also sees facts the writer did not choose.** Pull them by script from the whole pool, by the words of each claim under test (`scripts/pull_uncited.py`), and tell the attacker so. In this project three attacks in a row missed evidence against a claim because each saw only the facts the writer cited.

**5. Only a major hole fails a claim.** Judges drift towards faulting everything. `standards/major-hole-standard.md` fixes what counts as a fault (the claim is false, leads to the wrong choice, or asks for a move no capable person would make) and what does not (an objection that merely exists, missing evidence, a tie with a rival account, thin footing said as thin, an obvious claim). Put the same standard word for word into the writer's brief and the judge's brief, by script, so they cannot drift apart.

**6. Save everything word for word.** Every message sent and every answer returned, with model, time and token counts. A corrected text is a copy; replaced files move to an `archive/` folder. Nothing is deleted. Afterwards you can say what each model saw and said.

## The loop

1. Build the pool of checked facts (a gatherer finds them; a second run and a model of the other family check each quote, date and figure against the page).
2. Writer, sealed: the question, the standard, the relevant facts. It returns a claim with its reasoning.
3. Attacker, sealed, other family: the claim, the same standard, the facts the writer cited, and further facts pulled by script that it did not cite. It returns stands, narrowed or defeated, and names each hole.
4. Revise once from the attack. The revision is a new file beside the old one.
5. Where the attacker defeated a step, the writer may narrow or cut it. A writer's own narrowing is not a ruling; the owner of the work decides.

`scripts/assemble_message.py` builds the message for steps 2 and 3. `example/` holds a real run of the assembly on 120 facts from the open dataset: the task, the claims, the facts, and the finished message. No model is called in the kit; you send the message to whichever model you use.

## Sealing a GPT run (what this project did)

With `codex exec`, per run and without touching your config: read-only sandbox, project instructions off, skills and plugins off, web search disabled, shell and MCP tools disabled, started in an empty folder, brief on stdin, answer and a record of model, effort, time and tokens written to the run folder. The exact list was tested on codex-cli 0.163.0 in November 2026; flags change, so re-test before relying on it. Two things the CLI could not switch off then: a user-level global instructions file still reached the model, and sub-agent tools were still offered. Run it from an account with no personal global instructions if that matters to you.

For Claude, the same principle: call the API directly with one user message and no tools, rather than a coding agent.

## What this does not do

- It does not prove claims. It finds the ones with no major hole that two families agree on.
- The two families share faults: both can miss the same thing, and both can accept a seller's description of itself. Facts spoken by a seller about itself are a fact that it said so, not a fact about the customer.
- It costs. A full write, attack and revision ran from a few hundred thousand to about two million tokens per claim in this project. Price large runs before launching them.
- It is as good as the pool. Thin footing stays thin; say so in the claim.

## Two honest data points

The project's own review of its runs reported that cross-family checks found real defects in nine of nine runs it examined. That review is the project's own account, covers Claude Opus and GPT 6.1 Sol and 6 Astra, and was not independently verified.

In a blind benchmark on ten frozen questions, answers written from the facts plus the claims this method had checked beat answers written from the facts alone on 8 of 10 questions, with none lost, when every writer had the same reasoning techniques. Attacked afterwards by a rival model, the answers built on checked claims were defeated once in 20, against 8 in 20 for facts alone. GPT models judged it, not people.

Treat both as encouraging, not as proof.

## Files

| Path | What |
|---|---|
| `standards/major-hole-standard.md` | The judging standard, adapted from the project's own |
| `scripts/assemble_message.py` | Builds one sealed message from task, standard, cited facts and pulled facts |
| `scripts/pull_uncited.py` | Pulls pool facts the writer did not cite, by word overlap with each claim |
| `example/` | A runnable example on real rows of the open dataset |

Run the example from this folder:

```
python scripts/assemble_message.py example/task.md example/cited-facts.jsonl --standard standards/major-hole-standard.md --claims example/claims.txt --pool example/pool-sample.jsonl --per-claim 4
```

Licence: MIT for the scripts (`LICENSE-MIT.txt`); CC BY 4.0 for the documents and standards (`LICENSE.md`).

[Download the whole kit](/strategic-synthesis/method-kit.zip).
