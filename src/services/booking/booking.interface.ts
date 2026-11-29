import type {
  BookingCapabilities,
  BookingMode,
  BookingSession,
  Instructor,
  MembershipPlan,
  SessionQuery,
  WidgetConfig,
} from '@/types/booking.types';

/** Every booking mode implements this. UI components never know which one is active. */
export interface BookingProvider {
  readonly mode: BookingMode;
  /** true means the information shown is sample data. */
  readonly isDemo: boolean;
  readonly capabilities: BookingCapabilities;
  /** Direct link to the official TeamUp Customer Site, when configured. */
  readonly customerSiteUrl: string | null;
  getWidget(): WidgetConfig | null;
  getSessions(query: SessionQuery): Promise<BookingSession[]>;
  getSession(id: string): Promise<BookingSession | null>;
  getInstructors(): Promise<Instructor[]>;
  getMemberships(): Promise<MembershipPlan[]>;
}
