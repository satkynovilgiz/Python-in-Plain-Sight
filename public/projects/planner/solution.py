import argparse
import csv
import sqlite3
from contextlib import closing
from datetime import date


def parse_date(raw):
    try:
        return date.fromisoformat(raw).isoformat()
    except ValueError:
        raise ValueError(f"Invalid date {raw!r}. Use a real date in YYYY-MM-DD format.") from None


def add_assignment(db, title, due):
    title = title.strip()
    if not title:
        raise ValueError("Assignment title is blank")
    return db.execute(
        "INSERT INTO assignments (title, due) VALUES (?, ?) "
        "ON CONFLICT(title, due) DO NOTHING",
        (title, parse_date(due)),
    ).rowcount


def import_assignments(db, path):
    count = 0
    with open(path, encoding="utf-8", newline="") as source:
        for row in csv.DictReader(source):
            count += add_assignment(db, row["title"], row["due"])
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


def list_open(db, before=None):
    query = "SELECT id, title, due FROM assignments WHERE done = 0"
    parameters = ()
    if before is not None:
        query += " AND due < ?"
        parameters = (before,)
    for task_id, title, due in db.execute(query + " ORDER BY due, id", parameters):
        print(f"{task_id}. {title} ({due})")


def main():
    parser = argparse.ArgumentParser(description="Track assignments in a SQLite database.")
    parser.add_argument("database")
    commands = parser.add_subparsers(dest="action", required=True)
    commands.add_parser("list", help="List unfinished assignments.")
    commands.add_parser("import", help="Import assignments from CSV.").add_argument("csv")
    commands.add_parser("done", help="Complete an assignment.").add_argument("id", type=int)
    overdue = commands.add_parser("overdue", help="List unfinished assignments due before today.")
    overdue.add_argument("--as-of", default=date.today().isoformat(), help="Override today with a fixed YYYY-MM-DD date.")
    add = commands.add_parser("add", help="Add one assignment.")
    add.add_argument("title", help="Put multiword titles in quotes.")
    add.add_argument("due", help="Due date in YYYY-MM-DD format.")
    args = parser.parse_args()

    try:
        with closing(sqlite3.connect(args.database)) as db, db:
            db.execute(
                "CREATE TABLE IF NOT EXISTS assignments ("
                "id INTEGER PRIMARY KEY, title TEXT NOT NULL, due TEXT NOT NULL, "
                "done INTEGER NOT NULL DEFAULT 0, UNIQUE(title, due))"
            )
            if args.action == "list":
                list_open(db)
            elif args.action == "overdue":
                list_open(db, before=parse_date(args.as_of))
            elif args.action == "import":
                import_assignments(db, args.csv)
            elif args.action == "done":
                complete(db, args.id)
            else:
                added = add_assignment(db, args.title, args.due)
                print("Added 1 new assignment" if added else "Assignment already exists")
    except ValueError as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
