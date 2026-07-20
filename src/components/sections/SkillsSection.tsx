import { useMemo } from 'react';
import { Code, Server, Monitor, Database, Wrench } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';
import { useInView } from '../../hooks';
import { cn, getTechColor } from '../../utils/helpers';
import type { Skill } from '../../types';

interface SkillsSectionProps {
  skills: Skill[];
}

const categoryIcons: Record<string, React.ElementType> = {
  Languages: Code,
  Backend: Server,
  Frontend: Monitor,
  Database: Database,
  Tools: Wrench,
};

const categoryColors: Record<string, string> = {
  Languages: 'from-accent-500 to-primary-500',
  Backend: 'from-success-500 to-accent-500',
  Frontend: 'from-primary-500 to-purple-500',
  Database: 'from-warning-500 to-success-500',
  Tools: 'from-pink-500 to-primary-500',
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  const skillGroups = useMemo(() => {
    const groups: Record<string, Skill[]> = {};
    skills.forEach((skill) => {
      if (!groups[skill.category]) {
        groups[skill.category] = [];
      }
      groups[skill.category].push(skill);
    });
    return Object.entries(groups).map(([category, categorySkills]) => ({
      category,
      skills: categorySkills.sort((a, b) => a.order_index - b.order_index),
    }));
  }, [skills]);

  return (
    <Section id="skills" background="gradient">
      <SectionHeader
        title="Skills & Expertise"
        subtitle="Technologies I've mastered and work with daily"
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="space-y-12"
      >
        {skillGroups.map((group, groupIndex) => {
          const Icon = categoryIcons[group.category] || Code;
          const gradient = categoryColors[group.category] || 'from-accent-500 to-primary-500';

          return (
            <div
              key={group.category}
              className={cn(
                'transition-all duration-700',
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: `${groupIndex * 150}ms` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br',
                    gradient
                  )}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">{group.category}</h3>
                <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
              </div>

              {/* Skills Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.skills.map((skill, index) => (
                  <Card
                    key={skill.id}
                    variant="glass"
                    className={cn(
                      'p-4 group hover:border-accent-500/30 transition-all duration-300',
                      skill.is_primary && 'border-accent-500/30 bg-accent-500/5'
                    )}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {/* Skill Color Dot */}
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getTechColor(skill.name) }}
                        />
                        <span className="font-medium text-white group-hover:text-accent-300 transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      {skill.is_primary && (
                        <span className="text-xs text-accent-400 bg-accent-500/10 px-2 py-0.5 rounded-full">
                          Primary
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <ProgressBar
                        value={skill.proficiency}
                        size="sm"
                        className="flex-1"
                        color={getTechColor(skill.name)}
                      />
                      <span className="text-xs text-navy-400 w-8">{skill.proficiency}%</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
