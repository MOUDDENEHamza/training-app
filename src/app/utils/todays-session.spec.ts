import { RUNNING_PROGRAM } from '../data/running-program.data';
import { resolveTodaysSession } from './todays-session';

describe('resolveTodaysSession', () => {
  // S1 runs 30 nov.-6 déc. 2026, starting on a Monday.
  it('resolves Monday to the easy run', () => {
    const session = resolveTodaysSession(RUNNING_PROGRAM, new Date(2026, 10, 30));
    expect(session?.weekId).toBe('S1');
    expect(session?.phaseId).toBe('marathon-base-aerobie');
    expect(session?.label).toBe('Séance 1 – Endurance (lundi)');
    expect(session?.content).toBe('40 min EF');
  });

  it('resolves Wednesday to the quality session', () => {
    const session = resolveTodaysSession(RUNNING_PROGRAM, new Date(2026, 11, 2));
    expect(session?.label).toBe('Séance 2 – Qualité (mercredi)');
    expect(session?.content).toBe("5×1000 m à 4'05 récup 2'");
  });

  it('resolves Sunday to the long run', () => {
    const session = resolveTodaysSession(RUNNING_PROGRAM, new Date(2026, 11, 6));
    expect(session?.weekId).toBe('S1');
    expect(session?.label).toBe('Séance 3 – Sortie longue (dimanche)');
  });

  it('returns null on every day without a run', () => {
    // Tuesday, Thursday, Friday and Saturday of S1.
    for (const day of [1, 3, 4, 5]) {
      expect(resolveTodaysSession(RUNNING_PROGRAM, new Date(2026, 11, day)))
        .withContext(`${day} déc.`)
        .toBeNull();
    }
  });

  it('crosses the new year: S5 ends on 3 January 2027 and S6 starts on the 4th', () => {
    const lastOfS5 = resolveTodaysSession(RUNNING_PROGRAM, new Date(2027, 0, 3));
    expect(lastOfS5?.weekId).toBe('S5');
    expect(lastOfS5?.label).toBe('Séance 3 – Sortie longue (dimanche)');

    const firstOfS6 = resolveTodaysSession(RUNNING_PROGRAM, new Date(2027, 0, 4));
    expect(firstOfS6?.weekId).toBe('S6');
    expect(firstOfS6?.phaseId).toBe('marathon-developpement');
  });

  it('resolves race day to the marathon', () => {
    const session = resolveTodaysSession(RUNNING_PROGRAM, new Date(2027, 3, 4));
    expect(session?.weekId).toBe('S18');
    expect(session?.content).toBe('MARATHON — dimanche 4 avril');
  });
});
