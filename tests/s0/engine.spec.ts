import { test, expect } from '@playwright/test';

test('actual local engine and worker preserve exact synthetic source spans', async ({ page }) => {
  const fixture = '🧪 TNF-α NF-κB CD4+ CD4++ IL-11 IL-1.';
  const expected = ['TNF-α', 'NF-κB', 'CD4+', 'IL-1'];
  const requests: string[] = [];
  page.on('request', req => requests.push(req.url() + ' ' + (req.postData() ?? '')));
  await page.goto('/');
  await page.getByRole('button', { name: 'Run engine probe', exact: true }).click();
  const result = page.getByTestId('engine-result');
  await expect(result).toContainText('"status": "PASS"');
  const r = JSON.parse((await result.textContent())!);
  expect(r.source).toBe(fixture);
  expect(r.tokens.length).toBeGreaterThan(0);
  for (const token of r.tokens) {
    expect(token.start).toBeGreaterThanOrEqual(0);
    expect(token.end).toBeGreaterThan(token.start);
    expect(fixture.slice(token.start, token.end)).toBe(token.surface);
  }
  expect(r.matches.map((m: {surface:string}) => m.surface)).toEqual(expected);
  for (const m of r.matches) {
    expect(m.start).toBe(fixture.indexOf(m.surface, m.surface === 'IL-1' ? fixture.indexOf('IL-11') + 5 : 0));
    expect(fixture.slice(m.start, m.end)).toBe(m.surface);
  }
  expect(r.matches[0].start).toBe(3);
  expect(r.workerMatches).toEqual(r.matches);
  expect(r.workerStatus).toBe('PASS');
  expect(requests.filter(req => req.includes(fixture) || req.includes(encodeURIComponent(fixture)))).toEqual([]);
});
