import type { Metadata } from 'next';
import { CallToAction } from '@/components/business/CallToAction';
import { TestimonialsSection } from '@/components/business/TestimonialsSection';
import { sessionMedia } from '@/components/booking/session-media';
import { Marquee } from '@/components/motion/Marquee';
import { CommunitySection } from '@/features/home/CommunitySection';
import { CorporateSection } from '@/features/home/CorporateSection';
import { FutureSection } from '@/features/home/FutureSection';
import { HeroSection, type HeroSessionCard } from '@/features/home/HeroSection';
import { IntroSection } from '@/features/home/IntroSection';
import { MediaBand } from '@/features/home/MediaBand';
import { PracticesSection } from '@/features/home/PracticesSection';
import { ProcessSection } from '@/features/home/ProcessSection';
import { ScheduleSection } from '@/features/home/ScheduleSection';
import { ServicesSection } from '@/features/home/ServicesSection';
import styles from '@/features/home/Home.module.css';
import { ROUTES } from '@/constants/routes';
import { queryBooking } from '@/services/booking/booking.queries';
import { content } from '@/services/content/content.service';
import { addDays, dateKey, durationMinutes, formatDay, formatTime } from '@/utils/date';
import { buildMetadata } from '@/utils/seo';

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('home'), {
    absoluteTitle: 'Inspire Wellbeing | Movement and sound-based wellbeing workshops',
  });
}

const UPCOMING_LIMIT = 3;

export default async function HomePage() {
  const [home, services, testimonials, about] = await Promise.all([
    content.getHome(),
    content.getServices(),
    content.getTestimonials(),
    content.getAbout(),
  ]);
  const today = dateKey(new Date());
  const upcoming = await queryBooking(async (provider) => {
    const sessions = await provider.getSessions({ from: today, to: addDays(today, 14) });
    const now = new Date().toISOString();
    return sessions
      .filter((session) => session.startsAt > now && session.availability.status !== 'cancelled')
      .slice(0, UPCOMING_LIMIT);
  });

  const next = upcoming.ok ? upcoming.data[0] : undefined;
  const heroSession: HeroSessionCard | null =
    upcoming.ok && next
      ? {
          href: ROUTES.session(next.id),
          day: formatDay(next.startsAt),
          title: next.title,
          time: formatTime(next.startsAt),
          duration: `${durationMinutes(next.startsAt, next.endsAt)} minutes`,
          venue: next.venue ?? 'Venue to be confirmed',
          demo: upcoming.demo,
          media: sessionMedia(next).main,
        }
      : null;

  return (
    <>
      <HeroSection hero={home.hero} session={heroSession} />
      {/* Slides over the pinned hero. */}
      <div className={styles.overHero}>
        <PracticesSection copy={home.practicesCopy} practices={home.practices} />
        <MediaBand media={home.band} link={{ label: 'Explore workshops', href: ROUTES.workshops }} />
        <ServicesSection copy={home.servicesOverview} services={services}>
          <IntroSection intro={home.introduction} />
        </ServicesSection>
        <FutureSection content={home.futureGenerations} source={about.act.source} />
        <ProcessSection copy={home.processCopy} steps={home.processSteps} />
        <Marquee label={home.marquee.label}>
          {home.marquee.items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </Marquee>
        <CorporateSection content={home.corporate} />
        <ScheduleSection copy={home.scheduleCopy} result={upcoming} />
        <CommunitySection copy={home.community} items={home.communityItems} />
        <TestimonialsSection copy={home.testimonialsCopy} items={testimonials} empty={home.testimonialsEmptyState} />
        <CallToAction cta={home.membershipCta} />
      </div>
    </>
  );
}
