export const projectWalkthroughs = [
  {
    project: 'attendance', id: 'rejection-report',
    en: {
      title: 'Why did this row disappear?',
      explanation: 'Dana attends on November 20 and November 27. The normalized email is the same, but each (email, meeting) pair is distinct. The second November 20 signup is a duplicate. Row 5 is missing an email.',
      result: 'The report counts the header as row 1. It preserves the parsed values before cleanup, including spaces around the email in row 4.',
    },
    ru: {
      title: 'Почему эта строка исчезла?',
      explanation: 'Дана была на встречах 20 и 27 ноября. После очистки адрес одинаковый, но пары (email, meeting) разные, поэтому обе записи остаются. Повторная запись за 20 ноября удаляется как дубль. В строке 5 не хватает адреса.',
      result: 'Заголовок считается строкой 1. Отчёт сохраняет значения до очистки, в том числе пробелы вокруг адреса в строке 4.',
    },
    commands: 'python3 solution.py two-meetings.csv cleaned.csv --rejections rejections.jsonl',
    output: 'Kept 2, removed 2',
    files: ['solution.py', 'two-meetings.csv', 'two-meetings-expected.csv', 'two-meetings-rejections.jsonl'],
  },
  {
    project: 'planner', id: 'add-assignment',
    en: {
      title: 'Add a single assignment',
      explanation: 'Quote a title with spaces. The date is checked before inserting, and a matching title and due date count as one assignment.',
      result: 'Run the add command a second time and expect Assignment already exists. The list still has one row. Use a fresh school-week.sqlite3 file for these examples.',
    },
    ru: {
      title: 'Добавьте одно задание',
      explanation: 'Заключите название с пробелами в кавычки. Планировщик проверяет дату перед записью. Совпадающие название и срок считаются одним заданием.',
      result: 'Повторите команду add: появится Assignment already exists, а в списке останется одна строка. Для этих примеров используйте новый файл school-week.sqlite3.',
    },
    commands: 'python3 solution.py school-week.sqlite3 add "Read Python notes" 2026-12-01\npython3 solution.py school-week.sqlite3 list',
    output: 'Added 1 new assignment\n1. Read Python notes (2026-12-01)',
    files: ['solution.py'],
  },
  {
    project: 'planner', id: 'overdue-week',
    en: {
      title: 'Check a school week for overdue work',
      explanation: 'Start with a fresh demo-week.sqlite3 file. With December 2 as today, the December 1 assignment is overdue. The December 2 assignment is due today, so the strictly earlier comparison excludes it.',
      result: 'The first overdue command prints assignment 1. After done 1, the last command prints nothing. Omit --as-of to use today on your computer.',
    },
    ru: {
      title: 'Проверьте просроченные задания на неделе',
      explanation: 'Начните с нового файла demo-week.sqlite3. Пусть сегодня 2 декабря. Срок первого задания был 1 декабря, поэтому оно просрочено. Второе нужно сдать сегодня, а команда ищет только сроки строго раньше сегодняшней даты.',
      result: 'Первая команда overdue покажет задание 1. После done 1 последняя команда ничего не выведет. Без --as-of используется текущая дата компьютера.',
    },
    commands: `python3 solution.py demo-week.sqlite3 add "Read Python notes" 2026-12-01
python3 solution.py demo-week.sqlite3 add "Submit CSV lab" 2026-12-02
python3 solution.py demo-week.sqlite3 overdue --as-of 2026-12-02
python3 solution.py demo-week.sqlite3 done 1
python3 solution.py demo-week.sqlite3 overdue --as-of 2026-12-02`,
    output: 'Added 1 new assignment\nAdded 1 new assignment\n1. Read Python notes (2026-12-01)\nCompleted assignment 1',
    files: ['solution.py'],
  },
];
