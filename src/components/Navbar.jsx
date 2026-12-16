import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { cn } from '../utils/cn';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isOpen = openPath === location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b',
        scrolled
          ? 'bg-[#17191B]/90 backdrop-blur-xl border-white/[0.08] py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-[#17191B]/80 backdrop-blur-md border-white/[0.06] py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left Logo */}
        <Link
          to="/"
          className="text-xl sm:text-[22px] font-bold tracking-tight text-[#F8FAFC] flex items-center z-50"
        >
          <span>Satish Gupta</span>
          <span className="text-[#2DD881]">.</span>
        </Link>

        {/* Center Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-7 lg:space-x-9">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'relative py-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200',
                  isActive
                    ? 'text-[#2DD881]'
                    : 'text-[#BFC7C5] hover:text-[#F8FAFC]'
                )}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-0.5 left-0 w-full h-[2px] bg-[#2DD881] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F] text-xs font-bold uppercase tracking-[0.1em] transition-all duration-200 shadow-[0_4px_16px_rgba(45,216,129,0.22)] hover:shadow-[0_6px_22px_rgba(45,216,129,0.35)]"
          >
            Hire Me
          </Link>

          <button
            onClick={() => setOpenPath(isOpen ? null : location.pathname)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg text-[#F8FAFC] hover:bg-white/[0.06] transition-colors md:hidden"
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-[#17191B]/95 backdrop-blur-xl border-b border-white/[0.08] flex flex-col py-4 px-6 md:hidden shadow-2xl"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setOpenPath(null)}
                  className={cn(
                    'py-3.5 text-sm font-semibold uppercase tracking-[0.14em] border-b border-white/[0.06] flex items-center justify-between transition-colors',
                    isActive ? 'text-[#2DD881]' : 'text-[#BFC7C5] hover:text-[#F8FAFC]'
                  )}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2DD881]" />
                  )}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setOpenPath(null)}
              className="mt-4 w-full py-3 rounded-full bg-[#2DD881] hover:bg-[#25C474] text-[#0B120F] text-xs font-bold uppercase tracking-[0.1em] text-center transition-colors"
            >
              Hire Me
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
