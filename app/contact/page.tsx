'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, Phone, MapPin } from 'lucide-react';
import { personalInfo } from '@/data/siteData';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function ContactPage() {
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
              Get in Touch
            </h1>
            <p className="text-xl sm:text-2xl text-slate leading-relaxed">
              Interested in discussing marketing opportunities or creative collaborations?
              Let's connect.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24">
        <div className="editorial-container">
          <div className="max-w-3xl mx-auto">
            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-6 mb-16">
              <motion.a
                href={`mailto:${personalInfo.email}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="group bg-surface border border-border rounded-sm p-8 hover:border-accent-500 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-accent-50 rounded-full group-hover:bg-accent-100 transition-colors">
                    <Mail className="w-6 h-6 text-accent-500" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-charcoal">Email</h3>
                </div>
                <p className="text-lg text-charcoal-light group-hover:text-accent-600 transition-colors">
                  {personalInfo.email}
                </p>
              </motion.a>

              <motion.a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="group bg-surface border border-border rounded-sm p-8 hover:border-accent-500 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-accent-50 rounded-full group-hover:bg-accent-100 transition-colors">
                    <Linkedin className="w-6 h-6 text-accent-500" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-charcoal">
                    LinkedIn
                  </h3>
                </div>
                <p className="text-lg text-charcoal-light group-hover:text-accent-600 transition-colors">
                  Connect on LinkedIn
                </p>
              </motion.a>
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-surface border border-border rounded-sm p-8"
            >
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-6">
                Additional Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-accent-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-light mb-1">Phone</p>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-lg text-charcoal-light hover:text-accent-600 transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-light mb-1">Location</p>
                    <p className="text-lg text-charcoal-light">{personalInfo.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-16"
            >
              <h3 className="font-serif text-3xl font-bold text-charcoal mb-8 text-center">
                Send a Message
              </h3>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Form functionality to be implemented');
                }}
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 border border-border rounded-sm bg-surface text-charcoal focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-charcoal mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-border rounded-sm bg-surface text-charcoal focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 border border-border rounded-sm bg-surface text-charcoal focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-charcoal mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full px-4 py-3 border border-border rounded-sm bg-surface text-charcoal focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-colors resize-none"
                    required
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-charcoal text-surface rounded-sm font-medium hover:bg-charcoal-light transition-colors"
                  >
                    Send Message
                  </button>
                </div>
              </form>

              <p className="text-center text-sm text-slate-light mt-6">
                Form functionality will be connected to email service
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
