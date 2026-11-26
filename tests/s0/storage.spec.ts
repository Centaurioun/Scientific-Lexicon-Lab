import { test, expect } from '@playwright/test';

test('actual Dexie transactions, rollback, reload and empty-target recovery', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button', {name:'Run storage probe', exact:true}).click();
  const result = page.getByTestId('storage-result');
  await expect(result).toContainText('"status": "PASS"');
  const r = JSON.parse((await result.textContent())!);
  expect(r.commit).toBe(true);
  expect(r.rollback).toBe(true);
  expect(r.invalidBackupRejected).toBe(true);
  expect(r.restoreEqual).toBe(true);
  expect([true,false,'unavailable']).toContain(r.persistence);
  expect(r.origin).toBe(await page.evaluate(() => location.origin));
  const actual = await page.evaluate(async (name: string) => {
    const db = await new Promise<IDBDatabase>((resolve,reject) => {
      const req = indexedDB.open(name);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      req.onupgradeneeded = () => { req.transaction?.abort(); reject(new Error('probe DB does not exist')); };
    });
    try {
      const tx = db.transaction(['left','right'],'readonly');
      const rows = await Promise.all(['left','right'].map(store => new Promise<unknown[]>((resolve,reject) => {
        const req = tx.objectStore(store).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      })));
      return rows;
    } finally { db.close(); }
  }, r.databaseName);
  expect(actual).toEqual([[{id:'committed',value:'left'}],[{id:'committed',value:'right'}]]);
  await page.reload();
  await page.getByRole('button', {name:'Check saved probe data', exact:true}).click();
  await expect(page.getByTestId('reload-result')).toContainText('"status": "PASS"');
  expect(JSON.parse((await page.getByTestId('reload-result').textContent())!).rows).toEqual(actual);
});

test('injected storage denial cannot report success', async ({page}) => {
  await page.addInitScript(() => { Object.defineProperty(window,'indexedDB',{ configurable: true, get() { throw new DOMException('synthetic denied storage','SecurityError'); } }); });
  await page.goto('/');
  await page.getByRole('button', {name:'Run storage probe', exact:true}).click();
  await expect(page.getByTestId('storage-result')).toContainText(/"status": "(FAIL|BLOCKED)"/);
});
