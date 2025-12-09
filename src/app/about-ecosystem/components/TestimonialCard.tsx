import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  image: string;
  alt: string;
  quote: string;
  rating: number;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="group bg-surface/50 backdrop-blur-sm border border-brand rounded-xl p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-brand">
      <div className="flex items-start space-x-4 mb-4">
        <div className="relative flex-shrink-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-lg" />
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-accent/30">
            <AppImage
              src={testimonial.image}
              alt={testimonial.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="flex-1">
          <h4 className="text-lg font-bold text-white group-hover:text-accent transition-colors duration-300">
            {testimonial.name}
          </h4>
          <p className="text-sm text-text-secondary">
            {testimonial.role} at {testimonial.company}
          </p>
          <div className="flex items-center space-x-1 mt-2">
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <Icon key={i} name="StarIcon" size={16} className="text-accent" variant="solid" />
            ))}
          </div>
        </div>
      </div>
      
      <div className="relative">
        <Icon name="ChatBubbleLeftIcon" size={24} className="text-accent/20 absolute -top-2 -left-2" />
        <p className="text-text-secondary leading-relaxed pl-6">
          "{testimonial.quote}"
        </p>
      </div>
    </div>
  );
}