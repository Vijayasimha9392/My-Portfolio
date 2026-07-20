import { Server, Layers, Plug, Database, Monitor, ArrowRight } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { useInView } from '../../hooks';
import { cn } from '../../utils/helpers';
import type { Service } from '../../types';

interface ServicesSectionProps {
  services: Service[];
}

const iconMap: Record<string, React.ElementType> = {
  server: Server,
  layers: Layers,
  plug: Plug,
  database: Database,
  layout: Monitor,
  default: Layers,
};

export function ServicesSection({ services }: ServicesSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  return (
    <Section id="services" background="gradient">
      <SectionHeader
        title="Services"
        subtitle="Professional expertise I bring to every project"
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((service, index) => {
          const Icon = iconMap[service.icon] || iconMap.default;

          return (
            <Card
              key={service.id}
              variant="glass"
              className={cn(
                'p-6 group cursor-pointer transition-all duration-700 hover:border-accent-500/30',
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center mb-5 group-hover:shadow-glow transition-shadow">
                <Icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-accent-300 transition-colors">
                {service.title}
              </h3>

              {service.description && (
                <p className="text-navy-300 text-sm mb-4">
                  {service.description}
                </p>
              )}

              {/* Features */}
              {service.features.length > 0 && (
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-navy-400"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
