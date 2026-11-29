import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

PROJECT = Path(__file__).resolve().parents[1] / "public/projects/attendance"


class AttendanceReport(unittest.TestCase):
    def test_optional_report_and_basic_command(self):
        with TemporaryDirectory() as folder:
            root = Path(folder)
            cleaned, report = root / "cleaned.csv", root / "rejections.jsonl"
            command = [sys.executable, PROJECT / "solution.py", PROJECT / "two-meetings.csv", cleaned]
            expected = (PROJECT / "two-meetings-expected.csv").read_text(encoding="utf-8")
            basic = subprocess.run(command, check=True, capture_output=True, text=True)
            self.assertEqual(basic.stdout.strip(), "Kept 2, removed 2")
            self.assertEqual(cleaned.read_text(encoding="utf-8"), expected)
            self.assertFalse(report.exists())
            extended = subprocess.run([*command, "--rejections", report], check=True, capture_output=True, text=True)
            self.assertEqual(extended.stdout, basic.stdout)
            self.assertEqual(cleaned.read_text(encoding="utf-8"), expected)
            actual = [json.loads(line) for line in report.read_text(encoding="utf-8").splitlines()]
            wanted = [json.loads(line) for line in (PROJECT / "two-meetings-rejections.jsonl").read_text(encoding="utf-8").splitlines()]
            self.assertEqual(actual, wanted)

    def test_report_cannot_replace_source_or_output(self):
        with TemporaryDirectory() as folder:
            root = Path(folder)
            source, output = root / "input.csv", root / "cleaned.csv"
            source.write_bytes((PROJECT / "two-meetings.csv").read_bytes())
            output.write_text("existing output", encoding="utf-8")
            for collision in (source, output):
                before = (source.read_bytes(), output.read_bytes())
                result = subprocess.run([sys.executable, PROJECT / "solution.py", source, output, "--rejections", collision], capture_output=True, text=True)
                self.assertNotEqual(result.returncode, 0)
                self.assertIn("needs its own path", result.stderr)
                self.assertEqual((source.read_bytes(), output.read_bytes()), before)
