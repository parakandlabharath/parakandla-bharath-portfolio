import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import {
  formatInitialBoardExchange,
  getAdjacentStatus,
  INITIAL_KANBAN_TASKS,
  KANBAN_COLUMNS,
  KanbanStatus,
  KanbanTask,
  moveKanbanTask,
  ApiExchange,
} from '../utils/portfolioLogic';

export function CodeQuestDemo() {
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_KANBAN_TASKS);
  const [exchange, setExchange] = useState<ApiExchange>(() =>
    formatInitialBoardExchange(INITIAL_KANBAN_TASKS.length)
  );
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [dragOverCol, setDragOverCol] = useState<KanbanStatus | null>(null);

  const handleMove = (taskId: number, targetStatus: KanbanStatus) => {
    const result = moveKanbanTask(tasks, taskId, targetStatus);
    setTasks(result.tasks);
    setExchange(result.exchange);
  };

  const handleReset = () => {
    setTasks(INITIAL_KANBAN_TASKS);
    setExchange(formatInitialBoardExchange(INITIAL_KANBAN_TASKS.length));
  };

  const handleDrop = (columnId: KanbanStatus) => {
    if (draggedId !== null) {
      handleMove(draggedId, columnId);
    }
    setDraggedId(null);
    setDragOverCol(null);
  };

  return (
    <div className="inner-panel rounded-xl p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Interactive Demo · Code Quest
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Example simulation, runs in your browser. Not the live app.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset board</span>
        </button>
      </div>

      {/* 3-column Kanban board */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {KANBAN_COLUMNS.map((col) => {
          const columnTasks = tasks.filter((t) => t.status === col.id);
          const isDropTarget = dragOverCol === col.id;
          return (
            <div
              key={col.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverCol(col.id);
              }}
              onDragLeave={() => setDragOverCol(null)}
              onDrop={() => handleDrop(col.id)}
              className={`flex min-h-[150px] flex-col rounded-xl border p-3 transition-colors ${
                isDropTarget
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-base)]'
              }`}
              aria-label={`${col.label} column`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  {col.label}
                </h4>
                <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                  {columnTasks.length}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {columnTasks.length === 0 ? (
                  <p className="py-5 text-center font-mono text-[11px] text-[var(--text-muted)]">
                    Drop a card here
                  </p>
                ) : (
                  columnTasks.map((task) => {
                    const prevCol = getAdjacentStatus(task.status, 'prev');
                    const nextCol = getAdjacentStatus(task.status, 'next');
                    return (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={() => setDraggedId(task.id)}
                        onDragEnd={() => {
                          setDraggedId(null);
                          setDragOverCol(null);
                        }}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2.5 cursor-grab active:cursor-grabbing"
                      >
                        <p className="text-xs font-medium leading-snug text-[var(--text-primary)]">
                          {task.title}
                        </p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            #{task.id} · {task.tag}
                          </span>
                          <div className="flex items-center gap-1">
                            {prevCol && (
                              <button
                                type="button"
                                onClick={() => handleMove(task.id, prevCol)}
                                aria-label={`Move "${task.title}" left to ${
                                  KANBAN_COLUMNS.find((c) => c.id === prevCol)?.label
                                }`}
                                className="inline-flex h-7 items-center gap-0.5 rounded-md border border-[var(--border-hairline)] px-1.5 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                              >
                                <ArrowLeft className="h-3 w-3" />
                              </button>
                            )}
                            {nextCol && (
                              <button
                                type="button"
                                onClick={() => handleMove(task.id, nextCol)}
                                aria-label={`Move "${task.title}" right to ${
                                  KANBAN_COLUMNS.find((c) => c.id === nextCol)?.label
                                }`}
                                className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer whitespace-nowrap"
                              >
                                <span>Move</span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Terminal-style example REST request and response */}
      <div
        className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-hairline)] p-4 font-mono text-[11px] leading-relaxed"
        style={{ backgroundColor: 'var(--terminal-bg)', color: 'var(--terminal-text)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <span className="font-medium">
            <span className="text-[var(--accent)]">{exchange.method}</span> {exchange.endpoint}
          </span>
          <span style={{ color: 'var(--terminal-muted)' }}>{exchange.status}</span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-[10px] uppercase tracking-[0.1em]" style={{ color: 'var(--terminal-muted)' }}>
              Example request
            </p>
            <pre className="whitespace-pre-wrap break-words text-[11px]">{exchange.requestBody}</pre>
          </div>
          <div>
            <p className="mb-1 text-[10px] uppercase tracking-[0.1em]" style={{ color: 'var(--terminal-muted)' }}>
              Example response
            </p>
            <pre className="whitespace-pre-wrap break-words text-[11px]">{exchange.responseBody}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
