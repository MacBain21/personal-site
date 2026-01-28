import { Experience } from '@/data/types';
import { Briefcase, Users, GraduationCap } from 'lucide-react';

interface ExperienceCardProps {
  experience: Experience;
}

const iconMap = {
  professional: Briefcase,
  leadership: Users,
  education: GraduationCap,
};

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const Icon = iconMap[experience.type];

  return (
    <div className="relative pl-8 pb-12 last:pb-0 border-l-2 border-border">
      {/* Timeline Dot */}
      <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-accent-500 border-4 border-canvas"></div>

      {/* Content */}
      <div className="bg-surface border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-2 bg-accent-50 rounded-lg">
            <Icon className="w-5 h-5 text-accent-600" />
          </div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
              <div>
                <h3 className="text-xl font-bold text-charcoal">{experience.title}</h3>
                <p className="text-lg font-medium text-slate">{experience.company}</p>
              </div>
              <span className="text-sm text-slate-light mt-1 sm:mt-0">
                {experience.startDate} – {experience.current ? 'Present' : experience.endDate}
              </span>
            </div>

            <p className="text-base text-charcoal-light mb-4">{experience.description}</p>

            {experience.achievements && experience.achievements.length > 0 && (
              <ul className="space-y-2">
                {experience.achievements.map((achievement, index) => (
                  <li key={index} className="text-sm text-charcoal-light flex items-start">
                    <span className="mr-2 text-accent-500">•</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
