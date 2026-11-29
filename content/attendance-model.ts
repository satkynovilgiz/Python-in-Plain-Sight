import { clubCsv, clubEvents, hasAttendance } from './club-events.ts';

export const cutoff = '2026-10-06';
const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

export function attendanceExperiment() {
  const observed = clubEvents.filter(hasAttendance).sort((a, b) => a.date.localeCompare(b.date));
  const training = observed.filter(row => row.date < cutoff);
  const later = observed.filter(row => row.date >= cutoff);
  const averageInvited = mean(training.map(row => row.invited));
  const baseline = mean(training.map(row => row.attendance));
  const squares = training.reduce((sum, row) => sum + (row.invited - averageInvited) ** 2, 0);
  const covariance = training.reduce((sum, row) => sum + (row.invited - averageInvited) * (row.attendance - baseline), 0);
  const slope = squares ? covariance / squares : 0;
  const results = later.map(row => {
    const prediction = baseline + slope * (row.invited - averageInvited);
    return { id: row.meeting_id, date: row.date, actual: row.attendance, baseline, prediction,
      baselineError: Math.abs(row.attendance - baseline), modelError: Math.abs(row.attendance - prediction) };
  });
  return { training, later, results, baseline, slope, baselineMae: mean(results.map(row => row.baselineError)), modelMae: mean(results.map(row => row.modelError)) };
}

export const modelExample = `from csv import DictReader
from io import StringIO
from statistics import mean

cutoff = "${cutoff}"
club_csv = """${clubCsv}"""
rows = sorted(DictReader(StringIO(club_csv)), key=lambda row: row["date"])
observed = [
    (row["meeting_id"], row["date"], int(row["invited"]), int(row["attendance"]))
    for row in rows if row["attendance"]
]
training = [row for row in observed if row[1] < cutoff]
later = [row for row in observed if row[1] >= cutoff]
if len(training) < 2 or not later:
    raise ValueError("Choose a cutoff with at least two training meetings and one later meeting.")

mean_invited = mean(row[2] for row in training)
baseline = mean(row[3] for row in training)
squares = sum((invited - mean_invited) ** 2 for _, _, invited, _ in training)
covariance = sum((invited - mean_invited) * (actual - baseline)
                 for _, _, invited, actual in training)
slope = covariance / squares if squares else 0

baseline_errors = []
model_errors = []
for meeting, _, invited, actual in later:
    prediction = baseline + slope * (invited - mean_invited)
    baseline_errors.append(abs(actual - baseline))
    model_errors.append(abs(actual - prediction))
    print(f"{meeting}: actual {actual}, baseline {baseline:.2f}, model {prediction:.2f}")
print(f"Baseline MAE: {mean(baseline_errors):.2f} people")
print(f"Model MAE: {mean(model_errors):.2f} people")`;

export function experimentOutput() {
  const experiment = attendanceExperiment();
  return [
    ...experiment.results.map(row => row.id + ': actual ' + row.actual + ', baseline ' + row.baseline.toFixed(2) + ', model ' + row.prediction.toFixed(2)),
    'Baseline MAE: ' + experiment.baselineMae.toFixed(2) + ' people',
    'Model MAE: ' + experiment.modelMae.toFixed(2) + ' people',
  ].join('\n');
}
