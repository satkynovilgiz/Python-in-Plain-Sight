import csv
import sqlite3
import sys
from contextlib import closing
from datetime import date


def import_assignments(db, path):
    count = 0
    with open(path, encoding="utf-8", newline="") as source:
        for row in csv.DictReader(source):
            title = row["title"].strip()
            if not title:
                raise ValueError("Assignment title is blank")
            due = date.fromisoformat(row["due"]).isoformat()
            count += db.execute(
                "INSERT INTO assignments (title, due) VALUES (?, ?) "
                "ON CONFLICT(title, due) DO NOTHING",
                (title, due),
            ).rowcount
    print(f"Imported {count} new assignments")


def complete(db, task_id):
    changed = db.execute(
        "UPDATE assignments SET done = 1 WHERE id = ? AND done = 0",
        (task_id,),
    ).rowcount
    if changed:
        print(f"Completed assignment {task_id}")
    else:
        print(f"No open assignment with ID {task_id}")


def main():
    args = sys.argv[1:]
    if len(args) not in (2, 3):
        raise SystemExit("Usage: python3 solution.py DATABASE list | import CSV | done ID")
    path, action, *values = args
    with closing(sqlite3.connect(path)) as db, db:
        db.execute(
            "CREATE TABLE IF NOT EXISTS assignments ("
            "id INTEGER PRIMARY KEY, title TEXT NOT NULL, due TEXT NOT NULL, "
            "done INTEGER NOT NULL DEFAULT 0, UNIQUE(title, due))"
        )
        if action == "list" and not values:
            for task_id, title, due in db.execute(
                "SELECT id, title, due FROM assignments WHERE done = 0 ORDER BY due, id"
            ):
                print(f"{task_id}. {title} ({due})")
        elif action == "import" and values:
            import_assignments(db, values[0])
        elif action == "done" and values:
            complete(db, int(values[0]))
        else:
            raise SystemExit("Use list, import CSV, or done ID")


if __name__ == "__main__":
    main()
