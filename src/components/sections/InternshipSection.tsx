import { Award, Calendar, MapPin, ExternalLink, Download, ImageIcon } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { TechBadge } from '../ui/TechBadge';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useInView } from '../../hooks';
import { cn, formatDateRange } from '../../utils/helpers';
import type { Internship } from '../../types';

interface InternshipSectionProps {
  internships: Internship[];
}

export function InternshipSection({ internships }: InternshipSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  if (internships.length === 0) return null;

  return (
    <Section id="internship" background="mesh">
      <SectionHeader
        title="Internship Experience"
        subtitle="Where my professional journey began"
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="space-y-8"
      >
        {internships.map((intern, index) => (
          <Card
            key={intern.id}
            variant="glow"
            className={cn(
              'overflow-hidden transition-all duration-700',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
            style={{ transitionDelay: `${index * 200}ms` }}
          >
            {/* Header Badge */}
            <div className="bg-gradient-to-r from-accent-500/20 via-primary-500/10 to-accent-500/20 px-6 py-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-accent-400" />
                <span className="text-sm text-accent-400 font-medium">
                  Internship Certificate Available
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left - Details */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center flex-shrink-0">
                      <Award className="w-7 h-7 text-white" />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {intern.role}
                      </h3>
                      <p className="text-accent-400 font-medium">{intern.company_name}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-navy-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDateRange(intern.start_date, intern.end_date)}
                        </span>
                        {intern.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {intern.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {intern.description && (
                    <p className="text-navy-300 mb-6">{intern.description}</p>
                  )}

                  {/* Skills Learned */}
                  {intern.skills_learned.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-navy-200 mb-3">
                        Skills Learned
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {intern.skills_learned.map((skill) => (
                          <Badge key={skill} variant="success" size="sm">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Technologies */}
                  {intern.technologies.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-navy-200 mb-3">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {intern.technologies.map((tech) => (
                          <TechBadge key={tech} tech={tech} showDot />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right - Certificate */}
                {intern.certificate_url && (
                  <div className="lg:w-80">
                    <div className="rounded-xl bg-white/5 border border-white/10 p-4 h-full">
                      {/* Certificate Preview */}
                      <div className="aspect-[4/3] rounded-lg bg-navy-800/50 mb-4 overflow-hidden relative group">
                        {intern.certificate_preview_url ? (
                          <img
                            src={intern.certificate_preview_url}
                            alt="Certificate"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon className="w-12 h-12 text-navy-600" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => window.open(intern.certificate_url, '_blank')}
                            leftIcon={<ExternalLink className="w-4 h-4" />}
                          >
                            View Certificate
                          </Button>
                        </div>
                      </div>

                      {/* Certificate Info */}
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-navy-400">Credential ID</span>
                          <span className="text-white font-mono">
                            {intern.credential_id || 'N/A'}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 mt-4">
                        <Button
                          variant="primary"
                          size="sm"
                          className="flex-1"
                          onClick={() => window.open(intern.certificate_url, '_blank')}
                          leftIcon={<ExternalLink className="w-4 h-4" />}
                        >
                          View
                        </Button>
                        {intern.certificate_url && (
                          <Button
                            variant="secondary"
                            size="sm"
                            className="flex-1"
                            onClick={() => {
                              const link = document.createElement('a');
                              link.href = intern.certificate_url!;
                              link.download = 'certificate.pdf';
                              link.click();
                            }}
                            leftIcon={<Download className="w-4 h-4" />}
                          >
                            Download
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
