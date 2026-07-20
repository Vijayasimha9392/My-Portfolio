import { FileText, Download, ExternalLink, Maximize2, Printer } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useInView } from '../../hooks';
import { cn } from '../../utils/helpers';

interface ResumeSectionProps {
  resumeUrl?: string;
  previewUrl?: string;
  lastUpdated?: string;
}

export function ResumeSection({ resumeUrl, previewUrl, lastUpdated }: ResumeSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  return (
    <Section id="resume" background="default">
      <SectionHeader
        title="Resume"
        subtitle="Download or view my professional resume"
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className={cn(
          'transition-all duration-700',
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}
      >
        <Card variant="glass" className="max-w-2xl mx-auto">
          {/* Preview */}
          <div className="bg-gradient-to-br from-navy-800 to-navy-900 aspect-[210/297] md:aspect-[11/8.5] relative overflow-hidden">
            {resumeUrl ? (
              <img
                src={resumeUrl}
                alt="Resume Preview"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-navy-500">
                <FileText className="w-20 h-20 mb-4" />
                <p>Resume preview will be available here</p>
              </div>
            )}

            {/* Overlay on mobile */}
            <div className="absolute inset-0 md:hidden bg-navy-900/50 flex items-center justify-center">
              <Button
                variant="primary"
                onClick={() => resumeUrl && window.open(resumeUrl, '_blank')}
                leftIcon={<ExternalLink className="w-4 h-4" />}
              >
                View Resume
              </Button>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="p-4 border-t border-white/5 bg-navy-800/50">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-navy-400 text-sm">
                <FileText className="w-4 h-4" />
                <span>Last updated: {lastUpdated || 'July 2026'}</span>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    if (resumeUrl) {
                      const link = document.createElement('a');
                      link.href = resumeUrl;
                      link.download = 'Vijayasimha_Tammineni_Resume.pdf';
                      link.click();
                    }
                  }}
                  leftIcon={<Download className="w-4 h-4" />}
                >
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
}
