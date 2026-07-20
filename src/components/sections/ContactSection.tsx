import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle, AlertCircle } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { Input, Textarea } from '../ui/Container';
import { Button } from '../ui/Button';
import { useInView } from '../../hooks';
import { useContactForm } from '../../hooks/useData';
import { cn } from '../../utils/helpers';
import emailjs from "@emailjs/browser";


interface ContactSectionProps {
  email?: string;
  phone?: string;
  location?: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

export function ContactSection({
  email,
  phone,
  location,
  linkedinUrl,
  githubUrl,
}: ContactSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSendingEmail(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setEmailSent(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      setError("Unable to send message.");
    } finally {
      setSendingEmail(false);
    }
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <Section id="contact" background="gradient">
      <SectionHeader
        title="Get In Touch"
        subtitle="Ready to bring your ideas to life? Let's work together."
        gradient
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="grid lg:grid-cols-2 gap-12"
      >
        {/* Contact Form */}
        <Card
          variant="glass"
          className={cn(
            'p-8 transition-all duration-700',
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          {emailSent ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-success-500/20 flex items-center justify-center mx-auto mb-6 animate-scale-in">
                <CheckCircle className="w-10 h-10 text-success-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3">Message Sent!</h3>
              <p className="text-navy-300 mb-6">
                Thank you for reaching out. I'll get back to you soon!
              </p>
              <Button
                variant="secondary"
                onClick={() => window.location.reload()}
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
                <Input
                  label="Your Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <Input
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Provide Subject"
              />

              <Textarea
                label="Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your queries..."
                rows={5}
                required
              />

              {error && (
                <div className="flex items-center gap-2 text-error-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                isLoading={sendingEmail}
                leftIcon={<Send className="w-4 h-4" />}
              >
                Send Message
              </Button>
            </form>
          )}
        </Card>

        {/* Contact Info */}
        <div className="space-y-6">
          <Card
            variant="default"
            className={cn(
              'p-6 transition-all duration-700 delay-100',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <h3 className="text-xl font-semibold text-white mb-6">
              Contact Information
            </h3>

            <div className="space-y-4">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-accent-400" />
                  </div>
                  <div>
                    <p className="text-sm text-navy-400">Email</p>
                    <p className="text-white group-hover:text-accent-300 transition-colors">
                      {email}
                    </p>
                  </div>
                </a>
              )}

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-navy-400">Phone</p>
                    <p className="text-white group-hover:text-accent-300 transition-colors">
                      {phone}
                    </p>
                  </div>
                </a>
              )}

              {location && (
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                  <div className="w-12 h-12 rounded-xl bg-success-500/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-success-400" />
                  </div>
                  <div>
                    <p className="text-sm text-navy-400">Location</p>
                    <p className="text-white">{location}</p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Social Links */}
          <Card
            variant="default"
            className={cn(
              'p-6 transition-all duration-700 delay-200',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Connect with me</h3>

            <div className="flex gap-4">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 group"
                >
                  <Github className="w-5 h-5 text-navy-300 group-hover:text-white transition-colors" />
                  <span className="text-sm text-navy-300 group-hover:text-white transition-colors">
                    GitHub
                  </span>
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 group"
                >
                  <Linkedin className="w-5 h-5 text-navy-300 group-hover:text-white transition-colors" />
                  <span className="text-sm text-navy-300 group-hover:text-white transition-colors">
                    LinkedIn
                  </span>
                </a>
              )}
            </div>
          </Card>

          {/* Availability Banner */}
          <Card
            variant="glow"
            className={cn(
              'p-6 transition-all duration-700 delay-300',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-success-500" />
                  </span>
                </span>
              </div>
              <div>
                <p className="text-white font-medium">Available for opportunities</p>
                <p className="text-sm text-navy-300">Full-time | Hybrid | Remote</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
