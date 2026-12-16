import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAward, FiExternalLink, FiX, FiCalendar } from 'react-icons/fi';

const achievements = [
  {
    id: 1,
    title: '3rd Place — HackForge 2K25',
    category: 'Hackathon Winner',
    description: 'Project: Raksha AI — AI-powered cybersecurity assistant for scam detection and digital safety awareness.',
    tags: ['Hackathon', 'AI', 'Cybersecurity'],
    date: 'Feb 2025',
    image: '/certificates/hackforge.jpg',
    fallbackImage: '/Certificate 1.png',
  },
  {
    id: 2,
    title: 'IIT Delhi Tryst’25',
    category: 'Hackathon Participation',
    description: 'Participated in the premier technical festival of IIT Delhi, building innovative web solutions.',
    tags: ['IIT Delhi', 'Web Dev', 'Tryst'],
    date: 'Mar 2025',
    image: '/certificates/tryst.jpg',
    fallbackImage: '/Certificate 2.png',
  },
  {
    id: 3,
    title: 'HackGround India 2K25',
    category: 'Hackathon Participation',
    description: 'Collaborated with a team to develop responsive frontend applications under a tight 24-hour deadline.',
    tags: ['Frontend', 'HackGround', 'India'],
    date: 'Jan 2025',
    image: '/certificates/hackground.jpg',
    fallbackImage: '/Certificate 3.png',
  },
  {
    id: 4,
    title: 'ParanoX 2.0',
    category: 'Hackathon Participation',
    description: 'Developed modern interfaces and contributed to problem-solving in a competitive hackathon environment.',
    tags: ['ParanoX', 'UI/UX', 'Development'],
    date: 'Dec 2024',
    image: '/certificates/paranox.jpg',
    fallbackImage: '/Certificate 4.png',
  },
];

const AchievementsSection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-24 relative overflow-hidden bg-[#151F1D] border-t border-white/[0.06]">
      {/* Subtle Ambient Emerald Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[460px] h-[360px] bg-[#2DD881]/[0.04] rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2DD881]/10 border border-[#2DD881]/25 text-[#2DD881] text-xs font-bold uppercase tracking-[0.16em] mb-4"
          >
            <FiAward size={14} />
            <span>Achievements &amp; Certifications</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl font-extrabold text-[#F8FAFC] mb-4 tracking-tight"
          >
            Hackathons &amp; <span className="text-gradient">Achievements</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-base md:text-lg text-[#BFC7C5] max-w-2xl mx-auto leading-relaxed"
          >
            A showcase of my competitive programming journey, certifications, and successful hackathon participations across major platforms.
          </motion.p>
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {achievements.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group bg-[#222627] rounded-3xl p-6 border border-white/[0.08] hover:border-[#2DD881]/40 transition-all duration-300 flex flex-col sm:flex-row gap-6 items-start shadow-[0_12px_32px_rgba(0,0,0,0.25)]"
            >
              {/* Thumbnail */}
              <div
                className="w-full sm:w-44 h-36 shrink-0 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#17191B] relative cursor-pointer group/img"
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = item.fallbackImage;
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                />
                <div className="absolute inset-0 bg-[#151F1D]/70 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-xs">
                  <FiExternalLink className="text-[#2DD881] text-2xl" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col h-full w-full">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[#2DD881] text-[11px] font-bold tracking-[0.14em] uppercase">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#2DD881]/15 border border-[#2DD881]/30 text-[#2DD881] text-[11px] font-semibold">
                    <FiCalendar className="mr-1" size={11} />
                    {item.date}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC] group-hover:text-[#2DD881] transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-[#BFC7C5] mb-4 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-auto pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#17191B] text-[#BFC7C5] text-[11px] font-medium border border-white/[0.08]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedImage(item)}
                    className="px-4 py-2 rounded-full bg-[#17191B] hover:bg-[#2DD881] text-[#F8FAFC] hover:text-[#0B120F] border border-white/[0.1] hover:border-transparent transition-all duration-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Certificate</span>
                    <FiExternalLink size={13} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Certificate Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="relative max-w-4xl w-full bg-[#222627] rounded-3xl p-3 border border-white/[0.1] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Close modal"
                className="absolute -top-12 right-0 p-2.5 rounded-full bg-[#222627] hover:bg-[#2DD881] text-[#F8FAFC] hover:text-[#0B120F] border border-white/10 transition-colors cursor-pointer"
              >
                <FiX size={20} />
              </button>

              <div className="rounded-2xl overflow-hidden bg-[#17191B] border border-white/[0.06]">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = selectedImage.fallbackImage;
                  }}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>

              <div className="mt-3 px-4 py-3 rounded-2xl bg-[#17191B] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-[#F8FAFC]">{selectedImage.title}</h3>
                  <p className="text-[#2DD881] text-xs font-semibold uppercase tracking-wider">
                    {selectedImage.category}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#2DD881]/15 border border-[#2DD881]/30 text-[#2DD881] text-xs font-semibold w-fit">
                  {selectedImage.date}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AchievementsSection;
