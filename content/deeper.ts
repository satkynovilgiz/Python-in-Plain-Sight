export const deeper: Record<string, { en: string; ru: string }> = {
  'expense-report': {
    en: 'If refunds are negative amounts, should a category with a net total of zero still appear? Add a test that captures your decision.',
    ru: 'Если возвраты записаны отрицательными суммами, нужно ли показывать категорию с итогом ноль? Добавьте проверку для выбранного правила.',
  },
  lists: {
    en: 'A slice makes a new list that contains references to the same objects. What would happen if an item were itself a list and you appended to that inner list?',
    ru: 'Срез создаёт новый список со ссылками на те же объекты. Что произойдёт, если один элемент — тоже список и вы добавите значение во внутренний список?',
  },
  functions: {
    en: 'Keep calculation and presentation separate. How would you test double if it printed its answer instead of returning it?',
    ru: 'Разделяйте вычисление и вывод. Как бы вы проверили double, если бы функция печатала результат вместо того, чтобы его вернуть?',
  },
  join: {
    en: 'Try joining an empty list and a one-item list. What rule about separators explains both results?',
    ru: 'Попробуйте объединить пустой список и список из одного элемента. Какое правило о разделителе объясняет оба результата?',
  },
  "numpy-arrays": {"en": "What changes in shape and dtype when you organize the values into two weeks and include a fractional estimate?", "ru": "Как изменятся форма и тип данных, если собрать числа за две недели и добавить дробную оценку?"},
  "pandas-lab": {"en": "If two rows disagree on attendance but have the same meeting ID, what should you investigate before deciding which to keep?", "ru": "Если у двух строк один идентификатор, но разная посещаемость, что нужно выяснить, прежде чем выбирать запись?"},
  "attendance-statistics": {"en": "Would you give the same recommendation if the organizer asked about the number of seats needed for every meeting?", "ru": "Как изменится рекомендация, если организатору нужно, чтобы мест хватило на каждой встрече?"},
  "sql-pandas": {"en": "How would you keep event types with no recorded attendance in the result without claiming their average is zero?", "ru": "Как оставить в отчёте тип встречи без известных значений, не выдавая его среднее за ноль?"},
  "attendance-model": {"en": "How would you compare different choices of inputs without repeatedly tuning against the final test meetings?", "ru": "Как сравнить разные признаки, не подстраивая модель несколько раз под окончательную проверку?"},
};
