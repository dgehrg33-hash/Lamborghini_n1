import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  evaluateScrollChoreography,
  sphericalToCartesian,
} from './scrollChoreography';

test('clamp01 clamps out-of-range and NaN inputs safely', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(NaN), 0);
  assert.equal(clamp01(0.42), 0.42);
});

test('evaluateScrollChoreography interpolates smoothly across stages', () => {
  const start = evaluateScrollChoreography(0);
  const mid = evaluateScrollChoreography(0.5);
  const end = evaluateScrollChoreography(1);

  assert.equal(start.stageLabel, 'Front Aero Stance');
  assert.equal(end.stageLabel, 'V12 Engine Bay');
  assert.ok(mid.azimuth > start.azimuth && mid.azimuth < end.azimuth);
  assert.ok(end.wingLift > start.wingLift);
});

test('sphericalToCartesian produces accurate camera radius distance', () => {
  const pos = sphericalToCartesian(0, 0, 5, 0.5);
  assert.ok(Math.abs(pos.x) < 1e-6);
  assert.ok(Math.abs(pos.y - 0.5) < 1e-6);
  assert.ok(Math.abs(pos.z - 5) < 1e-6);
});
