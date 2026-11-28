import csv
import sys


def summarize(rows):
    totals = {}
    for row in rows:
        category = row["category"]
        totals[category] = totals.get(category, 0) + int(row["cents"])
    return totals


def dollars(cents):
    sign = "-" if cents < 0 else ""
    whole = abs(cents) // 100
    fraction = abs(cents) % 100
    return f"{sign}${whole}.{fraction:02d}"


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf-8", newline="") as source:
        totals = summarize(csv.DictReader(source))
    for category, cents in sorted(totals.items()):
        print(f"{category}: {dollars(cents)}")
    print(f"Total: {dollars(sum(totals.values()))}")
