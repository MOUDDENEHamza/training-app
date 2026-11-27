import { RunningProgram, RunningWeek } from './models';

/** Marathon — dimanche 4 avril 2027. */
export const RACE_DATE = new Date(2027, 3, 4);

const MONDAY = 'Séance 1 – Endurance (lundi)';
const WEDNESDAY = 'Séance 2 – Qualité (mercredi)';
const SUNDAY = 'Séance 3 – Sortie longue (dimanche)';

const COLUMNS = [MONDAY, WEDNESDAY, SUNDAY];

/** One week: easy run on Monday, quality or marathon-pace work on Wednesday, long run on Sunday. */
function week(
  id: string,
  dateRange: string,
  monday: string,
  wednesday: string,
  sunday: string
): RunningWeek {
  return {
    id,
    dateRange,
    sessions: [
      { label: MONDAY, content: monday },
      { label: WEDNESDAY, content: wednesday },
      { label: SUNDAY, content: sunday },
    ],
  };
}

export const RUNNING_PROGRAM: RunningProgram = {
  objective:
    "Objectif : tenir 4'30/km pendant 42,195 km (3h10). 18 semaines, 3 séances de course par semaine — lundi, mercredi, dimanche — intégrées au planning muscu/natation.",
  targetTime: '3h10',
  startYear: 2026,
  paces: [
    {
      allure: 'EF (Endurance Fondamentale)',
      minKm: "5'15–5'30",
      kmh: '10.9–11.4',
      usage: 'Footings du lundi et sorties longues',
    },
    {
      allure: 'Allure marathon (AM, cible)',
      minKm: "4'30",
      kmh: '13.3',
      usage: 'Blocs du mercredi et de la sortie longue',
    },
    {
      allure: 'Seuil',
      minKm: "4'10–4'15",
      kmh: '14.1–14.4',
      usage: 'Séances seuil du mercredi',
    },
    {
      allure: 'Fractionné 10 km',
      minKm: "3'55–4'00",
      kmh: '15.0–15.3',
      usage: 'Fractionné court et moyen',
    },
    {
      allure: 'Allure rapide',
      minKm: "3'45–3'50",
      kmh: '15.7–16.0',
      usage: '400 m et lignes droites',
    },
  ],
  phases: [
    {
      id: 'marathon-base-aerobie',
      title: '1 – Base aérobie',
      period: '30 nov. → 27 déc.',
      duration: '4 sem.',
      objective: "Récupérer du semi, reconstruire le volume, sortie longue jusqu'à 1h45",
      columns: COLUMNS,
      weeks: [
        week('S1', '30 nov.-6 déc.', '40 min EF', "5×1000 m à 4'05 récup 2'", '1h15 EF (≈14 km)'),
        week('S2', '7-13 déc.', '45 min EF', "4×8 min seuil (4'12) récup 2'30", '1h30 EF (≈17 km)'),
        week(
          'S3',
          '14-20 déc.',
          '45 min EF + 6 lignes droites',
          "1h10 [15 min EF + 2×15 min AM (4'30) récup 3' + fin EF]",
          '1h45 EF (≈20 km)'
        ),
        week(
          'S4',
          '21-27 déc.',
          '40 min EF',
          "6×3 min à 4'00 récup 2'",
          '1h20 EF (≈15 km) — semaine allégée'
        ),
      ],
    },
    {
      id: 'marathon-developpement',
      title: '2 – Développement',
      period: '28 déc. → 31 janv.',
      duration: '5 sem.',
      objective: "Monter le volume, introduire l'allure marathon, sortie longue jusqu'à 2h30",
      columns: COLUMNS,
      weeks: [
        week('S5', '28 déc.-3 janv.', '50 min EF', "3×2000 m à 4'02 récup 2'30", '2h00 EF (≈22 km)'),
        week(
          'S6',
          '4-10 janv.',
          '50 min EF',
          "1h15 [15 min EF + 2×20 min AM (4'30) récup 3' + fin EF]",
          '2h10 EF (≈24 km)'
        ),
        week(
          'S7',
          '11-17 janv.',
          '55 min EF',
          "3×12 min seuil (4'12) récup 3'",
          '2h20 EF (≈26 km), derniers 20 min en AM'
        ),
        week(
          'S8',
          '18-24 janv.',
          '40 min EF',
          "8×400 m à 3'50 récup 1'15",
          '1h40 EF (≈19 km) — semaine allégée'
        ),
        week(
          'S9',
          '25-31 janv.',
          '55 min EF',
          "1h20 [15 min EF + 3×15 min AM (4'30) récup 3' + fin EF]",
          '2h30 EF (≈28 km)'
        ),
      ],
    },
    {
      id: 'marathon-prepa-specifique',
      title: '3 – Prépa spécifique',
      period: '1er fév. → 14 mars',
      duration: '6 sem.',
      objective: "Blocs longs à allure marathon, pic à 3h00 de sortie longue le 28 février",
      columns: COLUMNS,
      weeks: [
        week('S10', '1-7 févr.', '55 min EF', "6×1000 m à 3'58 récup 1'30", '2h40 EF (≈30 km)'),
        week(
          'S11',
          '8-14 févr.',
          '55 min EF',
          "1h30 [15 min EF + 2×30 min AM (4'30) récup 5' + fin EF]",
          "2h30 [1h EF + 2×20 min AM (4'30) récup 5' + 45 min EF] (≈30 km)"
        ),
        week(
          'S12',
          '15-21 févr.',
          '45 min EF',
          "5×1000 m à 4'00 récup 1'30",
          '1h50 EF (≈21 km) — semaine allégée'
        ),
        week(
          'S13',
          '22-28 févr.',
          '55 min EF',
          "1h35 [15 min EF + 2×35 min AM (4'30) récup 4' + fin EF]",
          "3h00 [1h30 EF + 50 min AM (4'30) + fin EF] (≈35 km) — pic"
        ),
        week('S14', '1-7 mars', '50 min EF', "3×3000 m à 4'05 récup 3'", '2h20 EF (≈27 km)'),
        week(
          'S15',
          '8-14 mars',
          '55 min EF',
          "1h20 [15 min EF + 2×25 min AM (4'30) récup 4' + fin EF]",
          "2h40 [1h EF + 60 min AM (4'30) + 40 min EF] (≈32 km) — dernière grosse sortie"
        ),
      ],
    },
    {
      id: 'marathon-affutage',
      title: '4 – Affûtage',
      period: '15 mars → 4 avril',
      duration: '3 sem.',
      objective: "Réduire le volume, garder l'intensité, arriver frais le jour J",
      columns: COLUMNS,
      weeks: [
        week(
          'S16',
          '15-21 mars (J-3 sem.)',
          '45 min EF',
          "5×1000 m à 4'00 récup 1'30",
          '2h00 EF (≈23 km)'
        ),
        week(
          'S17',
          '22-28 mars (J-2 sem.)',
          '40 min EF',
          "3×2000 m à 4'02 récup 2'30",
          "1h20 [dont 3×10 min AM (4'30)] (≈15 km)"
        ),
        week(
          'S18',
          '29 mars-4 avril (semaine de course)',
          '40 min EF',
          "30 min EF + 4×400 m à 4'00 récup 1'30",
          'MARATHON — dimanche 4 avril'
        ),
      ],
    },
  ],
  raceStrategy:
    "km 1-5 à 4'33 (retiens-toi), km 6-32 à 4'30, km 33-42 tiens ce qui reste : c'est là que la course commence.",
  splitTargets: [
    { distance: '10 km', time: "45'15" },
    { distance: '21,1 km', time: "1h35'12" },
    { distance: '30 km', time: "2h15'15" },
    { distance: '40 km', time: "3h00'15" },
    { distance: '42,195 km', time: "3h10'" },
  ],
};
