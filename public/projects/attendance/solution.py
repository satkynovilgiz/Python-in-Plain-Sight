import csv
import sys

FIELDS = ("name", "email", "meeting")


def clean(rows):
    seen = set()
    for row in rows:
        name, email, meeting = [(row.get(key) or "").strip() for key in FIELDS]
        email = email.lower()
        key = email, meeting
        if not all((name, email, meeting)) or key in seen:
            continue
        seen.add(key)
        yield {"name": name, "email": email, "meeting": meeting}


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf-8", newline="") as source:
        rows = list(csv.DictReader(source))
    cleaned = list(clean(rows))
    with open(sys.argv[2], "w", encoding="utf-8", newline="") as destination:
        writer = csv.DictWriter(destination, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(cleaned)
    print(f"Kept {len(cleaned)}, removed {len(rows) - len(cleaned)}")
