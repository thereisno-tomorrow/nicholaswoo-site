"""Pull pool facts a writer did not cite, ranked by word overlap with each claim under test.

Usage: python pull_uncited.py CLAIMS.txt POOL.jsonl CITED_IDS.txt [PER_CLAIM]

The point: an attacker who sees only the facts the writer chose will miss evidence against the claim.
Three attacks in a row did, in the project this was built for. So the attacker is also given facts pulled
by script, by the claims' own words, from the whole pool, excluding what the writer cited.
Plain word overlap on purpose: nothing to tune, nothing a model decided.
"""
import re, sys, json, collections

STOP = set("the a an and or of to in on for with by is are was were be been it its that this as at from "
           "not no than then so but if their they them which who what when where more most less".split())


def words(s):
    return {w for w in re.findall(r"[a-z0-9][a-z0-9'-]+", s.lower()) if w not in STOP and len(w) > 2}


def pull(claims, pool, cited_ids, per_claim=6):
    pool = [f for f in pool if f["id"] not in cited_ids]
    index = [(f, words(f["claim"] + " " + (f.get("quote") or ""))) for f in pool]
    chosen, seen = [], set()
    for c in claims:
        cw = words(c)
        scored = sorted(((len(cw & fw) / (len(cw) ** 0.5 or 1), f["id"], f) for f, fw in index if cw & fw),
                        key=lambda t: (-t[0], t[1]))
        n = 0
        for _, i, f in scored:
            if i in seen:
                continue
            seen.add(i); chosen.append(f); n += 1
            if n == per_claim:
                break
    return chosen


if __name__ == "__main__":
    claims = [l.strip() for l in open(sys.argv[1], encoding="utf-8") if l.strip()]
    pool = [json.loads(l) for l in open(sys.argv[2], encoding="utf-8") if l.strip()]
    cited = {l.strip() for l in open(sys.argv[3], encoding="utf-8") if l.strip()}
    for f in pull(claims, pool, cited, int(sys.argv[4]) if len(sys.argv) > 4 else 6):
        print(json.dumps({"id": f["id"], "claim": f["claim"]}, ensure_ascii=False))
