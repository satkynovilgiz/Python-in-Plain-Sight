export const capstoneDownloads = ['requirements.txt', 'starter.ipynb', 'solution.ipynb'];

export const projects = [
  { id: 'spending', title: 'Personal spending report', summary: 'Turn a week of expenses into a category report with exact cent arithmetic.', data: 'expenses.csv',
    prerequisites: ['variables', 'lists', 'loops', 'collections', 'problem-solving', 'csv', 'tests'],
    commands: 'python3 starter.py expenses.csv',
    steps: [
      ['Before using files, add 450 and 240 in a variables-only script. Move those amounts into a list and use the running-total loop from the course.', 'The subtotal is 690 cents.'],
      ['Run the starter and inspect the four parsed records. In summarize(), accumulate integer cents using a dictionary and get(category, 0).', 'Food totals 690 cents. Transport and Books each have their own key.'],
      ['Print the sorted categories and total. Test summarize([]) and test the sum of two rows with the same category.', 'The empty case returns {} and the sample total is $20.40.']
    ],
    output: 'Books: $12.00\nFood: $6.90\nTransport: $1.50\nTotal: $20.40' },
  { id: 'attendance', title: 'Club attendance CSV cleaner', summary: 'Normalize names and emails, then remove repeat check-ins at the same meeting.', data: 'attendance.csv',
    prerequisites: ['formatting', 'collections', 'csv', 'validation', 'iterators'],
    commands: 'python3 starter.py attendance.csv cleaned.csv',
    steps: [
      ['Run the starter to inspect the five parsed records. In clean(), trim the name and normalize the email with strip().lower().', 'Dana’s upper-case address becomes dana@example.com.'],
      ['Skip missing fields and keep a set of (email, meeting) keys. A repeated key represents a duplicate check-in.', 'Two valid check-ins for Dana survive because the meeting dates differ.'],
      ['Write the surviving rows with DictWriter and compare the count and header.', 'cleaned.csv contains the header and three rows.']
    ],
    output: 'Kept 3, removed 2\n\nname,email,meeting\n"Lee, Dana",dana@example.com,2026-11-20\nJo Park,jo@example.com,2026-11-20\n"Lee, Dana",dana@example.com,2026-11-27' },
  { id: 'planner', title: 'Assignment planner', summary: 'Import assignments into SQLite and mark a task complete without losing your changes between runs.', data: 'assignments.csv',
    prerequisites: ['functions', 'csv', 'dates', 'sqlite', 'context'],
    commands: 'python3 starter.py planner.sqlite3 import assignments.csv\npython3 starter.py planner.sqlite3 list\npython3 starter.py planner.sqlite3 done 1\npython3 starter.py planner.sqlite3 list',
    steps: [
      ['Import the sample into a fresh database file. Run list, then exit and run it again.', 'There are three assignments sorted by due date both times.'],
      ['Implement complete() with a parameterized UPDATE and use cursor.rowcount to report whether a matching open row changed.', 'Completing ID 1 updates one row. Completing it again updates zero rows.'],
      ['Filter completed tasks from the default list and validate that a second import preserves completion.', 'The last list shows IDs 2 and 3.']
    ],
    output: 'Imported 3 new assignments\n1. Read functions (2026-12-01)\n2. Submit CSV lab (2026-12-03)\n3. Review SQLite (2026-12-07)\nCompleted assignment 1\n2. Submit CSV lab (2026-12-03)\n3. Review SQLite (2026-12-07)' },
  { id: 'validation', title: 'Record validation tool', summary: 'Split line-delimited JSON inventory records into valid and rejected files with reasons.', data: 'inventory.jsonl',
    prerequisites: ['files', 'json', 'validation', 'tracing', 'iterators', 'context'],
    commands: 'python3 starter.py inventory.jsonl valid.jsonl rejected.jsonl',
    steps: [
      ['Run the starter to inspect the six source lines. Parse each line with json.loads inside a try block. Record the original line when it cannot be decoded.', 'One line is invalid JSON.'],
      ['Check for an object, a nonblank SKU, and a nonnegative integer quantity. Check type(quantity) is int to reject JSON booleans.', 'Three more lines fail validation, including a boolean quantity.'],
      ['Write each result immediately using json.dumps and a newline. Include the line number and reason with rejected rows.', 'valid.jsonl has two records and rejected.jsonl has four.']
    ],
    output: 'Valid: 2 | Rejected: 4\nValid SKUs: PEN-01, NOTE-17\nRejected source lines: 2, 3, 5, 6' },
  { id: 'capstone', title: 'Plan next month’s club meetings', summary: 'Clean fresh synthetic records, compare forecasts, and recommend how many seats to plan.', data: 'fall-club.csv', downloads: capstoneDownloads,
    prerequisites: ['pandas-lab', 'attendance-statistics', 'sql-pandas', 'attendance-model'],
    commands: 'python3 starter.py',
    steps: [
      ['Audit repeated meeting IDs and missing counts. Write down why you kept or removed each questionable row.', 'The cleaned file keeps unique observed meetings and omits final_checkins.'],
      ['Split at 2026-11-01. Fit a training-mean baseline and an invited-only regression. Compare them on the same held-out rows.', 'Include actual values, predictions, per-meeting errors and MAE in people.'],
      ['Make a labeled chart and recommend a planning rule. Include a limitation and the next data you would collect.', 'Deliver cleaned.csv, a chart, a baseline comparison, and a short recommendation.'],
    ],
    output: 'Source rows: 14\nRepeated IDs: [\'c04\']\nMissing attendance: 1' },
];
