interface Skill {
  name: string;
  proficiency: number;
  icon: string;
  yearsOfExperience: number;
}

interface SkillCategoryProps {
  title: string;
  skills: Skill[];
  categoryIcon: string;
}

export default function SkillCategory({ title, skills, categoryIcon }: SkillCategoryProps) {
  return (
    <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-6 border border-brand hover:border-brand-hover transition-all duration-300 hover:shadow-brand">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
          <span className="text-2xl">{categoryIcon}</span>
        </div>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
      </div>
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{skill.icon}</span>
                <span className="text-text-primary font-medium group-hover:text-accent transition-colors duration-300">
                  {skill.name}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-text-secondary">
                  {skill.yearsOfExperience}+ {skill.yearsOfExperience === 1 ? 'year' : 'years'}
                </span>
                <span className="text-accent font-semibold">{skill.proficiency}%</span>
              </div>
            </div>
            <div className="relative h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out group-hover:shadow-brand"
                style={{ width: `${skill.proficiency}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}