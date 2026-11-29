export const returnExamples = [
  {
    id: 'print', body: 'print(12)', extra: '', value: 'None', output: '12',
    en: 'The function prints 12 inside its body. Without a return statement, the call evaluates to None.',
    ru: 'Функция печатает 12 внутри своего тела. Без инструкции return вызов возвращает None.',
  },
  {
    id: 'return', body: 'return 12', extra: '', value: '12', output: '',
    en: 'The function returns 12 to the caller. No print call runs, so the screen stays empty.',
    ru: 'Функция возвращает вызывающему коду число 12. Вызова print нет, поэтому на экране ничего не появляется.',
  },
  {
    id: 'both', body: 'return 12', extra: '\nprint(result)', value: '12', output: '12',
    en: 'The caller stores the returned value in result. A separate print call displays it.',
    ru: 'Вызывающий код сохраняет возвращённое число в result. Отдельный вызов print выводит его на экран.',
  },
];

export function returnSource(example: typeof returnExamples[number]) {
  return `def compute():\n    ${example.body}\n\nresult = compute()${example.extra}`;
}
