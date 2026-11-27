import { RunningProgram, RunningWeekSession } from '../data/models';
import { guessCurrentRunningWeekId } from './date-guess';

export interface TodaysSession {
  phaseId: string;
  weekId: string;
  label: string;
  content: string;
}

/** Lowercase French day names indexed by Date#getDay(), for matching against session labels. */
const DAY_NAMES = [
  'dimanche',
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
] as const;

function toResult(phaseId: string, weekId: string, session: RunningWeekSession): TodaysSession {
  return { phaseId, weekId, label: session.label, content: session.content };
}

/**
 * Today's running session, or null on a day with no run.
 *
 * Every session label names its day ("Séance 2 – Qualité (mercredi)"), so the day is the only
 * rule: nothing is guessed on a day the plan leaves free of running.
 */
export function resolveTodaysSession(
  program: RunningProgram,
  todayInput: Date = new Date()
): TodaysSession | null {
  const day = DAY_NAMES[todayInput.getDay()];
  const weekId = guessCurrentRunningWeekId(program, todayInput);
  const phase = program.phases.find((p) => p.weeks.some((w) => w.id === weekId));
  const week = phase?.weeks.find((w) => w.id === weekId);
  if (!phase || !week) {
    return null;
  }

  const byLabel = week.sessions.find((s) => s.label.toLowerCase().includes(day));
  return byLabel ? toResult(phase.id, week.id, byLabel) : null;
}
