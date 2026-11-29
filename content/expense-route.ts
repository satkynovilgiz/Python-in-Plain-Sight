export const expenseRoute = [
  { id: 'first-script', code: 'print(450)', en: 'Print one bus fare in cents.', ru: 'Выведите стоимость одной поездки в центах.' },
  { id: 'variables', code: 'bus_cents = 450', en: 'Give the fare a name so you can reuse it.', ru: 'Дайте стоимости имя, чтобы использовать её повторно.' },
  { id: 'strings', code: 'label = "Transport"', en: 'Keep the category name as text.', ru: 'Сохраните название категории как строку.' },
  { id: 'lists', code: 'amounts = [450, 200, 450]', en: 'Keep several amounts in order.', ru: 'Соберите несколько сумм в список.' },
  { id: 'loops', code: 'total = 0\nfor amount in amounts:\n    total += amount', en: 'Add each amount to a running total.', ru: 'Прибавляйте каждую сумму к общему итогу.' },
  { id: 'collections', code: 'totals = {}\ntotals[label] = totals.get(label, 0) + bus_cents', en: 'Use a dictionary to collect one total per category.', ru: 'Храните отдельный итог по каждой категории в словаре.' },
  { id: 'functions', code: 'def sum_amounts(amounts):\n    return sum(amounts)', en: 'Return a reusable result from a function.', ru: 'Верните результат из функции, чтобы использовать его в другом месте.' },
  { id: 'expense-report', code: '', en: 'Write a complete category report from a blank editor.', ru: 'Напишите полный отчёт по категориям с чистого листа.' },
];

export const expenseCases = [
  { id: 'repeated', en: 'Repeated category', ru: 'Повторяющаяся категория', setup: 'expenses = [("Books", 410), ("Bus", 125), ("Books", 90), ("Bus", 0)]', output: 'Books: 500\nBus: 125' },
  { id: 'empty', en: 'Empty input', ru: 'Пустой список', setup: 'expenses = []', output: 'No expenses' },
];

export const expenseSolution = `def totals_by_category(expenses):
    totals = {}
    for category, cents in expenses:
        totals[category] = totals.get(category, 0) + cents
    return totals

totals = totals_by_category(expenses)
if totals:
    for category in sorted(totals):
        print(f"{category}: {totals[category]}")
else:
    print("No expenses")`;
