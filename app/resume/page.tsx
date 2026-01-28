'use client';

import { Download } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { personalInfo, experiences, leadership, education, certifications, skills } from '@/data/siteData';

export default function ResumePage() {
  return (
    <>
      {/* Hero Section */}
      <Section spacing="lg" className="pt-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-charcoal mb-8">
            Resume
          </h1>
          <Button
            href="/Devin-MacBain-Resume.pdf"
            variant="primary"
            size="lg"
            className="inline-flex items-center gap-2"
          >
            <Download size={20} />
            Download PDF
          </Button>
        </div>
      </Section>

      {/* Resume Content */}
      <Section spacing="lg" background="surface">
        <div className="max-w-4xl mx-auto bg-canvas border border-border rounded-lg p-8 md:p-12 print:border-0 print:p-0">
          {/* Header */}
          <div className="text-center mb-12 print:mb-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
              {personalInfo.name}
            </h2>
            <p className="text-lg text-slate mb-4">{personalInfo.tagline}</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-charcoal-light">
              <a href={`mailto:${personalInfo.email}`} className="hover:text-accent-500">
                {personalInfo.email}
              </a>
              <span>•</span>
              <span>{personalInfo.phone}</span>
              <span>•</span>
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-500"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="mb-10">
            <h3 className="font-serif text-2xl font-bold text-charcoal mb-4 pb-2 border-b-2 border-accent-500">
              Education
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-charcoal">{education.institution}</p>
                  <p className="text-charcoal-light">{education.degree}</p>
                  <p className="text-sm text-slate-light">{education.field}</p>
                </div>
                <div className="text-right text-sm text-slate-light">
                  <p>{education.location}</p>
                  <p>{education.graduationDate}</p>
                </div>
              </div>
              <p className="text-sm text-charcoal-light">GPA: {education.gpa}</p>
              {education.honors && education.honors.length > 0 && (
                <p className="text-sm text-charcoal-light">{education.honors.join(', ')}</p>
              )}
            </div>
          </div>

          {/* Professional Experience */}
          <div className="mb-10">
            <h3 className="font-serif text-2xl font-bold text-charcoal mb-4 pb-2 border-b-2 border-accent-500">
              Professional Experience
            </h3>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-charcoal">{exp.title}</p>
                      <p className="text-charcoal-light">{exp.company}</p>
                    </div>
                    <div className="text-right text-sm text-slate-light">
                      <p>{exp.location}</p>
                      <p>
                        {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                      </p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-sm text-charcoal-light">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership */}
          <div className="mb-10">
            <h3 className="font-serif text-2xl font-bold text-charcoal mb-4 pb-2 border-b-2 border-accent-500">
              Leadership Experience
            </h3>
            <div className="space-y-6">
              {leadership.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-charcoal">{exp.title}</p>
                      <p className="text-charcoal-light">{exp.company}</p>
                    </div>
                    <div className="text-right text-sm text-slate-light">
                      <p>
                        {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                      </p>
                    </div>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-sm text-charcoal-light">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="mb-10">
            <h3 className="font-serif text-2xl font-bold text-charcoal mb-4 pb-2 border-b-2 border-accent-500">
              Skills
            </h3>
            <div className="space-y-3">
              {['creative', 'business', 'technical'].map((category) => {
                const categorySkills = skills.filter((s) => s.category === category);
                return (
                  <div key={category}>
                    <span className="font-medium text-charcoal capitalize">{category}: </span>
                    <span className="text-sm text-charcoal-light">
                      {categorySkills.map((s) => s.name).join(', ')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-4 pb-2 border-b-2 border-accent-500">
                Certifications
              </h3>
              <div className="space-y-2">
                {certifications.map((cert, idx) => (
                  <p key={idx} className="text-sm text-charcoal-light">
                    <span className="font-medium text-charcoal">{cert.name}</span> – {cert.issuer},{' '}
                    {cert.date}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          nav,
          footer,
          .no-print {
            display: none !important;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
    </>
  );
}
