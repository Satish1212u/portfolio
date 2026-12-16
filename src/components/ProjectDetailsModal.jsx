import { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { ProjectLinks, ProjectPreview, ProjectTags } from './ProjectContent';

export default function ProjectDetailsModal({ project, onClose }) {
  const dialog = useRef(null);

  useLayoutEffect(() => {
    if (!project) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  if (!project) return null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={event => { if (event.target === dialog.current) onClose(); }}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl bg-[#222627] text-[#F8FAFC] border border-white/10 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-md"
    >
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-10 p-3 rounded-full bg-[#17191B]/90 hover:bg-[#2DD881] hover:text-[#0B120F] border border-white/10 cursor-pointer"
        >
          <FiX size={18} />
        </button>
        <div className="aspect-video bg-[#17191B]">
          <ProjectPreview project={project} expanded />
        </div>
        <div className="p-5 sm:p-8 space-y-4">
          <p className="text-xs leading-relaxed font-semibold text-[#2DD881]">{project.categories.join(' · ')}</p>
          <h2 id="project-title" className="text-2xl sm:text-3xl font-bold">{project.title}</h2>
          <p className="leading-relaxed">{project.description}</p>
          {project.details && <p className="text-sm leading-relaxed text-[#BFC7C5]">{project.details}</p>}
          <ProjectTags project={project} />
          <div className="flex flex-wrap gap-3 empty:hidden">
            <ProjectLinks project={project} />
          </div>
        </div>
      </motion.div>
    </dialog>
  );
}
