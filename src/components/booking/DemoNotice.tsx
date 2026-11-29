import { Notice } from '@/components/common/Notice';

export function DemoNotice() {
  return (
    <Notice title="Demonstration timetable" icon="calendar">
      <p>
        These sessions, facilitators, venues and spaces are sample data. They are not real availability, and nothing can be
        booked or paid for here.
      </p>
    </Notice>
  );
}
