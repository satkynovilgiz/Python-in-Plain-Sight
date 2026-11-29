import { expect, test } from '@playwright/test';

test('resume a data lesson, switch languages, run a draft, inspect the chart and restore the note', async ({ page, isMobile }) => {
  const draftMarker = '# My revised investigation';
  const note = 'Медиана остаётся 15, а среднее меняется.';
  await page.addInitScript(() => {
    const key = 'python-in-plain-sight-study';
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({
      bookmarks: ['lesson:join'], done: ['first-script'], notes: {}, drafts: {},
      last: { id: 'attendance-statistics', section: 'practice', offset: 0 },
    }));
  });
  await page.goto('/');
  await expect(page.locator('.study-session')).toContainText('What was typical attendance at a club meeting?');
  await expect(page.locator('.study-session')).toContainText('Data Science · Practice');
  await page.getByRole('link', { name: 'Continue', exact: true }).click();
  await expect(page).toHaveURL(/#lesson\/attendance-statistics\/practice$/);
  const button = await page.getByRole('button', { name: 'Русский' }).boundingBox();
  if (!button) throw new Error('Language switch is missing');
  const x = button.x + button.width / 2, y = button.y + button.height / 2;
  if (isMobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page).toHaveURL(/#lesson\/attendance-statistics\/practice$/);
  const code = page.getByRole('textbox', { name: 'Код Python' });
  const draft = (await code.inputValue()).replace('include_large = True', 'include_large = False') + '\n' + draftMarker;
  await code.fill(draft);
  await page.getByRole('button', { name: 'Запустить', exact: true }).click();
  await expect(page.locator('.output')).toContainText('Mean: 15.33 people', { timeout: 45_000 });
  await page.getByRole('link', { name: 'Пример', exact: true }).click();
  const figure = page.locator('.attendance-chart');
  await expect(figure).toContainText('19,69 чел.');
  await figure.getByRole('checkbox').uncheck();
  await expect(figure).toContainText('15,33 чел.');
  await expect(figure.locator('svg rect[data-highlight=true]')).toHaveCount(0);
  await figure.getByText('Посмотреть таблицу', { exact: true }).click();
  await expect(figure.getByRole('table').getByRole('row')).toHaveCount(13);
  await page.getByRole('link', { name: 'Личная заметка', exact: true }).click();
  await page.getByRole('textbox', { name: 'Ваша заметка' }).fill(note);
  await page.reload();
  await expect(page.getByRole('textbox', { name: 'Ваша заметка' })).toHaveValue(note);
  await expect(code).toHaveValue(draft);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
});

test('inspect pandas rows and run the SQLite and pandas comparison', async ({ page }) => {
  await page.goto('/#lesson/pandas-lab/example');
  await page.getByRole('combobox', { name: 'Operation', exact: true }).selectOption({ label: 'Handle missing values' });
  const tables = page.locator('.lab-tables');
  await expect(tables.getByRole('table', { name: 'Before the operation' }).getByRole('cell', { name: 'missing' })).toHaveCount(1);
  await expect(tables.getByRole('table', { name: 'After the operation' }).getByRole('cell', { name: 'missing' })).toHaveCount(0);
  await expect(tables.getByRole('cell', { name: 'm04', exact: true })).toHaveCount(2);
  await expect(tables.getByRole('cell', { name: 'm05', exact: true })).toHaveCount(2);
  await page.goto('/#lesson/pandas-lab/practice');
  await page.getByRole('button', { name: 'Run', exact: true }).click();
  await expect(page.locator('.output')).toContainText('Workshops with attendance: 5', { timeout: 55_000 });
  await page.goto('/#lesson/sql-pandas/practice');
  await page.getByRole('button', { name: 'Run', exact: true }).click();
  await expect(page.locator('.output')).toContainText('social: 33.75 (4 meetings)', { timeout: 55_000 });
  await expect(page.locator('.output')).toContainText('workshop: 15.40 (5 meetings)');
  await page.goto('/#lesson/attendance-model/example');
  await expect(page.locator('.model-metrics')).toContainText('Baseline MAE 3.89 people');
  await expect(page.locator('.model-metrics')).toContainText('Model MAE 1.73 people');
});

test('the beginner route starts in order and ends with an empty independent editor', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Start lesson', exact: true }).click();
  await expect(page.getByText('print(450)', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Next lesson', exact: true }).click();
  await expect(page).toHaveURL(/#lesson\/variables$/);
  await page.goto('/#lesson/expense-report/practice');
  await expect(page.getByRole('textbox', { name: 'Independent Python code' })).toHaveValue('');
  await page.getByLabel('Test input').selectOption({ label: 'Empty input' });
  await expect(page.getByText('expenses = []', { exact: true })).toBeVisible();
  const independent = page.locator('.expense-practice');
  await independent.getByRole('textbox', { name: 'Independent Python code' }).fill('print("No expenses" if not expenses else len(expenses))');
  await independent.getByRole('button', { name: 'Run', exact: true }).click();
  await expect(independent.locator('.output')).toHaveText('No expenses', { timeout: 45_000 });
});
