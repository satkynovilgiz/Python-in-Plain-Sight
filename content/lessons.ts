import type { Lesson } from './course';
import { clubCsv, pandasExample, statsExample } from './club-events.ts';
import { sqlPandasExample, sqlPandasSolution } from './sql-pandas.ts';
import { experimentOutput, modelExample } from './attendance-model.ts';
import { expenseSolution } from './expense-route.ts';

function lesson(chapter: number, id: string, topic: string, title: string, goal: string, example: string, output: string, explanation: string[], change: string, task: string, hint: string, solution: string, mistake: string, docs: string, options: Partial<Lesson> = {}): Lesson {
  return { chapter, id, topic, title, goal, example, output, explanation, change, task, hint, solution, mistake, docs: 'https://docs.python.org/3/' + docs, ...options };
}

export const logLines = ['INFO ready', 'INFO opened', 'ERROR disk', 'WARN low space', 'ERROR retry', 'INFO closed'];

export function nextLogMatch(lines: string[], start: number) {
  const match = lines.findIndex((line, index) => index >= start && line.startsWith('ERROR'));
  return match === -1 ? { end: lines.length, value: undefined } : { end: match + 1, value: lines[match] };
}

export const rest = [
lesson(0,'notebooks','Jupyter notebooks','How do I run one piece of code at a time?','Run a cell that displays 42 and learn when a notebook remembers earlier work.',
`score = 40
print(score + 2)`,'42',[
'In Jupyter, a notebook holds code cells and Markdown cells. The Python kernel executes code cells. Click a code cell and press Shift+Enter to run it and move to the next cell.',
'Put score = 40 in the first cell. In a second cell, call print(score + 2). The assignment lives in the kernel, so the second cell can find score. An .ipynb file saves cells and their outputs. Restarting the kernel clears live variables.',
'Install JupyterLab using the commands in the practice section, then create a Python notebook from the launcher.' ],
'Change the first cell to 10 and rerun both cells.','Put width = 6 in a cell. In a second cell print twice the width.','Use width * 2 in the second cell.','width = 6\n# In a second cell:\nprint(width * 2)','An old output can remain after editing a cell. Restart the kernel and run all cells to check the notebook in order.','tutorial/interpreter.html',{docs:'https://jupyterlab.readthedocs.io/en/stable/getting_started/overview.html',terminal:'python3 -m venv .venv\n.venv/bin/python -m pip install jupyterlab\n.venv/bin/jupyter lab\n\n# Windows PowerShell\npy -m venv .venv\n.venv\\Scripts\\python.exe -m pip install jupyterlab\n.venv\\Scripts\\jupyter.exe lab'}),
lesson(0,'variables','Variables and numbers','How much money is left after a purchase?','Use named numbers to calculate a balance of 17.',
`budget = 25
price = 8
remaining = budget - price
print(remaining)`,'17',[
'= assigns the value on the right to the name on the left. budget and price refer to integers. Python subtracts price from budget before assigning remaining.',
'An integer (int) represents a whole number. A value like 8.5 is a float. Floats approximate many decimal values. Use integer cents when you need exact money arithmetic. / yields a float even when the quotient is whole.' ],
'Set the budget to 40 and predict the output.','Three tickets cost 450 cents each. Print their total in cents.','Use * for multiplication.','tickets = 3\nprice_cents = 450\nprint(tickets * price_cents)','Writing budget = "25" makes a string. You cannot subtract an integer from it.','tutorial/introduction.html#numbers'),
lesson(0,'strings','Strings','How do I keep text in a variable?','Store a name and display a greeting.',
`name = "Ada"
greeting = "Hello, " + name
print(greeting)`,'Hello, Ada',[
'The quotes delimit the string. The space after the comma is inside the quotes, so it becomes part of the result.',
'+ concatenates the strings and returns new text. The assignment to greeting gives that new text a reusable name. name still refers to Ada.' ],
'Change the name and greeting.','Use two variables to print Welcome, Sam!','Join the pieces with + and include the punctuation in quotes.','name = "Sam"\nmessage = "Welcome, " + name + "!"\nprint(message)','Python does not insert spaces when joining strings with +.','tutorial/introduction.html#text'),
lesson(0,'input','input() and type conversion','Why can’t I add a number to keyboard input?','Read the text 15 and convert it to 900 seconds.',
`text = input("Minutes: ")
minutes = int(text)
print(minutes * 60)`,'Minutes: 900',[
'input displays the prompt and reads one line. The editor supplies the text in Program input. In a local terminal you type the answer and press Enter.',
'int(text) converts a string such as "15" to the integer 15. Multiplying the integer by 60 converts minutes to seconds. float("2.5") accepts fractional input.' ],
'Enter 4 in Program input to see 240.','Read hours and convert a value such as 2.5 to minutes.','Use float() before multiplying by 60.','hours = float(input("Hours: "))\nprint(hours * 60)','int("2.5") raises ValueError because the text is not written as a whole number.','library/functions.html#input',{stdin:'15'}),
lesson(0,'first-error','Reading a traceback','Where should I look when Python raises an error?','Find the name and line responsible for a NameError, then fix it.',
`points = 12
print(points)`,'12',[
'Change points in the print call to pointz and run. The last line of the traceback names the exception and includes the missing name. Above it, the final frame identifies the line Python could not execute.',
'Compare the spelling on the assignment and on the failing line. Fix one thing and rerun. When there are multiple frames, start with the innermost frame in your own code.' ],
'Create the spelling error and use the traceback to repair it.','Repair total = 5 followed by print(Total).','Python names are case-sensitive.','total = 5\nprint(total)','The first line of a traceback begins the report. The last line tells you what failed.','tutorial/errors.html'),
lesson(1,'conditions','if, elif, else','How do I choose one message from several?','Label a score of 72 as Pass.',
`score = 72
if score >= 90:
    print("Excellent")
elif score >= 60:
    print("Pass")
else:
    print("Try again")`,'Pass',[
'>= compares two values. Python checks if first and then tries elif only if the earlier condition failed.',
'Indented statements form a branch. Python runs the first matching branch or falls back to else. Putting the higher cutoff first preserves the distinction between Excellent and Pass.' ],
'Try scores of 59, 60 and 90.','For a temperature in Celsius, print Freezing at or below zero and Above freezing otherwise.','Compare with <=.','temperature = 0\nif temperature <= 0:\n    print("Freezing")\nelse:\n    print("Above freezing")','Testing >= 60 first would also catch scores of 90 and above.','tutorial/controlflow.html#if-statements'),
lesson(1,'lists','Lists, indexing and slicing','How do I pick items out of a list?','Read the first item and the final two items from a list of supplies.',
`supplies = ["notebook", "pen", "folder"]
print(supplies[0])
print(supplies[1:3])`,"notebook\n['pen', 'folder']",[
'Brackets create a list, which keeps items in order and allows edits. Index 0 is the first position and index -1 is the last.',
'A slice uses a start and an exclusive stop. [1:3] copies the items at indices 1 and 2 into a new list. An omitted stop goes to the end. append adds an item to the existing list.' ],
'Replace the slice with supplies[-2:] and compare the results.','Print the first two names from ["Lina", "Sam", "Jo"].','Omit the start and stop at index 2.','names = ["Lina", "Sam", "Jo"]\nprint(names[:2])','supplies[3] raises IndexError. A three-item list ends at index 2.','tutorial/introduction.html#lists'),
lesson(1,'copying','Assignment and shallow copies','Why does a change to b show up in a?','Append a string through b and see when a changes too.',
`a = ["notebook", "pen"]
b = a
b.append("folder")
print(a)
print(b)`,"['notebook', 'pen', 'folder']\n['notebook', 'pen', 'folder']",[
'The assignment b = a gives the same list another name. Both names refer to the same object. b.append("folder") adds an item to that object, so a sees it too.',
'a.copy() creates a new list containing the same items. If b refers to the copy, append changes only b. This is called a shallow copy: nested lists, if present, can still be shared.' ],
'Replace b = a with b = a.copy() and compare the two lines.','Copy ["tea", "water"]. Add "juice" only to the copy and print both lists.','Call .copy() before append().',
'drinks = ["tea", "water"]\nbackup = drinks.copy()\nbackup.append("juice")\nprint(drinks)\nprint(backup)','Assignment alone does not copy a list.','tutorial/datastructures.html#more-on-lists',{aliases:'copy list shallow copy assignment alias reference mutation'}),
lesson(1,'loops','for and while loops','How do I add each expense to a running total?','Add expenses of 12, 8, and 5. Track the balance after each expense.',
`expenses = [12, 8, 5]
total = 0
for expense in expenses:
    total = total + expense
    print(total)`,'12\n20\n25',[
'for assigns the next item to expense on each pass. The expression on the right reads the previous total, adds the current expense, then stores the new total at the same name.',
'The indented print runs once for each expense. Moving it outside the loop prints only the final balance. A while loop repeats while its condition is true, so its body usually needs to change a value used in that condition.' ],
'Add a fourth expense and predict the final total.','Use a while loop to count down from 3 to 1.','Decrease the number by 1 after printing.','remaining = 3\nwhile remaining > 0:\n    print(remaining)\n    remaining = remaining - 1','Setting total = 0 inside the loop discards the running balance each time.','tutorial/controlflow.html#for-statements'),
lesson(1,'functions','print() versus return','Why did I get None from my function?','Return a value from a function and reuse it in a calculation.',
`def double(number):
    return number * 2

answer = double(4)
print(answer + 1)`,'9',[
'def creates a function. number is its local parameter. Calling double(4) binds number to 4 for this call.',
'return passes 8 back to the caller and ends the function. print displays a value and itself returns None. If double only prints the answer or falls off the end, answer becomes None and answer + 1 raises TypeError.' ],
'Replace 4 with 6. Then try changing return to print and read the error.','Write a function that returns the total minutes in a given number of hours. Use its return value in a print call.','Multiply the parameter by 60 and return that product.','def minutes(hours):\n    return hours * 60\n\nprint(minutes(2))','Seeing 8 in the output does not mean the function returned 8.','tutorial/controlflow.html#defining-functions',{aliases:'why did I get None missing return print versus return'}),
lesson(1,'formatting','f-strings and string methods','How do I clean and format text for display?','Trim extra spaces and format a price as $4.50.',
`name = "  tea  ".strip().title()
price = 4.5
print(f"{name}: \${price:.2f}")`,'Tea: $4.50',[
'strip() returns text without leading or trailing whitespace. title() capitalizes the start of each word in that result.',
'The f prefix tells Python to evaluate the expressions inside braces. In {price:.2f}, the part after the colon formats the number in fixed-point form with two digits after the decimal.' ],
'Change the price to 3 and observe the trailing zeros.','Clean "  SAM " and display Welcome, sam.','Use strip() and lower() before inserting the name in an f-string.','name = "  SAM ".strip().lower()\nprint(f"Welcome, {name}.")','Calling name.strip() alone leaves name unchanged because strings are immutable.','tutorial/inputoutput.html#formatted-string-literals'),
lesson(1,'join','str.join','How do I turn a list into one readable sentence?','Display the supplies in one readable line, separated by a comma and a space.',
`supplies = ["notebook", "pen", "folder"]
supplies_text = ", ".join(supplies)
print(f"I packed: {supplies_text}")`,'I packed: notebook, pen, folder',[
'The string ", " contains two characters, a comma and a space. Calling its join method inserts those two characters between adjacent items. It adds nothing before the first item or after the last.',
'join() returns a new string. supplies still refers to the original list, which you can loop over or edit later.',
'Saving the return value in supplies_text gives the formatted version a useful name. You can inspect it, print it again, or include it in another message without joining the list a second time. The f-string inserts it where the braces appear.' ],
'Change ", " to " / ". Predict the output before running, then compare.','Combine ["Monday", "Wednesday", "Friday"] using " | " and print a line beginning Meetings:.','Call join on the separator string.','days = ["Monday", "Wednesday", "Friday"]\nday_text = " | ".join(days)\nprint(f"Meetings: {day_text}")','The method belongs to the separator. Every item in the list must already be a string.','library/stdtypes.html#str.join',{aliases:'combine list into text turn a list into text list to string concatenate separator how do i put commas between items in a list'}),
lesson(1,'collections','Tuples, sets and dictionaries','Which collection fits the information I have?','Use a tuple for a meeting slot, a set for unique names, and a dictionary for counts.',
`slot = ("Monday", 16)
members = {"Sam", "Jo", "Sam"}
attendance = {"Sam": 2, "Jo": 1}
print(slot[0], len(members), attendance.get("Sam", 0))`,'Monday 2 2',[
'A tuple groups positions you intend to keep together. A set keeps distinct hashable items and supports fast membership checks. len counts the two distinct names.',
'A dictionary maps keys to values. get("Sam", 0) reads Sam’s count and would return 0 for a missing name. You can set attendance["Sam"] to a new count.' ],
'Look up an absent name using get.','Count how many times Ana appears in ["Ana", "Jo", "Ana"] using a dictionary.','Read the current count with get(name, 0) before adding one.','counts = {}\nfor name in ["Ana", "Jo", "Ana"]:\n    counts[name] = counts.get(name, 0) + 1\nprint(counts["Ana"])','{} creates an empty dictionary. Use set() for an empty set.','tutorial/datastructures.html'),
lesson(1,'comprehensions','Comprehensions','How do I filter and transform a list together?','Keep scores of at least 60 and add five points to each.',
`scores = [55, 62, 80]
adjusted = [score + 5 for score in scores if score >= 60]
print(adjusted)`,'[67, 85]',[
'Read the middle first. for score in scores visits the original values. The if clause filters out 55.',
'For each passing value, the leading expression score + 5 supplies an item for the new list. The original scores remain intact.' ],
'Raise the cutoff to 70.','Build a list of squares for even values in [1, 2, 3, 4].','Test value % 2 == 0 to keep even values.','print([n * n for n in [1, 2, 3, 4] if n % 2 == 0])','The filter sees the original score, before the five points are added.','tutorial/datastructures.html#list-comprehensions'),
lesson(2,'problem-solving','Inputs, outputs and pseudocode','How do I start when I only have a word problem?','Calculate a per-person share of 400 cents for a 1,200-cent bill split three ways.',
`def split_bill(cents, people):
    return cents // people, cents % people

share, remainder = split_bill(1200, 3)
print(share, remainder)`,'400 0',[
'Write the contract first: nonnegative integer cents and a positive number of people go in. Two integers come out: each person’s share and the unallocated cents.',
'Work a small case by hand. With 10 cents and 3 people, each gets 3 cents and 1 cent remains. In pseudocode: divide using whole cents, compute the leftover, return both results.',
'// computes floor division and % computes the remainder. Returning them together makes a tuple, which the assignment unpacks into two names.' ],
'Trace split_bill(10, 3) by hand, then run it.','Return the number of full boxes and unboxed items for 17 items and a capacity of 5.','Use // and % with capacity as the divisor.','def pack(items, capacity):\n    return items // capacity, items % capacity\n\nprint(pack(17, 5))','A divisor of zero lies outside this function’s contract. Decide how to handle it before dividing.','tutorial/introduction.html#numbers'),
lesson(2,'tracing','Tracing and edge cases','How do I check a function before trusting it?','Trace a counter and check the empty list and cutoff.',
`def passing_count(scores):
    count = 0
    for score in scores:
        if score >= 60:
            count += 1
    return count

print(passing_count([59, 60, 80]))
print(passing_count([]))`,'2\n0',[
'Separate counting from display. The function returns a count, which makes it possible to check the result without reading printed output.',
'Trace score and count in a table: 59 → 0, 60 → 1, 80 → 2. The score 60 tests the exact boundary. An empty list tests the case where the loop body never runs.' ],
'Check [60] and [59] separately.','Write a function that counts negative balances and check it with [-1, 0, 1] and [].','Use a strict < 0 comparison.','def count_negative(values):\n    count = 0\n    for value in values:\n        if value < 0:\n            count += 1\n    return count\n\nprint(count_negative([-1, 0, 1]), count_negative([]))','Using > 60 would fail the boundary case 60.','tutorial/controlflow.html'),
lesson(3,'files','Files and pathlib','How do I save text and read it again?','Write a line to a text file and read it back.',
`from pathlib import Path
path = Path("study.txt")
path.write_text("Review loops\\n", encoding="utf-8")
print(path.read_text(encoding="utf-8").strip())`,'Review loops',[
'Path represents a file location. A relative path resolves from the current working directory. write_text opens, writes and closes the file. The encoding tells Python how to turn characters into bytes.',
'read_text opens and closes the file after reading. For a larger file use with path.open(encoding="utf-8") as source and loop over source one line at a time. The browser editor writes to the worker’s virtual filesystem.' ],
'Write a different reminder and check the returned line.','Write two reminders and print the number of lines.','Use splitlines() to separate the lines and len() to count them.','from pathlib import Path\npath = Path("tasks.txt")\npath.write_text("Review\\nPractice\\n", encoding="utf-8")\nprint(len(path.read_text(encoding="utf-8").splitlines()))','write_text replaces the file contents each time. Use open with mode "a" to append.','library/pathlib.html'),
lesson(3,'csv','CSV and DictReader','How do I read a CSV row by column name?','Read a club attendance record, including a quoted comma in the name.',
`import csv
from io import StringIO

source = StringIO('name,club\\n"Lee, Dana",Robotics\\n')
for row in csv.DictReader(source):
    print(row["name"], row["club"])`,'Lee, Dana Robotics',[
'StringIO gives the CSV reader a file-like object with sample text. For a real file, use open with encoding="utf-8" and newline="".',
'DictReader uses the header as the keys for each row dictionary. The quotes tell the CSV parser that the comma inside the name is part of the field. DictWriter uses fieldnames in the order you give it and writeheader() writes that heading.' ],
'Add a second record with a quoted name.','Read item,qty and Pencil,3 from CSV text and print twice the quantity.','CSV fields are strings. Convert qty with int().','import csv\nfrom io import StringIO\nfor row in csv.DictReader(StringIO("item,qty\\nPencil,3\\n")):\n    print(int(row["qty"]) * 2)','Splitting the row on commas would incorrectly create an extra field for Lee, Dana.','library/csv.html'),
lesson(3,'json','JSON','How do I turn a JSON response into Python values?','Decode a JSON record and retrieve its club name.',
`import json
payload = '{"club": "Robotics", "active": true}'
record = json.loads(payload)
print(record["club"], record["active"])`,'Robotics True',[
'loads reads a string containing JSON. A JSON object becomes a dict and true becomes Python’s True.',
'json.dumps converts Python values back into JSON text. Use json.load and json.dump with open files. JSON uses double quotes around strings and object keys.' ],
'Change true to false and predict the displayed value.','Read {"items": ["pen", "paper"]} and print the second item.','Get the list under items, then index it at 1.','import json\nprint(json.loads(\'{"items": ["pen", "paper"]}\')["items"][1])','JSON null becomes None. Validate the value before treating it as a string.','library/json.html'),
lesson(3,'dates','Dates and timedelta','How do I find the date one week after a deadline?','Add seven days to 2026-11-28, crossing into December.',
`from datetime import date, timedelta
deadline = date.fromisoformat("2026-11-28")
later = deadline + timedelta(days=7)
print(later.isoformat())`,'2026-12-05',[
'fromisoformat parses text into a date object that supports calendar arithmetic. timedelta represents the seven-day interval.',
'Adding the interval accounts for the end of the month. isoformat converts the result back to YYYY-MM-DD for storage or display. Use datetime for a time of day and an explicit timezone when comparing instants.' ],
'Add two days instead and check the month.','Find the date three days before 2026-03-01.','Subtract a timedelta.','from datetime import date, timedelta\nprint(date.fromisoformat("2026-03-01") - timedelta(days=3))','Sorting arbitrary date strings can put months and days in the wrong order. Parse the format or store ISO dates.','library/datetime.html'),
lesson(3,'validation','Exceptions and validation','How do I keep a bad row from stopping a whole job?','Reject an invalid quantity and keep processing the good rows.',
`for raw in ["3", "oops", "-1", "4"]:
    try:
        quantity = int(raw)
    except ValueError:
        print("Reject: whole number required")
        continue
    if quantity < 0:
        print("Reject: negative quantity")
    else:
        print(f"Keep: {quantity}")`,'Keep: 3\nReject: whole number required\nReject: negative quantity\nKeep: 4',[
'Put the risky conversion inside try and catch its specific exception. If int raises ValueError, continue skips the rest of that row.',
'A number can be syntactically valid and still break a business rule. The condition after conversion handles negative quantities. In a file tool, keep the original row and a reason so someone can fix it.' ],
'Add a blank string to the inputs.','Accept only integer scores from 0 to 100. Try 101, abc and 100.','Catch ValueError, then use 0 <= score <= 100.','for raw in ["101", "abc", "100"]:\n    try:\n        score = int(raw)\n    except ValueError:\n        print("Invalid number")\n        continue\n    print("Keep" if 0 <= score <= 100 else "Out of range")','Catching every exception can hide a coding error elsewhere in the loop.','tutorial/errors.html#handling-exceptions'),
lesson(3,'api','HTTP APIs','How do I get usable data from an API response?','Extract an active course name from a saved JSON response.',
`import json
body = '{"results": [{"name": "Python", "active": true}]}'
for course in json.loads(body)["results"]:
    if course["active"]:
        print(course["name"])`,'Python',[
'An HTTP API endpoint has a URL. A request can include query parameters, and the response includes a status code and a body. Use urllib.request.urlopen(url, timeout=10) in desktop Python to request an endpoint you trust.',
'Use it in a with block and decode structured data with json.load(response). Catch HTTPError for error responses and URLError for connection problems. Storage and parsing can be tested with a saved body like this one even when the API is unavailable.',
'Check the response structure before assuming a key is present. Browser requests are subject to the endpoint’s CORS rules.' ],
'Set active to false and confirm no name is printed.','Print the active names from a saved response that includes both Python and SQL.','Loop over results and use the active field in the condition.','import json\nbody = \'{"results":[{"name":"Python","active":true},{"name":"SQL","active":false}]}\'\nfor row in json.loads(body)["results"]:\n    if row["active"]:\n        print(row["name"])','A successful HTTP status does not guarantee the response has the fields you expected.','library/urllib.request.html'),
lesson(3,'sqlite','SQLite','How do I keep assignments after my script exits?','Insert and query an assignment using SQL parameters.',
`import sqlite3
with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE tasks (title TEXT, done INTEGER DEFAULT 0)")
    db.execute("INSERT INTO tasks (title) VALUES (?)", ("Read chapter",))
    for title, in db.execute("SELECT title FROM tasks WHERE done = 0"):
        print(title)
db.close()`,'Read chapter',[
'connect creates a connection. The example uses an in-memory database for repeatable runs. Use "planner.sqlite3" in a terminal to persist data in a file.',
'execute takes SQL and, separately, parameter values. The question mark binds a value safely without having to quote it yourself. The trailing comma gives Python a one-element tuple.',
'The with block commits on success and rolls back on an exception. close() releases the connection. SELECT returns rows, which the loop unpacks.' ],
'Insert another row and check that both appear.','Insert a task, mark it done using UPDATE and show its done value.','Run UPDATE tasks SET done = 1 WHERE title = ? with a title parameter.','import sqlite3\nwith sqlite3.connect(":memory:") as db:\n    db.execute("CREATE TABLE tasks (title, done)")\n    db.execute("INSERT INTO tasks VALUES (?, ?)", ("Read", 0))\n    db.execute("UPDATE tasks SET done = 1 WHERE title = ?", ("Read",))\n    print(db.execute("SELECT done FROM tasks").fetchone()[0])\ndb.close()','A connection’s with block manages the transaction. Call close() when you’re done with the connection.','library/sqlite3.html'),
lesson(4,'modules','Modules, packages and dependencies','How do I reuse a function from another file?','Import a helper and use it to convert two hours to minutes.',
`from helpers import minutes
print(minutes(2))`,'120',[
'A module is a .py file with its own namespace. from helpers import minutes loads helpers.py and binds only minutes in your script. Put both files in the same folder for this example.',
'A package groups modules in a directory. Add an __init__.py and move helpers.py inside study_tools for a regular package. Then import with from study_tools.helpers import minutes.',
'Create a virtual environment to isolate dependencies. Run that environment’s Python with -m pip install -r requirements.txt to install the versions listed for a project. For example a line such as requests==2.32.5 pins a release. Only install packages you trust. This example uses the standard library alone.' ],
'Change 2 to 3 and rerun the script.','Move helpers.py into a package named study_tools and update the import.','Create study_tools/__init__.py alongside study_tools/helpers.py.','from study_tools.helpers import minutes\nprint(minutes(2))','Avoid naming a file json.py or another standard-library name. Python can import your file instead.','tutorial/modules.html',{terminal:'python3 -m venv .venv\n# Save as helpers.py\n# def minutes(hours):\n#     return hours * 60\n# Save the Example above as main.py\n.venv/bin/python main.py\n# Windows: .venv\\Scripts\\python.exe main.py'}),
lesson(4,'classes','Classes and dataclasses','How do I keep a task’s data and behavior together?','Create a task object and mark it complete.',
`from dataclasses import dataclass

@dataclass
class Task:
    title: str
    done: bool = False

    def finish(self) -> None:
        self.done = True

task = Task("Read chapter")
task.finish()
print(task.title, task.done)`,'Read chapter True',[
'A class defines the attributes and methods of its instances. self refers to the specific instance receiving the method call. finish changes that instance’s done attribute.',
'The dataclass decorator generates an initializer from the annotated fields. Ordinarily you would write __init__(self, title) yourself and assign self.title and self.done. Task("Read chapter") sets title and uses False as the default for done.',
'Annotations such as title: str and -> None describe intended types. An editor or type checker can use them. Python does not enforce them at runtime.' ],
'Create another task and print its done value without finishing it.','Define a dataclass Expense with cents: int and a dollars method that returns cents divided by 100.','Use self.cents inside the method.','from dataclasses import dataclass\n\n@dataclass\nclass Expense:\n    cents: int\n\n    def dollars(self) -> float:\n        return self.cents / 100\n\nprint(Expense(450).dollars())','Assigning done = True inside finish creates a local variable. Use self.done to update the task.','library/dataclasses.html'),
lesson(4,'debugging','Debugging and logging','How do I see the values that led to the wrong result?','Log a calculated balance and see which inputs produced it.',
`import logging

logging.basicConfig(level=logging.INFO, format="%(message)s")
budget = 800
spent = 450
logging.info("budget=%s spent=%s", budget, spent)
print(budget - spent)`,'budget=800 spent=450\n350',[
'Reproduce the problem with the smallest input you can. Inspect the values immediately before the unexpected result. logging.info can record those values alongside other diagnostic messages.',
'Use severity levels to control the amount of detail. DEBUG is normally hidden at INFO level. Pass values as separate arguments so logging can defer formatting.',
'In a terminal, put breakpoint() before the line you want to inspect. At the debugger prompt, use p budget, n to step to the next line, and c to continue. Remove the breakpoint after you fix the problem.' ],
'Change INFO in the call to debug and observe what disappears.','Log cents and quantity before multiplying them to calculate a total.','Use two %s placeholders with two values.','import logging\nlogging.basicConfig(level=logging.INFO, format="%(message)s")\ncents, quantity = 450, 3\nlogging.info("cents=%s quantity=%s", cents, quantity)\nprint(cents * quantity)','Logs can expose private inputs. Log the values needed to reproduce the issue and omit secrets.','howto/logging.html'),
lesson(4,'tests','Tests and type hints','How do I check that my spending total stays correct?','Check a typed helper with a normal case and an empty list.',
`def total(values: list[int]) -> int:
    return sum(values)

assert total([450, 200]) == 650
assert total([]) == 0
print("2 checks passed")`,'2 checks passed',[
'list[int] describes a list of integers and -> int describes the return value. These hints help readers and static type checkers. They do not validate the inputs.',
'assert raises AssertionError when a condition is false. The two conditions check a representative case and the empty input. Keep assertions in tests because Python can disable them in optimized runs.',
'For a project, put checks in a unittest.TestCase and call self.assertEqual(actual, expected). Run python3 -m unittest discover in the project folder. Failed checks show which result changed.' ],
'Change 650 to 651 to see a failure.','Test a function that returns the lowest of two integers, including a tie.','Compare lowest(3, 3) to 3 and lowest(5, 2) to 2.','def lowest(a: int, b: int) -> int:\n    return min(a, b)\n\nassert lowest(3, 3) == 3\nassert lowest(5, 2) == 2\nprint("2 checks passed")','Testing only typical inputs misses empty collections, ties and boundary values.','library/unittest.html'),
lesson(5,'iterators','Iterators and generators','How many lines must Python read to find the first two errors?','Read only enough of a log to yield two matching lines.',
`from itertools import islice

def errors(lines):
    for line in lines:
        if line.startswith("ERROR"):
            yield line.strip()

sample = iter(${JSON.stringify(logLines)})
for line in islice(errors(sample), 2):
    print(line)`,'ERROR disk\nERROR retry',[
'iter returns an iterator. Each call to next fetches one item and eventual exhaustion raises StopIteration. for handles exhaustion for you.',
'A function with yield returns a generator when called. Each next call resumes where the previous yield suspended. The filter examines lines only when a caller asks for another match.',
'islice requests at most two matches. The second match arrives after line 5, so the last line stays unread. In a real log, use with open("app.log", encoding="utf-8") as source and pass source to errors. Consume the generator inside the with block so the file stays open.' ],
'Change the limit to 1 and verify only the first match appears.','Write a generator that yields the even values in [1, 2, 3, 4] and print its first value.','Use yield inside an if and call next() on the generator.','def evens(values):\n    for value in values:\n        if value % 2 == 0:\n            yield value\n\nprint(next(evens([1, 2, 3, 4])))','Calling list(errors(source)) consumes the entire generator and keeps all matches in memory.','tutorial/classes.html#generators'),
lesson(5,'decorators','Decorators','How do I add the same logging to several functions?','Wrap a function so a message appears before the result.',
`from functools import wraps

def traced(function):
    @wraps(function)
    def call(*args, **kwargs):
        print(f"Calling {function.__name__}")
        return function(*args, **kwargs)
    return call

@traced
def double(value):
    return value * 2

print(double(4))`,'Calling double\n8',[
'@traced replaces double with the result of traced(double). The replacement closes over the original function so it can still call it.',
'*args gathers positional arguments and **kwargs gathers keyword arguments. Forward both to the original function and return its result to preserve normal use.',
'@wraps copies useful metadata such as the original name and docstring to the replacement.' ],
'Call double(value=6) and check that the keyword still works.','Write a decorator that prints Done after calling a function.','Save the original result, print Done, then return the saved value.','from functools import wraps\n\ndef finished(function):\n    @wraps(function)\n    def wrapper(*args, **kwargs):\n        result = function(*args, **kwargs)\n        print("Done")\n        return result\n    return wrapper','Leaving out return in the wrapper silently changes the decorated function’s result to None.','library/functools.html#functools.wraps'),
lesson(5,'context','Context managers','How do I guarantee cleanup if my code raises an error?','Run cleanup even when work exits early.',
`from contextlib import contextmanager

@contextmanager
def session():
    print("Open")
    try:
        yield "ready"
    finally:
        print("Close")

with session() as status:
    print(status)`,'Open\nready\nClose',[
'The code before yield runs on entry to with. The yielded value is bound to status. The finally block runs on exit, including when an exception interrupts the body.',
'A context manager is an object that defines __enter__ and __exit__. contextmanager adapts a generator with one yield into that protocol. Files implement the protocol so they close automatically.' ],
'Raise ValueError inside with and check for Close in the output.','Use with to create and read a small file, then print whether the reader is closed.','Keep a reference to the reader and inspect reader.closed after the block.','with open("sample.txt", "w", encoding="utf-8") as sink:\n    sink.write("test")\nwith open("sample.txt", encoding="utf-8") as source:\n    print(source.read())\nprint(source.closed)','Trying to read from a file after the with block uses a closed file.','library/contextlib.html'),
lesson(5,'data-model','Python’s data model','How do I make len() work on my own object?','Make a task collection report the length of its underlying list.',
`class Tasks:
    def __init__(self, titles):
        self.titles = list(titles)

    def __len__(self):
        return len(self.titles)

tasks = Tasks(["Read", "Practice"])
print(len(tasks))`,'2',[
'Python looks up special methods on the class for many operations. len(tasks) calls the class’s __len__ implementation for that instance.',
'Copying titles with list(titles) lets the object hold its own list. __len__ must return a nonnegative integer. Related protocols include __iter__ for iteration and __repr__ for a developer-facing representation.' ],
'Create Tasks([]) and check how bool(tasks) behaves.','Add __iter__ so for title in tasks yields each title.','Return iter(self.titles).','class Tasks:\n    def __init__(self, titles):\n        self.titles = list(titles)\n\n    def __iter__(self):\n        return iter(self.titles)\n\nfor title in Tasks(["Read", "Practice"]):\n    print(title)','Returning "2" from __len__ raises TypeError because the special method must return an integer.','reference/datamodel.html#object.__len__'),
lesson(5,'async','async and await','How can I wait for two requests at once?','Start two simulated requests together and collect their results in input order.',
`import asyncio

async def fetch(label):
    await asyncio.sleep(0.05)
    return label

print(await asyncio.gather(fetch("A"), fetch("B")))`,"['A', 'B']",[
'Calling a function defined with async def produces a coroutine. await suspends the current coroutine while the awaited operation completes, allowing the event loop to run another coroutine.',
'gather schedules both requests together and returns their results in argument order. The example uses sleep to simulate waiting on I/O. A CPU-heavy loop still occupies the event loop until it yields control.',
'The browser editor supports top-level await. In a local .py file put the final line inside async def main(), then call asyncio.run(main()).' ],
'Add fetch("C") as a third argument.','Write a coroutine that returns the square of a number after waiting briefly. Gather two results.','Pass both coroutine objects to asyncio.gather and await the result.','import asyncio\n\nasync def square(n):\n    await asyncio.sleep(0.05)\n    return n * n\n\nprint(await asyncio.gather(square(3), square(4)))','Calling fetch("A") alone creates a coroutine but does not execute its body.','library/asyncio-task.html'),
lesson(5,'concurrency','Threads and processes','When should I use threads or processes?','Run the same independent function with both kinds of executor.',
`from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

def square(value):
    return value * value

if __name__ == "__main__":
    for executor in (ThreadPoolExecutor, ProcessPoolExecutor):
        with executor(max_workers=2) as pool:
            print(list(pool.map(square, [2, 3, 4])))`,'[4, 9, 16]\n[4, 9, 16]',[
'Threads share memory within one process and can overlap blocking I/O. Coordinate updates to shared values. On typical CPython builds with the GIL, threads do not provide parallel execution for CPU-bound Python bytecode.',
'Processes have separate memory and can run CPU work in parallel. Serialization and startup make them more expensive. Define the worker at module level so it can be imported, and guard the launch with if __name__ == "__main__" so a child import does not start more workers.',
'map returns results in input order. The with block shuts the executor down after all submitted work has finished.' ],
'Add 5 to the input list and rerun locally.','Change the function to compute cubes and check that the last result is 64.','Use value ** 3 and keep the main guard.','from concurrent.futures import ProcessPoolExecutor\n\ndef cube(value):\n    return value ** 3\n\nif __name__ == "__main__":\n    with ProcessPoolExecutor(max_workers=2) as pool:\n        print(list(pool.map(cube, [2, 3, 4])))','A lambda or nested function may fail to serialize for a process pool.','library/concurrent.futures.html',{terminal:'# Save the example as concurrency.py\npython3 concurrency.py'}),
lesson(5,'profiling','Profiling and memory-efficient processing','How do I find costly work without keeping every result?','Sum the first thousand squares with a generator expression and profile the call.',
`import cProfile

def sum_squares(count):
    return sum(n * n for n in range(count))

profile = cProfile.Profile()
result = profile.runcall(sum_squares, 1000)
print(result)
print("Profile collected:", bool(profile.getstats()))`,'332833500\nProfile collected: True',[
'A generator expression computes one square at a time. sum consumes the values without storing a separate list of one thousand items.',
'Profile.runcall runs the function with measurements enabled. Use profile.print_stats(sort="cumulative") to display functions ranked by time including their subcalls. Timings vary by machine.',
'Check that both implementations produce the same value. Use timeit for a small timing comparison and tracemalloc to compare peak allocated memory. For large input files, process lines or batches so memory use stays bounded.' ],
'Add profile.print_stats(sort="cumulative") and find sum_squares in the report.','Count even values from range(1000) without allocating a list.','Use sum(1 for n in ... if ...).','print(sum(1 for n in range(1000) if n % 2 == 0))','A faster microbenchmark does not guarantee the whole program will improve. Profile realistic input.','library/profile.html'),
lesson(1,'expense-report','Category totals','How do I turn expenses into a category report?','Accumulate cents per category and print the categories in alphabetical order.',
'expenses = [("Food", 550), ("Bus", 225), ("Food", 150)]\n\n' + expenseSolution,
'Bus: 225\nFood: 700',[
'Each list item gives a category and an integer amount in cents. The for loop unpacks the pair. get(category, 0) starts unseen categories at zero and preserves the running total for repeats.',
'The function returns the dictionary. The presentation code sorts its keys before printing. An empty dictionary is false in an if statement, so an empty list produces a clear message.',
],
'Change one amount or add a new category and predict where it will appear.',
'Start from the blank editor below. The site supplies expenses. Write a report that prints one sorted Category: cents line per category or No expenses for empty input. Try both fixtures.',
'Use a dictionary and add to the old total. Check whether it is empty before printing.',
'expenses = [("Books", 410), ("Bus", 125), ("Books", 90), ("Bus", 0)]\n\n' + expenseSolution,
'Assigning totals[category] = cents replaces the previous amount for repeated categories.','tutorial/datastructures.html#dictionaries'),
lesson(6,
  "numpy-arrays",
  "NumPy arrays",
  "What changes when I turn a list into an array?",
  "Count attendance for one week and compare repetition with elementwise multiplication.",
  "import numpy as np\n\nprint([2, 3] * 2)\nprint((np.array([2, 3], dtype=np.int64) * 2).tolist())",
  "[2, 3, 2, 3]\n[4, 6]",
  ["The week has one count for each of seven days. The Python loop adds one count at a time. NumPy’s sum() asks the array to perform the same reduction. Both give 20 people.", "Shape (7,) says there is one axis with seven entries. dtype int64 means each entry is a 64-bit integer. Zero attendance still occupies a day.", "With a list, multiplication by an integer repeats the sequence. With a NumPy array, multiplication scales each value. tolist() makes the two printed formats easy to compare."],
  "Open Predict the output. Write one line for each multiplication, then run both and compare.",
  "Using attendance [3, 0, 5], print the original count and the count after doubling each day. Keep the original array unchanged.",
  "Use counts.sum() before and after creating a new array with counts * 2.",
  "import numpy as np\ncounts = np.array([3, 0, 5], dtype=np.int64)\ndoubled = counts * 2\nprint(counts.sum())\nprint(doubled.sum())",
  "A repeated list has more entries. An elementwise calculation keeps the shape.",
  "",
  {"docs": "https://numpy.org/doc/stable/user/absolute_beginners.html"}),
lesson(6,
  "pandas-lab",
  "pandas tables",
  "How do I turn club-event rows into a useful table?",
  "Trace actual synthetic rows from CSV through a grouped, sorted summary.",
  pandasExample,
  "Workshops with attendance: 5\nsocial: 33.75 (4 meetings)\nworkshop: 15.40 (5 meetings)\ndiscussion: 11.00 (4 meetings)",
  ["A DataFrame is a table with named columns. Load the CSV, select the columns you need, and filter by event_type to see only workshops.", "Missing attendance is unknown. dropna(subset=[\"attendance\"]) excludes the unknown workshop while preserving a recorded zero. Group the remaining rows by type and calculate a count and mean.", "To compare all types, return to the full selection and group the observed rows. Sort by descending average, then by type name to break ties. m04 and m05 share several values but have different meeting IDs and dates."],
  "Choose each operation and compare the visible rows. In the editor, filter for discussion instead of workshop and run it.",
  "Decide which field identifies a duplicate and explain why. Print the IDs of rows that share a meeting ID, then list the two look-alike meetings without deleting either.",
  "Use duplicated(subset=[\"meeting_id\"], keep=False). Use meeting_id to select m04 and m05 for comparison.",
  `from io import StringIO
import pandas as pd

events = pd.read_csv(StringIO("""${clubCsv}"""))
print(events.loc[events.duplicated(subset=["meeting_id"], keep=False), "meeting_id"].tolist())
print(events.loc[events["meeting_id"].isin(["m04", "m05"]), ["meeting_id", "date", "attendance"]].to_string(index=False))`,
  "Dropping duplicates based on attendance and type alone would erase real meetings.",
  "",
  {"docs": "https://pandas.pydata.org/docs/user_guide/10min.html"}),
lesson(6,
  "attendance-statistics",
  "Mean, median, and spread",
  "What was typical attendance at a club meeting?",
  "Compare two measures of typical attendance and see how one large meeting affects the answer.",
  statsExample,
  "Mean: 19.69 people\nMedian: 15.00 people\nRange: 63 people",
  ["Exclude the meeting without a recorded count. The mean divides the total number of attendees by the number of observed meetings. The median is the middle of the ordered counts, or the average of the two middle counts if there are an even number.", "Range is the largest count minus the smallest. The meeting m10 had 72 attendees. Hide it and compare the mean, median and range on the same chart scale.", "The mean moves from 19.69 to 15.33 people and the median stays at 15. Confirm why the large meeting occurred before deciding whether it belongs in a report."],
  "Change include_large to False and compare the printed statistics with the chart.",
  "Choose a statistic for a club organizer planning seats for an ordinary meeting. Explain what it captures, what gets lost, and when to plan separately for a large event.",
  "Compare the change in mean with the change in median. A typical value alone cannot describe the busiest meeting.",
  statsExample.replace('include_large = True', 'include_large = False'),
  "Treating an unrecorded meeting as zero pulls the mean down and makes an assumption unsupported by the data.",
  "",
  {"docs": "https://docs.python.org/3/library/statistics.html"}),
lesson(6,
  "sql-pandas",
  "SQL and pandas",
  "Which event types had the highest average attendance?",
  "Answer the same grouping question in SQLite and pandas and compare their results.",
  sqlPandasExample,
  "social: 33.75 (4 meetings)\nworkshop: 15.40 (5 meetings)\ndiscussion: 11.00 (4 meetings)",
  ["Load the same synthetic CSV into pandas and write the records to an in-memory SQLite table. The code closes the connection after the query.", "WHERE attendance IS NOT NULL in SQL and dropna in pandas remove unknown counts before grouping. A recorded zero would stay. COUNT(attendance), count, AVG and mean summarize only observed meetings.", "Both versions sort by decreasing average and then increasing event type. The tie-break gives a stable order. The assertion checks the actual rows returned by the two tools."],
  "Try ascending order in both versions. What changes and what remains the same?",
  "Which event types have at least five meetings with recorded attendance? Answer in either SQLite or pandas, then try the other.",
  "After grouping, use HAVING COUNT(attendance) >= 5 in SQL or filter the grouped pandas table by its meetings column.",
  sqlPandasSolution,
  "COUNT(*) can count rows with missing attendance if they were not filtered before grouping.",
  "",
  {"docs": "https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_sql.html"}),
lesson(7,
  "attendance-model",
  "Chronological evaluation and regression",
  "Can I predict attendance before the meeting starts?",
  "Compare a simple regression with a training-mean baseline on later meetings.",
  modelExample,
  experimentOutput(),
  ["Fit on meetings before October 6 and hold back the meetings on and after that date. Skip the meeting without a known attendance count. The baseline predicts the mean of training attendance for every later meeting.", "The regression fits a straight line using the number invited before each meeting. The slope is the sum of cross-products of centered values divided by the sum of squared centered invite counts. At the mean invite count, the line predicts the training mean attendance.", "Absolute error is the distance between the prediction and the actual count, measured in people. Average those distances for MAE. Keep full precision until display. A final check-in count is leakage because it is learned after the meeting and reveals attendance."],
  "Keep the original result. Move the cutoff to 2026-10-09, rerun, and report how many later meetings remain.",
  "Explain why the comparison uses a training-only mean. Then run a baseline using the last known training attendance and compare its errors on the same four meetings.",
  "Leave the chronological split fixed. The last row in training has the most recent observed count.",
  modelExample.replace('baseline_errors = []', 'baseline = training[-1][3]\nbaseline_errors = []').replace('prediction = baseline + slope * (invited - mean_invited)', 'prediction = mean(row[3] for row in training) + slope * (invited - mean_invited)'),
  "Changing the model after inspecting the same four test outcomes turns the held-out set into feedback for training.",
  "",
  {"docs": "https://scikit-learn.org/stable/modules/model_evaluation.html#mean-absolute-error"}),
];
