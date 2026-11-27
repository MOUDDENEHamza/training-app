import { WeekDay } from './models';

/**
 * Marathon block: strength Mon/Tue/Thu/Sat, runs Mon/Wed/Sun, swimming Wed/Fri.
 *
 * Monday's run is an easy recovery run after the long run, Wednesday carries the quality work,
 * Sunday is the long run. Legs sit on Thursday, 48 h before the long run, and shoulders on
 * Saturday, so no squat or deadlift happens the day before it.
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
    strengthSessionId: 'jambes',
    strengthLabel: 'Jambes (allégées)',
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
    strengthSessionId: 'epaules',
    strengthLabel: 'Épaules',
    cardio: null,
  },
  {
    day: 'Dimanche',
    strengthSessionId: null,
    strengthLabel: null,
    cardio: { label: 'Course – sortie longue', running: true, swimming: false },
  },
];
