export type DayName =
  | 'Lundi'
  | 'Mardi'
  | 'Mercredi'
  | 'Jeudi'
  | 'Vendredi'
  | 'Samedi'
  | 'Dimanche';

export type StrengthTheme = 'red' | 'green' | 'purple' | 'orange';

export interface CardioRef {
  label: string;
  running: boolean;
  swimming: boolean;
}

export interface WeekDay {
  day: DayName;
  strengthSessionId: string | null;
  strengthLabel: string | null;
  cardio: CardioRef | null;
}

export interface WeeklyPrescription {
  week: string;
  value: string;
}

export interface Exercise {
  id: string;
  name: string;
  scheme: string;
  weeks: WeeklyPrescription[];
}

export interface ExerciseGroup {
  title: string;
  exercises: Exercise[];
}

export interface StrengthSession {
  id: string;
  name: string;
  day: DayName;
  theme: StrengthTheme;
  intro: string;
  groups: ExerciseGroup[];
}

export interface TractionPhase {
  phase: string;
  duree: string;
  format: string;
  objectif: string;
}

export interface PaceRow {
  allure: string;
  minKm: string;
  kmh: string;
  usage: string;
}

export interface RunningWeekSession {
  label: string;
  content: string;
}

export interface RunningWeek {
  id: string;
  dateRange: string;
  sessions: RunningWeekSession[];
}

export interface RunningPhase {
  id: string;
  title: string;
  period: string;
  duration: string;
  objective: string;
  columns: string[];
  weeks: RunningWeek[];
}

export interface SplitTarget {
  distance: string;
  /** Passage time for the main goal. */
  time: string;
  /** Passage time for the fallback goal. */
  planBTime?: string;
}

export interface RunningNote {
  title: string;
  items: string[];
}

export interface RunningProgram {
  objective: string;
  /** The race-distance goal, in the notation `parseRaceTime` reads (e.g. 3h10). */
  targetTime: string;
  /** Calendar year of the first week; later weeks roll over to the next year on their own. */
  startYear: number;
  paces: PaceRow[];
  phases: RunningPhase[];
  raceStrategy: string;
  splitTargets: SplitTarget[];
  /** Goal names for the two split rows, e.g. "Objectif 3h10" and "Plan B 3h15". */
  splitLabels: [string, string];
  notes: RunningNote[];
}

export interface EquipmentItem {
  name: string;
  utility: string;
  priority: string;
}

export interface TechniqueKey {
  title: string;
  description: string;
}

export interface DrillItem {
  name: string;
  description: string;
  goal: string;
}

export interface SwimSeance {
  label: string;
  content: string[];
}

export interface SwimPhase {
  id: string;
  title: string;
  period: string;
  seanceA: SwimSeance;
  seanceB: SwimSeance;
  volume: string;
}

export interface SwimmingProgram {
  equipment: EquipmentItem[];
  techniqueKeys: TechniqueKey[];
  drills: DrillItem[];
  phases: SwimPhase[];
  tips: string[];
}

export interface SeasonOverviewRow {
  period: string;
  running: string;
  swimming: string;
  strength: string;
}
