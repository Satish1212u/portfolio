import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiBriefcase } from 'react-icons/fi';

import { experiences } from '../data/experiences';

const primarySkills = [
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'React', level: 80 },
  { name: 'WordPress', level: 75 },
];

const learningSkills = [
  { name: 'C' },
  { name: 'C++' },
  { name: 'Python' },
];

const SkillCard = ({ skill, index }) => (
  <motion.div
    initial={{ y: 18, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.45, delay: index * 0.08 }}
    className="p-6 rounded-2xl bg-[#222627] border border-white/[0.08] hover:border-[#2DD881]/40 hover:-translate-y-1 transition-all duration-300"
  >
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-lg font-bold text-[#F8FAFC]">{skill.name}</h3>
      {skill.level && (
        <span className="px-2.5 py-0.5 rounded-full bg-[#2DD881]/15 border border-[#2DD881]/30 text-xs font-semibold text-[#2DD881]">
          {skill.level}%
        </span>
      )}
    </div>

    {skill.level && (
      <div className="w-full bg-[#17191B] rounded-full h-2.5 overflow-hidden border border-white/[0.05]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{
            duration: 0.9,
            delay: 0.35 + index * 0.08,
            ease: 'easeOut',
          }}
          className="h-2.5 rounded-full bg-gradient-to-r from-[#10B981] via-[#2DD881] to-[#BDF9D8]"
        />
      </div>
    )}
  </motion.div>
);

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full min-h-screen bg-[#151F1D] pt-32 pb-24 flex flex-col items-center relative overflow-hidden"
    >
      {/* Subtle Ambient Emerald Lighting */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[560px] h-[340px] bg-[#2DD881]/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD881] mb-3"
          >
            CAPABILITIES &amp; EXPERIENCE
          </motion.p>
          <motion.h1
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4 text-[#F8FAFC] tracking-tight"
          >
            My <span className="text-gradient">Skills</span>
          </motion.h1>
          <motion.p
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.08 }}
            className="text-base md:text-lg text-[#BFC7C5] max-w-2xl mx-auto"
          >
            A look at my technical expertise and the tools I use to build modern digital experiences.
          </motion.p>
        </div>

        {/* Primary Skills */}
        <div className="mb-16">
          <div className="flex items-center mb-7">
            <div className="h-[2px] w-8 bg-[#2DD881] mr-3 rounded-full" />
            <h2 className="text-2xl font-bold text-[#F8FAFC]">Primary Skills</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {primarySkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>

        {/* Currently Learning */}
        <div className="mb-16">
          <div className="flex items-center mb-7">
            <div className="h-[2px] w-8 bg-[#10B981] mr-3 rounded-full" />
            <h2 className="text-2xl font-bold text-[#F8FAFC]">Currently Learning</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {learningSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.4 + index * 0.08 }}
                className="p-6 rounded-2xl bg-[#222627] border border-white/[0.08] hover:border-[#2DD881]/40 flex items-center justify-center gap-3.5 transition-all duration-200"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD881] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2DD881]" />
                </span>
                <h3 className="text-xl font-bold text-[#F8FAFC]">{skill.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mb-16">
          <div className="flex items-center mb-7">
            <div className="h-[2px] w-8 bg-[#2DD881] mr-3 rounded-full" />
            <h2 className="text-2xl font-bold text-[#F8FAFC]">Experience</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-[#222627] border border-white/[0.08] hover:border-[#2DD881]/40 hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#2DD881]/15 border border-[#2DD881]/25 text-[#2DD881] flex items-center justify-center shrink-0 mt-0.5">
                  <FiBriefcase size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-1.5">
                    <h3 className="text-lg font-bold text-[#F8FAFC]">{exp.title}</h3>
                    <span className="px-3 py-1 rounded-full bg-[#2DD881]/15 border border-[#2DD881]/30 text-[#2DD881] text-xs font-semibold">
                      {exp.period}
                    </span>
                  </div>
                  <p className="font-medium text-sm text-[#BDF9D8]/90 mb-2">
                    {exp.organization} · {exp.location}
                  </p>
                  <p className="text-[#BFC7C5] text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Download Resume */}
        <div className="flex justify-center pt-4">
          <motion.a
            href="/Satish_Gupta_Resume_2026.pdf"
            download="Satish_Gupta_Resume_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F] font-bold text-sm shadow-[0_8px_24px_rgba(45,216,129,0.24)] transition-colors"
          >
            <FiDownload size={18} />
            <span>Download Resume</span>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
