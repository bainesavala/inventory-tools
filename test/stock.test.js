const test = require('node:test');
const assert = require('node:assert');
const { totalUnits, lowStock } = require('../src/stock');

const items = [
  { name: 'pen', quantity: 10 },
  { name: 'book', quantity: 4 },
];

test('totalUnits adds all quantities', () => {
  assert.strictEqual(totalUnits(items), 14);
});

test('totalUnits returns 0 for an empty list', () => {
  assert.strictEqual(totalUnits([]), 0);
});

test('lowStock lists items at or below the default threshold', () => {
  assert.deepStrictEqual(lowStock(items), ['book']);
});

test('lowStock respects a custom threshold', () => {
  assert.deepStrictEqual(lowStock(items, 10), ['pen', 'book']);
});


test('lowStock returns an empty list when nothing is low', () => {
  assert.deepStrictEqual(lowStock(items, 1), []);
});
