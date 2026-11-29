import json
import sys
from itertools import combinations
from pathlib import Path


def validate(line):
    try:
        record = json.loads(line)
    except json.JSONDecodeError as error:
        raise ValueError("Invalid JSON") from error
    if not isinstance(record, dict):
        raise ValueError("Expected an object")
    sku = record.get("sku")
    quantity = record.get("quantity")
    if not isinstance(sku, str) or not sku.strip():
        raise ValueError("SKU must be nonblank text")
    if type(quantity) is not int or quantity < 0:
        raise ValueError("Quantity must be a nonnegative integer")
    return {**record, "sku": sku.strip()}


def split_records(source, accepted, rejected):
    good = bad = 0
    for number, line in enumerate(source, start=1):
        try:
            record = validate(line)
        except ValueError as error:
            item = {"line": number, "raw": line.rstrip("\n"), "reason": str(error)}
            rejected.write(json.dumps(item) + "\n")
            bad += 1
        else:
            accepted.write(json.dumps(record) + "\n")
            good += 1
    return good, bad


def check_distinct_paths(source, accepted, rejected):
    paths = (("source", source), ("accepted output", accepted), ("rejected output", rejected))
    for (first_name, first), (second_name, second) in combinations(paths, 2):
        same_file = first.resolve() == second.resolve()
        if not same_file and first.exists() and second.exists():
            same_file = first.samefile(second)
        if same_file:
            raise ValueError(f"The {first_name} and {second_name} refer to the same file. Choose separate paths.")


def main():
    if len(sys.argv) != 4:
        raise SystemExit("Usage: python3 solution.py SOURCE ACCEPTED REJECTED")
    source_path, accepted_path, rejected_path = map(Path, sys.argv[1:])
    try:
        check_distinct_paths(source_path, accepted_path, rejected_path)
    except (ValueError, OSError, RuntimeError) as error:
        raise SystemExit(f"Cannot use these paths: {error}") from None
    with (
        source_path.open(encoding="utf-8") as source,
        accepted_path.open("w", encoding="utf-8") as accepted,
        rejected_path.open("w", encoding="utf-8") as rejected,
    ):
        good, bad = split_records(source, accepted, rejected)
    print(f"Valid: {good} | Rejected: {bad}")


if __name__ == "__main__":
    main()
