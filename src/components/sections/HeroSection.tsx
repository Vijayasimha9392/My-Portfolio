import { useEffect, useState } from 'react';
import { Download, Mail, Github, Linkedin, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { useTypingEffect } from '../../hooks';
import { cn } from '../../utils/helpers';

const roles = [
  'Java Full Stack Developer',
  'Front End Developer',
  'Backend End Developer',
  'Software Engineer',
];

interface HeroSectionProps {
  fullName: string;
  tagline: string;
  email: string;
  githubUrl?: string;
  linkedinUrl?: string;
  resumeUrl?: string;
  profileImage?: string;
}

export function HeroSection({
  fullName,
  tagline,
  email,
  githubUrl,
  linkedinUrl,
  resumeUrl,
  profileImage,
}: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const typingText = useTypingEffect(roles, 80, 50, 2000);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial opacity-30" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />

        {/* Noise Overlay */}
        <div className="absolute inset-0 noise-overlay" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Profile Image */}
          {profileImage && (
            <div
              className={cn(
                'mx-auto mb-8 transition-all duration-1000',
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              )}
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-500 to-primary-500 blur-lg opacity-50 animate-pulse-glow" />
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-br from-accent-500 via-primary-500 to-accent-500">
                  <img
                    src={profileImage}
                    alt={fullName}
                    className="w-full h-full rounded-full object-cover bg-navy-800"
                  />
                </div>
                {/* Online Indicator */}
                <div className="absolute bottom-2 right-2 w-4 h-4 bg-success-500 rounded-full border-2 border-navy-900 animate-pulse" />
              </div>
            </div>
          )}

          {/* Name */}
          <h1
            className={cn(
              'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-poppins mb-6 transition-all duration-1000 delay-100',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <span className="text-white">Hello, I'm </span>
            <span className="gradient-text">{fullName}</span>
          </h1>

          {/* Typing Effect */}
          <div
            className={cn(
              'h-12 md:h-14 mb-6 transition-all duration-1000 delay-200',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <span className="text-2xl md:text-3xl lg:text-4xl text-accent-400 font-medium">
              {typingText}
              <span className="animate-pulse text-accent-400">|</span>
            </span>
          </div>

          {/* Tagline */}
          <p
            className={cn(
              'text-lg md:text-xl text-navy-300 max-w-2xl mx-auto mb-10 transition-all duration-1000 delay-300',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            {tagline}
          </p>

          {/* CTA Buttons */}
          <div
            className={cn(
              'flex flex-wrap items-center justify-center gap-4 mb-12 transition-all duration-1000 delay-400',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <Button
              variant="primary"
              size="lg"
              onClick={scrollToContact}
              leftIcon={<Mail className="w-5 h-5" />}
            >
              Hire Me
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={scrollToProjects}
              leftIcon={<span className="text-accent-400">View</span>}
            >
              Projects
            </Button>
            {resumeUrl && (
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open(resumeUrl, '_blank')}
                leftIcon={<Download className="w-5 h-5" />}
              >
                Resume
              </Button>
            )}
          </div>

          {/* Social Links */}
          <div
            className={cn(
              'flex items-center justify-center gap-4 transition-all duration-1000 delay-500',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 hover:border-accent-500/30 transition-all duration-300 hover:shadow-glow-sm">
                  <Github className="w-5 h-5 text-navy-300 group-hover:text-white transition-colors" />
                </div>
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 hover:border-accent-500/30 transition-all duration-300 hover:shadow-glow-sm">
                  <Linkedin className="w-5 h-5 text-navy-300 group-hover:text-white transition-colors" />
                </div>
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="group">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 hover:border-accent-500/30 transition-all duration-300 hover:shadow-glow-sm">
                  <Mail className="w-5 h-5 text-navy-300 group-hover:text-white transition-colors" />
                </div>
              </a>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
          <button
            onClick={scrollToProjects}
            className="flex flex-col items-center gap-2 text-navy-400 hover:text-white transition-colors"
          >
            <span className="text-xs">Scroll Down</span>
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
