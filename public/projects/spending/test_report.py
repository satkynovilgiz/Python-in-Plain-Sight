import unittest

from solution import summarize


class ReportTests(unittest.TestCase):
    def test_repeated_category(self):
        expenses = [
            {"category": "Food", "cents": "450"},
            {"category": "Food", "cents": "240"},
        ]
        self.assertEqual(summarize(expenses), {"Food": 690})

    def test_empty_report(self):
        self.assertEqual(summarize([]), {})


if __name__ == "__main__":
    unittest.main()
