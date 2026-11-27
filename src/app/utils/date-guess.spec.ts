import { RUNNING_PROGRAM } from '../data/running-program.data';
import { SWIMMING_PROGRAM } from '../data/swimming-program.data';
import {
  guessCurrentRunningWeekId,
  guessCurrentSwimPhaseId,
  parseRunningWeekRange,
} from './date-guess';

describe('parseRunningWeekRange', () => {
  it('parses a same-month range', () => {
    const range = parseRunningWeekRange('16-22 juin', 2026);
    expect(range?.start).toEqual(new Date(2026, 5, 16));
    expect(range?.end).toEqual(new Date(2026, 5, 22));
  });

  it('parses a cross-month range', () => {
    const range = parseRunningWeekRange('30 juin-6 juil.', 2026);
    expect(range?.start).toEqual(new Date(2026, 5, 30));
    expect(range?.end).toEqual(new Date(2026, 6, 6));
  });

  it('strips trailing parenthetical notes', () => {
    const range = parseRunningWeekRange('20-26 oct. (J-3 sem.)', 2026);
    expect(range?.start).toEqual(new Date(2026, 9, 20));
    expect(range?.end).toEqual(new Date(2026, 9, 26));
  });

  it('ends a range that spans New Year in the following year', () => {
    const range = parseRunningWeekRange('28 déc.-3 janv.', 2026);
    expect(range?.start).toEqual(new Date(2026, 11, 28));
    expect(range?.end).toEqual(new Date(2027, 0, 3));
  });

  it('reads the winter and spring months', () => {
    expect(parseRunningWeekRange('1-7 févr.', 2027)?.start).toEqual(new Date(2027, 1, 1));
    expect(parseRunningWeekRange('1-7 mars', 2027)?.end).toEqual(new Date(2027, 2, 7));
    expect(parseRunningWeekRange('29 mars-4 avril (semaine de course)', 2027)?.end).toEqual(
      new Date(2027, 3, 4)
    );
  });
});

describe('guessCurrentRunningWeekId', () => {
  it('picks the week whose range contains today', () => {
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2026, 11, 2))).toBe('S1');
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2026, 11, 27))).toBe('S4');
  });

  it('follows the plan across New Year', () => {
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2026, 11, 31))).toBe('S5');
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2027, 0, 3))).toBe('S5');
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2027, 0, 4))).toBe('S6');
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2027, 2, 14))).toBe('S15');
  });

  it('falls back to the first week before the plan starts', () => {
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2026, 10, 27))).toBe('S1');
  });

  it('falls back to the last week once the race is over', () => {
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2027, 5, 1))).toBe('S18');
  });

  it('still picks the containing week on the last day of that week, regardless of time of day', () => {
    // Regression test: a real `new Date()` carries the current clock time, not midnight.
    // S4 ends on 27 déc.; at 23:00 on the 27th we must still be "in" S4, not fall through
    // to the nearest-start fallback (which would wrongly favor S5 starting the next day).
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2026, 11, 27, 23, 0))).toBe('S4');
    expect(guessCurrentRunningWeekId(RUNNING_PROGRAM, new Date(2026, 11, 21, 0, 1))).toBe('S4');
  });
});

describe('guessCurrentSwimPhaseId', () => {
  it('falls back to the first phase before the program starts', () => {
    // Swimming starts in July, so June is ahead of every phase.
    expect(guessCurrentSwimPhaseId(SWIMMING_PROGRAM, new Date(2026, 5, 20))).toBe('decouverte');
  });

  it('picks "decouverte" in July', () => {
    expect(guessCurrentSwimPhaseId(SWIMMING_PROGRAM, new Date(2026, 6, 12))).toBe('decouverte');
  });

  it('picks "base-technique" in August', () => {
    expect(guessCurrentSwimPhaseId(SWIMMING_PROGRAM, new Date(2026, 7, 10))).toBe(
      'base-technique'
    );
  });

  it('picks "developpement" in September', () => {
    expect(guessCurrentSwimPhaseId(SWIMMING_PROGRAM, new Date(2026, 8, 5))).toBe('developpement');
  });

  it('picks "prepa-ironman" in November', () => {
    expect(guessCurrentSwimPhaseId(SWIMMING_PROGRAM, new Date(2026, 10, 5))).toBe(
      'prepa-ironman'
    );
  });
});
