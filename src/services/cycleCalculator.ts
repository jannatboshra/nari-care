import { CyclePhase, PeriodRecord, UserProfile } from '../types';

export interface CycleCalculationResult {
  currentCycleDay: number;
  currentPhase: CyclePhase;
  daysUntilNextPeriod: number;
  nextPeriodDate: string; // YYYY-MM-DD
  ovulationDate: string; // YYYY-MM-DD
  fertileWindowStart: string; // YYYY-MM-DD
  fertileWindowEnd: string; // YYYY-MM-DD
  cycleProgressPercent: number;
}

export interface DayStatusResult {
  date: string; // YYYY-MM-DD
  isRecordedPeriod: boolean;
  isPredictedPeriod: boolean;
  isOvulation: boolean;
  isFertile: boolean;
  phase: CyclePhase;
  flow?: 'light' | 'medium' | 'heavy' | 'spotting';
  notes?: string;
  recordId?: string;
}

export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const formatDateIso = (d: Date): string => {
  return d.toISOString().split('T')[0];
};

export function calculateCycleMetrics(
  lastPeriodStartIso: string,
  cycleLength: number = 28,
  periodDuration: number = 5
): CycleCalculationResult {
  const lastStart = new Date(lastPeriodStartIso + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Difference in calendar days
  const diffTime = today.getTime() - lastStart.getTime();
  const rawDiffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // Current day in the active cycle (1-indexed)
  const currentCycleDay = ((rawDiffDays % cycleLength) + cycleLength) % cycleLength + 1;

  // Next period date: calculated from the most recent cycle start
  const cyclesPassed = Math.floor(rawDiffDays / cycleLength);
  const currentCycleStartDate = addDays(lastStart, cyclesPassed * cycleLength);
  const nextPeriodDateObj = addDays(currentCycleStartDate, cycleLength);
  
  const daysUntilNextPeriod = Math.max(0, cycleLength - currentCycleDay);

  // Ovulation typically occurs 14 days before the next expected period
  const ovulationDay = Math.max(periodDuration + 2, cycleLength - 14);
  const ovulationDateObj = addDays(currentCycleStartDate, ovulationDay - 1);

  // Fertile window: 5 days before ovulation to 1 day after ovulation
  const fertileStartObj = addDays(ovulationDateObj, -5);
  const fertileEndObj = addDays(ovulationDateObj, 1);

  // Determine current phase
  let currentPhase: CyclePhase = 'follicular';
  if (currentCycleDay <= periodDuration) {
    currentPhase = 'menstrual';
  } else if (currentCycleDay < ovulationDay - 4) {
    currentPhase = 'follicular';
  } else if (currentCycleDay <= ovulationDay + 1) {
    currentPhase = 'ovulation';
  } else {
    currentPhase = 'luteal';
  }

  const cycleProgressPercent = Math.min(100, Math.round((currentCycleDay / cycleLength) * 100));

  return {
    currentCycleDay,
    currentPhase,
    daysUntilNextPeriod,
    nextPeriodDate: formatDateIso(nextPeriodDateObj),
    ovulationDate: formatDateIso(ovulationDateObj),
    fertileWindowStart: formatDateIso(fertileStartObj),
    fertileWindowEnd: formatDateIso(fertileEndObj),
    cycleProgressPercent
  };
}

export interface PredictedCycle {
  startDate: string;
  endDate: string;
  ovulationDate: string;
  fertileStart: string;
  fertileEnd: string;
}

export function predictUpcomingCycles(
  lastPeriodStartIso: string,
  cycleLength: number = 28,
  periodDuration: number = 5,
  count: number = 6
): PredictedCycle[] {
  const startObj = new Date(lastPeriodStartIso + 'T00:00:00');
  const predictions: PredictedCycle[] = [];

  for (let i = 1; i <= count; i++) {
    const cycleStart = addDays(startObj, i * cycleLength);
    const cycleEnd = addDays(cycleStart, periodDuration - 1);
    const ovulationDay = Math.max(periodDuration + 2, cycleLength - 14);
    const ovulation = addDays(cycleStart, ovulationDay - 1);
    const fertileStart = addDays(ovulation, -5);
    const fertileEnd = addDays(ovulation, 1);

    predictions.push({
      startDate: formatDateIso(cycleStart),
      endDate: formatDateIso(cycleEnd),
      ovulationDate: formatDateIso(ovulation),
      fertileStart: formatDateIso(fertileStart),
      fertileEnd: formatDateIso(fertileEnd),
    });
  }

  return predictions;
}

export function getDayStatus(
  dateIso: string,
  records: PeriodRecord[],
  profile: UserProfile
): DayStatusResult {
  const targetDate = new Date(dateIso + 'T00:00:00').getTime();

  // 1. Check if date falls in recorded periods
  for (const rec of records) {
    const start = new Date(rec.startDate + 'T00:00:00').getTime();
    const end = rec.endDate
      ? new Date(rec.endDate + 'T00:00:00').getTime()
      : addDays(new Date(rec.startDate + 'T00:00:00'), (profile.periodDuration || 5) - 1).getTime();

    if (targetDate >= start && targetDate <= end) {
      return {
        date: dateIso,
        isRecordedPeriod: true,
        isPredictedPeriod: false,
        isOvulation: false,
        isFertile: false,
        phase: 'menstrual',
        flow: rec.flow,
        notes: rec.notes,
        recordId: rec.id,
      };
    }
  }

  // 2. Check future predictions
  const predictions = predictUpcomingCycles(
    profile.lastPeriodStart,
    profile.cycleLength,
    profile.periodDuration,
    6
  );

  for (const pred of predictions) {
    const pStart = new Date(pred.startDate + 'T00:00:00').getTime();
    const pEnd = new Date(pred.endDate + 'T00:00:00').getTime();
    const pOvu = new Date(pred.ovulationDate + 'T00:00:00').getTime();
    const pFertStart = new Date(pred.fertileStart + 'T00:00:00').getTime();
    const pFertEnd = new Date(pred.fertileEnd + 'T00:00:00').getTime();

    if (targetDate >= pStart && targetDate <= pEnd) {
      return {
        date: dateIso,
        isRecordedPeriod: false,
        isPredictedPeriod: true,
        isOvulation: false,
        isFertile: false,
        phase: 'menstrual',
      };
    }

    if (targetDate === pOvu) {
      return {
        date: dateIso,
        isRecordedPeriod: false,
        isPredictedPeriod: false,
        isOvulation: true,
        isFertile: true,
        phase: 'ovulation',
      };
    }

    if (targetDate >= pFertStart && targetDate <= pFertEnd) {
      return {
        date: dateIso,
        isRecordedPeriod: false,
        isPredictedPeriod: false,
        isOvulation: false,
        isFertile: true,
        phase: 'ovulation',
      };
    }
  }

  // 3. Fallback phase estimation based on cycle rhythm
  const lastStart = new Date(profile.lastPeriodStart + 'T00:00:00');
  const diffDays = Math.floor((targetDate - lastStart.getTime()) / (1000 * 60 * 60 * 24));
  const cycleDay = ((diffDays % profile.cycleLength) + profile.cycleLength) % profile.cycleLength + 1;
  const ovulationDay = Math.max(profile.periodDuration + 2, profile.cycleLength - 14);

  let phase: CyclePhase = 'follicular';
  if (cycleDay <= profile.periodDuration) {
    phase = 'menstrual';
  } else if (cycleDay < ovulationDay - 4) {
    phase = 'follicular';
  } else if (cycleDay <= ovulationDay + 1) {
    phase = 'ovulation';
  } else {
    phase = 'luteal';
  }

  return {
    date: dateIso,
    isRecordedPeriod: false,
    isPredictedPeriod: false,
    isOvulation: false,
    isFertile: false,
    phase,
  };
}
