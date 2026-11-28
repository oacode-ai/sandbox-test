import { test } from 'node:test';
import assert from 'node:assert';
import { CURRENCY_SYMBOL } from './orbit-constants';
import { formatDuration, formatMoney } from './format';

test('formatMoney writes minor units with the symbol and two decimals', () => {
  assert.strictEqual(formatMoney(12345n), `${CURRENCY_SYMBOL}123.45`);
  assert.strictEqual(formatMoney(5n), `${CURRENCY_SYMBOL}0.05`);
  assert.strictEqual(formatMoney(0n), `${CURRENCY_SYMBOL}0.00`);
});

test('formatMoney puts the minus sign before the symbol', () => {
  assert.strictEqual(formatMoney(-5n), `-${CURRENCY_SYMBOL}0.05`);
});

test('formatDuration writes seconds alone under a minute', () => {
  assert.strictEqual(formatDuration(42), '42s');
  assert.strictEqual(formatDuration(0), '0s');
});

test('formatDuration writes minutes and padded seconds', () => {
  assert.strictEqual(formatDuration(187), '3m 07s');
});

test('formatDuration writes hours and padded minutes', () => {
  assert.strictEqual(formatDuration(3900), '1h 05m');
});
