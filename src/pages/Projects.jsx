import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import ProjectDetailsModal from '../components/ProjectDetailsModal';

import { categories, projectsFor } from '../data/projects';

const Projects = () => {
  const [filter, setFilter] = useState(categories[0]);
  const [selectedProject, setSelectedProject] = useState(null);
  const filteredProjects = projectsFor(filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full flex flex-col bg-[#151F1D] pt-32 pb-24 relative overflow-hidden"
    >
      {/* Subtle Ambient Emerald Lighting */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[340px] bg-[#2DD881]/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="text-center mb-7 sm:mb-14">
          <motion.p
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD881] mb-3"
          >
            PORTFOLIO
          </motion.p>
          <motion.h1
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4 text-[#F8FAFC] tracking-tight"
          >
            My <span className="text-gradient">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.08 }}
            className="text-base md:text-lg text-[#BFC7C5] max-w-2xl mx-auto leading-relaxed"
          >
            Explore my work in cloud infrastructure, automation, AI and web development.
          </motion.p>
        </div>

        <select
          aria-label="Filter projects by category"
          value={filter}
          onChange={event => setFilter(event.target.value)}
          className="sm:hidden block w-full mb-7 px-4 py-3 rounded-xl bg-[#222627] border border-[#2DD881]/40 text-[#2DD881] font-semibold"
        >
          {categories.map(category => (
            <option key={category} value={category}>{category} ({projectsFor(category).length})</option>
          ))}
        </select>
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.14 }}
          className="hidden sm:flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer border ${
                filter === cat
                  ? 'bg-[#2DD881] border-transparent text-[#0B120F]'
                  : 'bg-[#222627] border-white/10 text-[#BFC7C5] hover:border-[#2DD881]/40 hover:text-white'
              }`}
            >
              {cat} <span className="ml-1 tabular-nums opacity-80">{projectsFor(cat).length}</span>
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </motion.div>
  );
};

export default Projects;
