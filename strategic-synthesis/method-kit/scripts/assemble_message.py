"""Assemble one sealed message from files. No model is called.

Usage: python assemble_message.py TASK.md FACTS.jsonl [--standard STANDARD.md] [--claims CLAIMS.txt]
                                  [--pool POOL.jsonl --per-claim 6] > message.md

The message is the only thing the model will see: the task, the standard it is judged by, the facts
(each with id, source, quote), and, for an attack, extra pool facts the writer did not cite. Everything
is put in by script so the writer and the attacker are given the same words, and nobody edits a brief by hand.
"""
import argparse, json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from pull_uncited import pull


def fmt(f):
    src = f.get("publisher") or f.get("url") or "source not named"
    bits = [f"[{f['id']}] {f['claim']}"]
    if f.get("quote"):
        bits.append(f'  quote: "{f["quote"]}"')
    bits.append(f"  source: {src}; {f.get('date_published') or 'date not given'}; said by: {f.get('speaker_side') or f.get('source_type') or 'not stated'}")
    return "\n".join(bits)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("task"); ap.add_argument("facts")
    ap.add_argument("--standard"); ap.add_argument("--claims"); ap.add_argument("--pool")
    ap.add_argument("--per-claim", type=int, default=6)
    a = ap.parse_args()
    read = lambda p: pathlib.Path(p).read_text(encoding="utf-8").strip()
    facts = [json.loads(l) for l in open(a.facts, encoding="utf-8") if l.strip()]
    parts = [read(a.task)]
    if a.standard:
        parts.append("# THE STANDARD YOU JUDGE BY\n\n" + read(a.standard))
    parts.append("# THE CHECKED FACTS\n\nThese are the only evidence. Nothing from memory counts.\n\n" + "\n\n".join(fmt(f) for f in facts))
    if a.claims and a.pool:
        claims = [c.strip() for c in read(a.claims).splitlines() if c.strip()]
        pool = [json.loads(l) for l in open(a.pool, encoding="utf-8") if l.strip()]
        cited = {f["id"] for f in facts}
        extra = pull(claims, pool, cited, a.per_claim)
        parts.append("# FURTHER POOL FACTS THE WRITER DID NOT CITE, pulled by the words of the claims under test\n\n"
                     "The writer did not choose these. Weigh them against the claims.\n\n" + "\n\n".join(fmt(f) for f in extra))
    sys.stdout.write("\n\n".join(parts) + "\n")


if __name__ == "__main__":
    main()
