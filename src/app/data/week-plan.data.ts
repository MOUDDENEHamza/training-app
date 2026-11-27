import { WeekDay } from './models';

/**
 * Marathon block: strength Mon/Tue/Thu/Sat, runs Mon/Wed/Sun, swimming Wed/Fri.
 *
 * Monday's run is an easy recovery run after the long run, Wednesday carries the quality work,
 * Sunday is the long run. Saturday legs sit right before it, so the legs session spares the
 * deadlift on heavy long-run weeks (see its intro).
 */
export const WEEK_PLAN: WeekDay[] = [
  {
    day: 'Lundi',
    strengthSessionId: 'pecs-triceps',
    strengthLabel: 'Pecs + Triceps',
    cardio: { label: 'Course – footing EF', running: true, swimming: false },
  },
  {
    day: 'Mardi',
    strengthSessionId: 'dos-biceps',
    strengthLabel: 'Dos + Biceps',
    cardio: null,
  },
  {
    day: 'Mercredi',
    strengthSessionId: null,
    strengthLabel: null,
    cardio: {
      label: 'Course – qualité / allure marathon + Natation',
      running: true,
      swimming: true,
    },
  },
  {
    day: 'Jeudi',
    strengthSessionId: 'epaules',
    strengthLabel: 'Épaules',
    cardio: null,
  },
  {
    day: 'Vendredi',
    strengthSessionId: null,
    strengthLabel: null,
    cardio: { label: 'Natation', running: false, swimming: true },
  },
  {
    day: 'Samedi',
    strengthSessionId: 'jambes',
    strengthLabel: 'Jambes',
    cardio: null,
  },
  {
    day: 'Dimanche',
    strengthSessionId: null,
    strengthLabel: null,
    cardio: { label: 'Course – sortie longue', running: true, swimming: false },
  },
];
