import { ExternalLink, Github, ChevronRight, Layers, Database, Monitor } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { TechBadge } from '../ui/TechBadge';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useInView } from '../../hooks';
import { cn } from '../../utils/helpers';
import type { Project } from '../../types';

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  const featuredProjects = projects.filter(p => p.is_featured);
  const otherProjects = projects.filter(p => !p.is_featured);

  return (
    <Section id="projects" background="default">
      <SectionHeader
        title="Featured Projects"
        subtitle="Real-world applications built with passion and precision"
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="space-y-12"
      >
        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <Card
              key={project.id}
              variant="glass"
              className={cn(
                'overflow-hidden group transition-all duration-700',
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Cover Image */}
              {project.cover_image_url ? (
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-primary-500/20" />
                  <img
                    src={project.cover_image_url}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Badge variant="primary" size="sm">
                      Featured
                    </Badge>
                  </div>
                </div>
              ) : (
                <div className="relative h-48 bg-gradient-to-br from-accent-500/20 via-navy-800 to-primary-500/20 flex items-center justify-center">
                  <div className="text-6xl opacity-20">{"</>"}</div>
                  <div className="absolute bottom-4 left-4">
                    <Badge variant="primary" size="sm">
                      Featured
                    </Badge>
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent-300 transition-colors">
                    {project.title}
                  </h3>
                  {project.tagline && (
                    <p className="text-sm text-accent-400 mb-2">{project.tagline}</p>
                  )}
                  <p className="text-navy-300 text-sm line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Metrics */}
                {/* <div className="flex flex-wrap gap-4">
                  {project.api_count && project.api_count > 0 && (
                    <div className="flex items-center gap-1.5 text-sm text-navy-400">
                      <Layers className="w-4 h-4 text-accent-400" />
                      <span>{project.api_count} APIs</span>
                    </div>
                  )}
                  {project.database_tables_count && project.database_tables_count > 0 && (
                    <div className="flex items-center gap-1.5 text-sm text-navy-400">
                      <Database className="w-4 h-4 text-primary-400" />
                      <span>{project.database_tables_count} Tables</span>
                    </div>
                  )}
                  {project.screens_count && project.screens_count > 0 && (
                    <div className="flex items-center gap-1.5 text-sm text-navy-400">
                      <Monitor className="w-4 h-4 text-success-400" />
                      <span>{project.screens_count} Screens</span>
                    </div>
                  )}
                </div> */}

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <TechBadge key={tech} tech={tech} size="sm" showDot />
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="text-xs text-navy-400 px-2 py-1">
                      +{project.technologies.length - 6} more
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  {/* {project.github_url && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => window.open(project.github_url!, '_blank')}
                      leftIcon={<Github className="w-4 h-4" />}
                    >
                      Code
                    </Button>
                  )} */}
                  {/* {project.live_demo_url && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => window.open(project.live_demo_url!, '_blank')}
                      leftIcon={<ExternalLink className="w-4 h-4" />}
                    >
                      Live Demo
                    </Button>
                  )} */}
                  {/* <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const element = document.getElementById('case-study');
                      if (element) {
                        window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
                      }
                    }}
                    rightIcon={<ChevronRight className="w-4 h-4" />}
                  >
                    Case Study
                  </Button> */}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-accent-500 rounded-full" />
              More Projects
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherProjects.map((project, index) => (
                <Card
                  key={project.id}
                  variant="default"
                  className={cn(
                    'p-5 group transition-all duration-700',
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  )}
                  style={{ transitionDelay: `${(index + featuredProjects.length) * 100}ms` }}
                >
                  <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-300 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-sm text-navy-300 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <TechBadge key={tech} tech={tech} size="sm" />
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-navy-400 hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    )}
                    {project.live_demo_url && (
                      <a
                        href={project.live_demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-navy-400 hover:text-accent-400 flex items-center gap-1 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Demo
                      </a>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
