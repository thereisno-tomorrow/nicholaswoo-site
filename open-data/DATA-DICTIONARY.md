# Data dictionary

One row per fact. Empty means the source or the check gave nothing for that field. `source doesn't say` (where it appears) is a real answer, different from empty.

## facts.csv

### Identity and claim
| Column | Meaning |
|---|---|
| `id` | Stable row id. The prefix shows the research batch it came from. |
| `claim` | The statement, written to match what the source said. Corrected where a check found a mismatch. |
| `figure`, `unit`, `metric`, `period`, `population` | For numeric facts: the number as stated, its unit, what is measured, the period it covers and the group it covers. Compare two figures only when all four match. |
| `quote`, `quote_en` | The source's own words, and an English translation where the source is in another language. Cut to 500 characters except public-body records (`quote_truncated`); blank for social posts (`social_source`). |

### Scope
| Column | Meaning |
|---|---|
| `scope_company_size`, `scope_region`, `scope_system`, `scope_other` | What the fact covers: company size, region, record system or product, anything else. Often `not stated`. |
| `topic` | Filled for 2,678 of 6,683 rows; blank for the rest. Closed list. Main value: AI agents in systems of record. Neighbours: coding agents, general AI assistants, automation software without AI, software and platform history before AI agents, outsourced labour, government procurement, systems outside software. |
| `country`, `currency`, `buyer`, `supplier` | Filled for procurement and filing records. |

### Who said it
| Column | Meaning |
|---|---|
| `source_type` | seller-said, customer-said, public-body-said, third-party, third-party-measured, rule-text, investor, consultant-or-vendor, not stated. |
| `study_or_source_kind` | Finer kind of source, for example: statement by a named party, archived page capture, contract record, filing, standing document of the holder (terms, pricing or packaging page), tender record, regulator guidance. Blank for 1,318 rows. |
| `speaker_side` | Who spoke about whom: seller about itself, seller about its customer, buyer about itself, independent third party, public body, rule-setter or court, other. |
| `offered_or_paid` | For prices and terms: offered, paid, committed, or n/a. A published price is an offer, not a price paid. |
| `bias_note` | Interest or ties of the speaker, where known. A label, not a downgrade. |
| `publisher` | Who published the page. |

### Source and dates
| Column | Meaning |
|---|---|
| `url` | The page the quote was checked against. Empty for 165 rows: no link was recorded; the claim and quote still name the source. |
| `date_published` | Date the source gives. |
| `date_observed` | Date the page was opened. |
| `archive_copy` | `yes` when the URL is a web.archive.org copy. The archive date shows the page was live by then, not when anything changed. |

### Checking
| Column | Meaning |
|---|---|
| `check_mark` | `verified`: quote, date and figures match the source. `corrected`: the claim was changed to match. `unverified`: kept, marked, page not opened or unreachable. |
| `check_level` | Who checked: `two-family`; `one-family (GPT) plus Claude sample`; `one-family (GPT); Claude check owed`; `unrecorded` (earlier checks); `read by the project owner`. |
| `quote_truncated`, `social_source`, `archive_copy` | `yes` where the handling above applies. |

### Provenance
| Column | Meaning |
|---|---|
| `batch` | The research round the row came from. |
| `date_added` | When it entered the pool. |

Checks show the source said it. They do not show it is true.

### Added 4 December 2026: the same fact, described further
Empty means not applicable or not recorded. Counts are of rows with a value.

| Column | Meaning |
|---|---|
| `event_key` (3,482) | A name for the event or record the fact describes. Rows sharing it are the same event told more than once; count them once. |
| `figure_basis` (1,460) | Whether a figure was `announced`, `measured` or `estimated` by the source. |
| `measure` (1,417), `group_covered` (1,014) | What exactly is measured and which group it covers, where `metric` and `population` are too coarse. |
| `size_basis` (39) | How the company size was established when the source did not say. |
| `market_scope` (6,683) | `core` (AI agents in systems of record) or `neighbouring: government procurement`. |
| `intermediary_interest` (2) | The interest of an adviser or intermediary speaking, where known. A label, not a downgrade. |
| `source_rank` (560) | `primary` (the record or document itself) or `secondary`. |
| `channel` (87) | Where a quoted customer account appeared: seller's own site, buyer's own channel or third-party publication. |
| `date_precision` (2,785) | Whether `date_published` is exact to the `day`, the `month` or the `year`. |
| `date_status` (1,695) | How the date stands: from the fields file, an archive capture window (no publication date), or no date found. |
| `date_updated` (3), `effective_date` (1), `effective_date_basis` (1), `incident_date` (8) | Further dates the source gives. |

### Filings, calls and records
| Column | Meaning |
|---|---|
| `call_or_document` (310), `call_date` (243) | The earnings call, filing or document and the date of it. |
| `filing_form` (409), `filing_topic` (337) | The form (10-K, 10-Q, 8-K and others) and what the passage is about. |
| `series` (289) | A time series the source gives, as a JSON list of period, end date and value. `[]` where none. |
| `record_kind` (47), `identifier` (20) | For incidents, measured failure rates and auditor or standard-setter positions: the kind of record and a public identifier. |
| `jurisdiction` (241), `instrument` (241), `status` (241), `date_in_force` (81) | For rule text: where it applies, the law or guidance, whether it is in force, guidance or a ruling, and when it took effect. |
| `survey_name` (76), `question_wording` (76), `ai_definition` (76), `sample` (76) | For surveys and benchmarks: the survey, the question asked (cut to 500 characters), how the survey defined AI, and who or what was sampled. |

### Procurement records
| Column | Meaning |
|---|---|
| `notice_stage` (551) | tender, award, modification or other. |
| `value_kind` (549) | What the amount is: total contract value, cumulative obligated value and similar. Match with `unit` and `currency`. |
| `award_date` (402), `contract_start` (408), `contract_end` (449), `term_and_options` (398) | Dates and term as the record states them. |
| `record_url` (542) | Link to the notice or record itself. |
| `url_all` (77) | Further links the fact rests on, separated by ` \| `. |

### Page changes (price, packaging, terms, access)
Where a seller's standing page changed between two captures.

| Column | Meaning |
|---|---|
| `vendor` (923), `page_kind` (923), `page` (816), `product` (816), `scope` (816) | Whose page, which kind (pricing, customer-data terms, automated-access and others), which page, which product and whether the change is a new clause, reworded clause, new section and so on. |
| `route` (923) | `archive` (found by comparing archive captures) or `changelog` (the seller's own change log). |
| `change_topic` (923), `change_id` (816) | What the change concerns (price, packaging, customer data and others) and an id shared by rows of one change. |
| `date_kind` (923) | `stated effective date`, `stated change date` or `live by capture date`. |
| `date_stated` (396), `date_announced` (95), `date_effective` (42) | Dates the page or change log gives. |
| `capture_before` (816), `capture_after` (816), `gap_days` (816), `gap_flag` (816) | The two capture dates, the days between them, and `True` where the gap is long enough that the change date is uncertain. A change happened between the captures, not on the later one. |
| `before_value` (395), `after_value` (875) | The term before and after, where the page gives a plain value. |
| `quote_before` (362), `quote_after` (816), `url_before` (816) | The page's own words at each capture, cut to 500 characters, and the earlier capture's link. |

## Frame files (folder `frame/`)
See `frame/HOW-THESE-WERE-MADE.md` first.

**placements.csv** (6,683 rows): `fact_id`; `party_ids` (one or two, separated by `;`; PA codes from `parties.csv`, or MARKET for whole-market totals, EARLIER for earlier markets); `party_groups` (the matching group numbers, `party-groups.csv`); `question_group` (A to I, `question-groups.csv`); `model` (the model that placed it); `checked_by_claude` (`sampled, agree`, `sampled, differ` for 30 rows, otherwise empty); `note` (the model's one-line reason).

**question-tags.csv** (6,683 rows): `fact_id`; `gpt_codes`, `claude_codes` (the main questions each model marked, space-separated; codes in `question-codes.csv`; `not read` for 12 facts the Claude run returned no line for); `either_codes` (codes either gave); `both_codes` (codes both gave).

**party-groups.csv** (15), **parties.csv** (56: `party_id`, `name`, `description`), **question-groups.csv** (8; `general_questions` lists the numbered general questions in each group, whose text is not released), **question-codes.csv** (37 main questions: `code`, `question`).

### Left out on purpose
Check notes and the project's internal comments, run and file paths, the full extracted source text, version bookkeeping, names of individually quoted people. The 3 December rules stand: withdrawn rows, the project's own counts and opinion rows are left out; social-post quotes are blank; quotes over 500 characters are cut.
