import { useInView } from '../../hooks';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/helpers';
import type { TimelineEvent } from '../../types';

interface TimelineSectionProps {
  events: TimelineEvent[];
}

const eventTypeStyles: Record<string, { color: string; bgColor: string }> = {
  education: { color: 'text-primary-400', bgColor: 'bg-primary-500/20' },
  job: { color: 'text-success-400', bgColor: 'bg-success-500/20' },
  internship: { color: 'text-accent-400', bgColor: 'bg-accent-500/20' },
  project: { color: 'text-warning-400', bgColor: 'bg-warning-500/20' },
  skill: { color: 'text-purple-400', bgColor: 'bg-purple-500/20' },
  milestone: { color: 'text-pink-400', bgColor: 'bg-pink-500/20' },
};

export function TimelineSection({ events }: TimelineSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  return (
    <Section id="timeline" background="mesh">
      <SectionHeader
        title="Career Journey"
        subtitle="From student to professional Full Stack Developer, exploring the world of software development and technology."
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="relative max-w-4xl mx-auto"
      >
        {/* Timeline Line */}
        <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-accent-500 via-primary-500 to-accent-500/20 md:block hidden" />

        {/* Timeline Events */}
        <div className="space-y-12">
          {events.map((event, index) => {
            const isLeft = index % 2 === 0;
            const styles = eventTypeStyles[event.event_type] || eventTypeStyles.milestone;

            return (
              <div
                key={event.id}
                className={cn(
                  'relative flex items-center transition-all duration-700',
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
                  'md:justify-start justify-center'
                )}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Content Card */}
                <div
                  className={cn(
                    'w-full md:w-[calc(50%-2rem)] transition-transform duration-500 hover:translate-y-[-4px]',
                    isLeft ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  )}
                >
                  <Card
                    variant="glass"
                    className={cn(
                      'p-7 relative overflow-hidden group',
                      event.is_achievement && 'border-accent-500/30'
                    )}
                  >
                    {/* Achievement Badge */}
                    {event.is_achievement && (
                      <div className="absolute top-0 right-0 bg-accent-500 text-white text-xs px-3 py-1 rounded-bl-lg">
                        Achievement
                      </div>
                    )}

                    {/* Year */}
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center p-7',
                          styles.bgColor
                        )}
                      >
                        <span className={cn('text-xl font-bold', styles.color)}>
                          {event.year}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {event.title}
                        </h3>
                        {event.company && (
                          <p className="text-sm text-navy-400">{event.company}</p>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    {event.description && (
                      <p className="text-navy-300 text-sm mb-4">{event.description}</p>
                    )}

                    {/* Role Badge */}
                    {event.role && (
                      <Badge variant="primary" size="sm">
                        {event.role}
                      </Badge>
                    )}

                    {/* Hover Arrow for Desktop */}
                    <div
                      className={cn(
                        'absolute top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-navy-800 border-white/10 transition-colors group-hover:border-accent-500/30 hidden md:block',
                        isLeft
                          ? 'right-[-8px] border-l-0 border-b-0 border-r border-t'
                          : 'left-[-8px] border-r-0 border-t-0 border-l border-b'
                      )}
                    />
                  </Card>
                </div>

                {/* Center Dot (Desktop) */}
                <div
                  className={cn(
                    'absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center'
                  )}
                >
                  <div
                    className={cn(
                      'w-4 h-4 rounded-full border-4 border-navy-900 z-10 transition-colors',
                      event.is_achievement ? 'bg-accent-500' : 'bg-primary-500'
                    )}
                  />
                </div>
              </div>
            );
          })}

          {/* Future Goal */}
          <div
            className={cn(
              'text-center transition-all duration-700 delay-300',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-accent-500/20 to-primary-500/20 border border-accent-500/30">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🚀</span>
                <span className="text-lg text-white font-semibold">
                  Future Goal: Senior Software Engineer
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
