/*
# Portfolio CMS Schema

1. New Tables
- `profile` - Main portfolio owner information (single row)
- `experiences` - Professional work experiences
- `internships` - Internship experiences with certificate details
- `projects` - Portfolio projects with full details
- `project_images` - Screenshots and images for each project
- `skills` - Skills with categories and proficiency
- `certificates` - Certifications and credentials
- `timeline_events` - Career journey timeline events
- `services` - Professional services offered
- `media_files` - Media manager for all uploads
- `contact_messages` - Contact form submissions
- `github_stats` - Cached GitHub statistics
- `coding_profiles` - Coding platform profiles (LeetCode, HackerRank, etc.)

2. Security
- Enable RLS on all tables
- Public read access for portfolio content (anon + authenticated)
- Authenticated-only write access (admin CMS)

3. Notes
- Single-tenant design: one portfolio owner, no user_id columns
- Media files are referenced by URL (stored in Supabase Storage)
- GitHub stats are cached to avoid API rate limits
*/

-- Profile table (single row for portfolio owner)
CREATE TABLE IF NOT EXISTS profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL DEFAULT 'Vijayasimha Tammineni',
  title text NOT NULL DEFAULT 'Java Full Stack Developer',
  tagline text,
  summary text,
  email text,
  phone text,
  location text,
  linkedin_url text,
  github_url text,
  leetcode_url text,
  hackerrank_url text,
  codechef_url text,
  geeksforgeeks_url text,
  portfolio_url text,
  profile_image_url text,
  cover_image_url text,
  resume_url text,
  availability_status text DEFAULT 'Open to opportunities',
  preferred_locations text[] DEFAULT ARRAY['Hyderabad', 'Bangalore', 'Pune', 'Chennai'],
  employment_types text[] DEFAULT ARRAY['Full-Time', 'Hybrid', 'Remote'],
  notice_period text,
  years_experience integer DEFAULT 0,
  projects_count integer DEFAULT 0,
  technologies_count integer DEFAULT 0,
  github_repos_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Experiences table
CREATE TABLE IF NOT EXISTS experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  company_logo_url text,
  role text NOT NULL,
  employment_type text DEFAULT 'Full-Time',
  start_date date NOT NULL,
  end_date date,
  is_current boolean DEFAULT false,
  location text,
  description text,
  responsibilities text[] DEFAULT ARRAY[]::text[],
  technologies text[] DEFAULT ARRAY[]::text[],
  project_name text,
  project_description text,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Internships table
CREATE TABLE IF NOT EXISTS internships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  company_logo_url text,
  role text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  location text,
  description text,
  skills_learned text[] DEFAULT ARRAY[]::text[],
  technologies text[] DEFAULT ARRAY[]::text[],
  certificate_url text,
  certificate_preview_url text,
  credential_id text,
  verification_url text,
  gallery_images text[] DEFAULT ARRAY[]::text[],
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE,
  tagline text,
  description text,
  long_description text,
  problem_statement text,
  solution text,
  architecture text,
  database_design text,
  api_design text,
  challenges text,
  implementation_details text,
  outcomes text,
  lessons_learned text,
  future_improvements text,
  technologies text[] DEFAULT ARRAY[]::text[],
  features text[] DEFAULT ARRAY[]::text[],
  api_count integer DEFAULT 0,
  database_tables_count integer DEFAULT 0,
  auth_modules_count integer DEFAULT 0,
  screens_count integer DEFAULT 0,
  key_features_count integer DEFAULT 0,
  performance_improvements text,
  github_url text,
  live_demo_url text,
  case_study_url text,
  cover_image_url text,
  demo_video_url text,
  architecture_diagram_url text,
  database_diagram_url text,
  is_featured boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Project images/screenshots
CREATE TABLE IF NOT EXISTS project_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  caption text,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  proficiency integer DEFAULT 80,
  icon_url text,
  color text,
  is_primary boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Certificates table
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  organization text NOT NULL,
  credential_id text,
  credential_url text,
  issue_date date,
  expiry_date date,
  description text,
  certificate_url text,
  preview_url text,
  badge_url text,
  skills text[] DEFAULT ARRAY[]::text[],
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Timeline events
CREATE TABLE IF NOT EXISTS timeline_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  year integer NOT NULL,
  month integer,
  title text NOT NULL,
  description text,
  event_type text DEFAULT 'milestone',
  icon text DEFAULT 'trophy',
  color text DEFAULT '#06b6d4',
  company text,
  role text,
  is_achievement boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  icon text,
  features text[] DEFAULT ARRAY[]::text[],
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Media files table (for media manager)
CREATE TABLE IF NOT EXISTS media_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filename text NOT NULL,
  original_filename text,
  file_url text NOT NULL,
  file_type text,
  file_size bigint,
  folder text DEFAULT 'miscellaneous',
  alt_text text,
  tags text[] DEFAULT ARRAY[]::text[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Contact messages
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- GitHub stats cache
CREATE TABLE IF NOT EXISTS github_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL UNIQUE,
  followers integer DEFAULT 0,
  following integer DEFAULT 0,
  public_repos integer DEFAULT 0,
  total_stars integer DEFAULT 0,
  total_commits integer DEFAULT 0,
  contribution_streak integer DEFAULT 0,
  top_languages text[] DEFAULT ARRAY[]::text[],
  pinned_repos jsonb DEFAULT '[]',
  contribution_graph_url text,
  last_updated timestamptz DEFAULT now()
);

-- Coding profiles
CREATE TABLE IF NOT EXISTS coding_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL,
  profile_url text,
  username text,
  rating integer,
  rank text,
  problems_solved integer DEFAULT 0,
  contests_participated integer DEFAULT 0,
  badges text[] DEFAULT ARRAY[]::text[],
  stats jsonb DEFAULT '{}',
  last_updated timestamptz DEFAULT now()
);

-- Learning goals
CREATE TABLE IF NOT EXISTS learning_goals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  icon text,
  progress integer DEFAULT 0,
  is_current boolean DEFAULT false,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE internships ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE timeline_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE github_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE coding_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_goals ENABLE ROW LEVEL SECURITY;

-- Public read policies (anon + authenticated for portfolio content)
CREATE POLICY "public_read_profile" ON profile FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_experiences" ON experiences FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_internships" ON internships FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_projects" ON projects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_project_images" ON project_images FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_skills" ON skills FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_certificates" ON certificates FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_timeline" ON timeline_events FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_services" ON services FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_media" ON media_files FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_github" ON github_stats FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_coding_profiles" ON coding_profiles FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public_read_learning_goals" ON learning_goals FOR SELECT TO anon, authenticated USING (true);

-- Contact messages: anyone can insert, only authenticated can read
CREATE POLICY "public_insert_contact" ON contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Authenticated write policies (for admin CMS)
CREATE POLICY "auth_write_profile" ON profile FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_experiences" ON experiences FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_internships" ON internships FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_projects" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_project_images" ON project_images FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_skills" ON skills FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_certificates" ON certificates FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_timeline" ON timeline_events FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_services" ON services FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_media" ON media_files FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_contact" ON contact_messages FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_github" ON github_stats FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_coding_profiles" ON coding_profiles FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "auth_write_learning_goals" ON learning_goals FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Insert default profile
INSERT INTO profile (id, full_name, title, tagline, summary, email, phone, location, linkedin_url, github_url, years_experience, projects_count, technologies_count)
VALUES (
  gen_random_uuid(),
  'Vijayasimha Tammineni',
  'Java Full Stack Developer',
  'I build responsive web applications, scalable backend services, and enterprise software using Java, Spring Boot, React, and MySQL. Currently focused on backend engineering, microservices, and cloud technologies.',
  'Bachelor of Technology graduate in Computer Science and Engineering with hands-on experience in Java, Spring Boot, 
React.js, MySQL, REST APIs, and full-stack application development. Trained in Agile methodologies, SDLC, and API
driven architectures through enterprise and project-based experience. Seeking a Software Developer role to apply strong 
problem-solving, backend development, and database optimization skills while contributing to scalable, high-performance 
applications and business growth.',
  'vijayasimhatammineni@gmail.com',
  '+91 9392854289',
  'Hyderabad, India',
  'https://linkedin.com/in/vijayasimha',
  "https://www.linkedin.com/in/vijayasimha-tammineni-491a99284/",
  0,
  4,
  15
) ON CONFLICT (id) DO NOTHING;

-- Insert default experiences
INSERT INTO experiences (company_name, role, employment_type, start_date, is_current, location, description, responsibilities, technologies, project_name, project_description, order_index) VALUES
('Virinchi Limited', 'Full Stack Developer', 'Full-Time', '2024-01-01', true, 'Hyderabad', 'Working on V23 Health Care Platform, developing Spring Boot REST APIs and React frontend components.', ARRAY['Developed Spring Boot REST APIs', 'Designed MySQL Database Schema', 'Built React Components', 'Bug Fixing and Optimization', 'Agile Development', 'Git Version Control'], ARRAY['Java', 'Spring Boot', 'React', 'REST API', 'MySQL', 'Git', 'JavaScript', 'Material UI'], 'V23 Health Care Platform', 'Enterprise Health Care System with patient records, appointments, billing, and reporting modules', 1) ON CONFLICT DO NOTHING;

-- Insert internship
INSERT INTO internships (company_name, role, start_date, end_date, location, description, skills_learned, technologies, order_index) VALUES
('Bluestock Fintech', 'Software Development Engineer Intern', '2024-07-01', '2024-08-31', 'Remote', 'Gained hands-on experience in software development lifecycle, working on fintech applications and learning industry best practices.', ARRAY['Software Development', 'Team Collaboration', 'Code Review', 'Version Control', 'API Development'], ARRAY['Java', 'Git', 'HTML', 'CSS', 'JavaScript'], 1) ON CONFLICT DO NOTHING;

-- Insert skills
INSERT INTO skills (name, category, proficiency, is_primary, order_index) VALUES
-- Languages
('Java', 'Languages', 90, true, 1),
('JavaScript', 'Languages', 85, true, 2),
('SQL', 'Languages', 85, true, 3),
('Python', 'Languages', 70, false, 4),
('HTML', 'Languages', 90, false, 5),
('CSS', 'Languages', 85, false, 6),
-- Backend
('Spring Boot', 'Backend', 90, true, 10),
('REST APIs', 'Backend', 90, true, 11),
('JPA/Hibernate', 'Backend', 80, false, 12),
('JWT Authentication', 'Backend', 75, false, 13),
('Microservices', 'Backend', 50, false, 14),
-- Frontend
('React.js', 'Frontend', 85, true, 20),
('Bootstrap', 'Frontend', 85, false, 21),
('Tailwind CSS', 'Frontend', 80, false, 22),
-- Database
('MySQL', 'Database', 85, true, 30),
('Oracle', 'Database', 70, false, 31),
-- Tools
('Git', 'Tools', 90, true, 40),
('GitHub', 'Tools', 90, true, 41),
('Postman', 'Tools', 85, false, 42),
('VS Code', 'Tools', 90, false, 43),
('IntelliJ IDEA', 'Tools', 85, false, 44),
('Maven', 'Tools', 80, false, 45),
('Docker', 'Tools', 60, false, 46)
ON CONFLICT DO NOTHING;

-- Insert projects
INSERT INTO projects (title, slug, tagline, description, long_description, technologies, features, is_featured, order_index) VALUES
('Event Booking & Management System', 'event-booking-system', 'Full-stack event management platform with booking, scheduling, and analytics', 'A comprehensive event booking and management system that allows users to browse, book, and manage events with real-time availability tracking.', 'Built a complete event management platform featuring user authentication, event creation, booking system, payment integration, and admin dashboard. Implemented RESTful APIs with Spring Boot backend and responsive React frontend.', ARRAY['Java', 'Spring Boot', 'React', 'MySQL', 'Bootstrap', 'JWT'], ARRAY['User Authentication', 'Event CRUD Operations', 'Real-time Booking', 'Payment Gateway Integration', 'Admin Dashboard', 'Email Notifications'], true, 1),
('Hospital Management System', 'hospital-management', 'Enterprise healthcare management solution', 'V23 Hospital Management System - comprehensive healthcare platform for patient records, appointments, billing, and reporting.', 'Developed as part of professional work at Virinchi Limited, this system handles patient registration, appointment scheduling, medical records, billing, inventory management, and comprehensive reporting with PDF generation.', ARRAY['Java', 'Spring Boot', 'React', 'MySQL', 'Bootstrap', 'JasperReports'], ARRAY['Patient Management', 'Appointment Scheduling', 'Billing System', 'Medical Records', 'PDF Report Generation', 'Role-based Access Control'], true, 2),
('Chicken Disease Classification', 'chicken-disease-ml', 'Machine learning model for poultry disease detection', 'Deep learning model that classifies chicken diseases from images to help farmers identify health issues early.', 'Implemented CNN-based image classification model to detect common poultry diseases. Created a web interface for farmers to upload images and receive instant diagnosis with treatment recommendations.', ARRAY['Python', 'TensorFlow', 'Keras', 'Flask', 'OpenCV'], ARRAY['Image Preprocessing', 'CNN Model Training', 'Disease Classification', 'Web Interface', 'Treatment Recommendations'], false, 3),
('Driver Drowsiness Detection', 'driver-drowsiness', 'Computer vision system for driver safety', 'Real-time drowsiness detection system using computer vision to alert drivers when signs of fatigue are detected.', 'Built a real-time system using OpenCV and deep learning to monitor driver eye movements and facial expressions, triggering alerts when drowsiness is detected to prevent accidents.', ARRAY['Python', 'OpenCV', 'TensorFlow', 'Keras', 'Dlib'], ARRAY['Face Detection', 'Eye Aspect Ratio Analysis', 'Real-time Alert System', 'Audio Warnings', 'Performance Optimization'], false, 4)
ON CONFLICT (slug) DO NOTHING;

-- Insert timeline events
INSERT INTO timeline_events (year, title, description, event_type, is_achievement, order_index) VALUES
(2021, 'Joined as a Student', 'Began the journey into Computer Science', 'education', false, 1),
(2022, 'Started Learning Java', 'Began the journey into programming with Java fundamentals', 'education', false, 2),
(2023, 'Frontend Development', 'Expanded skills to include React.js and modern frontend technologies', 'skill', false, 3),
(2024, 'Software Development Engineer Intern', 'Completed internship at Bluestock Fintech', 'internship', true, 4),
(2024, 'Machine Learning Projects', 'Built ML models for image classification and computer vision', 'project', false, 5),
(2025, 'Java Full Stack Developer', 'Started Learning Java Full Stack Development', 'skill', true, 6),
(2025, 'Full Stack Developer', 'Started professional career at Virinchi Limited', 'job', true, 7),
(2026, 'Career Growth', 'Continuing to grow as a Full Stack Developer', 'milestone', false, 8)
ON CONFLICT DO NOTHING;

-- Insert services
INSERT INTO services (title, description, icon, features, order_index) VALUES
('Backend Development', 'Building robust, scalable REST APIs and microservices using Java and Spring Boot', 'server', ARRAY['REST API Development', 'Microservices Architecture', 'Database Design', 'Authentication & Authorization'], 1),
('Full Stack Development', 'End-to-end application development from database to UI', 'layers', ARRAY['Frontend & Backend Integration', 'Database Design', 'API Development', 'UI/UX Implementation'], 2),
('REST API Development', 'Designing and implementing secure, efficient RESTful APIs', 'plug', ARRAY['API Design', 'Documentation', 'Security', 'Testing'], 3),
('Database Design', 'Creating optimized database schemas and queries', 'database', ARRAY['Schema Design', 'Query Optimization', 'Data Modeling', 'Migration Planning'], 4),
('Frontend Development', 'Building responsive, modern user interfaces', 'layout', ARRAY['React Development', 'Responsive Design', 'State Management', 'Component Architecture'], 5)
ON CONFLICT DO NOTHING;

-- Insert learning goals
INSERT INTO learning_goals (title, description, icon, progress, is_current, order_index) VALUES
('Microservices', 'Learning microservices architecture patterns and best practices', 'boxes', 35, true, 1),
('Docker & Kubernetes', 'Containerization and orchestration for cloud deployment', 'container', 50, true, 2),
('AWS Cloud', 'Cloud services and infrastructure management', 'cloud', 25, true, 3),
('Apache Kafka', 'Event streaming and message broker systems', 'radio', 15, false, 4),
('Redis', 'In-memory caching and session management', 'hard-drive', 30, false, 5),
('JUnit Testing', 'Unit testing and test-driven development', 'check-circle', 40, false, 6),
('System Design', 'Large-scale system architecture and design patterns', 'git-branch', 20, false, 7)
ON CONFLICT DO NOTHING;