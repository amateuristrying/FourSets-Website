/**
 * An example month for the Progress section: a push · pull · legs split with
 * Sundays off and a few missed days. It illustrates the Dashboard; it is not
 * anyone's real log.
 */
export const EXAMPLE_MONTH: readonly number[] = [
  14, 16, 0, 18, 15, 17, 0,
  16, 18, 15, 0, 19, 16, 0,
  17, 0, 18, 20, 16, 18, 0,
  19, 17, 21, 18, 0, 20, 0,
  18, 22,
];

/** Sets per muscle for the same month, busiest first, using the app's region names. */
export const EXAMPLE_BALANCE: readonly { name: string; sets: number }[] = [
  { name: 'Chest', sets: 64 },
  { name: 'Back', sets: 58 },
  { name: 'Quads', sets: 52 },
  { name: 'Shoulders', sets: 46 },
  { name: 'Glutes', sets: 36 },
  { name: 'Biceps', sets: 34 },
  { name: 'Triceps', sets: 30 },
  { name: 'Hamstrings', sets: 28 },
  { name: 'Abs', sets: 22 },
  { name: 'Traps', sets: 12 },
  { name: 'Forearms', sets: 6 },
];

/** The two Dashboard headline numbers: total sets and days with at least one set. */
export function monthStats(days: readonly number[]) {
  return {
    sets: days.reduce((sum, d) => sum + d, 0),
    days: days.filter((d) => d > 0).length,
  };
}
