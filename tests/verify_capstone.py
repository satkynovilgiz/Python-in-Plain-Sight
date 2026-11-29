import csv
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

import nbformat
from nbclient import NotebookClient

ROOT = Path(__file__).resolve().parents[1] / "public/projects/capstone"
AUDIT = "Source rows: 14\nRepeated IDs: ['c04']\nMissing attendance: 1"
SUMMARY = "Cleaned rows: 12 | Training: 8 | Test: 4\nBaseline MAE: 1.00 people\nRegression MAE: 5.75 people"


def check_outputs(folder):
    with (folder / "cleaned.csv").open(newline="", encoding="utf-8") as f:
        cleaned = list(csv.DictReader(f))
    assert len(cleaned) == len({row["meeting_id"] for row in cleaned}) == 12
    assert "final_checkins" not in cleaned[0]
    assert all(row["attendance"] for row in cleaned)
    with (folder / "metrics.csv").open(newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    assert [row["meeting_id"] for row in rows] == ["c10", "c11", "c12", "c13"]
    assert sum(float(row["baseline_error"]) for row in rows) / len(rows) == 1.0
    assert sum(float(row["regression_error"]) for row in rows) / len(rows) == 5.75
    assert (folder / "attendance.png").read_bytes().startswith(b"\x89PNG")
    assert "Рекомендация" in (folder / "recommendation.md").read_text(encoding="utf-8")


def main():
    with TemporaryDirectory() as temp:
        for mode, expected in [("starter", AUDIT), ("solution", SUMMARY)]:
            folder = Path(temp) / mode
            folder.mkdir()
            for name in ("fall-club.csv", mode + ".py", mode + ".ipynb"):
                shutil.copy(ROOT / name, folder)
            run = subprocess.run([sys.executable, mode + ".py"], cwd=folder, check=True, capture_output=True, text=True)
            assert run.stdout.strip() == expected, run.stdout
            if mode == "solution":
                check_outputs(folder)
                for output in ("attendance.png", "cleaned.csv", "metrics.csv", "recommendation.md"):
                    (folder / output).unlink()
            book = nbformat.read(folder / (mode + ".ipynb"), as_version=4)
            result = NotebookClient(book, kernel_name="python3", timeout=60, resources={"metadata": {"path": str(folder)}}).execute()
            stdout = "".join(output.get("text", "") for cell in result.cells for output in cell.get("outputs", []) if output.output_type == "stream")
            assert expected in stdout, stdout
            if mode == "solution":
                check_outputs(folder)
            print(f"Verified capstone {mode} script and notebook")


if __name__ == "__main__":
    main()
