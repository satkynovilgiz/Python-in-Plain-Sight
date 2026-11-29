import { clubCsv, pandasSteps } from './club-events.ts';

export const rankedEventTypes = pandasSteps.at(-1)!.rows;

export const attendanceQuery = `SELECT event_type, COUNT(attendance) AS meetings, AVG(attendance) AS average
FROM events
WHERE attendance IS NOT NULL
GROUP BY event_type
ORDER BY average DESC, event_type ASC;`;

export const pandasQuery = `observed = events.dropna(subset=["attendance"])
summary = observed.groupby("event_type")["attendance"].agg(meetings="count", average="mean")
ranked = summary.reset_index().sort_values(["average", "event_type"], ascending=[False, True])`;

export const sqlPandasExample = `from io import StringIO
import sqlite3
import pandas as pd

events = pd.read_csv(StringIO("""${clubCsv}"""))
connection = sqlite3.connect(":memory:")
try:
    events.to_sql("events", connection, index=False)
    sql_rows = connection.execute("""${attendanceQuery}""").fetchall()
finally:
    connection.close()

${pandasQuery}
pandas_rows = list(ranked.itertuples(index=False, name=None))
assert sql_rows == pandas_rows
for event_type, meetings, average in sql_rows:
    print(f"{event_type}: {average:.2f} ({meetings} meetings)")`;

export const sqlPandasSolution = sqlPandasExample
  .replace('GROUP BY event_type\nORDER BY', 'GROUP BY event_type\nHAVING COUNT(attendance) >= 5\nORDER BY')
  .replace('pandas_rows =', 'ranked = ranked[ranked["meetings"] >= 5]\npandas_rows =');
