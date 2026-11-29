export const stages = [
  {
    id: 'foundations', lessons: ['first-script', 'variables', 'strings', 'lists', 'loops', 'collections', 'functions', 'expense-report'], prerequisites: [],
    en: { title: 'Python Foundations', goal: 'Start with a line of output and build a useful program.', requirements: 'No Python experience needed.' },
    ru: { title: 'Основы Python', goal: 'Начните с одной строки вывода и напишите полезную программу.', requirements: 'Можно начинать с нуля.' },
  },
  {
    id: 'independent', lessons: ['problem-solving', 'tracing', 'files', 'validation', 'tests', 'iterators'], prerequisites: ['functions', 'collections'],
    en: { title: 'Independent Python', goal: 'Break an unfamiliar problem into steps, handle real input, and test the result.', requirements: 'Be able to loop through a collection and return a value from a function.' },
    ru: { title: 'Самостоятельное программирование на Python', goal: 'Разбейте новую задачу на шаги, обработайте входные данные и проверьте результат.', requirements: 'Уметь перебирать коллекцию и возвращать значение из функции.' },
  },
  {
    id: 'data-science', lessons: ['numpy-arrays', 'pandas-lab', 'attendance-statistics', 'sql-pandas'], prerequisites: ['lists', 'loops', 'csv'],
    en: { title: 'Data Science', goal: 'Ask a question about a dataset and check your answer against the records.', requirements: 'Be comfortable with lists, loops, and rows in a CSV file.' },
    ru: { title: 'Анализ данных', goal: 'Задайте вопрос о наборе данных и проверьте ответ по исходным записям.', requirements: 'Разобраться со списками, циклами и строками CSV.' },
  },
  {
    id: 'machine-learning', lessons: ['attendance-model'], prerequisites: ['functions', 'tracing', 'attendance-statistics', 'sql-pandas'],
    en: { title: 'Machine Learning', goal: 'Build a prediction and measure how it works on later meetings.', requirements: 'Be able to use functions and check results on unfamiliar inputs.' },
    ru: { title: 'Машинное обучение', goal: 'Постройте прогноз и проверьте его на более поздних встречах.', requirements: 'Уметь писать функции и проверять результат на новых данных.' },
  },
];
