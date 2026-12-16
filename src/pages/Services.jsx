import React from 'react';
import { motion } from 'framer-motion';
import {
  FiMonitor,
  FiGlobe,
  FiShare2,
  FiEdit3,
  FiMessageSquare,
  FiCpu,
  FiTrendingUp,
  FiLayout,
  FiTool,
  FiArrowRight,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Website Development',
    description:
      'Creating responsive, high-performance websites using modern technologies.',
    icon: <FiMonitor size={24} />,
  },
  {
    title: 'WordPress Development',
    description:
      'Creating responsive, high-performance websites using modern technologies.',
    icon: <FiGlobe size={24} />,
  },
  {
    title: 'Social Media Marketing',
    description:
      'Creating, managing, and boosting social media accounts for businesses and individuals to enhance brand visibility and engagement.',
    icon: <FiShare2 size={24} />,
  },
  {
    title: 'Content Writing',
    description:
      'Creating high-quality, engaging content for websites, social media, and other platforms.',
    icon: <FiEdit3 size={24} />,
  },
  {
    title: 'AI Chatbot',
    description:
      'Creating AI chatbots for businesses to enhance customer service.',
    icon: <FiMessageSquare size={24} />,
  },
  {
    title: 'AI Automations',
    description:
      'Creating AI Automations for businesses to enhance productivity.',
    icon: <FiCpu size={24} />,
  },
  {
    title: 'SEO Optimization',
    description:
      'Enhancing website visibility, performance, and search engine rankings with modern SEO strategies.',
    icon: <FiTrendingUp size={24} />,
  },
  {
    title: 'UI/UX Design',
    description:
      'Creating intuitive, visually appealing interfaces that prioritize user experience.',
    icon: <FiLayout size={24} />,
  },
  {
    title: 'Website Maintenance',
    description:
      'Offering regular updates, bug fixes, and performance improvements for seamless website operation.',
    icon: <FiTool size={24} />,
  },
];

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full flex flex-col bg-[#151F1D] pt-32 pb-24 relative overflow-hidden"
    >
      {/* Subtle Ambient Emerald Lighting */}
      <div className="absolute top-24 right-0 w-[460px] h-[460px] bg-[#2DD881]/[0.05] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[380px] h-[380px] bg-[#10B981]/[0.04] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="text-center mb-16">
          <motion.p
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#2DD881] mb-3"
          >
            WHAT I OFFER
          </motion.p>
          <motion.h1
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-5xl font-extrabold mb-4 text-[#F8FAFC] tracking-tight"
          >
            My <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.08 }}
            className="text-base md:text-lg text-[#BFC7C5] max-w-2xl mx-auto leading-relaxed"
          >
            I offer a wide range of services to help you build your digital presence and optimize your business processes.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.35) }}
              className="group bg-[#222627] p-7 rounded-3xl border border-white/[0.08] hover:border-[#2DD881]/40 hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
            >
              <div className="w-13 h-13 rounded-2xl bg-[#2DD881]/15 border border-[#2DD881]/25 text-[#2DD881] flex items-center justify-center mb-6 group-hover:bg-[#2DD881] group-hover:text-[#0B120F] transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[#F8FAFC] mb-3 group-hover:text-[#2DD881] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#BFC7C5] leading-relaxed text-sm md:text-base flex-grow">
                {service.description}
              </p>
              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#2DD881] hover:text-[#BDF9D8] transition-colors"
                >
                  <span>Discuss Service</span>
                  <FiArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Services;
