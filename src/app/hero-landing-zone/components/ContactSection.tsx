'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const ContactSection = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const contactInfo = [
    {
      icon: 'EnvelopeIcon',
      label: 'Email',
      value: 'subashkarthikeyan31@gmail.com',
      link: 'mailto:subashkarthikeyan31@gmail.com',
    },
    {
      icon: 'PhoneIcon',
      label: 'Phone',
      value: '+91 86800 65944',
      link: 'tel:+918680065944',
    },
    {
      icon: 'MapPinIcon',
      label: 'Location',
      value: 'Cuddalore, Panruti',
      link: 'https://maps.google.com/?q=Cuddalore,Panruti',
    },
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }, 2000);
  };

  return (
    <section id="contact" className="relative py-20 lg:py-32 bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,102,255,0.05),transparent_50%)]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-6">
            <Icon name="ChatBubbleLeftRightIcon" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Get In Touch</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Let's Build Something{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                target={info.label === 'Location' ? '_blank' : undefined}
                rel={info.label === 'Location' ? 'noopener noreferrer' : undefined}
                className="flex items-start space-x-4 p-6 bg-surface/30 backdrop-blur-sm border border-border rounded-xl hover:border-brand-hover hover:bg-surface/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <Icon name={info.icon as any} size={24} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-text-secondary mb-1">{info.label}</p>
                  <p className="text-white font-medium">{info.value}</p>
                </div>
              </a>
            ))}

            <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border border-brand rounded-xl">
              <h3 className="text-xl font-bold text-white mb-3">Quick Response</h3>
              <p className="text-text-secondary mb-4">
                I typically respond within 24 hours during business days.
              </p>
              <div className="flex items-center space-x-2 text-accent">
                <Icon name="ClockIcon" size={20} />
                <span className="text-sm font-medium">Mon - Fri, 9AM - 6PM PST</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-surface/30 backdrop-blur-sm border border-border rounded-xl p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-background/50 border ${
                      errors.name ? 'border-error' : 'border-border'
                    } rounded-lg text-white placeholder-text-secondary focus:outline-none focus:border-accent transition-colors`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-error flex items-center space-x-1">
                      <Icon name="ExclamationCircleIcon" size={16} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-background/50 border ${
                      errors.email ? 'border-error' : 'border-border'
                    } rounded-lg text-white placeholder-text-secondary focus:outline-none focus:border-accent transition-colors`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-error flex items-center space-x-1">
                      <Icon name="ExclamationCircleIcon" size={16} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-white mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-background/50 border ${
                    errors.subject ? 'border-error' : 'border-border'
                  } rounded-lg text-white placeholder-text-secondary focus:outline-none focus:border-accent transition-colors`}
                  placeholder="Project Inquiry"
                />
                {errors.subject && (
                  <p className="mt-1 text-sm text-error flex items-center space-x-1">
                    <Icon name="ExclamationCircleIcon" size={16} />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className={`w-full px-4 py-3 bg-background/50 border ${
                    errors.message ? 'border-error' : 'border-border'
                  } rounded-lg text-white placeholder-text-secondary focus:outline-none focus:border-accent transition-colors resize-none`}
                  placeholder="Tell me about your project..."
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-error flex items-center space-x-1">
                    <Icon name="ExclamationCircleIcon" size={16} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-brand transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Icon name="PaperAirplaneIcon" size={20} />
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center space-x-2 text-green-500">
                  <Icon name="CheckCircleIcon" size={20} />
                  <span>Message sent successfully! I'll get back to you soon.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-error/10 border border-error/30 rounded-lg flex items-center space-x-2 text-error">
                  <Icon name="ExclamationCircleIcon" size={20} />
                  <span>Something went wrong. Please try again later.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;