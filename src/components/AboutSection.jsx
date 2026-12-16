import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiCode,
  FiLayers,
  FiZap,
  FiBriefcase,
  FiBookOpen,
  FiArrowRight,
  FiDownload,
} from 'react-icons/fi';

import { experiences } from '../data/experiences';
import { projects } from '../data/projects';

const stats = [
  { icon: FiCode, label: 'Projects', value: projects.length },
  { icon: FiLayers, label: 'Tech Stack', value: '10+' },
  { icon: FiZap, label: 'Learning', value: '∞' },
];

const experienceAndEducation = [
  ...experiences.map(item => ({ ...item, icon: FiBriefcase })),
  {
    id: 'bca-mdu',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Maharishi Dayanand University',
    period: '2024 - Present',
    description:
      'Pursuing degree with focus on software engineering, web technologies, and database management.',
    icon: FiBookOpen,
  },
];

const AboutSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#1B1F20] border-t border-white/[0.06]">
      {/* Subtle Ambient Emerald Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] bg-[#2DD881]/[0.05] rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[380px] h-[380px] bg-[#10B981]/[0.04] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Eyebrow, Heading, Biography, Verified Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-7"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD881] mb-3">
                WHO I AM
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#F8FAFC] tracking-tight leading-tight">
                About <span className="text-gradient">Me</span>
              </h2>
            </div>

            <div className="space-y-4 text-[#BFC7C5] text-base md:text-[17px] leading-relaxed">
              <p>
                I am a passionate Frontend Developer and BCA student dedicated to building
                high-performance, accessible, and visually stunning web applications. With a
                focus on React and modern CSS, I transform complex ideas into seamless digital
                experiences that prioritize user needs and business goals.
              </p>
            </div>

            {/* Verified Stats Grid */}
            <div className="grid grid-cols-3 gap-3.5 pt-1">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-[#222627] border border-white/[0.08] hover:border-[#2DD881]/35 rounded-2xl p-4 flex flex-col items-start gap-2 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#2DD881]/15 border border-[#2DD881]/25 text-[#2DD881] flex items-center justify-center">
                    <stat.icon size={17} />
                  </div>
                  <span className="text-2xl font-extrabold text-[#F8FAFC] tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#BFC7C5] font-semibold">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Links to full About & Resume */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#222627] border border-white/[0.1] hover:border-[#2DD881]/50 text-[#F8FAFC] hover:text-[#2DD881] text-sm font-semibold transition-all duration-200"
              >
                <span>Full Journey &amp; Timeline</span>
                <FiArrowRight size={16} />
              </Link>
              <a
                href="/Satish_Gupta_Resume_2026.pdf"
                download="Satish_Gupta_Resume_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-[#BFC7C5] hover:text-[#2DD881] text-sm font-semibold transition-colors"
              >
                <FiDownload size={16} />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Experience & Education */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="pb-4 mb-6 border-b border-[#2DD881]/30 flex items-center justify-between">
              <h3 className="text-2xl md:text-[28px] font-bold text-[#F8FAFC] tracking-tight">
                Experience &amp; Education
              </h3>
            </div>

            <div className="space-y-4">
              {experienceAndEducation.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-[#222627] border border-white/[0.08] hover:border-[#2DD881]/35 rounded-2xl p-5 sm:p-6 flex items-start gap-4 transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#2DD881]/15 border border-[#2DD881]/25 text-[#2DD881] flex items-center justify-center shrink-0 mt-0.5">
                    <item.icon size={20} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h4 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                        {item.title}
                      </h4>
                      <span className="px-3 py-1 rounded-full bg-[#2DD881]/15 border border-[#2DD881]/30 text-[#2DD881] text-xs font-semibold whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-[#BDF9D8]/90 mb-2">
                      {item.organization}{item.location && ` · ${item.location}`}
                    </p>
                    <p className="text-sm text-[#BFC7C5] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
