import { useState, useEffect } from 'react';
import { Menu, X, Code2, Download, Mail, ExternalLink } from 'lucide-react';
import { cn } from '../../utils/helpers';
import { useScrollProgress, useActiveSection } from '../../hooks';
import { Button } from '../ui/Button';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  resumeUrl?: string;
}

export function Navbar({ resumeUrl }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();
  const activeSection = useActiveSection(navItems.map((item) => item.id));
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      window.scrollTo({ top: element.offsetTop - offset, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Scroll Progress */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Navbar */}
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled ? 'py-3' : 'py-4',
          isScrolled || isMenuOpen
            ? 'glass-dark'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="flex items-center gap-2 group"
            >
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center group-hover:shadow-glow transition-shadow">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-white hidden sm:block">
                Vijayasimha
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                    activeSection === item.id
                      ? 'text-white bg-white/10'
                      : 'text-navy-300 hover:text-white hover:bg-white/5'
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => scrollToSection('contact')}
                leftIcon={<Mail className="w-4 h-4" />}
              >
                Contact
              </Button>
              {resumeUrl && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => window.open(resumeUrl, '_blank')}
                  leftIcon={<Download className="w-4 h-4" />}
                  rightIcon={<ExternalLink className="w-3 h-3" />}
                >
                  Resume
                </Button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-navy-200 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            'lg:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-300',
            isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="glass-dark py-4 px-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  'w-full text-left px-4 py-3 text-base font-medium rounded-lg transition-all',
                  activeSection === item.id
                    ? 'text-white bg-white/10'
                    : 'text-navy-300 hover:text-white hover:bg-white/5'
                )}
              >
                {item.label}
              </button>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-white/10 mt-4">
              <Button
                variant="outline"
                size="md"
                onClick={() => scrollToSection('contact')}
                className="w-full justify-center"
              >
                Contact Me
              </Button>
              {resumeUrl && (
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => window.open(resumeUrl, '_blank')}
                  className="w-full justify-center"
                  leftIcon={<Download className="w-4 h-4" />}
                >
                  Download Resume
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}
