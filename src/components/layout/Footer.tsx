import { Github, Linkedin, Mail, MapPin, Heart, ArrowUp, Code, ExternalLink } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/vijayasimha', icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/vijayasimha', icon: Linkedin },
  // { label: 'LeetCode', href: 'https://leetcode.com/vijayasimha', icon: Code },
];

interface FooterProps {
  fullName: string;
  email?: string;
  location?: string;
}

export function Footer({ fullName, email, location }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-navy-950 border-t border-white/5">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold gradient-text mb-4">{fullName}</h3>
            <p className="text-navy-300 mb-6 max-w-md">
              Java Full Stack Developer passionate about building scalable enterprise applications
              with clean architecture and modern technologies.
            </p>
            <div className="flex flex-wrap gap-4">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 text-navy-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-accent-400" />
                  <span>{email}</span>
                </a>
              )}
              {location && (
                <div className="flex items-center gap-2 text-navy-400">
                  <MapPin className="w-4 h-4 text-accent-400" />
                  <span>{location}</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-navy-300 hover:text-accent-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <div className="space-y-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-navy-300 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <social.icon className="w-4 h-4" />
                  </div>
                  <span>{social.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-navy-400 text-sm flex items-center gap-1">
              <span>&copy; {new Date().getFullYear()} {fullName}.</span>
              <span>All rights reserved.</span>
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-sm text-navy-400 hover:text-accent-400 transition-colors group"
            >
              <span>Back to top</span>
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-accent-500/10 transition-colors">
                <ArrowUp className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
