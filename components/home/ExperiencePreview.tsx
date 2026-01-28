'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Briefcase } from 'lucide-react';
import { experiences } from '@/data/siteData';
import { fadeInUp } from '@/lib/animations';

export function ExperiencePreview() {
  // Get featured experiences
  const featuredExperiences = experiences.filter((exp) => exp.featured).slice(0, 3);

  return (
    <section className="py-section-lg bg-canvas">
      <div className="editorial-container">
        {/* Section Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-12"
        >
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal mb-4">
            Experience
          </h2>
          <p className="text-lg sm:text-xl text-slate max-w-2xl">
            Recent roles in marketing, sales, and customer engagement
          </p>
        </motion.div>

        {/* Experience List */}
        <div className="space-y-6 mb-12">
          {featuredExperiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: index * 0.15 }}
              className="group"
            >
              <div className="bg-surface border border-border rounded-lg p-6 sm:p-8 hover:border-accent-500/20 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="hidden sm:block p-3 bg-canvas rounded-lg">
                    <Briefcase className="w-6 h-6 text-accent-500" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-charcoal mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-base sm:text-lg font-medium text-slate">
                          {exp.company}
                        </p>
                      </div>
                      <div className="text-sm text-slate-light mt-2 sm:mt-0">
                        {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                      </div>
                    </div>

                    <p className="text-base text-charcoal-light">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center"
        >
          <Link
            href="/experience"
            className="inline-flex items-center text-lg font-medium text-charcoal-light hover:text-charcoal transition-colors group"
          >
            View full experience
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
