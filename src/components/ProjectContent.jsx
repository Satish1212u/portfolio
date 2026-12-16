import { FiArrowRight, FiBookOpen, FiCheckCircle, FiExternalLink, FiGithub, FiMail, FiCpu, FiGrid, FiLayers, FiBarChart2 } from 'react-icons/fi';

export function ProjectPreview({ project, expanded = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        loading={expanded ? 'eager' : 'lazy'}
        className={expanded || project.imageFit === 'contain'
          ? 'w-full h-full object-contain'
          : 'w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.035]'}
      />
    );
  }

  const icons = project.tags.includes('Gmail')
    ? [FiMail, FiCpu, FiCheckCircle]
    : [FiGrid, FiLayers, FiBarChart2];

  return (
    <span className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,#21483a,#111b19)] text-[#2DD881]">
      {project.steps ? (
        <span className="flex flex-col items-center gap-5">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em]">Workflow</span>
          <span className="flex items-start gap-1.5 sm:gap-3">
            {project.steps.map((label, i) => {
              const Icon = icons[i];
              return (
                <span key={label} className="flex gap-1.5 sm:gap-3">
                  {i > 0 && <FiArrowRight className="mt-4 opacity-70" />}
                  <span className="flex flex-col items-center gap-2 text-xs text-white">
                    <Icon size={48} className="rounded-xl border border-[#2DD881]/35 bg-[#151F1D] p-3 text-[#2DD881]" />
                    {label}
                  </span>
                </span>
              );
            })}
          </span>
        </span>
      ) : <FiBookOpen size={60} strokeWidth={1.2} />}
    </span>
  );
}

export function ProjectTags({ project }) {
  if (!project.tags.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {project.tags.map(tag => (
        <li key={tag} className="px-2.5 py-1 text-xs font-medium bg-[#17191B] text-[#BFC7C5] border border-white/10 rounded-full">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project }) {
  const style = 'inline-flex items-center justify-center gap-1.5 text-xs font-semibold rounded-full py-2.5 px-3 transition-colors';
  return (
    <>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className={`${style} bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F]`}>
          <FiExternalLink size={15} /> {project.liveLabel || 'Live Demo'}
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className={`${style} bg-[#17191B] border border-white/10 text-white hover:border-[#2DD881]/50 hover:text-[#2DD881]`}>
          <FiGithub size={15} /> GitHub
        </a>
      )}
    </>
  );
}
