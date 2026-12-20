"""Validate the local question bank using only the Python standard library."""
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).parent / "content"


def filled(value):
    return isinstance(value, str) and bool(value.strip())


def distinct(items, minimum):
    return (isinstance(items, list) and len(items) >= minimum
            and all(map(filled, items))
            and len({s.strip().casefold() for s in items}) == len(items))


def valid_answer(q, catalog):
    a, fmt = q["answer"], q["format"]
    if fmt == "boolean":
        return type(a) is bool
    if fmt == "short":
        return distinct(a, 1)
    if fmt == "choice":
        return distinct(q["options"], 2) and a in q["options"]
    if fmt == "order":
        return distinct(a, 3)
    if fmt == "match":
        return (isinstance(a, dict) and distinct(list(a), 2)
                and distinct(list(a.values()), 2))
    if fmt == "image":
        return (filled(a) and q["asset"] in catalog["plannedImages"]
                and filled(q["region"]) and q["status"] == "draft")
    return False


def validate(root=ROOT):
    catalog = json.loads((root / "catalog.json").read_text())
    files = {p.stem: p for p in (root / "questions").glob("*.json")}
    if set(files) != set(catalog["topics"]):
        raise ValueError("Topic files must match catalog")
    seen, prompts, patterns = set(), set(), set()
    counts = Counter()
    for topic, path in sorted(files.items()):
        rows = json.loads(path.read_text())
        if not isinstance(rows, list) or not rows:
            raise ValueError(f"Empty or invalid topic: {topic}")
        for index, q in enumerate(rows, 1):
            try:
                if not all(filled(q[k]) for k in ("id", "prompt", "explanation")):
                    raise ValueError("Missing text")
                prompt = " ".join(q["prompt"].casefold().split())
                if q["id"] in seen or prompt in prompts:
                    raise ValueError("Repeated ID or prompt")
                seen.add(q["id"])
                prompts.add(prompt)
                if (q["concept"] not in catalog["topics"][topic]["concepts"]
                        or q["pattern"] not in catalog["patterns"]
                        or q["format"] not in catalog["formats"]
                        or q["status"] not in ("draft", "reviewed")
                        or type(q["difficulty"]) is not int or not 1 <= q["difficulty"] <= 4):
                    raise ValueError("Invalid classification")
                if type(q["page"]) is not int or not 1 <= q["page"] <= catalog["sources"][q["source"]]["pages"]:
                    raise ValueError("Invalid PDF page")
                if not valid_answer(q, catalog):
                    raise ValueError("Invalid answer or unverified image")
                patterns.add(q["pattern"])
                counts[q["format"]] += 1
            except (ValueError, KeyError, TypeError) as error:
                raise ValueError(f"{path.name} item {index}: {error}") from error
        print(f"{topic}: {len(rows)} of {catalog['topics'][topic]['target']}")
    if patterns != set(catalog["patterns"]) or set(counts) != set(catalog["formats"]):
        raise ValueError("Missing pattern or format coverage")
    print(f"{len(seen)} questions, {len(patterns)} patterns, {len(counts)} formats")
    print(f"{counts['image']} image drafts awaiting diagrams")


if __name__ == "__main__":
    validate()
