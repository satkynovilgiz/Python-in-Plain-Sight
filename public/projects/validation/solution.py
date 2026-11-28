import json
import sys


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


if __name__ == "__main__":
    source_path, accepted_path, rejected_path = sys.argv[1:]
    with (
        open(source_path, encoding="utf-8") as source,
        open(accepted_path, "w", encoding="utf-8") as accepted,
        open(rejected_path, "w", encoding="utf-8") as rejected,
    ):
        good, bad = split_records(source, accepted, rejected)
    print(f"Valid: {good} | Rejected: {bad}")
