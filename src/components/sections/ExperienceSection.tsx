import { Building2, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { TechBadge } from '../ui/TechBadge';
import { Badge } from '../ui/Badge';
import { useInView } from '../../hooks';
import { cn, formatDateRange, calculateDuration } from '../../utils/helpers';
import type { Experience } from '../../types';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  return (
    <Section id="experience" background="default">
      <SectionHeader
        title="Professional Experience"
        subtitle="Building impactful solutions with modern technologies"
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="space-y-8" 
      >
        {experiences.map((exp, index) => (
          <Card
            key={exp.id}
            variant="glass"
            className={cn(
              'overflow-visible transition-all duration-700',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
            style={{ transitionDelay: `${index * 200}ms` }}
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex items-start gap-4">
                  {/* Company Logo */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center flex-shrink-0">
                    {exp.company_logo_url ? (
                      <img
                        src={exp.company_logo_url}
                        alt={exp.company_name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    ) : (
                      <Building2 className="w-7 h-7 text-white" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xl font-semibold text-white">
                        {exp.role}
                      </h3>
                      {exp.is_current && (
                        <Badge variant="success" size="sm">
                          Current
                        </Badge>
                      )}
                    </div>
                    <p className="text-accent-400 font-medium">{exp.company_name}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-navy-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDateRange(exp.start_date, exp.end_date, exp.is_current)}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-navy-500" />
                        {calculateDuration(exp.start_date, exp.end_date)}
                      </span>
                      {exp.location && (
                        <span className="flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-navy-500" />
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-2 md:mt-0">
                  <Badge variant="default" size="md">
                    {exp.employment_type}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Description */}
              {exp.description && (
                <p className="text-navy-300">{exp.description}</p>
              )}

              {/* Project */}
              {exp.project_name && (
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <ChevronRight className="w-4 h-4 text-accent-400" />
                    <h4 className="text-sm font-semibold text-white">
                      Key Project: {exp.project_name}
                    </h4>
                  </div>
                  {exp.project_description && (
                    <p className="text-sm text-navy-400 ml-6">
                      {exp.project_description}
                    </p>
                  )}
                </div>
              )}

              {/* Responsibilities */}
              {exp.responsibilities.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-navy-200 mb-3">
                    Key Responsibilities
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-navy-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2 flex-shrink-0" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              {exp.technologies.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-navy-200 mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <TechBadge key={tech} tech={tech} showDot />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
