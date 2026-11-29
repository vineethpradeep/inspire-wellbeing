export interface MockScheduleSlot {
  id: string;
  classId: string;
  /** 0 = Monday */
  weekday: number;
  /** Wall-clock time in Europe/London */
  time: string;
}

export const mockSchedule: MockScheduleSlot[] = [
  { id: 'mon-am', classId: 'movement-flow', weekday: 0, time: '09:30' },
  { id: 'tue-pm', classId: 'sound-journey', weekday: 1, time: '12:30' },
  { id: 'wed-am', classId: 'wing-chun', weekday: 2, time: '10:00' },
  { id: 'thu-pm', classId: 'movement-flow', weekday: 3, time: '15:00' },
  { id: 'fri-am', classId: 'inspire-workshop', weekday: 4, time: '10:00' },
  { id: 'fri-pm', classId: 'sound-journey', weekday: 4, time: '15:30' },
];
