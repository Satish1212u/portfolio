import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import {
  FiHome, FiUser, FiLayers, FiCode, FiFolder, FiMail,
  FiGithub, FiLinkedin, FiMoreHorizontal, FiDownload, FiArrowUpRight,
} from 'react-icons/fi';
import './Navbar.css';

const routes = [
  { name: 'Home', path: '/', icon: FiHome },
  { name: 'About', path: '/about', icon: FiUser },
  { name: 'Services', path: '/services', icon: FiLayers },
  { name: 'Skills', path: '/skills', icon: FiCode },
  { name: 'Projects', path: '/projects', icon: FiFolder },
  { name: 'Contact', path: '/contact', icon: FiMail },
];

const profiles = [
  { name: 'GitHub', href: 'https://github.com/Satish1212u', icon: FiGithub },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/satish-gupta4141', icon: FiLinkedin },
];

function DockIcon({ item, pointer, active }) {
  const icon = useRef(null);
  const proximity = useTransform(pointer, x => {
    if (!icon.current || x === null) return 0;
    const { left, width } = icon.current.getBoundingClientRect();
    const distance = Math.abs(x - left - width / 2);
    return Math.max(0, 1 - distance / 112) ** 1.5;
  });
  const strength = useSpring(proximity, { stiffness: 440, damping: 26, mass: 0.65 });
  const scale = useTransform(strength, [0, 1], [1, active ? 1.18 : 1.48]);
  const y = useTransform(strength, [0, 1], [0, active ? -1 : -7]);

  return (
    <>
      <motion.span ref={icon} className="dock-icon" style={{ scale, y }} aria-hidden="true">
        <item.icon />
      </motion.span>
      {item.path && <span className="dock-label"><span>{item.name}</span></span>}
      {!active && <span className="dock-tooltip" aria-hidden="true">{item.name}</span>}
      {active && <motion.span className="dock-light" aria-hidden="true"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} />}
    </>
  );
}

function MoreLinks() {
  const [open, setOpen] = useState(false);
  const container = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = event => {
      if (!container.current.contains(event.target)) setOpen(false);
    };
    const escape = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current.focus();
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div className="dock-more" ref={container}>
      <button ref={button} className="dock-item" type="button" aria-expanded={open}
        aria-controls="dock-profiles" onClick={() => setOpen(!open)}>
        <FiMoreHorizontal className="dock-icon" aria-hidden="true" />More
      </button>
      <div id="dock-profiles" hidden={!open}>
        {profiles.map(({ name, href, icon: Icon }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <Icon aria-hidden="true" />{name}<FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

export function FloatingDock() {
  const pointer = useMotionValue(null);
  const reduced = useReducedMotion();
  const location = useLocation();

  function trackPointer(event) {
    if (!reduced && event.pointerType === 'mouse' && window.matchMedia('(min-width: 640px) and (pointer: fine)').matches) {
      pointer.set(event.clientX);
    }
  }

  function handleNavigation(event) {
    const current = event.target.closest('a[aria-current="page"]');
    if (current && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    }
  }

  return (
    <nav aria-label="Main" className="portfolio-dock" onClick={handleNavigation} onPointerMove={trackPointer}
      onPointerLeave={() => pointer.set(null)} onPointerCancel={() => pointer.set(null)}>
      {routes.map(item => (
        <NavLink key={item.path} to={item.path} end className="dock-item" aria-label={item.name}>
          {({ isActive }) => <DockIcon item={item} pointer={pointer} active={isActive} />}
        </NavLink>
      ))}
      <span className="dock-divider" aria-hidden="true" />
      {profiles.map(item => (
        <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer"
          className="dock-item dock-profile" aria-label={item.name}>
          <DockIcon item={item} pointer={pointer} />
        </a>
      ))}
      <MoreLinks key={location.key} />
    </nav>
  );
}

export default function Navbar() {
  return (
    <>
      <header className="portfolio-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="text-xl sm:text-[22px] font-bold tracking-tight text-[#F8FAFC]">
            Satish Gupta<span className="text-[#2DD881]">.</span>
          </Link>
          <a className="resume-link" href="/Satish_Gupta_Resume_2026.pdf" download="Satish_Gupta_Resume_2026.pdf">
            <FiDownload size={16} aria-hidden="true" />Download Resume
          </a>
        </div>
      </header>
      <FloatingDock />
    </>
  );
}
