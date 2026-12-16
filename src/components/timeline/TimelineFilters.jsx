import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const TimelineFilters = ({ filters, activeFilter, onChange, counts }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Filter milestones by category"
      className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;
        const count = counts[filter.id] ?? 0;

        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onChange(filter.id)}
            aria-pressed={isActive}
            className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD881] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151F1D] cursor-pointer flex items-center gap-2 ${
              isActive
                ? 'text-[#0B120F]'
                : 'bg-[#1E2926]/80 border border-[#10B981]/15 text-[#BFC7C5] hover:text-[#F8FAFC] hover:border-[#2DD881]/40'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : 'journey-filter-pill'}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 360, damping: 30 }
                }
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2DD881] to-[#10B981] shadow-[0_6px_20px_rgba(45,216,129,0.28)]"
              />
            )}
            <span className="relative z-10">{filter.label}</span>
            <span
              className={`relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                isActive
                  ? 'bg-[#0B120F]/15 text-[#0B120F]'
                  : 'bg-[#151F1D] text-[#2DD881] border border-[#10B981]/20'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default TimelineFilters;
