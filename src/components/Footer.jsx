import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiInstagram, FiArrowUpRight, FiMail, FiSend, FiCheck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

import { featuredProjects } from '../data/projects';

const footerProjects = featuredProjects.filter(project => project.liveUrl || project.githubUrl).slice(0, 4);

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="w-full relative overflow-hidden bg-[#17191B] text-[#BFC7C5] pt-24 pb-[var(--dock-clearance)] border-t border-white/[0.08]">
      {/* Subtle Emerald Ambient Lighting */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-[#2DD881]/[0.06] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-[#10B981]/[0.04] blur-[130px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col">
        {/* Top CTA Banner */}
        <div className="flex flex-col items-center justify-center text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#2DD881]/10 border border-[#2DD881]/25 text-[#BDF9D8] text-xs font-semibold tracking-[0.14em] uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2DD881] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2DD881]" />
            </span>
            <span>Available for freelance work</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F8FAFC] leading-tight max-w-3xl">
            Let’s Build Something{' '}
            <span className="text-gradient">Amazing</span> Together
          </h2>

          <p className="text-[#BFC7C5] max-w-2xl text-base md:text-lg leading-relaxed">
            I craft high-performance, visually refined digital experiences. Ready to transform your ideas into modern web applications.
          </p>

          <Link
            onClick={handleScrollToTop}
            to="/contact"
            className="group inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F] font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_8px_24px_rgba(45,216,129,0.22)] hover:shadow-[0_10px_28px_rgba(45,216,129,0.36)] hover:-translate-y-0.5"
          >
            <span>Start a Project</span>
            <FiArrowUpRight className="ml-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={18} />
          </Link>
        </div>

        {/* 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16 pb-16 border-b border-white/[0.08]">
          {/* 1. Branding Section */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <Link
              to="/"
              onClick={handleScrollToTop}
              className="text-3xl font-extrabold tracking-tight text-[#F8FAFC] inline-flex items-center w-fit"
            >
              Satish Gupta<span className="text-[#2DD881]">.</span>
            </Link>
            <p className="text-[#BFC7C5] text-sm md:text-base leading-relaxed pr-4">
              Frontend architect crafting high-performance, responsive web applications. Turning complex problems into clean, user-centric solutions with modern technologies.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: FiGithub, url: 'https://github.com/Satish1212u', label: 'GitHub' },
                { icon: FiLinkedin, url: 'https://www.linkedin.com/in/satish-gupta4141?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
                { icon: FaWhatsapp, url: 'https://wa.me/918860987442', label: 'WhatsApp' },
                { icon: FiInstagram, url: 'https://www.instagram.com/satish_gupta4141?igsh=cDFxdXhnb3V5ZnR6/', label: 'Instagram' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-[#222627] border border-white/[0.08] text-[#BFC7C5] hover:text-[#2DD881] hover:border-[#2DD881]/50 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Navigation */}
          <div className="lg:col-span-2 flex flex-col space-y-5">
            <h3 className="text-[#2DD881] font-bold tracking-[0.16em] uppercase text-xs">Navigation</h3>
            <div className="flex flex-col space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Skills', path: '/skills' },
                { label: 'Projects', path: '/projects' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <Link
                  key={link.label}
                  onClick={handleScrollToTop}
                  to={link.path}
                  className="w-fit text-[#BFC7C5] hover:text-[#2DD881] transition-colors duration-200 text-sm font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* 3. Featured Work */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <h3 className="text-[#2DD881] font-bold tracking-[0.16em] uppercase text-xs">Featured Work</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {footerProjects.map((project, i) => (
                <a
                  key={i}
                  href={project.liveUrl || project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-3.5 rounded-2xl bg-[#222627] border border-white/[0.08] hover:border-[#2DD881]/40 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <h4 className="text-[#F8FAFC] font-semibold text-sm group-hover:text-[#2DD881] transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-[#BFC7C5] text-xs mt-0.5">{project.categories[0]}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#17191B] border border-white/[0.08] flex items-center justify-center text-[#BFC7C5] group-hover:bg-[#2DD881] group-hover:text-[#0B120F] group-hover:border-transparent transition-all duration-200">
                    <FiArrowUpRight size={15} />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* 4. Direct Contact */}
          <div className="lg:col-span-2 flex flex-col space-y-5">
            <h3 className="text-[#2DD881] font-bold tracking-[0.16em] uppercase text-xs">Contact</h3>
            <div className="flex flex-col p-5 rounded-2xl bg-[#222627] border border-white/[0.08] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#2DD881]/15 border border-[#2DD881]/25 text-[#2DD881] flex items-center justify-center">
                <FiMail size={18} />
              </div>
              <div>
                <p className="text-[#BFC7C5] text-xs mb-1">Drop me a line</p>
                <a
                  href="mailto:satishgupta6796@gmail.com"
                  className="text-[#F8FAFC] font-medium text-sm break-all hover:text-[#2DD881] transition-colors"
                >
                  satishgupta6796@gmail.com
                </a>
              </div>
              <Link
                to="/contact"
                onClick={handleScrollToTop}
                className="text-xs font-semibold text-[#2DD881] hover:text-[#BDF9D8] inline-flex items-center gap-1 pt-1 transition-colors"
              >
                Send a message <FiArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="w-full max-w-4xl mx-auto mb-14">
          <div className="rounded-3xl bg-[#222627] border border-white/[0.08] px-6 py-10 md:p-10 flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#2DD881]/10 blur-3xl pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-[#2DD881]/15 border border-[#2DD881]/25 flex items-center justify-center mb-5 text-[#2DD881]">
              <FiSend size={20} />
            </div>
            <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2 tracking-tight">Stay in the Loop</h3>
            <p className="text-[#BFC7C5] text-sm md:text-base mb-6 max-w-md">
              Join my newsletter for frontend engineering insights, project updates, and new releases.
            </p>

            <form
              className="w-full max-w-lg flex flex-col sm:flex-row items-center gap-3"
              onSubmit={handleNewsletterSubmit}
            >
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FiMail className="text-[#BFC7C5]/60" size={16} />
                </div>
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your best email..."
                  className="w-full bg-[#17191B] border border-white/[0.08] rounded-full pl-11 pr-5 py-3.5 text-sm text-[#F8FAFC] placeholder-[#BFC7C5]/50 focus:outline-none focus:border-[#2DD881]/60 transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F] text-sm font-bold transition-all duration-200 flex-shrink-0 flex items-center justify-center gap-2 cursor-pointer"
              >
                {subscribed ? (
                  <>
                    <FiCheck size={16} />
                    Subscribed
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="w-full pt-8 border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm text-[#BFC7C5] gap-4">
          <p>
            &copy; {new Date().getFullYear()} Satish Gupta. All rights reserved.
          </p>
          <div className="flex items-center gap-2 bg-[#222627] px-4 py-2 rounded-full border border-white/[0.08]">
            <span>Built with</span>
            <span className="text-[#F8FAFC] font-medium">React</span>
            <span>&amp;</span>
            <span className="text-[#2DD881] font-medium">Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
