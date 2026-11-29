from pathlib import Path

import pandas as pd

SOURCE = Path("fall-club.csv")
CUTOFF = "2026-11-01"


def inspect_data(source=SOURCE):
    events = pd.read_csv(source)
    print(f"Source rows: {len(events)}")
    print(f"Repeated IDs: {events.loc[events['meeting_id'].duplicated(), 'meeting_id'].tolist()}")
    print(f"Missing attendance: {events['attendance'].isna().sum()}")
    return events


def clean(events):
    # Explain duplicate and missing-value decisions. / Объясните решения о дублях и пропусках.
    raise NotImplementedError


def compare(events):
    # Split by date and fit with invited only. / Разделите по дате и используйте только invited.
    raise NotImplementedError


def main():
    inspect_data()
    # Save the data, chart, errors, and recommendation. / Сохраните данные, график, ошибки и рекомендацию.


if __name__ == "__main__":
    main()
