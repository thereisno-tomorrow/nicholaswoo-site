# 9. The pool, and how to use the open data

The pool is the ground of everything in these files. The open copy is in `open-data/`. Its own README and data dictionary describe every file and column; this file says what the pool is, how it can be used, and where it is thin, with counts taken from the files on 9 December 2026.

## What it is

- **6,832 rows** in the open copy on the site, refreshed in mid-December 2026 from a working pool of 6,949 rows: 6,814 verified or corrected against their source, and 18 kept and marked unverified. The working pool's other rows are the project's own counts, opinion rows and withdrawn rows, which are left out.
- **344 searches that found nothing or little**, in `searched-not-found.csv`, each dated, with how much it covered: 240 thin, 54 private, 48 none, 2 not applicable. All 344 were run between 14 and 17 November, before the pool grew by about two thousand facts; some gaps they record may have been filled since, and this has not been checked. The working pool's register has 353 rows (nine were added on 8 December from a search on deployment work); those nine are not in the open copy.
- **The frame**, in `frame/`: for each fact, the party or parties it concerns (15 groups, 56 parties) and its question group (8 groups); and, for each fact, which of 37 main questions a GPT model and a Claude model each marked it for.

A row is what one named source said, in its own words, with a link, checked against that source. The check shows the source said it. It does not show the statement is true.

## How far each row is checked

The column `check_level`:

| Level | Rows |
|---|---|
| Checked by both model families | 4,269 |
| Checked by GPT, with a sample re-checked by Claude (about 5% corrected in the samples) | 1,156 |
| Checked before 17 November by methods not logged as two-family | 1,009 |
| Checked by GPT only; Claude check owed (pages refusing automated access are over-represented) | 397 |
| Read by the project's owner | 1 |

The column `check_mark`: 4,780 verified; 2,034 corrected (the claim was fixed to match its source); 18 kept and marked unverified (page not opened or unreachable).

## Ways a model can use it

These are uses the files support. Which to make is the owner's call, not these files'.

- **Trace a claim.** Find a fact in an essay's notes by its source address, then read the row: who is speaking (`speaker_side`, `source_type`), whether money was offered, committed or paid (`offered_or_paid`), the quote, and the check level. File 8 does this for three facts.
- **Test a claim against facts it did not cite.** The method kit has two scripts. `method-kit/scripts/pull_uncited.py` pulls, for each claim, the pool facts most like it in wording (plain word overlap) that the claim does not cite; this is the pull the project's attackers were given. `method-kit/scripts/assemble_message.py` builds one message from a task, a standard, the cited facts, the claims and, if asked, the pulled facts, calling no model; its output for the kit's example is `method-kit/example/message.md`.
- **Look for what the analysis missed.** Rows the trees never cite are evidence like any other.
- **Audit the pool against a team's own numbers.** See the section below.
- **Build arguments of your own.** The standard in `method-kit/standards/` and the definitions in file 3 are the rules the project's own arguments were held to.

## Auditing the pool against your own numbers

The pool holds what sellers, buyers and others have said publicly, each row marked with who said it. A team that holds its own figures (prices it paid, renewal terms it signed, usage it measured) can set them beside those public statements, privately, with its own model reading the flat files (`facts.csv`, `facts.jsonl`, `searched-not-found.csv`). Nothing has to leave the team. Because a row records what a source said, a mismatch between a row and a team's figure is a finding about that source's statement; the row still records correctly what was said. What a team finds belongs to the team. If it chooses to send anything back to the project, it is treated as a lead for research and never as pool evidence.

A row is evidence that its source said what the row records, at the linked page. A search with no row in the register or the facts file is unexamined, not settled. Cite a row by its `id` with its source and date; the ids are the same in the open copy and the full pool. A register row has no id and is cited by its subject and run date. The columns are defined in `open-data/DATA-DICTIONARY.md`.

Four worked questions, each checked against `facts.csv` and the register on 9 December:

1. **"We pay a price per resolved ticket. How does that compare with published prices?"** Row `X155` (HubSpot company news, published 13 April 2026): HubSpot changed Breeze Customer Agent pricing from $1.00 per conversation to $0.50 per resolved conversation from 14 April 2026. Seller about itself, offered, check level unrecorded, verified. Row `E76` (Fin and Salesforce pricing pages, no publication date): Fin lists $0.99 per service outcome, with a 50-outcome monthly minimum on another helpdesk; Salesforce lists Help Agent Resolutions at $2 per resolution; the row says these are different billing units, not a matched comparison. Seller about itself, offered, check level unrecorded, corrected. Both are list prices and each counts a different unit. A team's paid price can be compared with one only where its contract counts the same unit; where it does not, the figures sit side by side, marked as not comparable. The register's search "Discounts, commitments and free capacity buyers say they received" (17 November 2026, coverage thin) is the search that looked for exactly the paid figure a team's own invoice would hold.

2. **"What do the public records say about renewal, and how does that compare with our contract?"** Row `HO-H02-04` (Salesforce, published 1 June 2026): under Salesforce's standard Global MSA, absent an order-form override, subscriptions renew automatically for one year unless a party gives at least 30 days' written notice. Seller about itself, offered, checked by both families, corrected. Row `F06-01` (Salesforce filing, published 4 December 2024): trailing-twelve-month attrition, the reduction or loss of the annualised value of customer contracts, was about eight percent as of 31 October 2024, excluding Slack self service. Seller about itself, checked by both families, corrected. The first is a default term; a team's own order form shows whether it overrides it. The second measures contract value lost across all customers, not the share of customers who left; a team's own renewal history is one buyer's record and sits beside that aggregate as one case.

3. **"Has anyone published what customers do with an included AI allowance after renewal?"** The register holds several searches on this for ServiceNow's included Assist allowance, run on 15 November 2026 and judged "private", for example "After the renewal, the customer's AI use stays at or above the included Assist allowance it had before cutting fulfiller licences" and "At renewal, a ServiceNow customer that drops fulfiller licences after automating staff work expects its Assist use over the new term to exceed the allowance included with the licences it keeps." No public record of a customer's order forms or consumption before and after a renewal was found. A team with those records holds the evidence the public record lacks.

4. **"A vendor says a named customer runs its agent in production. How firm is that?"** Row `J01-25` (Fujitsu's own Agentforce brochure, no publication date in the row): the start of production Agentforce operation at Fujitsu's Salesforce support desk is dated 25 January 2025. Buyer about itself, in its own document; checked by both families; corrected. Row `X281` (a post on X, published 31 October 2026): a technology chief says an internal support tool won 98.5% of simulations on 100,000 historical tickets after a $60,000-a-year vendor proposal, and stayed in shadow mode. Buyer about itself; a social source, so the quote is blank and the link holds the text; check level unrecorded, verified. The first is a company document checked by both families; the second is one operator's post, and the row does not say what the tool was measured against. A vendor's statement about its own customer is a different kind of row, "seller about its customer", and reads as the seller's account. A team's own deployment record is a further buyer's account, set beside these.

## Things that change what a count means

- **Same event, several rows.** `event_key` groups rows that describe one event. It is filled for 3,440 rows, which name 2,520 distinct events; 3,201 rows have no key. Counting rows instead of events overstates breadth, and the pool has no count of independent events behind any conclusion.
- **Figures compare only like with like.** `unit`, `metric`, `period` and `population` are there for matching. `figure_basis` says whether a figure was announced, measured or estimated.
- **A published price is not a price paid.** 1,587 rows record something offered, 519 something committed, 194 something paid. Most of the paid figures come from government contract records.
- **Archive copies.** 925 rows were checked against a web.archive.org copy. The archive shows a page was live by its capture date, not when it changed.
- **Shortened quotes.** Quotes over 500 characters are cut (111 rows), except records from public bodies. Quotes from social posts are blank (148 rows in `facts.csv`; the README says 145 and `summary.json` says 162); the claim and link remain.
- **Gaps in the source fields.** 165 rows have no `url`, 276 no `quote` (148 of them social posts), 477 no `publisher`.
- **Dates.** 2,832 rows (42.6%) have no publication date. Of the 3,531 rows with a full date, 2,993 are from 2025 or 2026 and 538 from 2024 or earlier, so claims about change over time rest on a small set. The latest full publication date is 4 December 2026.
- **Rows gathered before the vault opened.** `date_added` is blank on 1,792 rows and reads 17 November 2026 on 2,996 more: 4,788 rows (72%) have no dated addition of their own, and the file does not say when each was gathered.
- **Agreement on the register.** In `searched-not-found.csv`, the column `gpt_check` reads agree on 272 rows, disagree on 58 and no check on 14.
- **Placements and tags are pointers, not evidence.** A Claude sample of 97 placements differed from GPT's on 30. GPT marks 2.27 questions a fact and Claude 0.86 (over the 6,641 facts of the 9 December copy). Where both gave codes (4,361 of those facts), they gave the same set on 905. No person read the tags.

## What the pool is thin on

**Who is speaking.** A seller describing itself is 3,953 rows (59.5%) by `speaker_side`; by `source_type`, "seller-said" is 4,368 (65.8%). On the core market alone (leaving out 584 rows on government procurement, a neighbouring market, marked in `market_scope`), sellers about themselves are 65.2% of 6,057 rows, and buyers about themselves plus independent third parties are 20.6%.

**Each kind of party in its own voice.** Counting the facts whose placement names a party group (`frame/placements.csv`, joined to `facts.csv`): of 664 facts about agent companies, 88.4% are the company about itself. For record holders and their ecosystems (1,112 facts) it is 92.8%, for AI labs, model publishers and compute (569) 90.7%. Buyers speaking about themselves are 638 rows.

**Questions.** By question group in the placements, offers and terms (1,560 facts), what they did with agents and what resulted (1,288) and what binds parties (1,250) are the densest. What agents can do and their controls (832), money (717), what parties say (383), who decides (311) and who the parties are and how many (297) are thinner. People and teams inside buying organisations have 12 facts on money.

**Parties.** Three parties of the 56 have no facts: independent security researchers, compute hardware and data-centre suppliers, and malicious actors targeting operational agents. Three more have exactly one: device, operating-system and browser makers; courts and dispute-resolution bodies; third-party software support providers.

**The numbers a business turns on.** Renewal, expansion, margins, private contract terms and prices paid after discount are close to empty in public sources. Counting rows whose claim or quote contains the word, case-insensitively: "retention" or "churn" 82 rows, "renewal" 79, "margin" 42, "payback" none, and "customer acquisition" or "acquisition cost" 1 (the abbreviation "cac" appears in 39 rows, but as a substring it also matches unrelated words). A word match does not show the row gives a company's own figure. The register's "private" rows are mostly undisclosed terms of acquisitions; its "none" rows include budgets and pricing terms, measured prices paid across many contracts, and what buyers say they committed or paid for agents in record systems.

**Where and when.** US enterprise software and public procurement are dense. Japan, EU regulators and works councils recur in the register as searched and not found for agent-specific costs, budget approvers, stopped projects and binding rules. Most deployment cases are customer support.

**How it was gathered.** The gathering was aimed at the questions the analysis asked, not drawn as a sample of the market. The frame was built after the first 1,800 or so facts, and later gathering was steered by it; the oldest third leans toward the questions the frame was built around. A trace on 1 December found the frame had been built around outsiders coming into a holder's records, never a holder going out, which hid evidence for a time (file 2b, first case). Each search is one dated, tool-limited look; pages that blocked the fetch were not read.

## Licence

CC BY 4.0 for the data, the frame and the text; MIT for scripts. The quoted text remains the property of its sources.
