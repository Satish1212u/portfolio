import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  FiArrowRight,
  FiArrowDown,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiSend,
  FiCode,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import ProjectDetailsModal from '../components/ProjectDetailsModal';
import AboutSection from '../components/AboutSection';
import AchievementsSection from '../components/AchievementsSection';
import SkillsSection from '../components/SkillsSection';

import { projects, featuredProjects } from '../data/projects';

const Home = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full flex flex-col"
    >
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-1rem)] flex items-center overflow-hidden bg-hero-grid pt-28 pb-20 lg:pt-32 lg:pb-24">
        {/* Subtle Emerald Ambient Lighting */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#2DD881]/[0.07] blur-[140px]" />
          <div className="absolute top-1/4 right-[8%] w-[460px] h-[460px] rounded-full bg-[#2DD881]/[0.1] blur-[140px]" />
          <div className="absolute bottom-0 left-1/3 w-[380px] h-[240px] rounded-full bg-[#10B981]/[0.05] blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
            >
              {/* Availability Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#2DD881]/10 border border-[#2DD881]/25 text-[#BDF9D8] text-[11px] font-semibold tracking-[0.14em] uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD881] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2DD881]" />
                </span>
                <span>Available for Projects &amp; Collaborations</span>
              </div>

              {/* Animated Uppercase Role */}
              <div className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#2DD881] min-h-[24px] flex items-center">
                <TypeAnimation
                  sequence={[
                    'FRONTEND DEVELOPER',
                    2000,
                    'AUTOMATION ENGINEER',
                    2000,
                    'IT SUPPORT ENGINEER',
                    2000,
                    'WEB DEVELOPER',
                    2000,
                    'WORDPRESS DEVELOPER',
                    2000,
                  ]}
                  wrapper="span"
                  speed={52}
                  repeat={Infinity}
                />
              </div>

              {/* Heading */}
              <h1 className="text-5xl sm:text-6xl lg:text-[66px] font-extrabold tracking-tight leading-[1.08] text-[#F8FAFC]">
                I&apos;m <span className="text-gradient">Satish Gupta</span>
              </h1>

              {/* Existing Description */}
              <p className="max-w-xl text-base sm:text-lg text-[#BFC7C5] leading-relaxed">
                I build modern, responsive, and user-focused web experiences using React and cutting-edge frontend technologies.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F] font-bold text-sm transition-all duration-200 shadow-[0_8px_24px_rgba(45,216,129,0.24)] hover:shadow-[0_10px_28px_rgba(45,216,129,0.38)] hover:-translate-y-0.5"
                >
                  <span>View Projects</span>
                  <FiArrowDown size={16} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1B2321] hover:bg-[#222B28] border border-white/[0.12] hover:border-[#2DD881]/50 text-[#F8FAFC] font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Let&apos;s Talk</span>
                  <FiSend size={14} className="text-[#2DD881]" />
                </Link>

                <a
                  href="/Satish_Gupta_Resume_2026.pdf"
                  download="Satish_Gupta_Resume_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-transparent hover:bg-white/[0.04] border border-white/[0.1] hover:border-[#2DD881]/40 text-[#BFC7C5] hover:text-[#F8FAFC] font-medium text-sm transition-all duration-200"
                >
                  <FiDownload size={15} />
                  <span>Resume</span>
                </a>
              </div>

              {/* Social Links Row */}
              <div className="flex items-center gap-3 pt-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BFC7C5]/70 mr-1">
                  Connect:
                </span>
                <a
                  href="https://github.com/Satish1212u"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full bg-[#1C2422] border border-white/[0.1] hover:border-[#2DD881]/60 text-[#BFC7C5] hover:text-[#2DD881] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <FiGithub size={17} />
                </a>
                <a
                  href="https://www.linkedin.com/in/satish-gupta4141?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full bg-[#1C2422] border border-white/[0.1] hover:border-[#2DD881]/60 text-[#BFC7C5] hover:text-[#2DD881] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <FiLinkedin size={17} />
                </a>
                <a
                  href="mailto:satishgupta6796@gmail.com"
                  aria-label="Email"
                  className="w-10 h-10 rounded-full bg-[#1C2422] border border-white/[0.1] hover:border-[#2DD881]/60 text-[#BFC7C5] hover:text-[#2DD881] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <FiMail size={17} />
                </a>
              </div>
            </motion.div>

            {/* Right Column: Framed Portrait & Floating Glassmorphism Badge */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Soft Emerald Background Glow */}
                <div className="absolute -inset-4 rounded-[36px] bg-[#2DD881]/20 blur-[55px] opacity-60 pointer-events-none" />

                {/* Rounded Portrait Frame */}
                <div className="relative w-[300px] sm:w-[350px] lg:w-[375px] h-[360px] sm:h-[420px] lg:h-[440px] rounded-[28px] overflow-hidden border border-[#2DD881]/45 bg-[#222627] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                  <img
                    src="/Satishg pf img.png"
                    alt="Satish Gupta"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/Satish pf 2.png';
                    }}
                  />
                  {/* Subtle bottom vignette inside frame */}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#151F1D]/55 to-transparent pointer-events-none" />
                </div>

                {/* Floating Dark Glassmorphism Badge */}
                <motion.div
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="absolute -bottom-4 -left-3 sm:-left-6 z-20 bg-[#17191B]/90 backdrop-blur-xl border border-white/[0.1] rounded-2xl px-4 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.5)] flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2DD881]/15 border border-[#2DD881]/30 text-[#2DD881] flex items-center justify-center shrink-0">
                    <FiCode size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#F8FAFC] leading-tight">
                      {projects.length} Projects
                    </p>
                    <p className="text-xs text-[#BFC7C5] mt-0.5">
                      React, AI &amp; Web Apps
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About & Experience Section */}
      <AboutSection />

      {/* Featured Projects Section */}
      <section id="featured-projects" className="py-24 relative overflow-hidden bg-[#151F1D] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD881] mb-3">
                SELECTED WORK
              </p>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3 text-[#F8FAFC]">
                Featured <span className="text-gradient">Projects</span>
              </h2>
              <p className="text-base md:text-lg text-[#BFC7C5] max-w-2xl">
                Explore {featuredProjects.length} projects across cloud infrastructure, web development and automation.
              </p>
            </div>
            <Link
              to="/projects"
              className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#222627] border border-white/[0.08] hover:border-[#2DD881]/45 text-[#F8FAFC] hover:text-[#2DD881] font-semibold text-sm transition-all duration-200"
            >
              <span>View all works</span>
              <FiArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          <div className="mt-10 flex justify-center md:hidden">
            <Link
              to="/projects"
              className="px-7 py-3 rounded-full bg-[#222627] border border-[#2DD881]/40 text-[#2DD881] font-semibold text-sm hover:bg-[#2DD881] hover:text-[#0B120F] transition-colors"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      <SkillsSection />
      <AchievementsSection />

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </motion.div>
  );
};

export default Home;
