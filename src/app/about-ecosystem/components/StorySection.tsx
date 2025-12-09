interface StorySectionProps {
  story: {
    title: string;
    paragraphs: string[];
  };
}

export default function StorySection({ story }: StorySectionProps) {
  return (
    <section className="py-16 px-6 lg:px-12 bg-surface/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8 text-center">
          {story.title}
        </h2>
        
        <div className="space-y-6">
          {story.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-lg text-text-secondary leading-relaxed text-justify"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}