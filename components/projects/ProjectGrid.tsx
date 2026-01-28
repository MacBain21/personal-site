'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Project } from '@/data/types';
import { Badge } from '@/components/ui/Badge';
import { fadeInUp, scaleOnHover } from '@/lib/animations';

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
      {projects.map((project, index) => (
        <motion.div
          key={project.slug}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ delay: index * 0.1 }}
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
              <div className="relative h-64 overflow-hidden bg-canvas-dark">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="accent">{project.category}</Badge>
                  {project.company && (
                    <Badge variant="subtle">{project.company}</Badge>
                  )}
                </div>

                <h3 className="font-serif text-2xl font-bold text-charcoal mb-2 group-hover:text-accent-600 transition-colors">
                  {project.title}
                </h3>

                <p className="text-base text-charcoal-light mb-4 line-clamp-2">
                  {project.tagline}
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
  );
}
