export const tracebacks = [
  {
    id: 'NameError', code: 'total = 12\nprint(missing_total)', error: "NameError: name 'missing_total' is not defined",
    fix: 'total = 12\nprint(total)', result: '12',
    en: 'Only total has been assigned. The name missing_total has no value in this scope. Use the name that was assigned.',
    ru: 'Значение присвоено имени total. Имени missing_total здесь нет. В print укажите то же имя, что и при присваивании.',
    aliases: 'undefined name typo имя не определено опечатка переменная',
  },
  {
    id: 'TypeError', code: 'print("12" + 3)', error: 'TypeError: can only concatenate str (not "int") to str',
    fix: 'print(int("12") + 3)', result: '15',
    en: 'The left operand is text and the right operand is an integer. Convert the text to an integer before doing arithmetic.',
    ru: 'Слева строка, справа целое число. Для сложения чисел сначала преобразуйте строку в int.',
    aliases: 'wrong type concatenate string integer сложить строку и число неверный тип',
  },
  {
    id: 'ValueError', code: 'print(int("12.5"))', error: "ValueError: invalid literal for int() with base 10: '12.5'",
    fix: 'print(float("12.5"))', result: '12.5',
    en: 'The input is a string, which int can accept, but a decimal point is outside the format for an integer. Use float for this decimal input.',
    ru: 'Функция int принимает строки с целыми числами, а в этой строке есть десятичная точка. Для такого значения используйте float.',
    aliases: 'invalid literal conversion decimal преобразование дробь формат числа',
  },
  {
    id: 'IndexError', code: 'items = ["pen", "folder"]\nprint(items[2])', error: 'IndexError: list index out of range',
    fix: 'items = ["pen", "folder"]\nprint(items[1])', result: 'folder',
    en: 'This list has two items, so its forward indices are 0 and 1. Use index 1 for the second item.',
    ru: 'В списке два элемента, поэтому допустимые индексы слева направо — 0 и 1. У второго элемента индекс 1.',
    aliases: 'why list index out of bounds почему список вышел за границы индекс за пределами списка нет элемента',
  },
  {
    id: 'KeyError', code: 'prices = {"pen": 3}\nprint(prices["folder"])', error: "KeyError: 'folder'",
    fix: 'prices = {"pen": 3}\nprint(prices.get("folder", 0))', result: '0',
    en: 'The dictionary has no folder key. Use get with a default if a missing price should be treated as zero.',
    ru: 'В словаре нет ключа folder. Если отсутствующая цена должна считаться нулём, используйте get с таким значением по умолчанию.',
    aliases: 'missing dictionary key нет ключа в словаре отсутствует ключ',
  },
];
