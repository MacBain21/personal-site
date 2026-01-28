import { Mail, Linkedin } from 'lucide-react';
import { personalInfo } from '@/data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-canvas">
      <div className="editorial-container py-12 md:py-16">
        <div className="flex flex-col items-center text-center space-y-6">
          {/* Contact Links */}
          <div className="flex items-center gap-8">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 text-charcoal-light hover:text-accent-500 transition-colors duration-200 group"
              aria-label="Email Devin MacBain"
            >
              <Mail size={20} className="group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Email</span>
            </a>
            <a
              href={`https://${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-charcoal-light hover:text-accent-500 transition-colors duration-200 group"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-slate-light">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
