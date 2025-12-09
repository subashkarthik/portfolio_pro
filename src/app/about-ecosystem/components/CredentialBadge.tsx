import Icon from '@/components/ui/AppIcon';

interface Credential {
  icon: string;
  title: string;
  issuer: string;
  year: string;
  verificationUrl: string;
}

interface CredentialBadgeProps {
  credential: Credential;
}

export default function CredentialBadge({ credential }: CredentialBadgeProps) {
  return (
    <a
      href={credential.verificationUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-surface/30 backdrop-blur-sm border border-brand/50 rounded-xl p-4 hover:border-accent transition-all duration-300 hover:shadow-brand"
    >
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center border border-accent/30 group-hover:scale-110 transition-transform duration-300">
          <Icon name={credential.icon as any} size={24} className="text-accent" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-bold text-white group-hover:text-accent transition-colors duration-300 truncate">
            {credential.title}
          </h4>
          <p className="text-xs text-text-secondary truncate">
            {credential.issuer} • {credential.year}
          </p>
        </div>
        
        <Icon name="ArrowTopRightOnSquareIcon" size={16} className="text-accent/50 group-hover:text-accent transition-colors duration-300 flex-shrink-0" />
      </div>
    </a>
  );
}