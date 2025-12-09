interface Technology {
  name: string;
  icon: string;
  category: string;
}

interface TechStackProps {
  technologies: Technology[];
}

export default function TechStack({ technologies }: TechStackProps) {
  return (
    <div className="bg-surface/50 backdrop-blur-sm rounded-xl p-8 border border-brand">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">Technology Stack</h3>
      <div className="flex flex-wrap justify-center gap-4">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className="group relative bg-muted/50 rounded-lg px-4 py-3 border border-brand hover:border-accent transition-all duration-300 hover:shadow-brand transform hover:scale-110"
          >
            <div className="flex items-center space-x-2">
              <span className="text-2xl">{tech.icon}</span>
              <span className="text-text-primary font-medium group-hover:text-accent transition-colors duration-300">
                {tech.name}
              </span>
            </div>
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-surface px-3 py-1 rounded-md text-xs text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap border border-brand">
              {tech.category}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}