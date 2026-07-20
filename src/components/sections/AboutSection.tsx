import { CheckCircle, Code, Briefcase, GraduationCap, Cpu, FolderGit2, Rocket } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { useAnimatedCounter, useInView } from '../../hooks';
import { cn } from '../../utils/helpers';

const highlights = [
  { text: '1 year experience as a Full Stack Developer (Including Internships)', icon: Briefcase },
  { text: 'B.Tech Computer Science', icon: GraduationCap },
  { text: 'Java & Spring Boot Expertise', icon: Code },
  { text: 'React.js & MySQL Experience', icon: Cpu },
  { text: 'REST API Development', icon: FolderGit2 },
];

interface AboutSectionProps {
  summary: string;
  yearsExperience: number;
  projectsCount: number;
  technologiesCount: number;
  githubReposCount?: number;
}

export function AboutSection({
  summary,
  yearsExperience,
  projectsCount,
  technologiesCount,
  githubReposCount = 0,
}: AboutSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);
  const [expRef, experienceCount] = useAnimatedCounter(yearsExperience || 8, 2000);
  const [projectsRef, projectCount] = useAnimatedCounter(projectsCount || 4, 2000);
  const [techRef, techCount] = useAnimatedCounter(technologiesCount || 15, 2000);
  const [reposRef, reposCount] = useAnimatedCounter(githubReposCount || 4, 2000);

  const stats = [
    { label: 'Months Experience', value: experienceCount, suffix: '', ref: expRef, icon: Briefcase, color: 'accent' },
    { label: 'Projects Built', value: projectCount, suffix: '+', ref: projectsRef, icon: FolderGit2, color: 'primary' },
    { label: 'Technologies', value: techCount, suffix: '+', ref: techRef, icon: Cpu, color: 'success' },
    { label: 'GitHub Repos', value: reposCount, suffix: '+', ref: reposRef, icon: Code, color: 'warning' },
  ];

  return (
    <Section id="about" background="gradient">
      <SectionHeader
        title="About Me"
        subtitle="Passionate about building robust applications and continuously learning new technologies"
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="grid lg:grid-cols-2 gap-12 items-start"
      >
        {/* Left Column - Summary & Highlights */}
        <div className={cn(
          'space-y-8 transition-all duration-700',
          isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
        )}>
          {/* Professional Summary */}
          <Card variant="glass" className="p-8" hover={false}>
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-500" />
              Professional Summary
            </h3>
            <p className="text-navy-300 leading-relaxed text-lg">
              {summary}
            </p>
          </Card>

          {/* Highlights */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((highlight, index) => (
              <div
                key={highlight.text}
                className={cn(
                  'flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 transition-all duration-500',
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <highlight.icon className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
                <span className="text-navy-200 text-sm">{highlight.text}</span>
              </div>
            ))}
          </div>

          {/* Goal Card */}
          <Card variant="glow" className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white">Current Goal</h4>
            </div>
            <p className="text-navy-300">
              Looking for Software Engineer, Java Full Stack, Backend, and Frontend Developer opportunities where I can contribute to building scalable enterprise applications using Java, Spring Boot, React, JavaScript, and MySQL.
            </p>
          </Card>
        </div>

        {/* Right Column - Stats */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className={cn(
            'space-y-6 transition-all duration-700 delay-200',
            isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          )}
        >
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <Card
                key={stat.label}
                ref={stat.ref as React.RefObject<HTMLDivElement>}
                variant="gradient"
                className={cn(
                  'p-6 text-center group hover:border-accent-500/30',
                  'transition-all duration-500'
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={cn(
                  'w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center',
                  stat.color === 'accent' && 'bg-accent-500/20',
                  stat.color === 'primary' && 'bg-primary-500/20',
                  stat.color === 'success' && 'bg-success-500/20',
                  stat.color === 'warning' && 'bg-warning-500/20'
                )}>
                  <stat.icon className={cn(
                    'w-6 h-6',
                    stat.color === 'accent' && 'text-accent-400',
                    stat.color === 'primary' && 'text-primary-400',
                    stat.color === 'success' && 'text-success-400',
                    stat.color === 'warning' && 'text-warning-400'
                  )} />
                </div>
                <div className="text-3xl font-bold gradient-text mb-1">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm text-navy-400">{stat.label}</div>
              </Card>
            ))}
          </div>

          {/* Status Card */}
          <Card variant="glass" className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-white">Availability Status</h4>
              <span className="relative flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-success-500" />
                </span>
                <span className="text-sm text-success-400">Available</span>
              </span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-navy-300">
                <CheckCircle className="w-4 h-4 text-success-400" />
                <span>Open to Full-Time opportunities</span>
              </div>
              <div className="flex items-center gap-2 text-navy-300">
                <CheckCircle className="w-4 h-4 text-success-400" />
                <span>Hyderabad, Bangalore, Pune, Chennai</span>
              </div>
              <div className="flex items-center gap-2 text-navy-300">
                <CheckCircle className="w-4 h-4 text-success-400" />
                <span>Full-Time | Hybrid | Remote</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
