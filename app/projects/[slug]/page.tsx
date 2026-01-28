import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProjectBySlug } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-canvas">
        <div className="editorial-container">
          <div className="max-w-5xl mx-auto">
            {/* Back Link */}
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-slate-light hover:text-charcoal transition-colors mb-8 group"
            >
              <ArrowLeft
                size={18}
                className="group-hover:-translate-x-1 transition-transform"
              />
              All Projects
            </Link>

            {/* Title & Meta */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge variant="accent">{project.category}</Badge>
                <span className="text-sm text-slate-light">{project.year}</span>
                <span className="text-sm text-slate-light">•</span>
                <span className="text-sm text-slate">{project.company}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal mb-6">
                {project.title}
              </h1>

              <p className="text-xl sm:text-2xl text-slate leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="default">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="py-8">
        <div className="editorial-container">
          <div className="relative h-96 sm:h-[500px] md:h-[600px] rounded-sm overflow-hidden max-w-5xl mx-auto">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="py-16 md:py-24">
        <div className="editorial-container">
          <div className="max-w-3xl mx-auto">
            {project.sections.map((section, index) => {
              if (section.type === 'text') {
                return (
                  <div key={index} className="mb-16">
                    {section.title && (
                      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-6">
                        {section.title}
                      </h2>
                    )}
                    <div className="text-lg text-charcoal-light leading-relaxed">
                      {section.content}
                    </div>
                  </div>
                );
              }

              if (section.type === 'list') {
                return (
                  <div key={index} className="mb-16">
                    {section.title && (
                      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-6">
                        {section.title}
                      </h2>
                    )}
                    <ul className="space-y-3">
                      {section.items?.map((item, i) => (
                        <li
                          key={i}
                          className="text-lg text-charcoal-light flex items-start gap-3 leading-relaxed"
                        >
                          <span className="text-accent-500 mt-1.5 flex-shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              if (section.type === 'metrics') {
                return (
                  <div
                    key={index}
                    className="mb-16 bg-surface border border-border rounded-sm p-8 md:p-10"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                      {section.metrics?.map((metric, i) => (
                        <div key={i} className="text-center">
                          <div className="text-3xl sm:text-4xl font-bold text-charcoal font-serif mb-2">
                            {metric.value}
                            {metric.suffix}
                          </div>
                          <div className="text-sm text-slate-light">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (section.type === 'quote') {
                return (
                  <div
                    key={index}
                    className="mb-16 border-l-4 border-accent-500 pl-6 md:pl-8 py-4"
                  >
                    <blockquote className="text-xl sm:text-2xl text-charcoal font-serif leading-relaxed mb-4">
                      &ldquo;{section.quote}&rdquo;
                    </blockquote>
                    {section.quoteAuthor && (
                      <cite className="text-base text-slate not-italic">
                        — {section.quoteAuthor}
                      </cite>
                    )}
                  </div>
                );
              }

              if (section.type === 'split' && section.image) {
                return (
                  <div key={index} className="mb-16">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div>
                        {section.title && (
                          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-4">
                            {section.title}
                          </h2>
                        )}
                        <div className="text-lg text-charcoal-light leading-relaxed">
                          {section.content}
                        </div>
                      </div>
                      <div className="relative h-64 md:h-80 rounded-sm overflow-hidden">
                        <Image
                          src={section.image}
                          alt={section.imageAlt || section.title || ''}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>
      </section>

      {/* Outcomes Summary */}
      {project.outcomes && project.outcomes.length > 0 && (
        <section className="py-16 md:py-24 bg-surface">
          <div className="editorial-container">
            <div className="max-w-3xl mx-auto">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-8">
                  Key Outcomes
                </h2>
                <ul className="space-y-3">
                  {project.outcomes.map((outcome, i) => (
                    <li
                      key={i}
                      className="text-lg text-charcoal-light flex items-start gap-3 leading-relaxed"
                    >
                      <span className="text-accent-500 mt-1.5 flex-shrink-0">✓</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Back to Projects */}
      <section className="py-16">
        <div className="editorial-container">
          <div className="max-w-3xl mx-auto text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-lg font-medium text-charcoal-light hover:text-charcoal transition-colors group"
            >
              <ArrowLeft
                size={20}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Back to all projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
