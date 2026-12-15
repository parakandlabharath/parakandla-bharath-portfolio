// Pure helper functions decoupled from React so they can be unit-tested cleanly.

export type KanbanStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface KanbanTask {
  id: number;
  title: string;
  tag: string;
  status: KanbanStatus;
}

export interface ApiExchange {
  method: 'GET' | 'POST' | 'PATCH';
  endpoint: string;
  status: string;
  requestBody: string;
  responseBody: string;
}

export const KANBAN_COLUMNS: { id: KanbanStatus; label: string }[] = [
  { id: 'TODO', label: 'To Do' },
  { id: 'IN_PROGRESS', label: 'In Progress' },
  { id: 'DONE', label: 'Done' },
];

export const INITIAL_KANBAN_TASKS: KanbanTask[] = [
  { id: 1, title: 'Create Task JPA entity', tag: 'JPA', status: 'DONE' },
  { id: 2, title: 'Add REST validation rules', tag: 'Controller', status: 'IN_PROGRESS' },
  { id: 3, title: 'Write column move service', tag: 'Service', status: 'TODO' },
  { id: 4, title: 'Connect repository queries', tag: 'Repository', status: 'TODO' },
];

// Assemble contact email at runtime in JS rather than placing it in static HTML markup.
export function assembleContactEmail(): string {
  const localParts = ['kumar', 'b', '57871'];
  const domainParts = ['gmail', 'com'];
  return `${localParts.join('')}@${domainParts.join('.')}`;
}

export function buildMailtoHref(subject = 'Entry-level developer opportunity'): string {
  const address = assembleContactEmail();
  return `mailto:${address}?subject=${encodeURIComponent(subject)}`;
}

// Compute the next status when stepping a task forward or backward via keyboard controls.
export function getAdjacentStatus(
  current: KanbanStatus,
  direction: 'prev' | 'next'
): KanbanStatus | null {
  const order: KanbanStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];
  const idx = order.indexOf(current);
  if (idx === -1) return null;
  const targetIdx = direction === 'next' ? idx + 1 : idx - 1;
  if (targetIdx < 0 || targetIdx >= order.length) return null;
  return order[targetIdx];
}

// Move a task to a target column and return the updated list plus an example REST exchange.
export function moveKanbanTask(
  tasks: KanbanTask[],
  taskId: number,
  targetStatus: KanbanStatus
): { tasks: KanbanTask[]; exchange: ApiExchange } {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) {
    return {
      tasks,
      exchange: {
        method: 'PATCH',
        endpoint: `/api/tasks/${taskId}/status`,
        status: '404 Not Found',
        requestBody: JSON.stringify({ status: targetStatus }, null, 2),
        responseBody: JSON.stringify({ error: 'Task not found' }, null, 2),
      },
    };
  }

  const nextTasks = tasks.map((item) =>
    item.id === taskId ? { ...item, status: targetStatus } : item
  );

  const exchange: ApiExchange = {
    method: 'PATCH',
    endpoint: `/api/tasks/${taskId}/status`,
    status: '200 OK',
    requestBody: JSON.stringify({ status: targetStatus }, null, 2),
    responseBody: JSON.stringify(
      {
        id: task.id,
        title: task.title,
        status: targetStatus,
        layer: 'TaskController -> TaskService -> TaskRepository',
      },
      null,
      2
    ),
  };

  return { tasks: nextTasks, exchange };
}

export function formatInitialBoardExchange(taskCount: number): ApiExchange {
  return {
    method: 'GET',
    endpoint: '/api/tasks',
    status: '200 OK',
    requestBody: '// No request body',
    responseBody: JSON.stringify(
      {
        count: taskCount,
        columns: ['TODO', 'IN_PROGRESS', 'DONE'],
        note: 'Example simulation in browser memory',
      },
      null,
      2
    ),
  };
}

// Online Price Tracking simulation helpers
export const PRICE_MIN = 800;
export const PRICE_MAX = 2400;
export const PRICE_START = 2200;
export const PRICE_STEP = 120;

export interface PriceAlertState {
  currentPrice: number;
  targetPrice: number;
  triggered: boolean;
  difference: number;
  message: string;
}

export function stepSimulatedPrice(currentPrice: number, step = PRICE_STEP): number {
  const next = currentPrice - step;
  return next < PRICE_MIN ? PRICE_START : next;
}

export function evaluatePriceAlert(currentPrice: number, targetPrice: number): PriceAlertState {
  const triggered = currentPrice <= targetPrice;
  const difference = Math.abs(currentPrice - targetPrice);
  const message = triggered
    ? `Alert condition met: current INR ${currentPrice.toLocaleString('en-IN')} is at or below target INR ${targetPrice.toLocaleString('en-IN')}.`
    : `Monitoring: INR ${difference.toLocaleString('en-IN')} above your target price.`;

  return {
    currentPrice,
    targetPrice,
    triggered,
    difference,
    message,
  };
}

// Clamp scroll progress ratio between 0 and 1.
export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) return 0;
  return Math.max(0, Math.min(1, scrollTop / maxScroll));
}

// Validate a URL string as a safe external link.
export function isSafeExternalUrl(url: string): boolean {
  return url.startsWith('https://') || url.startsWith('http://');
}

// Compute clamped 3D perspective tilt angles (in degrees) from pointer coordinates inside a card.
export function calculateTiltAngles(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDeg = 3.5
): { rotateX: number; rotateY: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const relX = (clientX - rect.left) / rect.width;
  const relY = (clientY - rect.top) / rect.height;
  const clampedX = Math.max(0, Math.min(1, relX));
  const clampedY = Math.max(0, Math.min(1, relY));

  const rotateY = (clampedX - 0.5) * 2 * maxDeg;
  const rotateX = (0.5 - clampedY) * 2 * maxDeg;
  return {
    rotateX: Number(rotateX.toFixed(2)),
    rotateY: Number(rotateY.toFixed(2)),
  };
}

// Compute progressive vertical line draw ratio (0 to 1) for a section relative to the viewport.
export function calculateTimelineProgress(
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number
): number {
  if (sectionHeight <= 0) return 0;
  const start = viewportHeight * 0.78;
  const raw = (start - sectionTop) / (sectionHeight * 0.85);
  return Math.max(0, Math.min(1, raw));
}
