import { Github, Trophy, Star, GitPullRequest, GitCommit, Code, TrendingUp } from 'lucide-react';
import { Section, SectionHeader } from '../ui/Section';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useInView } from '../../hooks';
import { cn, formatNumber } from '../../utils/helpers';
import type { CodingProfile, GitHubStats } from '../../types';

interface CodingProfilesSectionProps {
  profiles: CodingProfile[];
  githubStats?: GitHubStats | null;
}

const platformIcons: Record<string, { icon: React.ElementType; color: string; bgColor: string }> = {
  leetcode: { icon: Code, color: 'text-warning-400', bgColor: 'bg-warning-500/20' },
  hackerrank: { icon: Trophy, color: 'text-success-400', bgColor: 'bg-success-500/20' },
  codechef: { icon: Code, color: 'text-accent-400', bgColor: 'bg-accent-500/20' },
  geeksforgeeks: { icon: TrendingUp, color: 'text-success-400', bgColor: 'bg-success-500/20' },
  github: { icon: Github, color: 'text-navy-200', bgColor: 'bg-white/10' },
};

export function CodingProfilesSection({ profiles, githubStats }: CodingProfilesSectionProps) {
  const [sectionRef, isInView] = useInView(0.1);

  return (
    <Section id="coding-profiles" background="mesh">
      <SectionHeader
        title="Coding Profiles"
        subtitle="Track my journey across coding platforms"
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className="space-y-8"
      >
        {/* GitHub Stats Card */}
        {githubStats && (
          <Card
            variant="glow"
            className={cn(
              'overflow-hidden transition-all duration-700',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <div className="bg-gradient-to-r from-accent-500/10 via-navy-800 to-primary-500/10 px-6 py-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <Github className="w-6 h-6 text-white" />
                <h3 className="text-lg font-semibold text-white">GitHub Statistics</h3>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-warning-500/20 flex items-center justify-center mx-auto mb-3">
                    <Star className="w-6 h-6 text-warning-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">{formatNumber(githubStats.total_stars)}</div>
                  <div className="text-sm text-navy-400">Stars Earned</div>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center mx-auto mb-3">
                    <GitCommit className="w-6 h-6 text-accent-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">{formatNumber(githubStats.total_commits)}</div>
                  <div className="text-sm text-navy-400">Commits</div>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mx-auto mb-3">
                    <GitPullRequest className="w-6 h-6 text-primary-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">{formatNumber(githubStats.public_repos)}</div>
                  <div className="text-sm text-navy-400">Repositories</div>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-success-500/20 flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-success-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">{githubStats.contribution_streak}</div>
                  <div className="text-sm text-navy-400">Day Streak</div>
                </div>
              </div>

              {/* Top Languages */}
              {githubStats.top_languages.length > 0 && (
                <div className="mt-6 pt-6 border-t border-white/5">
                  <h4 className="text-sm font-medium text-navy-300 mb-3">Top Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {githubStats.top_languages.map((lang) => (
                      <Badge key={lang} variant="primary" size="sm">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Other Coding Profiles */}
        {profiles.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {profiles.map((profile, index) => {
              const platform = platformIcons[profile.platform.toLowerCase()] || platformIcons.github;

              return (
                <Card
                  key={profile.id}
                  variant="glass"
                  className={cn(
                    'p-5 group cursor-pointer transition-all duration-700 hover:border-accent-500/30',
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  )}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                  onClick={() => profile.profile_url && window.open(profile.profile_url, '_blank')}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', platform.bgColor)}>
                      <platform.icon className={cn('w-5 h-5', platform.color)} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white capitalize">{profile.platform}</h4>
                      {profile.username && (
                        <p className="text-xs text-navy-400">@{profile.username}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    {profile.problems_solved > 0 && (
                      <div>
                        <div className="text-xl font-bold text-white">{profile.problems_solved}</div>
                        <div className="text-xs text-navy-400">Problems</div>
                      </div>
                    )}
                    {profile.rating && (
                      <div>
                        <div className="text-xl font-bold text-white">{profile.rating}</div>
                        <div className="text-xs text-navy-400">Rating</div>
                      </div>
                    )}
                  </div>

                  {profile.rank && (
                    <div className="mt-3 text-center">
                      <Badge variant="success" size="sm">
                        {profile.rank}
                      </Badge>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Section>
  );
}
