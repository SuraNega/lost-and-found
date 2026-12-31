import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reports, userId } from '../src/modules/dashboards/mock-reports.js';
import { emptyFilters, reportsFor, filterReports } from '../src/modules/dashboards/reports.js';

const active = reportsFor(reports, userId);
const ids = (items) => items.map((item) => item.id);

test('active and closed reports belong only to the selected user', () => {
  assert.deepEqual(ids(active), ['LR-0001', 'FR-0001']);
  assert.deepEqual(ids(reportsFor(reports, userId, true)), ['LR-0002', 'FR-0002']);
});

test('fuzzy search and exact filters compose', () => {
  assert.deepEqual(ids(filterReports(active, 'bckpck', emptyFilters)), ['LR-0001']);
  assert.deepEqual(ids(filterReports(active, 'lbrary', { ...emptyFilters, category: 'Bag' })), [
    'LR-0001',
  ]);
  assert.deepEqual(
    filterReports(active, '', { ...emptyFilters, type: 'lost', category: 'Wallet' }),
    [],
  );
});

test('date ranges include both endpoints and support a single day', () => {
  assert.deepEqual(
    ids(filterReports(active, '', { ...emptyFilters, date: ['2026-12-28', '2026-12-29'] })),
    ['LR-0001', 'FR-0001'],
  );
  assert.deepEqual(
    ids(filterReports(active, '', { ...emptyFilters, date: ['2026-12-29', '2026-12-29'] })),
    ['LR-0001'],
  );
});
