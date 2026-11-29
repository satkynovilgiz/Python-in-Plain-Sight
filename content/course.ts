export const chapters = ['Getting started', 'Everyday Python', 'Solving problems', 'Working with real data', 'Writing maintainable programs', 'Advanced Python', 'Data Science', 'Machine Learning'];
export const sections = { watch: 'Tutorial', example: 'Example', explain: 'Explanation', practice: 'Practice', notes: 'Personal note' };

export type Lesson = {
  id: string; chapter: number; title: string; topic: string; goal: string;
  example: string; output: string; explanation: string[]; change: string;
  task: string; hint: string; solution: string; mistake: string; docs: string;
  terminal?: string; stdin?: string; aliases?: string;
};

const docs = 'https://docs.python.org/3/';
export const first: Lesson = {
  id: 'first-script', chapter: 0, title: 'How do I write my first Python script?', topic: 'print()',
  goal: 'Make Python display a message, then save and run the same instructions as a script.',
  example: '# My first Python script\nprint("Hello, Python!")', output: 'Hello, Python!',
  explanation: [
    'A script is a plain-text file containing instructions. Python reads these lines from top to bottom. A line that starts with # is a comment for the reader and has no effect on the program.',
    'The quotes make Hello, Python! a string, which is Python’s name for a piece of text. The parentheses call print and pass that string as its argument. The quotes mark the text in source code and do not appear in the output.',
    'The terminal accepts commands. Run python3 --version to check that Python is installed, then change to the folder with your file using cd. Running python3 main.py asks Python to read and execute that file. On Windows, use py main.py if your installation provides the py launcher.',
    'To try one instruction at a time, run python3 by itself. Type your expression after the >>> prompt. Use exit() to leave interactive mode. A saved .py file is easier to rerun later.'
  ],
  change: 'Replace Hello, Python! with a greeting that includes your name.',
  task: 'Print your name on the first line and your city on the next.',
  hint: 'Use two calls to print(), each on its own line.',
  solution: 'print("Sam")\nprint("Cupertino")',
  mistake: 'Python is case-sensitive. Print("Hi") tries to call a different name.',
  docs: docs + 'tutorial/interpreter.html',
};

export type Video = { lesson: string; code: string; title: string; week: number; level: string; watch: string; try: string };
export const videos: Video[] = [
  { lesson: first.id, code: 'JP7ITIXGpHk', title: 'CS50P - Lecture 0 - Functions, Variables', week: 0, level: 'Beginner', watch: 'Watch how the first call to print sends its argument to the terminal.', try: 'Run the greeting below, then add a second print call.' },
  { lesson: 'loops', code: '-7xg8pGcP6w', title: 'CS50P - Lecture 2 - Loops', week: 2, level: 'Beginner', watch: 'Watch how the loop body runs once for each item.', try: 'Add a fourth expense and predict how the total changes.' },
  { lesson: 'conditions', code: '_b6NgY_pMdw', title: 'CS50P - Lecture 1 - Conditionals', week: 1, level: 'Beginner', watch: 'Watch what happens when several comparisons could be true.', try: 'Test the exact cutoff values in the score example.' },
  { lesson: 'tests', code: 'tIrcxwLqzjQ', title: 'CS50P - Lecture 5 - Unit Tests', week: 5, level: 'Intermediate', watch: 'Watch how an assertion shows the difference between the expected and actual result.', try: 'Change the expected spending total and read the failed assertion.' },
  { lesson: 'classes', code: 'e4fwY9ZsxPw', title: 'CS50P - Lecture 8 - Object-Oriented Programming', week: 8, level: 'Intermediate', watch: 'Watch how self gives a method access to the current instance.', try: 'Create two tasks and finish only one of them.' },
  { lesson: 'iterators', code: '6pgodt1mezg', title: 'CS50P - Lecture 9 - Et Cetera', week: 9, level: 'Advanced', watch: 'Watch the generators segment for the point where yield suspends the function.', try: 'Request one match, then request the next from the same generator.' },
  { lesson: 'validation', code: 'LW7g1169v7w', title: 'CS50P - Lecture 3 - Exceptions', week: 3, level: 'Intermediate', watch: 'Watch how a ValueError from int is handled.', try: 'Add an empty value to the example and check that later rows still run.' },
  { lesson: 'csv', code: 'KD-Yoel6EVQ', title: 'CS50P - Lecture 6 - File I/O', week: 6, level: 'Intermediate', watch: 'Watch how the CSV header provides names for each field.', try: 'Add one line with a name that contains a comma inside quotes.' },
];
