'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getFeaturedProjects } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';
import { fadeInUp, scaleOnHover } from '@/lib/animations';

export function SelectedWork() {
  const featuredProjects = getFeaturedProjects().slice(0, 3);

  return (
    <section className="py-section-lg bg-canvas">
      <div className="editorial-container">
        {/* Section Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal mb-4">
            Selected Work
          </h2>
          <p className="text-lg sm:text-xl text-slate">
            Case studies in B2B marketing, content strategy, and leadership
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <Link href={`/projects/${project.slug}`} className="block">
                <motion.div
                  variants={scaleOnHover}
                  initial="rest"
                  whileHover="hover"
                  className="bg-surface border border-border rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-accent-500/20"
                >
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
                  <div className="p-6 sm:p-8">
                    <Badge variant="accent" className="mb-4">
                      {project.category}
                    </Badge>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-3 group-hover:text-accent-600 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-base text-charcoal-light mb-6 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex items-center text-accent-500 font-medium group-hover:gap-2 transition-all">
                      Read case study
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-12 text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center text-lg font-medium text-charcoal-light hover:text-charcoal transition-colors group"
          >
            View all projects
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
