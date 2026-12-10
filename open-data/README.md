# Agent-market fact pool (open copy)

6,683 source-quoted facts about the market for AI agents that do operational work inside companies' record systems (Salesforce, ServiceNow, Workday and similar), a register of 344 searches that found nothing or little, and the frame the facts are sorted by: for each fact, the party it concerns, the question group it answers, and which main questions two models (GPT and Claude) each marked it for.

Gathered from public sources between 2026-11-07 and 2026-12-10. Copy of pool version 10.21.

## What a row is

One row is **what one named source said, in its own words, with a link, checked against that source.** The check shows the source said it. It does not show the statement is true. "Salesforce says most large customers run agents" is a fact about what Salesforce said. Nearly two in three rows are a seller describing itself, so read `source_type` and `speaker_side` before you count anything.

Opinions and forecasts are not in this file. Rows from the project's own counts and withdrawn rows are left out.

## Files

| File | What it holds |
|---|---|
| `facts.csv` / `facts.jsonl` | The facts, same content in two formats. 93 columns: the 34 of the first release plus 59 on dates, filings, procurement records, page changes, regulation and surveys (see the data dictionary) |
| `searched-not-found.csv` | 344 dated searches and what each found. A claim that "nobody publishes X" needs a row here; without one the pool is silent, not empty |
| `frame/placements.csv` | For each fact, the party or parties it concerns and its question group, with a one-line reason |
| `frame/question-tags.csv` | For each fact, which of 37 main questions it bears on, from GPT and from Claude separately, so you can see where they differ |
| `frame/party-groups.csv`, `frame/parties.csv`, `frame/question-groups.csv`, `frame/question-codes.csv` | The 15 party groups, the 56 parties, the 8 question groups and the 37 main questions, so the codes above can be read |
| `frame/HOW-THESE-WERE-MADE.md` | How the frame, the placements and the tags were made and how far they were checked |
| `summary.json` | Counts by check status and source type |
| `DATA-DICTIONARY.md` | Every column |

Placements and tags are **pointers for finding facts, never evidence.** A Claude sample of 97 placements differed from GPT's on 30. GPT marks more than twice as many questions per fact as Claude does.

## How far each row is checked

Read `check_level` and `check_mark`.

- `two-family` (4,120 rows): one model family gathered it and a second run and a Claude model each checked quote, date and figures against the page.
- `one-family (GPT) plus Claude sample` (1,156): checked by GPT, with a sample re-checked by Claude. Correction rate in the samples was about 5%.
- `one-family (GPT); Claude check owed` (397): GPT-checked only. Pages that refuse automated access, JavaScript-only pages and archive copies are over-represented here.
- `unrecorded` (1,009): checked before 2026-11-17 by methods not logged as two-family. No check level was recorded for these; treat them with care.
- `check_mark`: `verified` (4,707), `corrected` (1,958, the claim was fixed to match the source), `unverified` (18, kept and marked, page not opened or unreachable).

## Things to know before using it

- **Seller-heavy.** `seller-said` is 4,373 of 6,683 rows (`speaker_side` "seller about itself": 3,956). Customer, public-body and third-party rows are the counterweight.
- **Archive copies.** 925 rows are checked against a web.archive.org copy, flagged `archive_copy`. The archive shows the page was live by the capture date, never the date of a change.
- **Quotes are shortened or blanked.** Quotes over 500 characters are cut (`quote_truncated`), except records from public bodies. This also applies to `quote_before`, `quote_after` and `question_wording`. Quotes from social posts (148 rows) are blank (`social_source`) because of handles and platform terms; the claim and link remain. Posters' handles elsewhere in a row read `[handle removed]`. The full text is at the link.
- **Figures compare only like with like.** `unit`, `metric`, `period` and `population` are there so you can match them. `figure_basis` says whether a figure was announced, measured or estimated. A published price is not a price paid.
- **Same event, several rows.** `event_key` names the event or record several rows describe (filled for 3,482 rows). Do not count them separately.
- **Coverage is uneven.** US enterprise software and procurement filings are dense. Renewal, expansion, margins, private contract terms and prices paid after discount are close to empty, and the register says so.
- **The frame is oldest-third-shaped.** The party and question frame was built after the first 1,800 or so facts were gathered, and later gathering was steered by it. The oldest third of the pool leans toward the questions the frame was built around.
- **Not a census.** Each search is one dated, tool-limited look. Pages that blocked the fetch were not read.

## Provenance

Gathered by GPT models with web access, checked against the source by a second GPT run and by Claude Sonnet, then entered by script. The checks catch misquotes and wrong figures; they do not judge whether the source is right. Nothing in this file comes from a model's memory. Placements and tags are model output, described in `frame/HOW-THESE-WERE-MADE.md`.

## Licence

CC BY 4.0 for the data, the tags and frame and all text (`LICENSE.md`); MIT for scripts (`LICENSE-MIT.txt`). The quoted text remains the property of its sources; follow each `url`'s terms before reusing a quote beyond short citation.

## Availability

This pool is available to download with the Agent Market series.

## Audit documents

The audit documents of the pool (the blind-spot runs, the tagging and the rest) follow after the essays are out. Link: to be added here.

## Rebuild

`tools/export_open_pool.py` in the source vault builds this folder from the full pool.
