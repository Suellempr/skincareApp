import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createDefaultData } from '../src/data/defaults';
import { tips } from '../src/data/tips';
import { toDateKey } from '../src/utils/date';
import { activeSchedule, upcoming } from '../src/utils/reminders';
import { activeTasksOn, currentStreak, dayStatus, progressOn } from '../src/utils/routine';
import { isValidTime, maskTime, normalizeTime } from '../src/utils/time';
import { tipOfDay } from '../src/utils/tips';

const data = createDefaultData('2026-12-10');

test('a data usa o fuso local, mesmo tarde da noite', () => {
  assert.equal(toDateKey(new Date(2026, 11, 14, 23, 30)), '2026-12-14');
});

test('horários', () => {
  assert.equal(normalizeTime(maskTime('730')), '07:30');
  assert.equal(isValidTime('23:59'), true);
  assert.equal(isValidTime('24:00'), false);
});

test('atividade excluída continua no histórico', () => {
  const tasks = data.tasks.map((t) => (t.id === 'm-spf' ? { ...t, archivedAt: '2026-12-13' } : t));
  assert.equal(activeTasksOn(tasks, '2026-12-12').length, 5);
  assert.equal(activeTasksOn(tasks, '2026-12-13').length, 4);
  assert.equal(activeTasksOn(tasks, '2026-12-09').length, 0);
});

test('progresso e status do dia', () => {
  const log = { '2026-12-11': ['m-spf', 'id-inexistente'] };
  assert.deepEqual(progressOn(data.tasks, log, '2026-12-11'), { completed: 1, total: 5 });
  assert.equal(dayStatus(data.tasks, log, '2026-12-11'), 'partial');
  assert.equal(dayStatus(data.tasks, log, '2026-12-12'), 'none');
});

test('sequência de dias', () => {
  const log = { '2026-12-12': ['a'], '2026-12-13': ['a'] };
  assert.equal(currentStreak(log, new Date(2026, 11, 14)), 2);
  assert.equal(currentStreak(log, new Date(2026, 11, 16)), 0);
});

test('dica do dia muda conforme a data', () => {
  const monday = tipOfDay(tips, new Date(2026, 11, 14, 8));
  assert.equal(monday, tipOfDay(tips, new Date(2026, 11, 14, 22)));
  assert.notEqual(monday, tipOfDay(tips, new Date(2026, 11, 15)));
  assert.equal(new Set(tips.map((t) => t.id)).size, tips.length);
});

test('próximos lembretes', () => {
  const reminders = data.reminders.map((r) => ({ ...r, enabled: true }));
  const items = activeSchedule({ reminders, tasks: data.tasks });
  assert.deepEqual(upcoming(items, '12:00').map((i) => i.time), ['21:30', '07:30']);
  assert.equal(activeSchedule(data).length, 0);
});
