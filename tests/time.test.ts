import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inkFor, plateFor, sky, wrap, formatHour, celestial, storyHour, contrast, hexToRgb, FRAME, NIGHT_INK } from '../src/lib/time.ts';

test('wrap keeps hours inside a day', () => {
  assert.equal(wrap(25), 1);
  assert.equal(wrap(-1), 23);
  assert.equal(wrap(29.5), 5.5);
});

test('text over the sky stays readable at every hour (WCAG AA, 4.5:1)', () => {
  const failures: string[] = [];
  for (let h = 0; h < 24; h += 0.05) {
    const { contrast: c } = plateFor(h);
    if (c < 4.5) failures.push(`${h.toFixed(2)} → ${c.toFixed(2)}`);
  }
  assert.deepEqual(failures, []);
});

test('the backing plate only appears in the dawn and dusk mid-tones', () => {
  const plated: number[] = [];
  for (let h = 0; h < 24; h += 0.25) if (plateFor(h).alpha > 0) plated.push(h);
  for (const h of plated) assert.ok((h > 5 && h < 7.5) || (h > 16 && h < 19), `unexpected plate at ${h}`);
  for (const scene of [5.5, 8, 10, 12, 16.5, 18.5, 20.5, 22.5, 1, 4]) {
    assert.ok(inkFor(scene).contrast >= 4.5 || plateFor(scene).alpha <= 0.35, `scene ${scene} needs a heavy plate`);
  }
});

test('ink on the photo frame reads well', () => {
  assert.ok(contrast(hexToRgb(NIGHT_INK), hexToRgb(FRAME)) > 12);
});

test('sky is continuous across midnight', () => {
  assert.deepEqual(sky(0), sky(24));
});

test('formatHour rounds to five minutes', () => {
  assert.equal(formatHour(8), '8:00 am');
  assert.equal(formatHour(16.5), '4:30 pm');
  assert.equal(formatHour(25), '1:00 am');
  assert.equal(formatHour(11.999), '12:00 pm');
  assert.equal(formatHour(0), '12:00 am');
});

test('sun by day, moon by night', () => {
  assert.equal(celestial(12)?.kind, 'sun');
  assert.equal(celestial(1)?.kind, 'moon');
  assert.equal(celestial(22)?.kind, 'moon');
});

test('story time rests at scenes and moves between them', () => {
  const stops = [15, 5.5, 8];
  assert.equal(storyHour(stops, 0, 0), 15);
  assert.equal(storyHour(stops, 0, 1), 5.5);
  assert.equal(storyHour(stops, 1, 0.5), 6.75);
  assert.ok(Math.abs(storyHour(stops, 1, 0.05) - 5.5) < 0.01);
});
