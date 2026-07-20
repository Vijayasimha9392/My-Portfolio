import { Award, Calendar, ExternalLink, Download, Shield } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useInView } from '../../hooks';
import { cn, formatDate } from '../../utils/helpers';
import type { Certificate } from '../../types';

interface CertificatesSectionProps {
  certificates: Certificate[];
}

export function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  return (
    <Section id="certificates" background="gradient">
      <SectionHeader
        title="Certifications"
        subtitle="Professional credentials and achievements"
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {certificates.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Award className="w-10 h-10 text-navy-500" />
            </div>
            <p className="text-navy-400">Certificates will be added soon.</p>
          </div>
        ) : (
          certificates.map((cert, index) => (
            <Card
              key={cert.id}
              variant="glass"
              className={cn(
                'overflow-hidden group transition-all duration-700',
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Certificate Preview */}
              <div className="relative h-40 bg-gradient-to-br from-accent-500/10 via-navy-800 to-primary-500/10 overflow-hidden">
                {cert.preview_url ? (
                  <img
                    src={cert.preview_url}
                    alt={cert.title}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center">
                      <Award className="w-8 h-8 text-accent-400" />
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />

                {/* Badge */}
                {cert.badge_url && (
                  <img
                    src={cert.badge_url}
                    alt={cert.organization}
                    className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-white/10"
                  />
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-accent-300 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-accent-400">{cert.organization}</p>
                  </div>
                  {cert.credential_id && (
                    <div className="flex items-center gap-1">
                      <Shield className="w-4 h-4 text-success-400" />
                    </div>
                  )}
                </div>

                {cert.description && (
                  <p className="text-sm text-navy-300 mb-4 line-clamp-2">
                    {cert.description}
                  </p>
                )}

                {/* Dates */}
                <div className="flex items-center gap-4 mb-4 text-xs text-navy-400">
                  {cert.issue_date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Issued {formatDate(cert.issue_date)}
                    </span>
                  )}
                  {cert.credential_id && (
                    <span className="flex items-center gap-1 font-mono">
                      ID: {cert.credential_id}
                    </span>
                  )}
                </div>

                {/* Skills */}
                {cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {cert.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="default" size="sm">
                        {skill}
                      </Badge>
                    ))}
                    {cert.skills.length > 3 && (
                      <span className="text-xs text-navy-400">
                        +{cert.skills.length - 3}
                      </span>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  {cert.certificate_url && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                      onClick={() => window.open(cert.certificate_url, '_blank')}
                      leftIcon={<Download className="w-3.5 h-3.5" />}
                    >
                      Download
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </Section>
  );
}
