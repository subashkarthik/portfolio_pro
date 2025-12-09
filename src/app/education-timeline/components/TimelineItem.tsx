interface TimelineItemProps {
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  description: string;
  achievements: string[];
  coursework: string[];
  projects?: {
    title: string;
    description: string;
    technologies: string[];
  }[];
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}

export default function TimelineItem({
  degree,
  institution,
  location,
  period,
  gpa,
  description,
  achievements,
  coursework,
  projects,
  isExpanded,
  onToggle,
  index,
}: TimelineItemProps) {
  return (
    <div className="relative">
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-primary to-transparent" />
      
      <div className="ml-8 mb-12">
        <div
          className={`absolute left-[-8px] w-4 h-4 rounded-full border-2 transition-all duration-300 ${
            isExpanded
              ? 'bg-accent border-accent shadow-[0_0_20px_rgba(0,212,255,0.6)]'
              : 'bg-surface border-accent/50'
          }`}
        />
        
        <div
          className={`bg-surface/50 backdrop-blur-sm rounded-xl border transition-all duration-300 overflow-hidden ${
            isExpanded
              ? 'border-accent shadow-brand'
              : 'border-border hover:border-accent/50'
          }`}
        >
          <button
            onClick={onToggle}
            className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-accent/50 rounded-xl"
            aria-expanded={isExpanded}
            aria-label={`Toggle details for ${degree} at ${institution}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
                  {degree}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-text-secondary mb-2">
                  <span className="font-semibold text-accent">{institution}</span>
                  <span className="text-border">•</span>
                  <span>{location}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary">
                  <span>{period}</span>
                  {gpa && (
                    <>
                      <span className="text-border">•</span>
                      <span className="text-accent font-semibold">GPA: {gpa}</span>
                    </>
                  )}
                </div>
              </div>
              
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center transition-transform duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              >
                <svg
                  className="w-5 h-5 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </button>
          
          <div
            className={`transition-all duration-300 ${
              isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="px-6 pb-6 space-y-6">
              <div className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
              
              <p className="text-text-secondary leading-relaxed">{description}</p>
              
              {achievements.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-text-secondary"
                      >
                        <span className="text-accent mt-1.5 flex-shrink-0">▹</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {coursework.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {coursework.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-lg border border-primary/20 hover:border-primary/40 transition-colors"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {projects && projects.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Academic Projects
                  </h4>
                  <div className="space-y-4">
                    {projects.map((project, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-background/50 rounded-lg border border-border hover:border-accent/30 transition-colors"
                      >
                        <h5 className="font-semibold text-white mb-2">
                          {project.title}
                        </h5>
                        <p className="text-sm text-text-secondary mb-3">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="px-2 py-1 bg-accent/10 text-accent text-xs rounded border border-accent/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}