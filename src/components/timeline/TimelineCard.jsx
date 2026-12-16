import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  LuBuilding2,
  LuCalendar,
  LuChevronDown,
  LuExternalLink,
  LuGithub,
  LuAward,
  LuSparkles,
} from 'react-icons/lu';
import { KIND_STYLES } from '../../data/journeyTimeline';

const TimelineCard = ({ item, index, isLeft, onOpenCertificate }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const style = KIND_STYLES[item.kind] || KIND_STYLES.experience;
  const Icon = item.icon;
  const hasDetails = Boolean(item.details);

  return (
    <motion.div
      layout={!prefersReducedMotion}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 24, x: isLeft ? -16 : 16 }
      }
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.45, delay: Math.min(index * 0.05, 0.25), ease: 'easeOut' }
      }
      className="group relative"
    >
      {/* Subtle Ambient Hover Glow */}
      <div className="absolute -inset-px rounded-[21px] bg-gradient-to-br from-[#2DD881]/25 via-[#10B981]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur-[1px]" />

      <article className="relative bg-[#1E2926]/95 backdrop-blur-md border border-[#10B981]/15 group-hover:border-[#2DD881]/45 rounded-[20px] p-6 sm:p-7 shadow-[0_14px_38px_rgba(0,0,0,0.32)] group-hover:shadow-[0_18px_44px_rgba(16,185,129,0.12)] transition-all duration-300 group-hover:-translate-y-1 overflow-hidden">
        {/* Top Accent Strip Differentiating Milestone Kind */}
        <div
          className={`absolute top-0 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r ${style.accentLineClass} opacity-65 group-hover:opacity-100 transition-opacity`}
        />

        {/* Top Meta Row: Category Pill + Status Badge + Date */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] border ${style.badgeClass}`}
            >
              {style.label}
            </span>

            {item.status && (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                  item.isCurrent
                    ? 'bg-[#2DD881]/15 text-[#2DD881] border-[#2DD881]/35'
                    : 'bg-[#151F1D]/80 text-[#BFC7C5] border-white/[0.08]'
                }`}
              >
                {item.isCurrent && (
                  <span className="relative flex h-2 w-2">
                    {!prefersReducedMotion && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD881] opacity-75" />
                    )}
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2DD881]" />
                  </span>
                )}
                <span>{item.status}</span>
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#151F1D] border border-[#10B981]/20 text-[#BDF9D8] text-xs font-semibold whitespace-nowrap">
            <LuCalendar size={12} className="text-[#2DD881]" />
            <span>{item.year}</span>
          </span>
        </div>

        {/* Header: Icon + Title + Organization */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${style.iconBgClass}`}
          >
            <Icon size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] leading-snug group-hover:text-[#BDF9D8] transition-colors">
              {item.title}
            </h3>
            <div className="flex items-center gap-1.5 text-sm font-medium text-[#2DD881] mt-1">
              <LuBuilding2 size={14} className="shrink-0 opacity-85" />
              <span className={item.kind === 'experience' ? 'break-words' : 'truncate'}>{item.subtitle}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-[15px] text-[#BFC7C5] leading-relaxed mb-5">
          {item.description}
        </p>

        {/* Tech / Skill Badges */}
        {item.skills?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-full bg-[#151F1D]/90 border border-[#10B981]/15 text-[#BFC7C5] text-[11px] font-medium hover:border-[#2DD881]/35 hover:text-[#F8FAFC] transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Expandable Additional Details Trigger */}
        {hasDetails && (
          <div className="pt-3.5 border-t border-[#10B981]/15">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls={`milestone-details-${item.id}`}
              className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#2DD881] hover:text-[#BDF9D8] py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD881] rounded-lg cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-1.5">
                <LuSparkles size={13} />
                <span>{isExpanded ? 'Hide Details' : 'View Key Highlights'}</span>
              </span>
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
                className="inline-flex items-center justify-center"
              >
                <LuChevronDown size={16} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={`milestone-details-${item.id}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.28, ease: 'easeInOut' }
                  }
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-3 text-sm text-[#BFC7C5]">
                    {item.details.summary && (
                      <p className="leading-relaxed text-[#BFC7C5]/95">
                        {item.details.summary}
                      </p>
                    )}

                    {item.details.highlights?.length > 0 && (
                      <ul className="space-y-1.5">
                        {item.details.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-xs sm:text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2DD881] mt-1.5 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {(item.details.links || item.details.certificate) && (
                      <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        {item.details.links?.liveUrl && (
                          <a
                            href={item.details.links.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F] text-xs font-bold transition-colors"
                          >
                            <LuExternalLink size={13} />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {item.details.links?.githubUrl && (
                          <a
                            href={item.details.links.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#151F1D] border border-white/10 hover:border-[#2DD881]/50 text-[#F8FAFC] hover:text-[#2DD881] text-xs font-semibold transition-colors"
                          >
                            <LuGithub size={13} />
                            <span>GitHub</span>
                          </a>
                        )}
                        {item.details.certificate && onOpenCertificate && (
                          <button
                            type="button"
                            onClick={() => onOpenCertificate(item.details.certificate)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2DD881]/15 border border-[#2DD881]/35 hover:bg-[#2DD881]/25 text-[#BDF9D8] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <LuAward size={13} className="text-[#2DD881]" />
                            <span>View Certificate</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </article>
    </motion.div>
  );
};

export default TimelineCard;
