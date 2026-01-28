'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-canvas to-surface">
        <div className="editorial-container">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-charcoal mb-8">
              Projects
            </h1>
            <p className="text-xl sm:text-2xl text-slate leading-relaxed">
              Case studies in B2B marketing, content strategy, and leadership
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link href={`/projects/${project.slug}`} className="block">
                  <article className="bg-surface border border-border rounded-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-accent-500/20 h-full flex flex-col">
                    {/* Image */}
                    <div className="relative h-64 sm:h-80 overflow-hidden bg-canvas-dark">
                      <Image
                        src={project.heroImage}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-8 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 mb-4">
                        <Badge variant="accent">{project.category}</Badge>
                        <span className="text-sm text-slate-light">{project.year}</span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-3 group-hover:text-accent-600 transition-colors">
                        {project.title}
                      </h2>

                      <p className="text-base text-slate mb-4 line-clamp-2">
                        {project.tagline}
                      </p>

                      <div className="mt-auto pt-4 flex items-center text-accent-500 font-medium group-hover:gap-2 transition-all">
                        Read case study
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
