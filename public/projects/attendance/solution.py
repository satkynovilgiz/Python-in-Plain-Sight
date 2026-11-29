import argparse
import csv
import json
from pathlib import Path

FIELDS = ("name", "email", "meeting")


def clean(rows, rejections=None):
    seen = set()
    for number, row in enumerate(rows, start=2):
        name, email, meeting = [(row.get(key) or "").strip() for key in FIELDS]
        email = email.lower()
        key = email, meeting
        reason = next((f"missing {field}" for field, value in zip(FIELDS, (name, email, meeting)) if not value), None)
        if reason is None and key in seen:
            reason = "duplicate signup for this meeting"
        if reason:
            if rejections is not None:
                rejections.append({"row": number, "original": row, "reason": reason})
            continue
        seen.add(key)
        yield {"name": name, "email": email, "meeting": meeting}


def main():
    parser = argparse.ArgumentParser(description="Clean club attendance records.")
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--rejections", type=Path, help="Write original rejected records and reasons to a JSONL file.")
    args = parser.parse_args()
    if args.rejections is not None:
        for path in (args.source, args.output):
            if args.rejections.resolve() == path.resolve() or (
                args.rejections.exists() and path.exists() and args.rejections.samefile(path)
            ):
                parser.error("The rejection report needs its own path.")
    with args.source.open(encoding="utf-8", newline="") as source:
        rows = list(csv.DictReader(source))
    rejections = [] if args.rejections is not None else None
    cleaned = list(clean(rows, rejections))
    with args.output.open("w", encoding="utf-8", newline="") as destination:
        writer = csv.DictWriter(destination, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(cleaned)
    if args.rejections is not None:
        with args.rejections.open("w", encoding="utf-8") as report:
            for item in rejections:
                report.write(json.dumps(item, ensure_ascii=False) + "\n")
    print(f"Kept {len(cleaned)}, removed {len(rows) - len(cleaned)}")


if __name__ == "__main__":
    main()
