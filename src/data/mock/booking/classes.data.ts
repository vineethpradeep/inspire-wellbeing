export interface MockClass {
  id: string;
  title: string;
  description: string;
  category: string;
  instructorId: string;
  durationMinutes: number;
}

export const mockClasses: MockClass[] = [
  { id: 'movement-flow', title: 'Movement workshop', category: 'Movement', instructorId: 'sample-movement', durationMinutes: 60, description: 'A sample movement session used to demonstrate the timetable.' },
  { id: 'wing-chun', title: 'Wing Chun foundations', category: 'Movement', instructorId: 'sample-movement', durationMinutes: 60, description: 'A sample Wing Chun session used to demonstrate the timetable.' },
  { id: 'sound-journey', title: 'Sound healing session', category: 'Sound', instructorId: 'sample-sound', durationMinutes: 75, description: 'A sample sound session used to demonstrate the timetable.' },
  { id: 'inspire-workshop', title: 'Inspire Wellbeing workshop', category: 'Workshop', instructorId: 'sample-sound', durationMinutes: 120, description: 'A sample combined movement and sound workshop used to demonstrate the timetable.' },
];
