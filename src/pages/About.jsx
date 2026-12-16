import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import EducationJourneySection from '../components/timeline/EducationJourneySection';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full flex flex-col bg-[#151F1D] pt-32 pb-24 relative overflow-x-clip"
    >
      {/* Subtle Emerald Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-16 left-1/4 w-[480px] h-[360px] bg-[#2DD881]/[0.05] rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Intro Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24"
        >
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD881] mb-3">
                WHO I AM
              </p>
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
                About <span className="text-gradient">Me</span>
              </h1>
            </div>

            <div className="space-y-4 text-[#BFC7C5] text-base md:text-lg leading-relaxed">
              <p>
                Hello! I&apos;m Satish Gupta — a passionate Frontend Developer and BCA student focused on building modern, scalable, and visually engaging web experiences.
              </p>
              <p>
                My journey into web development began with curiosity about how digital products work, which quickly evolved into a deep passion for creating impactful user experiences through code.
              </p>
              <p>
                I specialize in crafting responsive and high-performance frontend applications using React, Vite, Tailwind CSS, and modern web technologies. From sleek UI designs to smooth interactions, I enjoy combining creativity with functionality to build websites that feel both premium and intuitive.
              </p>
              <p>
                Beyond development, I actively participate in hackathons, explore emerging technologies, and continuously improve my skills by building real-world projects that solve meaningful problems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/Satish_Gupta_Resume_2026.pdf"
                download="Satish_Gupta_Resume_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F] font-bold text-sm transition-all duration-200 shadow-[0_8px_24px_rgba(45,216,129,0.22)]"
              >
                <FiDownload size={16} />
                <span>Download Resume</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#222627] border border-white/[0.1] hover:border-[#2DD881]/50 text-[#F8FAFC] hover:text-[#2DD881] font-semibold text-sm transition-all duration-200"
              >
                <span>Let&apos;s Connect</span>
                <FiArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[32px] bg-[#2DD881]/15 blur-[50px] pointer-events-none" />
              <div className="relative w-72 sm:w-80 h-88 sm:h-96 rounded-[28px] overflow-hidden border border-[#2DD881]/40 bg-[#222627] shadow-2xl">
                <img
                  src="/Satish pf 2.png"
                  alt="Satish Gupta"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/Satishg pf img.png';
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Redesigned Interactive Education & Journey Timeline */}
        <EducationJourneySection />
      </div>
    </motion.div>
  );
};

export default About;
