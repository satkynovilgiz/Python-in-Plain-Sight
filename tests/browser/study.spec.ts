import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const store = 'python-in-plain-sight-study';
const draft = 'print("Tea  time")\nprint("Room 12")\n';
const note = '  Сохранить два пробела.\nПроверить перенос.  ';

test('edit, switch to Russian, run, save, refresh, and reopen a draft', async ({ page, isMobile }) => {
  await page.addInitScript(({ key, note }) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({
      bookmarks: ['lesson:join'],
      done: ['first-script'],
      notes: { 'lesson:strings': note },
      drafts: {},
    }));
  }, { key: store, note });

  await page.goto('/#notes');
  await expect(page.getByRole('heading', { name: 'Notes', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Practice again' })).toHaveCount(0);
  await page.goto('/#lesson/strings/practice');
  const englishEditor = page.getByRole('textbox', { name: 'Python code' });
  await englishEditor.fill(draft);

  // Tap the already-visible sticky control without forcing a scroll to it.
  const languageSwitch = page.getByRole('button', { name: 'Русский' });
  const button = await languageSwitch.boundingBox();
  if (!button) throw new Error('The language switch should be visible.');
  const x = button.x + button.width / 2;
  const y = button.y + button.height / 2;
  if (isMobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);

  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page).toHaveURL(/#lesson\/strings\/practice$/);
  const russianEditor = page.getByRole('textbox', { name: 'Код Python' });
  await expect(russianEditor).toHaveValue(draft);
  await page.getByText('Предскажи вывод', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Что напечатает этот код?' }).fill('Tea time\nRoom 12');
  await page.getByRole('button', { name: 'Запустить', exact: true }).click();
  await expect(page.locator('.output-comparison')).toContainText('строка 1, позиция 5', { timeout: 45_000 });
  await expect(page.locator('.output-comparison')).toContainText('Tea␠␠time↵');
  expect(await page.locator('.output').innerText()).toBe('Tea  time\nRoom 12');

  await russianEditor.fill('print("Printed before failure")\nprint(missing_name)');
  await page.getByRole('button', { name: 'Запустить', exact: true }).click();
  await expect(page.locator('.output')).toContainText('Printed before failure');
  await expect(page.locator('.output')).toContainText("NameError: name 'missing_name' is not defined");
  await expect(page.locator('.output-comparison')).toHaveCount(0);
  await russianEditor.fill(draft);

  await page.getByRole('button', { name: 'Отложить для практики' }).click();
  await page.getByText('Показать решение', { exact: true }).click();
  await expect(page.locator('details[open]').filter({ hasText: 'Показать решение' })).toHaveCount(1);
  await page.getByRole('link', { name: 'Личная заметка', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Ваша заметка' })).toHaveValue(note);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.getByRole('link', { name: 'Заметки', exact: true }).click();

  const shelf = page.getByRole('region', { name: 'Повторить упражнения' });
  await shelf.getByRole('link', { name: 'Как сохранить текст в переменной?' }).click();
  await expect(page).toHaveURL(/#lesson\/strings\/practice\/again$/);
  await expect(russianEditor).toHaveValue(draft);
  await expect(page.locator('details[open]').filter({ hasText: 'Показать решение' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Отложено для практики' })).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
  await expect(page.locator('.mobile-contents')).toHaveCount(1);
  if (isMobile) await expect(page.locator('.mobile-contents')).toBeVisible();

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Экспорт истории' }).click();
  const history = await download;
  const file = await history.path();
  const exported = JSON.parse(await readFile(file, 'utf8'));
  expect(exported).toMatchObject({
    practiceAgain: ['strings'], notes: { 'lesson:strings': note }, drafts: { strings: draft },
    bookmarks: ['lesson:join'], done: ['first-script'],
  });
  await page.getByRole('button', { name: 'Отложено для практики' }).click();
  page.once('dialog', dialog => dialog.accept());
  await page.locator('input[type=file]').setInputFiles({
    name: 'python-study-history.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(exported)),
  });
  await expect(page.getByRole('button', { name: 'Отложено для практики' })).toHaveAttribute('aria-pressed', 'true');
  await expect(russianEditor).toHaveValue(draft);
  await expect(page.getByRole('textbox', { name: 'Ваша заметка' })).toHaveValue(note);
});

test('trace diagrams, find a traceback, and follow precise project links', async ({ page }) => {
  await page.goto('/#lesson/functions/example');
  const diagram = page.locator('figure').filter({ hasText: 'Where does 12 go?' });
  const advance = diagram.getByRole('button', { name: 'Next step' });
  await advance.focus();
  await page.keyboard.press('Enter');
  await expect(diagram).toContainText('The function executes print(12).');
  await advance.click();
  await expect(diagram).toContainText('The caller assigns None to result.');
  await diagram.getByRole('button', { name: 'return 12', exact: true }).click();
  await advance.click();
  await advance.click();
  await expect(diagram).toContainText('The caller assigns 12 to result.');
  await expect(diagram).toContainText('the screen stays empty');
  await diagram.getByRole('button', { name: 'Return, then print' }).click();
  for (let step = 0; step < 3; step++) await advance.click();
  await expect(diagram).toContainText('The outer print(result) displays 12.');

  await page.goto('/#lesson/iterators/example');
  const request = page.getByRole('button', { name: 'Request the next match' });
  await request.click();
  await expect(page.locator('.log-trace li[data-recent=true]')).toHaveCount(3);
  await request.click();
  await expect(page.locator('.log-trace li[data-recent=true]')).toHaveCount(2);
  await expect(page.getByText('Yielded value ERROR retry · Unread lines 1')).toBeVisible();
  await page.getByText('Read the steps without running them').click();
  await expect(page.getByText(/Line 6 stays unread/)).toBeVisible();

  await page.getByRole('button', { name: 'Русский' }).click();
  await page.getByRole('button', { name: 'Поиск', exact: true }).click();
  const search = page.getByRole('textbox', { name: 'Поиск по урокам и заметкам' });
  await search.fill('почему список вышел за границы');
  await search.press('Enter');
  await expect(page).toHaveURL(/#notes\/error\/IndexError$/);
  await expect(page.getByText('IndexError: list index out of range', { exact: true })).toBeVisible();
  const editor = page.getByRole('textbox', { name: 'Код Python' });
  await editor.fill((await editor.inputValue()).replace('[2]', '[1]'));
  await page.getByRole('button', { name: 'Запустить', exact: true }).click();
  await expect(page.locator('.output')).toHaveText('folder', { timeout: 45_000 });

  for (const [lesson, project, anchor, code] of [
    ['collections', 'attendance', 'meeting-key', 'key = email, meeting'],
    ['validation', 'validation', 'rejected-row', 'except ValueError as error:'],
  ]) {
    await page.goto(`/#lesson/${lesson}/explain`);
    await page.getByRole('link', { name: /Применение в проекте/ }).click();
    await expect(page).toHaveURL(new RegExp(`#project/${project}/${anchor}$`));
    const section = page.locator('#' + anchor);
    await expect(section).toBeFocused();
    await expect(section.locator('pre')).toContainText(code);
    await section.getByRole('link', { name: 'Вернуться к уроку' }).click();
    await expect(page).toHaveURL(new RegExp(`#lesson/${lesson}/explain$`));
  }
});
