import { expect, test } from '@playwright/test';

test('после быстрого переключения фильтров «Новые» → «В работе» показан результат последнего запроса', async ({
  page,
}) => {
  await page.goto('/');

  await expect(
    page.getByRole('listbox', { name: 'Очередь обращений' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Новые', exact: true }).click();
  await page.getByRole('button', { name: 'В работе', exact: true }).click();
  await page.waitForTimeout(1000);

  const options = page.getByRole('option');

  await expect(options).toHaveCount(2);
  await expect(options.nth(0)).toContainText('BAG-102');
  await expect(options.nth(1)).toContainText('BAG-103');
});
