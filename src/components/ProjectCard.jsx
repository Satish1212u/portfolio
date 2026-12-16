import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { ProjectLinks, ProjectPreview, ProjectTags } from './ProjectContent';

export default function ProjectCard({ project, index, onSelect, ref }) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      ref={ref}
      layout={reduced ? false : 'position'}
      initial={{ opacity: 0, y: reduced ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.15 } }}
      transition={reduced ? { duration: 0 } : { duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
      className="min-w-0 h-full"
    >
      <div className="group relative bg-[#222627] rounded-3xl overflow-hidden border border-white/[0.08] hover:border-[#2DD881]/40 flex flex-col h-full transition-colors shadow-[0_12px_32px_rgba(0,0,0,0.28)]">
        <div className="aspect-video bg-[#17191B] overflow-hidden border-b border-white/10">
          <ProjectPreview project={project} />
        </div>
        <div className="flex flex-col flex-1 p-5 sm:p-6">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#2DD881] font-semibold mb-2">{project.categories[0]}</p>
          <h3 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#2DD881] transition-colors">{project.title}</h3>
          <p className="mt-2 mb-5 text-sm text-[#BFC7C5] leading-relaxed">{project.description}</p>
          <ProjectTags project={project} />
          <div className="mt-auto pt-5">
            <div className="flex flex-wrap gap-2 items-center pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`View details for ${project.title}`}
                className="inline-flex items-center gap-1 mr-auto py-2 text-sm font-semibold text-[#2DD881] cursor-pointer after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#2DD881] after:rounded-3xl"
              >
                Details <FiArrowUpRight />
              </button>
              <div className="relative flex flex-wrap gap-2 empty:hidden">
                <ProjectLinks project={project} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
