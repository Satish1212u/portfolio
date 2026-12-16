import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import {
  LuGraduationCap,
  LuBriefcase,
  LuAward,
  LuCompass,
  LuX,
} from 'react-icons/lu';
import {
  JOURNEY_MILESTONES,
  TIMELINE_FILTERS,
  KIND_STYLES,
} from '../../data/journeyTimeline';
import TimelineFilters from './TimelineFilters';
import TimelineCard from './TimelineCard';

const careerOverview = [
  {
    icon: LuGraduationCap,
    label: 'Education',
    value: 'BCA · MDU (2024–Present)',
  },
  {
    icon: LuBriefcase,
    label: 'Current Role',
    value: 'Web Dev Intern · Synent',
  },
  {
    icon: LuAward,
    label: 'Recognition',
    value: '3rd Place · HackForge 2K25',
  },
  {
    icon: LuCompass,
    label: 'Journey Span',
    value: '2021 – Present',
  },
];

const EducationJourneySection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeCertificate, setActiveCertificate] = useState(null);
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const filterCounts = useMemo(() => {
    const counts = {};
    for (const filter of TIMELINE_FILTERS) {
      counts[filter.id] = JOURNEY_MILESTONES.filter((m) =>
        m.categories.includes(filter.id)
      ).length;
    }
    return counts;
  }, []);

  const filteredMilestones = useMemo(
    () =>
      JOURNEY_MILESTONES.filter((item) =>
        item.categories.includes(activeFilter)
      ),
    [activeFilter]
  );

  useEffect(() => {
    if (!activeCertificate) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCertificate(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCertificate]);

  return (
    <section
      aria-labelledby="education-journey-heading"
      className="pt-20 pb-8 border-t border-white/[0.08] relative"
    >
      {/* Subtle Ambient Emerald Lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[560px] h-[340px] bg-[#2DD881]/[0.05] rounded-full blur-[140px]" />
        <div className="absolute bottom-24 right-0 w-[360px] h-[360px] bg-[#10B981]/[0.04] rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10">
        {/* Section Introduction */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD881] mb-3">
            CAREER &amp; ACADEMIC TIMELINE
          </p>
          <h2
            id="education-journey-heading"
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-gradient"
          >
            Education &amp; Journey
          </h2>
          <p className="text-base md:text-lg text-[#BFC7C5] leading-relaxed">
            A chronological overview of my academic progression, production frontend roles, hackathon milestones, and foundational engineering certifications.
          </p>
        </div>

        {/* Compact Career Overview Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-12">
          {careerOverview.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-[#1E2926]/85 backdrop-blur-md border border-[#10B981]/15 rounded-[18px] px-4 py-3.5 flex items-center gap-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#2DD881]/15 border border-[#2DD881]/30 text-[#2DD881] flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2DD881]">
                    {stat.label}
                  </p>
                  <p className="text-sm font-semibold text-[#F8FAFC] truncate">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Category Filters */}
        <div className="mb-14">
          <TimelineFilters
            filters={TIMELINE_FILTERS}
            activeFilter={activeFilter}
            onChange={setActiveFilter}
            counts={filterCounts}
          />
        </div>

        {/* Timeline Track & Milestones */}
        <div ref={timelineRef} className="relative">
          {/* Background Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 md:left-1/2 -translate-x-1/2 w-[2px] bg-[#10B981]/15 rounded-full"
          />

          {/* Scroll-Animated Emerald Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : smoothProgress,
            }}
            className="origin-top absolute top-2 bottom-2 left-5 md:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#2DD881] via-[#10B981] to-[#BDF9D8] rounded-full shadow-[0_0_16px_rgba(45,216,129,0.5)]"
          />

          <div className="space-y-8 md:space-y-12">
            <AnimatePresence mode="popLayout">
              {filteredMilestones.map((item, index) => {
                const isLeft = index % 2 === 0;
                const style = KIND_STYLES[item.kind] || KIND_STYLES.experience;
                const NodeIcon = item.icon;

                return (
                  <motion.div
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }}
                    className="relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-start"
                  >
                    {/* Animated Timeline Node on Spine */}
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.65 }
                      }
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 280, damping: 22 }
                      }
                      className="absolute left-5 md:left-1/2 -translate-x-1/2 top-7 z-20 flex items-center justify-center"
                    >
                      {item.isCurrent && !prefersReducedMotion && (
                        <span className="absolute w-11 h-11 rounded-full bg-[#2DD881]/25 animate-ping" />
                      )}
                      <div
                        className={`relative w-10 h-10 rounded-full bg-[#151F1D] border-2 ${style.nodeRingClass} text-[#2DD881] flex items-center justify-center shadow-[0_0_18px_rgba(45,216,129,0.28)]`}
                      >
                        <NodeIcon size={17} />
                      </div>
                    </motion.div>

                    {/* Desktop Horizontal Connector Tick */}
                    <div
                      aria-hidden="true"
                      className={`hidden md:block absolute top-[47px] h-[1px] w-7 bg-gradient-to-r from-[#2DD881]/50 to-transparent ${
                        isLeft
                          ? 'right-1/2 mr-5 bg-gradient-to-l'
                          : 'left-1/2 ml-5 bg-gradient-to-r'
                      }`}
                    />

                    {/* Card Column Placement */}
                    <div
                      className={
                        isLeft
                          ? 'md:col-start-1 md:pr-6'
                          : 'md:col-start-2 md:pl-6'
                      }
                    >
                      <TimelineCard
                        item={item}
                        index={index}
                        isLeft={isLeft}
                        onOpenCertificate={setActiveCertificate}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCertificate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#1E2926] border border-[#10B981]/25 rounded-3xl p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="absolute -top-12 right-0 p-2.5 rounded-full bg-[#1E2926] hover:bg-[#2DD881] text-[#F8FAFC] hover:text-[#0B120F] border border-white/10 transition-colors cursor-pointer"
              >
                <LuX size={20} />
              </button>

              <div className="rounded-2xl overflow-hidden bg-[#151F1D] border border-white/[0.08]">
                <img
                  src={activeCertificate.image}
                  alt={activeCertificate.title}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>

              <div className="mt-3 px-4 py-3 rounded-2xl bg-[#151F1D] border border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC]">
                    {activeCertificate.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2DD881]">
                    {activeCertificate.category}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#2DD881]/15 border border-[#2DD881]/30 text-[#2DD881] text-xs font-semibold">
                  {activeCertificate.date}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EducationJourneySection;
