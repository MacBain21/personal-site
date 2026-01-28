'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { stats } from '@/data/siteData';
import { fadeInUp } from '@/lib/animations';

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Extract numeric value for animation
  const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''));
  const hasComma = stat.value.includes(',');
  const hasDollar = stat.value.includes('$');

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = numericValue;
      const duration = 2000; // 2 seconds
      const increment = end / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, numericValue]);

  const formatNumber = (num: number) => {
    if (hasComma && num >= 1000) {
      return num.toLocaleString();
    }
    return num.toString();
  };

  return (
    <motion.div
      ref={ref}
      variants={fadeInUp}
      transition={{ delay: index * 0.1 }}
      className="text-center"
    >
      <div className="text-3xl sm:text-4xl font-bold text-charcoal font-serif mb-2">
        {hasDollar && '$'}
        {isInView ? formatNumber(count) : '0'}
        {stat.suffix}
      </div>
      <div className="text-sm sm:text-base text-slate-light">{stat.label}</div>
    </motion.div>
  );
}

export function ProofStrip() {
  return (
    <section className="py-12 md:py-16 bg-surface border-y border-border-subtle">
      <div className="editorial-container">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16"
        >
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
