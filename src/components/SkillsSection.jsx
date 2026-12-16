import React from 'react';
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiGithub,
  SiFigma,
  SiWordpress,
  SiVite,
} from 'react-icons/si';
import { FaCss3Alt, FaCode } from 'react-icons/fa';
import { motion } from 'framer-motion';

const skills = {
  frontend: [
    { name: 'React', icon: SiReact, color: 'text-[#2DD881]' },
    { name: 'JavaScript', icon: SiJavascript, color: 'text-amber-400' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-teal-300' },
    { name: 'HTML5', icon: SiHtml5, color: 'text-orange-400' },
    { name: 'CSS3', icon: FaCss3Alt, color: 'text-sky-400' },
  ],
  tools: [
    { name: 'GitHub', icon: SiGithub, color: 'text-[#F8FAFC]' },
    { name: 'VS Code', icon: FaCode, color: 'text-[#2DD881]' },
    { name: 'Figma', icon: SiFigma, color: 'text-emerald-300' },
    { name: 'WordPress', icon: SiWordpress, color: 'text-sky-300' },
    { name: 'Vite', icon: SiVite, color: 'text-[#BDF9D8]' },
  ],
};

const SkillCard = ({ skill, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.06 }}
    whileHover={{ y: -4 }}
    className="group bg-[#222627] border border-white/[0.08] hover:border-[#2DD881]/40 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3.5 transition-all duration-200 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
  >
    <div className="w-14 h-14 rounded-2xl bg-[#17191B] border border-white/[0.06] group-hover:border-[#2DD881]/30 flex items-center justify-center transition-colors">
      <div className={`text-3xl ${skill.color} transition-transform duration-300 group-hover:scale-110`}>
        <skill.icon />
      </div>
    </div>
    <h3 className="text-[#F8FAFC] font-semibold tracking-wide text-sm md:text-base">
      {skill.name}
    </h3>
  </motion.div>
);

const SkillsSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-[#1B1F20] border-t border-white/[0.06]">
      {/* Subtle Ambient Emerald Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[620px] h-[360px] bg-[#2DD881]/[0.04] rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD881] mb-3"
          >
            TECH STACK
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl font-extrabold text-[#F8FAFC] mb-4 tracking-tight"
          >
            Technologies I <span className="text-gradient">Work With</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-base md:text-lg text-[#BFC7C5] max-w-2xl mx-auto leading-relaxed"
          >
            I leverage the latest tools and frameworks to build exceptional digital experiences that are both beautiful and functional.
          </motion.p>
        </div>

        {/* Frontend Skills Grid */}
        <div className="mb-14">
          <div className="flex items-center mb-7">
            <div className="h-[2px] w-8 bg-[#2DD881] mr-3 rounded-full" />
            <h3 className="text-lg md:text-xl font-bold text-[#F8FAFC]">
              Frontend Development
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {skills.frontend.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        <div>
          <div className="flex items-center mb-7">
            <div className="h-[2px] w-8 bg-[#10B981] mr-3 rounded-full" />
            <h3 className="text-lg md:text-xl font-bold text-[#F8FAFC]">
              Tools &amp; Ecosystem
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {skills.tools.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index + 5} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
