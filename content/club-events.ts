export const clubCsv = `meeting_id,date,event_type,invited,attendance
m01,2026-09-01,workshop,20,12
m02,2026-09-04,discussion,15,9
m03,2026-09-08,social,30,20
m04,2026-09-11,workshop,24,15
m05,2026-09-15,workshop,24,15
m06,2026-09-18,discussion,18,11
m07,2026-09-22,workshop,22,
m08,2026-09-25,social,35,24
m09,2026-09-29,discussion,16,10
m10,2026-10-02,social,85,72
m11,2026-10-06,workshop,28,18
m12,2026-10-09,discussion,21,14
m13,2026-10-13,social,32,19
m14,2026-10-16,workshop,26,17
`;

export const eventColumns = ['meeting_id', 'date', 'event_type', 'invited', 'attendance'] as const;
export type EventRow = { meeting_id: string; date: string; event_type: string; invited: number; attendance: number | null };
export const clubEvents: EventRow[] = clubCsv.trim().split('\n').slice(1).map(line => {
  const [meeting_id, date, event_type, invited, attendance] = line.split(',');
  return { meeting_id, date, event_type, invited: Number(invited), attendance: attendance === '' ? null : Number(attendance) };
});

type RecordedRow = Omit<EventRow, 'attendance'> & { attendance: number };
export function hasAttendance(row: EventRow): row is RecordedRow {
  return row.attendance !== null;
}

export function averageByType(rows: EventRow[]) {
  const buckets = new Map<string, number[]>();
  for (const row of rows.filter(hasAttendance)) {
    const values = buckets.get(row.event_type) ?? [];
    values.push(row.attendance);
    buckets.set(row.event_type, values);
  }
  return Array.from(buckets, ([event_type, values]) => ({
    event_type, meetings: values.length, average: values.reduce((sum, value) => sum + value, 0) / values.length,
  }));
}

const selected = ['meeting_id', 'event_type', 'attendance'] as const;
const workshops = clubEvents.filter(row => row.event_type === 'workshop');
const observed = workshops.filter(hasAttendance);
const groups = (rows: EventRow[]) => averageByType(rows).map(row => [row.event_type, row.meetings, row.average]);
const chosen = (rows: EventRow[], keys: readonly (keyof EventRow)[]) => rows.map(row => keys.map(key => row[key]));
const groupedColumns = ['event_type', 'meetings', 'average'];
const steps = [
  { columns: eventColumns, rows: chosen(clubEvents, eventColumns), code: 'events = pd.read_csv(StringIO(club_csv))', en: 'Load the CSV', ru: 'Загрузить CSV' },
  { columns: selected, rows: chosen(clubEvents, selected), code: 'selected = events[["meeting_id", "event_type", "attendance"]]', en: 'Select columns', ru: 'Выбрать столбцы' },
  { columns: selected, rows: chosen(workshops, selected), code: 'workshops = selected[selected["event_type"] == "workshop"]', en: 'Keep workshops', ru: 'Оставить мастер-классы' },
  { columns: selected, rows: chosen(observed, selected), code: 'observed = workshops.dropna(subset=["attendance"])', en: 'Handle missing values', ru: 'Обработать пропуски' },
  { columns: groupedColumns, rows: groups(observed), code: 'grouped = observed.groupby("event_type", sort=False)["attendance"].agg(meetings="count", average="mean").reset_index()', en: 'Group the remaining rows', ru: 'Сгруппировать оставшиеся строки' },
  { columns: selected, rows: chosen(clubEvents.filter(hasAttendance), selected), before: 1, code: 'all_observed = selected.dropna(subset=["attendance"])', en: 'Keep known counts for every type', ru: 'Оставить известные значения для всех типов' },
  { columns: groupedColumns, rows: groups(clubEvents), code: 'all_groups = all_observed.groupby("event_type", sort=False)["attendance"].agg(meetings="count", average="mean").reset_index()', en: 'Group all event types', ru: 'Сгруппировать все типы' },
  { columns: groupedColumns, rows: groups(clubEvents).sort((a,b) => Number(b[2]) - Number(a[2]) || String(a[0]).localeCompare(String(b[0]))), code: 'ranked = all_groups.sort_values(["average", "event_type"], ascending=[False, True])', en: 'Sort the groups', ru: 'Отсортировать группы' },
];
export const pandasSteps = steps;

export const pandasExample = `from io import StringIO
import pandas as pd

club_csv = """${clubCsv}"""
${steps.map(step => step.code).join('\n')}
print("Workshops with attendance:", len(observed))
for row in ranked.itertuples(index=False):
    print(f"{row.event_type}: {row.average:.2f} (${'{'}row.meetings} meetings)")`;

export const largeMeeting = 'm10';

export function attendanceSummary(includeLarge: boolean) {
  const rows = clubEvents.filter(hasAttendance).filter(row => includeLarge || row.meeting_id !== largeMeeting);
  const values = rows.map(row => row.attendance).sort((a, b) => a - b);
  return {
    rows,
    mean: values.reduce((sum, value) => sum + value, 0) / values.length,
    median: (values[Math.floor((values.length - 1) / 2)] + values[Math.floor(values.length / 2)]) / 2,
    range: values[values.length - 1] - values[0],
  };
}

export const statsExample = `from csv import DictReader
from io import StringIO
from statistics import mean, median

include_large = True
club_csv = """${clubCsv}"""
rows = DictReader(StringIO(club_csv))
counts = [
    int(row["attendance"]) for row in rows
    if row["attendance"] and (include_large or row["meeting_id"] != "m10")
]
print(f"Mean: {mean(counts):.2f} people")
print(f"Median: {median(counts):.2f} people")
print(f"Range: {max(counts) - min(counts)} people")`;
