import { SkeletonCard } from './components/ui/Skeleton';

// Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Sections
import {
  HeroSection,
  AboutSection,
  TimelineSection,
  ExperienceSection,
  InternshipSection,
  SkillsSection,
  ProjectsSection,
  CertificatesSection,
  LearningSection,
  ServicesSection,
  ContactSection,
  ResumeSection,
} from './components/sections';

// Hooks
import {
  useProfile,
  useExperiences,
  useInternships,
  useProjects,
  useSkills,
  useCertificates,
  useTimeline,
  useServices,
  useLearningGoals,
} from './hooks/useData';

import { portfolioData } from './data/portfolioData';

function App() {
  const { profile, loading: profileLoading } = useProfile();
  const { experiences } = useExperiences();
  const { internships } = useInternships();
  const { projects } = useProjects();
  const { skills } = useSkills();
  const { certificates } = useCertificates();
  const { events: timelineEvents } = useTimeline();
  const { services } = useServices();
  const { goals: learningGoals } = useLearningGoals();

  return (
    <div className="min-h-screen bg-navy-900">
      <Navbar resumeUrl={profile?.resume_url} />

      <main>
        {/* Hero Section */}
        {profileLoading ? (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-500 to-primary-500 animate-pulse mx-auto" />
              <p className="text-navy-400">Loading portfolio...</p>
            </div>
          </div>
        ) : (
          profile && (
            <HeroSection
              fullName={profile.full_name}
              tagline={profile.tagline}
              email={profile.email}
              githubUrl={profile.github_url}
              linkedinUrl={profile.linkedin_url}
              resumeUrl={profile.resume_url}
              profileImage={profile.profile_image_url}
            />
          )
        )}

        {/* About */}
        {profile && (
          <AboutSection
            summary={profile.summary}
            yearsExperience={profile.years_experience}
            projectsCount={profile.projects_count}
            technologiesCount={profile.technologies_count}
            githubReposCount={profile.github_repos_count}
          />
        )}

        {/* Timeline */}
        {timelineEvents.length > 0 && (
          <TimelineSection events={timelineEvents} />
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <ExperienceSection experiences={experiences} />
        )}

        {/* Internship */}
        {internships.length > 0 && (
          <InternshipSection internships={internships} />
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <SkillsSection skills={skills} />
        )}

        {/* Projects */}
        {projects.length > 0 ? (
          <ProjectsSection projects={projects} />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto px-4 py-20">
            {[1, 2, 3].map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        )}

        {/* Certificates */}
        <CertificatesSection certificates={certificates} />

        {/* Services */}
        {services.length > 0 && (
          <ServicesSection services={services} />
        )}

        {/* Learning */}
        <LearningSection goals={learningGoals} />

        {/* Resume */}
        <ResumeSection
          resumeUrl={portfolioData.resume.file_url}
          previewUrl={portfolioData.resume.preview_url}
          lastUpdated={portfolioData.resume.last_updated}
        />

        {/* Contact */}
        {profile && (
          <ContactSection
            email={profile.email}
            phone={profile.phone}
            location={profile.location}
            linkedinUrl={profile.linkedin_url}
            githubUrl={profile.github_url}
          />
        )}
      </main>

      {/* Footer */}
      {profile && (
        <Footer
          fullName={profile.full_name}
          email={profile.email}
          location={profile.location}
        />
      )}
    </div>
  );
}

export default App;