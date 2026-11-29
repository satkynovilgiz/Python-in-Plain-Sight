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
];
