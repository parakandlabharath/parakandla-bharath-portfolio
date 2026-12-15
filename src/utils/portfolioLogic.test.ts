import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assembleContactEmail,
  buildMailtoHref,
  calculateScrollProgress,
  calculateTiltAngles,
  calculateTimelineProgress,
  evaluatePriceAlert,
  getAdjacentStatus,
  INITIAL_KANBAN_TASKS,
  moveKanbanTask,
  PRICE_MIN,
  PRICE_START,
  stepSimulatedPrice,
} from './portfolioLogic';

test('assembleContactEmail builds the exact contact address at runtime', () => {
  assert.equal(assembleContactEmail(), 'kumarb57871@gmail.com');
  assert.ok(buildMailtoHref('Hello').startsWith('mailto:kumarb57871@gmail.com?subject='));
});

test('getAdjacentStatus respects Kanban column bounds', () => {
  assert.equal(getAdjacentStatus('TODO', 'prev'), null);
  assert.equal(getAdjacentStatus('TODO', 'next'), 'IN_PROGRESS');
  assert.equal(getAdjacentStatus('IN_PROGRESS', 'prev'), 'TODO');
  assert.equal(getAdjacentStatus('IN_PROGRESS', 'next'), 'DONE');
  assert.equal(getAdjacentStatus('DONE', 'next'), null);
});

test('moveKanbanTask moves the target task and formats an example REST exchange', () => {
  const result = moveKanbanTask(INITIAL_KANBAN_TASKS, 3, 'IN_PROGRESS');
  const moved = result.tasks.find((t) => t.id === 3);
  assert.equal(moved?.status, 'IN_PROGRESS');
  assert.equal(result.exchange.method, 'PATCH');
  assert.equal(result.exchange.endpoint, '/api/tasks/3/status');
  assert.equal(result.exchange.status, '200 OK');
});

test('moveKanbanTask returns 404 exchange when task ID does not exist', () => {
  const result = moveKanbanTask(INITIAL_KANBAN_TASKS, 999, 'DONE');
  assert.equal(result.exchange.status, '404 Not Found');
  assert.equal(result.tasks, INITIAL_KANBAN_TASKS);
});

test('price tracking stepping wraps cleanly from minimum back to start', () => {
  assert.equal(stepSimulatedPrice(2000, 120), 1880);
  assert.equal(stepSimulatedPrice(PRICE_MIN, 120), PRICE_START);
});

test('evaluatePriceAlert triggers when current price is at or below target', () => {
  const waiting = evaluatePriceAlert(1800, 1500);
  assert.equal(waiting.triggered, false);
  assert.equal(waiting.difference, 300);

  const exact = evaluatePriceAlert(1500, 1500);
  assert.equal(exact.triggered, true);
  assert.equal(exact.difference, 0);

  const below = evaluatePriceAlert(1350, 1500);
  assert.equal(below.triggered, true);
  assert.equal(below.difference, 150);
});

test('calculateScrollProgress clamps cleanly between 0 and 1', () => {
  assert.equal(calculateScrollProgress(-20, 1000, 500), 0);
  assert.equal(calculateScrollProgress(250, 1000, 500), 0.5);
  assert.equal(calculateScrollProgress(900, 1000, 500), 1);
  assert.equal(calculateScrollProgress(0, 400, 500), 0);
});

test('calculateTiltAngles stays symmetric and clamped within maxDeg', () => {
  const rect = { left: 100, top: 100, width: 200, height: 100 };
  const center = calculateTiltAngles(200, 150, rect, 4);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);

  const topRight = calculateTiltAngles(400, 0, rect, 4);
  assert.equal(topRight.rotateX, 4);
  assert.equal(topRight.rotateY, 4);

  const bottomLeft = calculateTiltAngles(0, 300, rect, 4);
  assert.equal(bottomLeft.rotateX, -4);
  assert.equal(bottomLeft.rotateY, -4);
});

test('calculateTimelineProgress clamps smoothly as section enters viewport', () => {
  assert.equal(calculateTimelineProgress(900, 600, 800), 0);
  const mid = calculateTimelineProgress(369, 600, 800);
  assert.ok(mid > 0.4 && mid < 0.6);
  assert.equal(calculateTimelineProgress(-300, 600, 800), 1);
  assert.equal(calculateTimelineProgress(100, 0, 800), 0);
});
