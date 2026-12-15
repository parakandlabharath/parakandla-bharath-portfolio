import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assemblePortfolioEmail,
  buildContactMailto,
  calculateWordOpacity,
  computeCardTilt,
  sampleCameraKeyframe,
  validateContactForm,
} from './cinematicLogic';

test('assemblePortfolioEmail returns exact email address without static HTML leak', () => {
  assert.equal(assemblePortfolioEmail(), 'kumarb57871@gmail.com');
  assert.ok(buildContactMailto('Hi').startsWith('mailto:kumarb57871@gmail.com?subject='));
});

test('sampleCameraKeyframe interpolates smoothly and clamps out-of-range scroll progress', () => {
  const start = sampleCameraKeyframe(-0.2);
  const end = sampleCameraKeyframe(1.4);
  const mid = sampleCameraKeyframe(0.18);
  assert.equal(start.camZ, 6.4);
  assert.equal(end.camZ, 4.8);
  assert.equal(mid.camX, 1.15);
  assert.ok(sampleCameraKeyframe(0.09).camZ < 6.4);
});

test('calculateWordOpacity brightens words progressively from 0.25 to 1.0', () => {
  assert.equal(calculateWordOpacity(0, 10, 0), 0.25);
  assert.equal(calculateWordOpacity(0, 10, 0.5), 1);
  const later = calculateWordOpacity(9, 10, 0.3);
  assert.ok(later >= 0.25 && later <= 1);
});

test('validateContactForm validates required fields accurately', () => {
  const bad = validateContactForm({ name: 'A', email: 'invalid', message: 'Hi' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.message);

  const ok = validateContactForm({
    name: 'Recruiter',
    email: 'hr@example.com',
    message: 'We have an opening for a fresher Java developer.',
  });
  assert.equal(ok.valid, true);
  assert.equal(Object.keys(ok.errors).length, 0);
});

test('computeCardTilt stays clamped within maxDeg', () => {
  const rect = { left: 0, top: 0, width: 200, height: 100 };
  const center = computeCardTilt(100, 50, rect, 8);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  const corner = computeCardTilt(500, -100, rect, 8);
  assert.equal(corner.rotateX, 8);
  assert.equal(corner.rotateY, 8);
});
