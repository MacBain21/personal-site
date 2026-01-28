'use client';

import { motion } from 'framer-motion';
import { Briefcase, Users } from 'lucide-react';
import { experiences, leadership } from '@/data/siteData';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

interface ExperienceItemProps {
  experience: typeof experiences[0];
  index: number;
}

function ExperienceItem({ experience, index }: ExperienceItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-8 pb-12 border-l-2 border-border last:pb-0"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-accent-500 border-4 border-canvas" />

      {/* Content */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-charcoal">
              {experience.title}
            </h3>
            <p className="text-lg font-medium text-slate">{experience.company}</p>
          </div>
          <span className="text-sm text-slate-light whitespace-nowrap">
            {experience.startDate} – {experience.current ? 'Present' : experience.endDate}
          </span>
        </div>

        <p className="text-base text-charcoal-light leading-relaxed">
          {experience.description}
        </p>

        {experience.achievements && experience.achievements.length > 0 && (
          <ul className="space-y-2 mt-4">
            {experience.achievements.map((achievement, i) => (
              <li
                key={i}
                className="text-base text-charcoal-light flex items-start gap-2 leading-relaxed"
              >
                <span className="text-accent-500 mt-1.5 flex-shrink-0">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

export default function ExperiencePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-canvas to-surface">
        <div className="editorial-container">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-charcoal mb-8">
              Experience
            </h1>
            <p className="text-xl sm:text-2xl text-slate leading-relaxed">
              A track record in marketing research, customer engagement, and leadership
            </p>
          </motion.div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="py-16 md:py-24">
        <div className="editorial-container">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-12"
            >
              <Briefcase className="w-8 h-8 text-accent-500" />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                Professional
              </h2>
            </motion.div>

            <div className="space-y-0">
              {experiences.map((experience, index) => (
                <ExperienceItem
                  key={experience.id}
                  experience={experience}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Experience */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="editorial-container">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-12"
            >
              <Users className="w-8 h-8 text-accent-500" />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                Leadership
              </h2>
            </motion.div>

            <div className="space-y-0">
              {leadership.map((experience, index) => (
                <ExperienceItem
                  key={experience.id}
                  experience={experience}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
