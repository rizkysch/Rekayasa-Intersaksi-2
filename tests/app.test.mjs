import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/domain.js';

const { CHAT_WINDOW_MS, CATEGORIES, ORDER_ITEMS, createInitialState, formatTimer, remainingMs, validateReport } = globalThis.ShopeeFoodDomain;

test('timer starts at 60 minutes and formats MM:SS including expiration', () => {
  const now = 1_000_000;
  const state = createInitialState(now);
  assert.equal(remainingMs(state, now), CHAT_WINDOW_MS);
  assert.equal(formatTimer(remainingMs(state, now)), '60:00');
  assert.equal(formatTimer(0), '00:00');
  assert.equal(remainingMs(state, now + CHAT_WINDOW_MS + 1), 0);
});

test('report form requires item, category, and proof photo while retaining valid values', () => {
  const draft = { items: [], category: '', photos: [], note: 'Masih ada satu minuman' };
  const errors = validateReport(draft);
  assert.ok(errors.items);
  assert.ok(errors.category);
  assert.ok(errors.photos);
  assert.equal(errors.note, undefined);
  assert.deepEqual(validateReport({ items: [ORDER_ITEMS[0].id], category: CATEGORIES[0], photos: [{ data: 'data:image/png;base64,AA==' }], note: 'ok' }), {});
});

test('report rejects notes over 300 characters', () => {
  const errors = validateReport({ items: ['ayam'], category: CATEGORIES[0], photos: [{ data: 'x' }], note: 'x'.repeat(301) });
  assert.match(errors.note, /300 karakter/);
});
