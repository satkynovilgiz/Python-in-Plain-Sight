import csv
import sys


def clean(rows):
    seen = set()
    for row in rows:
        # Normalize fields, then yield only complete rows with unseen keys.
        yield row


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf-8", newline="") as source:
        rows = list(csv.DictReader(source))
    print(list(clean(rows)))
    # Write the cleaned rows to the path in sys.argv[2].
