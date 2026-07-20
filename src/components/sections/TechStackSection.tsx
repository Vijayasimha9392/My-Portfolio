import { useMemo } from 'react';
import { Section, SectionHeader } from '../ui/Section';
import { useInView } from '../../hooks';
import { cn } from '../../utils/helpers';
import type { Skill } from '../../types';

interface TechStackSectionProps {
  skills: Skill[];
}

const techData = [
  { name: 'Java', color: '#f89820' },
  { name: 'Spring Boot', color: '#6db33f' },
  { name: 'React', color: '#61dafb' },
  { name: 'JavaScript', color: '#f7df1e' },
  { name: 'MySQL', color: '#00758f' },
  { name: 'Git', color: '#f05032' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'Postman', color: '#ff6c37' },
  { name: 'Bootstrap', color: '#7952b3' },
  { name: 'HTML5', color: '#e34f26' },
  { name: 'CSS3', color: '#264de4' },
  { name: 'Tailwind', color: '#38bdf8' },
  { name: 'Maven', color: '#c71a36' },
  { name: 'IntelliJ', color: '#000000' },
  { name: 'VS Code', color: '#007acc' },
];

export function TechStackSection({ skills }: TechStackSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  // Merge skills with predefined tech data
  const displayTechs = useMemo(() => {
    const skillNames = skills.map(s => s.name.toLowerCase());
    return techData.filter(tech =>
      skillNames.includes(tech.name.toLowerCase()) ||
      skills.some(s => s.category === 'Tools' || s.category === 'Languages')
    );
  }, [skills]);

  return (
    <Section id="tech-stack" background="mesh">
      <SectionHeader
        title="Technology Stack"
        subtitle="Tools and technologies I use to build amazing products"
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="relative min-h-[400px] flex items-center justify-center"
      >
        {/* Floating Tech Icons */}
        <div className="relative w-full max-w-4xl mx-auto aspect-square">
          {/* Central Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-radial rounded-full" />

          {/* Tech Items - Circle Layout */}
          <div className="absolute inset-0 flex flex-wrap justify-center items-center gap-4">
            {displayTechs.map((tech, index) => {
              const angle = (index / displayTechs.length) * Math.PI * 2;
              const radius = 150 + Math.random() * 50;
              const x = 50 + Math.cos(angle) * (radius / 400) * 50;
              const y = 50 + Math.sin(angle) * (radius / 400) * 50;

              return (
                <div
                  key={tech.name}
                  className={cn(
                    'absolute transition-all duration-1000 hover:z-20',
                    isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  )}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                    transitionDelay: `${index * 80}ms`,
                  }}
                >
                  <div
                    className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center backdrop-blur-md border cursor-pointer group hover:scale-110 transition-transform duration-300"
                    style={{
                      backgroundColor: `${tech.color}15`,
                      borderColor: `${tech.color}40`,
                      boxShadow: `0 0 30px ${tech.color}20`,
                    }}
                  >
                    <span
                      className="text-xs md:text-sm font-bold text-center leading-tight group-hover:scale-110 transition-transform"
                      style={{ color: tech.color }}
                    >
                      {tech.name}
                    </span>
                  </div>

                  {/* Floating Animation */}
                  <style>{`
                    @keyframes tech-float-${index} {
                      0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
                      50% { transform: translate(-50%, -50%) translateY(-10px); }
                    }
                  `}</style>
                </div>
              );
            })}

            {/* Center Logo */}
            <div
              className={cn(
                'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-1000',
                isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              )}
            >
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center shadow-glow animate-pulse-glow">
                <span className="text-3xl md:text-4xl">{"</>"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
