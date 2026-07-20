import { BookOpen, Target, Rocket } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';
import { Badge } from '../ui/Badge';
import { useInView } from '../../hooks';
import { cn } from '../../utils/helpers';
import type { LearningGoal } from '../../types';

interface LearningSectionProps {
  goals: LearningGoal[];
}

const iconMap: Record<string, React.ElementType> = {
  boxes: Rocket,
  rocket: Rocket,
  target: Target,
  'book-open': BookOpen,
  default: BookOpen,
};

export function LearningSection({ goals }: LearningSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  return (
    <Section id="learning" background="mesh">
      <SectionHeader
        title="What I'm Learning"
        subtitle="Continuously expanding my skill set"
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {goals.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-10 h-10 text-navy-500" />
            </div>
            <p className="text-navy-400">Learning goals will be added soon.</p>
          </div>
        ) : (
          goals.map((goal, index) => {
            const Icon = iconMap[goal.icon] || iconMap.default;

            return (
              <Card
                key={goal.id}
                variant="glass"
                className={cn(
                  'p-6 group transition-all duration-700',
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
                  goal.is_current && 'border-accent-500/30 bg-accent-500/5'
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500/20 to-primary-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-accent-400" />
                  </div>
                  {goal.is_current && (
                    <Badge variant="primary" size="sm">
                      Current
                    </Badge>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-300 transition-colors">
                  {goal.title}
                </h3>

                {goal.description && (
                  <p className="text-sm text-navy-300 mb-4">
                    {goal.description}
                  </p>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-navy-400">Progress</span>
                    <span className="text-accent-400 font-medium">{goal.progress}%</span>
                  </div>
                  <ProgressBar value={goal.progress} size="sm" />
                </div>
              </Card>
            );
          })
        )}
      </div>
    </Section>
  );
}
