import test from 'node:test';
import assert from 'node:assert/strict';
import { distance, shove } from '../src/flight.js';

const flight = { head: { x: 500, y: 100 }, dir: { x: -1, y: 0 }, cell: 20, steps: 2, length: 5, duration: 1000 };
flight.far = distance(flight, { width: 800, height: 600 });
const box = (left, top, width, height) => ({ left, top, right: left + width, bottom: top + height });

test('an arrow flies until its tail is out of the window', () => {
  assert.equal(flight.far, 500 / 20 + 5 + 1);
  assert.equal(distance({ ...flight, head: { x: -50, y: 0 } }, { width: 800, height: 600 }), 2 + 5 + 1);
});

test('things in its way step aside, away from its line', () => {
  const below = shove(box(200, 95, 60, 30), flight), above = shove(box(200, 75, 60, 30), flight);
  assert.ok(below.y > 0 && 95 + below.y >= 100 + 20 * 0.4 && below.x < 0);
  assert.ok(above.y < 0 && 105 + above.y <= 100 - 20 * 0.4);
  assert.ok(0 < below.when && below.when < 1000);
  assert.ok(shove(box(50, 95, 60, 30), flight).when > below.when, 'the further one moves later');
});

test('things beside or behind it stay', () => {
  assert.equal(shove(box(200, 130, 60, 30), flight), null);
  assert.equal(shove(box(600, 95, 60, 30), flight), null);
});
