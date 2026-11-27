import { WeekDay } from './models';

/**
 * Marathon block (3 runs a week): Wednesday quality, Friday marathon-pace, Sunday long run.
 *
 * Legs sit on Monday: the day after the long run, 48 h before Wednesday's quality session.
 * Thursday and Saturday carry upper body only, so Friday's and Sunday's runs start on fresh legs.
 */
export const WEEK_PLAN: WeekDay[] = [
  {
    day: 'Lundi',
    strengthSessionId: 'jambes',
    strengthLabel: 'Jambes',
    cardio: null,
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
      label: 'Course – qualité (fractionné/seuil) + Natation',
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
    cardio: {
      label: 'Course – allure marathon + Natation',
      running: true,
      swimming: true,
    },
  },
  {
    day: 'Samedi',
    strengthSessionId: 'pecs-triceps',
    strengthLabel: 'Pecs + Triceps',
    cardio: null,
  },
  {
    day: 'Dimanche',
    strengthSessionId: null,
    strengthLabel: null,
    cardio: { label: 'Course – sortie longue', running: true, swimming: false },
  },
];
