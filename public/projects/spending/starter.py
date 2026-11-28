import csv
import sys


def summarize(rows):
    totals = {}
    # Add each row's integer cents to its category.
    return totals


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf-8", newline="") as source:
        rows = list(csv.DictReader(source))
    print(rows)
    print(summarize(rows))
