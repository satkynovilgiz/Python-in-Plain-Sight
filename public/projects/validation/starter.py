import sys


def validate(line):
    # Decode JSON and return the record or raise ValueError with a reason.
    raise NotImplementedError


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf-8") as source:
        for number, line in enumerate(source, start=1):
            print(number, line.rstrip("\n"))
            # Validate each line and write to the matching destination.
