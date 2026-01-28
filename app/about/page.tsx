'use client';

import { motion } from 'framer-motion';
import { Metadata } from 'next';
import { education, personalInfo } from '@/data/siteData';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function AboutPage() {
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
              About Me
            </h1>
            <p className="text-xl sm:text-2xl text-slate leading-relaxed">
              I'm a marketer who believes in the power of research-driven storytelling
              and creative problem-solving.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="editorial-container">
          <div className="max-w-4xl mx-auto">
            {/* Two Column Layout */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid md:grid-cols-2 gap-12 mb-20"
            >
              {/* Left Column - Photo Placeholder */}
              <div className="relative h-96 md:h-auto bg-gradient-to-br from-accent-100 to-accent-200 rounded-sm"></div>

              {/* Right Column - Introduction */}
              <div className="space-y-6 text-lg text-charcoal-light leading-relaxed">
                <p>
                  I'm graduating from the University of Vermont's Grossman School of
                  Business in May 2025 with a marketing concentration, entrepreneurship
                  theme, and psychology minor. That combination isn't accidental—I'm
                  fascinated by how people think, what motivates them, and how businesses
                  can create genuine value.
                </p>
                <p>
                  My career so far has taken me across different industries—B2B SaaS,
                  clean energy, hospitality—but the thread connecting everything is a
                  focus on understanding audiences and crafting messages that resonate.
                  Whether I'm researching target companies for outbound campaigns,
                  creating content for a student entrepreneurship club, or explaining
                  solar energy to skeptical homeowners, I'm always asking:{' '}
                  <em>What does this person actually care about?</em>
                </p>
              </div>
            </motion.div>

            {/* The Work Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-8">
                The Work
              </h2>
              <div className="space-y-6 text-lg text-charcoal-light leading-relaxed">
                <p>
                  At Waterfield Tech, I got to blend traditional marketing research with
                  emerging AI tools. I used ChatGPT to analyze company websites and
                  competitive positioning at scale, then synthesized those insights into
                  messaging frameworks the sales team could actually use. It wasn't about
                  replacing human judgment—it was about augmenting it, doing in 30 minutes
                  what used to take hours, without sacrificing quality.
                </p>
                <p>
                  In clean energy sales at Royalty Renewables, I learned that even the
                  best product doesn't sell itself. Success came from listening more than
                  talking, understanding each homeowner's specific concerns, and building
                  trust through honesty rather than pressure. Enrolling 90+ households per
                  month wasn't about being pushy—it was about being helpful.
                </p>
                <p>
                  Leading Kappa Sigma as President taught me that strategy only matters if
                  you can execute. Managing a $50,000+ budget, coordinating 80+ members,
                  and navigating university relations required balancing long-term vision
                  with day-to-day operations. It was messy, challenging, and invaluable.
                </p>
              </div>
            </motion.div>

            {/* The Tools Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-20"
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-8">
                The Tools
              </h2>
              <div className="space-y-6 text-lg text-charcoal-light leading-relaxed">
                <p>
                  I'm comfortable with the standard marketing tech stack—HubSpot, Dynamics
                  365, ZoomInfo, LinkedIn Sales Navigator—but I'm especially interested in
                  how AI is changing research and content work. I've spent significant time
                  experimenting with ChatGPT for market analysis, and I'm constantly
                  looking for ways to use technology to work smarter without losing the
                  human touch.
                </p>
                <p>
                  I also have a creative background. I've been shooting photography and
                  editing short-form video for years, which has taught me visual
                  storytelling and how to communicate complex ideas quickly. When
                  everyone's attention span is measured in seconds, knowing how to create
                  compelling content matters.
                </p>
              </div>
            </motion.div>

            {/* Education Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-surface border border-border rounded-sm p-8 md:p-10 mb-20"
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-6">
                Education
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-charcoal">
                    {education.institution}
                  </h3>
                  <p className="text-lg text-slate">{education.degree}</p>
                  <p className="text-base text-slate-light">{education.field}</p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-base text-charcoal-light">
                  <span>{education.graduationDate}</span>
                  <span>GPA: {education.gpa}</span>
                </div>
                {education.honors && education.honors.length > 0 && (
                  <p className="text-base text-slate-light">
                    {education.honors.join(' • ')}
                  </p>
                )}
              </div>
            </motion.div>

            {/* Personal Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-8">
                Outside Work
              </h2>
              <div className="space-y-6 text-lg text-charcoal-light leading-relaxed">
                <p>
                  When I'm not working, I'm probably at the gym, behind a camera, in the
                  kitchen trying a new recipe, or on a pickleball court. I'm a huge
                  Christopher Nolan fan—the way he uses structure and time in storytelling
                  is endlessly fascinating. And yes, I'm one of those people who's really
                  into Volkswagens. There's something appealing about German engineering
                  and timeless design.
                </p>
                <p>
                  I believe in staying curious, trying new things, and constantly learning.
                  Whether that's a new marketing tool, a new recipe, or a new perspective
                  on how businesses create value, I'm always looking for what's next.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
