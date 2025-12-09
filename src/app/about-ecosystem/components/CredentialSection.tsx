import CredentialBadge from './CredentialBadge';

interface Credential {
  icon: string;
  title: string;
  issuer: string;
  year: string;
  verificationUrl: string;
}

interface CredentialsSectionProps {
  credentials: Credential[];
}

export default function CredentialsSection({ credentials }: CredentialsSectionProps) {
  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Credentials & Certifications
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Professional certifications and verified credentials demonstrating continuous learning
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {credentials.map((credential, index) => (
            <CredentialBadge key={index} credential={credential} />
          ))}
        </div>
      </div>
    </section>
  );
}