'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { interests } from '@/data/siteData';
import { fadeInUp } from '@/lib/animations';

export function PersonalDimension() {
  return (
    <section className="py-section-md bg-surface">
      <div className="editorial-container">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Outside the brief
          </h2>
          <p className="text-base sm:text-lg text-slate">
            {"When I'm not working on marketing campaigns"}
          </p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto"
        >
          {interests.map((interest, index) => {
            const IconComponent = Icons[interest.icon as keyof typeof Icons] as React.ComponentType<{ size?: number; className?: string }>;

            return (
              <motion.div
                key={interest.name}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="flex items-center gap-2 px-4 py-3 bg-canvas border border-border rounded-full hover:border-accent-500 hover:bg-accent-50 transition-all duration-300 cursor-default">
                  {IconComponent && (
                    <IconComponent size={18} className="text-slate group-hover:text-accent-600 transition-colors" />
                  )}
                  <span className="text-sm font-medium text-charcoal-light group-hover:text-charcoal transition-colors">
                    {interest.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
