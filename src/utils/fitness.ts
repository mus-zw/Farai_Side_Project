/**
 * Data model and pure helpers for the Fitness page: a Push/Pull/Legs plan, a
 * session logger and a daily nutrition tracker. No DOM and no React here.
 * Everything is stored in localStorage by useFitnessData; nothing leaves the browser.
 */

export type DayType = 'push' | 'pull' | 'legs';
export type Unit = 'kg' | 'lb';
export type Schedule = 'ppl6' | 'ppl3';

export const DAY_TYPES: readonly DayType[] = ['push', 'pull', 'legs'];
export const DAY_LABEL: Record<DayType, string> = { push: 'Push', pull: 'Pull', legs: 'Legs' };
export const DAY_FOCUS: Record<DayType, string> = {
  push: 'Chest, shoulders, triceps',
  pull: 'Back, rear delts, biceps',
  legs: 'Quads, hamstrings, glutes, calves',
};

/** Warm-up sets are logged but never count towards volume, 1RM or the muscle heatmap. */
export type SetType = 'normal' | 'warmup' | 'drop' | 'failure';
export const SET_TYPES: readonly SetType[] = ['normal', 'warmup', 'drop', 'failure'];
export const SET_TYPE_LABEL: Record<SetType, string> = { normal: 'Working', warmup: 'Warm-up', drop: 'Drop set', failure: 'To failure' };
export const SET_TYPE_TAG: Record<SetType, string> = { normal: 'W', warmup: 'WU', drop: 'D', failure: 'F' };

export interface SetEntry {
  /** Kept as text while editing; parsed with num(). */
  weight: string;
  reps: string;
  done: boolean;
  type: SetType;
}
export interface ExerciseLog {
  id: string;
  name: string;
  /** Suggested rep range, shown as a hint. */
  target?: string;
  sets: SetEntry[];
}
export interface Session {
  id: string;
  /** Local calendar date, YYYY-MM-DD. */
  date: string;
  day: DayType;
  exercises: ExerciseLog[];
  notes: string;
  savedAt: number;
}
export interface Meal {
  id: string;
  /** Local calendar date, YYYY-MM-DD. */
  date: string;
  name: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}
export interface Targets {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  meals: number;
}
export type Goal = 'lose' | 'maintain' | 'gain';
export const GOAL_LABEL: Record<Goal, string> = { lose: 'Lose slowly', maintain: 'Maintain', gain: 'Gain slowly' };

export interface WeightEntry {
  /** Local calendar date, YYYY-MM-DD (one weigh-in per day). */
  date: string;
  /** In the user's unit at the time (kg or lb). */
  value: number;
}

export interface Settings {
  unit: Unit;
  schedule: Schedule;
  targets: Targets;
  goal: Goal;
  /** Rest between working sets, in seconds. */
  restSeconds: number;
  autoRest: boolean;
  /** Target body weight in the user's unit; 0 means none set. */
  goalWeight: number;
}

/** Legacy (localStorage v1) shape, only read once to migrate into IndexedDB. */
export interface FitnessData {
  version: 1;
  unit: Unit;
  schedule: Schedule;
  targets: Targets;
  sessions: Session[];
  meals: Record<string, Partial<Meal>[]>;
  /** The session being logged right now, kept so a reload does not lose it. */
  draft: Session | null;
}

// Starting points, meant to be edited. Not medical or dietary advice.
export const DEFAULT_TARGETS: Targets = { kcal: 2500, protein: 150, carbs: 280, fat: 70, meals: 4 };

export const DEFAULT_SETTINGS: Settings = {
  unit: 'kg',
  schedule: 'ppl6',
  targets: DEFAULT_TARGETS,
  goal: 'maintain',
  restSeconds: 90,
  autoRest: true,
  goalWeight: 0,
};

/**
 * Cues pinned to an exercise (keyed by lower-case name), shown in the logger so
 * they are in front of you mid-set. These are starting points you can edit.
 */
export const DEFAULT_CUES: Record<string, string> = {
  'barbell bench press': 'Shoulder blades back and down, feet planted, bar to mid-chest.',
  'overhead press': 'Squeeze glutes, ribs down, head through at the top.',
  'back squat': 'Brace before you descend, knees track over toes, hip crease below knee.',
  'romanian deadlift': 'Soft knees, push hips back, bar stays close to the legs.',
  'barbell row': 'Hinge to about 45 degrees, pull to the lower ribs, no jerking.',
  'pull-up or lat pulldown': 'Chest up, drive elbows down, full stretch at the bottom.',
};

/** Athlete profile: who is training, and whether this is a real profile or the sample-data guest. */
export interface Athlete {
  name: string;
  mode: 'athlete' | 'guest';
  createdAt: number;
}
export const MAX_ATHLETE_NAME = 24;

/** A name or handle, trimmed and capped; null if there is nothing usable. */
export function cleanAthleteName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  // Collapse whitespace and drop control characters.
  const name = raw.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_ATHLETE_NAME);
  return name.length >= 1 ? name : null;
}

/** How a name is shown: an all-lowercase or all-capitals name is title-cased ("farai musariri" → "Farai Musariri"); a name with mixed case is left as typed. */
export function displayName(raw: string): string {
  const n = raw.trim();
  if (n !== n.toLowerCase() && n !== n.toUpperCase()) return n;
  return n.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toUpperCase());
}

/**
 * Full daily targets from the three a person actually thinks about (calories,
 * protein, meals): fat is set to about 28% of calories and carbs take the rest.
 * Starting points, editable later.
 */
export function deriveTargets(kcal: number, protein: number, meals: number): Targets {
  const k = Math.min(20000, Math.max(0, Math.round(kcal)));
  const p = Math.min(1000, Math.max(0, Math.round(protein)));
  const fat = Math.round((k * 0.28) / 9);
  const carbs = Math.max(0, Math.round((k - p * 4 - fat * 9) / 4));
  return { kcal: k, protein: p, carbs, fat, meals: Math.min(12, Math.max(1, Math.round(meals))) };
}

export const cueKey = (exerciseName: string): string => exerciseName.trim().toLowerCase();

export const MAX_CUE_LENGTH = 140;

export const DEFAULT_DATA: FitnessData = {
  version: 1,
  unit: 'kg',
  schedule: 'ppl6',
  targets: DEFAULT_TARGETS,
  sessions: [],
  meals: {},
  draft: null,
};

const TEMPLATE: Record<DayType, { name: string; target: string }[]> = {
  push: [
    { name: 'Barbell Bench Press', target: '5-8' },
    { name: 'Overhead Press', target: '6-10' },
    { name: 'Incline Dumbbell Press', target: '8-12' },
    { name: 'Lateral Raise', target: '12-20' },
    { name: 'Triceps Pushdown', target: '10-15' },
    { name: 'Overhead Triceps Extension', target: '10-15' },
  ],
  pull: [
    { name: 'Pull-up or Lat Pulldown', target: '6-10' },
    { name: 'Barbell Row', target: '6-10' },
    { name: 'Seated Cable Row', target: '8-12' },
    { name: 'Face Pull', target: '12-20' },
    { name: 'Barbell Curl', target: '8-12' },
    { name: 'Hammer Curl', target: '10-15' },
  ],
  legs: [
    { name: 'Back Squat', target: '5-8' },
    { name: 'Romanian Deadlift', target: '6-10' },
    { name: 'Leg Press', target: '10-15' },
    { name: 'Leg Curl', target: '10-15' },
    { name: 'Leg Extension', target: '12-15' },
    { name: 'Standing Calf Raise', target: '10-20' },
  ],
};

/** Weekday suggestions (0 = Sunday) for each schedule. Missing = rest day. */
const WEEK: Record<Schedule, Partial<Record<number, DayType>>> = {
  ppl6: { 1: 'push', 2: 'pull', 3: 'legs', 4: 'push', 5: 'pull', 6: 'legs' },
  ppl3: { 1: 'push', 3: 'pull', 5: 'legs' },
};
/** Training days per week the schedule plans. */
export function plannedDaysPerWeek(schedule: Schedule): number {
  return Object.keys(WEEK[schedule]).length;
}

/** Whole calendar days from `from` to `to` (both YYYY-MM-DD); negative if `to` is earlier. */
export function daysBetween(from: string, to: string): number {
  const [fy, fm, fd] = from.split('-').map(Number);
  const [ty, tm, td] = to.split('-').map(Number);
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86400000);
}

export const SCHEDULE_LABEL: Record<Schedule, string> = {
  ppl6: '6 days: PPL twice a week',
  ppl3: '3 days: PPL once a week',
};

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export function weekPlan(schedule: Schedule): { weekday: string; day: DayType | null }[] {
  // Monday first.
  return [1, 2, 3, 4, 5, 6, 0].map((d) => ({ weekday: WEEKDAYS[d], day: WEEK[schedule][d] ?? null }));
}

// --- Small helpers ---------------------------------------------------------------

export const newId = (): string => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Local calendar date as YYYY-MM-DD (not UTC, so "today" matches the visitor's day). */
export function toISODate(d: Date = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function shiftDate(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  return toISODate(new Date(y, m - 1, d + days));
}

export function dateLabel(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}

/** A non-negative number from text; empty or invalid is 0. Accepts "7,5". */
export function num(text: string | number): number {
  const n = typeof text === 'number' ? text : parseFloat(String(text).replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** What a weight field may hold: digits and at most one "." or "," (so "80abc" or "1.2.3" cannot be typed). */
export function cleanWeightInput(text: string): string {
  const kept = text.replace(/[^\d.,]/g, '');
  const i = kept.search(/[.,]/);
  const out = i < 0 ? kept : kept.slice(0, i + 1) + kept.slice(i + 1).replace(/[.,]/g, '');
  return out.slice(0, 8);
}

export function blankSet(type: SetType = 'normal'): SetEntry {
  return { weight: '', reps: '', done: false, type };
}

export function newExercise(name: string, target?: string, sets = 3): ExerciseLog {
  return { id: newId(), name, target, sets: Array.from({ length: sets }, blankSet) };
}

/**
 * A fresh session for a day. When earlier sessions are given, each exercise's
 * sets start prefilled with the last time's working sets (weight and reps, not
 * yet done), so progressing is a matter of nudging the numbers.
 */
export function newSession(day: DayType, date: string = toISODate(), history: readonly Session[] = []): Session {
  return {
    id: newId(),
    date,
    day,
    exercises: TEMPLATE[day].map((e) => {
      const ex = newExercise(e.name, e.target);
      const prev = previousSets(history, e.name);
      if (!prev) return ex;
      return { ...ex, sets: prev.map((p) => ({ weight: p.weight, reps: p.reps, done: false, type: p.type })) };
    }),
    notes: '',
    savedAt: 0,
  };
}

// --- Training maths ---------------------------------------------------------------

/** Sets that were done, with reps (warm-ups included; they are saved in history). */
export function countedSets(ex: ExerciseLog): SetEntry[] {
  return ex.sets.filter((s) => s.done && num(s.reps) > 0);
}

/** Done sets that count towards volume and progress: everything except warm-ups. */
export function workingSets(ex: ExerciseLog): SetEntry[] {
  return countedSets(ex).filter((s) => s.type !== 'warmup');
}

/** Volume = sum of weight x reps over the working sets. */
/**
 * Is this in-progress session still exactly what starting it would have given: same exercises, same
 * prefilled sets, nothing ticked, nothing typed? Then it can be swapped for another day without losing work.
 */
export function isPristineDraft(draft: Session, history: readonly Session[]): boolean {
  const fresh = newSession(draft.day, draft.date, history);
  if (draft.exercises.length !== fresh.exercises.length) return false;
  return draft.exercises.every((e, i) => {
    const f = fresh.exercises[i];
    return (
      e.name === f.name &&
      e.sets.length === f.sets.length &&
      e.sets.every((x, j) => !x.done && x.weight === f.sets[j].weight && x.reps === f.sets[j].reps && x.type === f.sets[j].type)
    );
  });
}

export function sessionVolume(s: Session): number {
  return s.exercises.reduce(
    (total, ex) => total + workingSets(ex).reduce((t, set) => t + num(set.weight) * num(set.reps), 0),
    0
  );
}

/** Number of working sets (warm-ups excluded). */
export function sessionSetCount(s: Session): number {
  return s.exercises.reduce((n, ex) => n + workingSets(ex).length, 0);
}

const norm = (name: string) => name.trim().toLowerCase();

/** The most recent saved session (newest first) that includes this exercise, for the "previous" column. */
export function previousSets(sessions: readonly Session[], exerciseName: string): SetEntry[] | null {
  for (const s of sessions) {
    const ex = s.exercises.find((e) => norm(e.name) === norm(exerciseName));
    if (!ex) continue;
    const sets = workingSets(ex);
    if (sets.length) return sets;
  }
  return null;
}

/** The day to suggest next: the one after the most recent session in Push -> Pull -> Legs order. */
export function nextInRotation(sessions: readonly Session[]): DayType {
  const last = sessions[0];
  if (!last) return 'push';
  return DAY_TYPES[(DAY_TYPES.indexOf(last.day) + 1) % DAY_TYPES.length];
}

/** Today's planned day for a schedule, or null on a rest day. */
export function plannedDayFor(schedule: Schedule, date: Date = new Date()): DayType | null {
  return WEEK[schedule][date.getDay()] ?? null;
}

// --- Nutrition --------------------------------------------------------------------

export function mealTotals(meals: readonly Meal[]): { kcal: number; protein: number; carbs: number; fat: number; count: number } {
  return {
    kcal: meals.reduce((t, m) => t + m.kcal, 0),
    protein: meals.reduce((t, m) => t + m.protein, 0),
    carbs: meals.reduce((t, m) => t + m.carbs, 0),
    fat: meals.reduce((t, m) => t + m.fat, 0),
    count: meals.length,
  };
}

/** Calories from macros (4/4/9), for when a meal is entered as grams only. */
export function kcalFromMacros(protein: number, carbs: number, fat: number): number {
  return Math.round(protein * 4 + carbs * 4 + fat * 9);
}

/** The most a single meal can realistically hold; typed values are clamped to these. */
export const MEAL_LIMITS = { kcal: 4000, protein: 300, carbs: 600, fat: 250 } as const;

/** Ceilings for daily targets; typed values are clamped to these. */
export const DAILY_LIMITS = { kcal: 8000, protein: 600, carbs: 1000, fat: 500, meals: 12 } as const;

export interface KcalCheck {
  /** What the macros add up to (4 / 4 / 9 per gram). */
  macroKcal: number;
  /** Typed calories minus macroKcal. */
  diff: number;
  /** False when the calories cannot be squared with the macros. */
  ok: boolean;
}

/**
 * Do the calories fit the macros? Labels round and fibre or alcohol shift things a little, so a gap of
 * up to 15% (and never less than 40 kcal of slack) is fine; anything wider is a typo or a wrong figure.
 * With no macros entered there is nothing to compare, so it is always ok.
 */
export function checkMealKcal(kcal: number, protein: number, carbs: number, fat: number): KcalCheck {
  const macroKcal = kcalFromMacros(protein, carbs, fat);
  const diff = kcal - macroKcal;
  if (macroKcal === 0) return { macroKcal, diff, ok: true };
  return { macroKcal, diff, ok: Math.abs(diff) <= Math.max(40, macroKcal * 0.15) };
}

/** 0-1 progress towards a target; 0 when there is no target. */
export function progress(value: number, target: number): number {
  return target > 0 ? Math.min(1, Math.max(0, value / target)) : 0;
}

// --- Loading: never trust what is in storage ------------------------------------------

export const isObj = (v: unknown): v is Record<string, any> => typeof v === 'object' && v !== null && !Array.isArray(v);
export const str = (v: unknown, fallback = '', max = 200) => (typeof v === 'string' ? v.slice(0, max) : fallback);
export const clampNum = (v: unknown, fallback: number, max: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : fallback;
};

export function cleanSession(v: unknown): Session | null {
  if (!isObj(v) || !DAY_TYPES.includes(v.day) || !/^\d{4}-\d{2}-\d{2}$/.test(str(v.date))) return null;
  const exercises: ExerciseLog[] = (Array.isArray(v.exercises) ? v.exercises : [])
    .filter(isObj)
    .slice(0, 40)
    .map((e) => ({
      id: str(e.id, newId(), 40),
      name: str(e.name, 'Exercise', 80),
      target: typeof e.target === 'string' ? e.target.slice(0, 20) : undefined,
      sets: (Array.isArray(e.sets) ? e.sets : [])
        .filter(isObj)
        .slice(0, 30)
        .map((s) => ({
          weight: cleanWeightInput(str(s.weight, '', 8)),
          reps: str(s.reps, '', 5),
          done: s.done === true,
          type: SET_TYPES.includes(s.type) ? (s.type as SetType) : ('normal' as SetType),
        })),
    }));
  return {
    id: str(v.id, newId(), 40),
    date: v.date,
    day: v.day,
    exercises,
    notes: str(v.notes, '', 500),
    savedAt: clampNum(v.savedAt, 0, Number.MAX_SAFE_INTEGER),
  };
}

/** Stored JSON -> valid FitnessData, with defaults for anything missing or malformed. */
export function parseFitnessData(raw: string | null): FitnessData {
  if (!raw) return DEFAULT_DATA;
  try {
    const v = JSON.parse(raw);
    if (!isObj(v)) return DEFAULT_DATA;
    const t = isObj(v.targets) ? v.targets : {};
    const meals: Record<string, Partial<Meal>[]> = {};
    if (isObj(v.meals)) {
      for (const [date, list] of Object.entries(v.meals)) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Array.isArray(list)) continue;
        meals[date] = list.filter(isObj).slice(0, 30).map((m) => ({
          id: str(m.id, newId(), 40),
          name: str(m.name, 'Meal', 60),
          kcal: clampNum(m.kcal, 0, 20000),
          protein: clampNum(m.protein, 0, 1000),
          carbs: clampNum(m.carbs, 0, 2000),
          fat: clampNum(m.fat, 0, 1000),
        }));
      }
    }
    return {
      version: 1,
      unit: v.unit === 'lb' ? 'lb' : 'kg',
      schedule: v.schedule === 'ppl3' ? 'ppl3' : 'ppl6',
      targets: {
        kcal: clampNum(t.kcal, DEFAULT_TARGETS.kcal, 20000),
        protein: clampNum(t.protein, DEFAULT_TARGETS.protein, 1000),
        carbs: clampNum(t.carbs, DEFAULT_TARGETS.carbs, 2000),
        fat: clampNum(t.fat, DEFAULT_TARGETS.fat, 1000),
        meals: Math.round(clampNum(t.meals, DEFAULT_TARGETS.meals, 12)),
      },
      sessions: (Array.isArray(v.sessions) ? v.sessions : [])
        .map(cleanSession)
        .filter((s): s is Session => s !== null)
        .slice(0, 500),
      meals,
      draft: cleanSession(v.draft),
    };
  } catch {
    return DEFAULT_DATA;
  }
}
