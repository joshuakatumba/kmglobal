import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EMAIL, PAGES } from '../content';
import { Link, useRoute } from '../lib/router';
import { Button } from './Button';
import { Logo } from './Logo';

const NAV = ['/', '/services', '/work', '/about', '/contact'];

export function Header() {
  const { path } = useRoute();
  const [hovered, setHovered] = useState(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const marked = hovered ?? path;

  useEffect(() => { setOpen(false); setHovered(null); }, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const wide = matchMedia('(min-width: 960px)');
    const onWide = () => wide.matches && setOpen(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="header">
      <div className="container header-row">
        <Link to="/" className="logo-link" aria-label="kmglobal technologies, home"><Logo tone="plain" /></Link>

        <nav className="nav" aria-label="Main" onPointerLeave={() => setHovered(null)}>
          {NAV.map((to) => (
            <Link key={to} to={to} aria-current={path === to ? 'page' : undefined} onPointerEnter={() => setHovered(to)}>
              {marked === to && <motion.span layoutId="nav-mark" className="nav-mark" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="nav-text">{PAGES[to].label}</span>
            </Link>
          ))}
        </nav>

        <Button to="/contact" kind="light" className="header-cta">Contact us</Button>

        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <motion.i animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
          <motion.i animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu" className="mobile-menu" aria-label="Main"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          >
            {NAV.map((to, i) => (
              <motion.div key={to} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 380, damping: 32, delay: i * 0.05 }}>
                <Link to={to} aria-current={path === to ? 'page' : undefined} onClick={() => setOpen(false)}>{PAGES[to].label}</Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div>
          <Logo tone="plain" />
          <p className="footer-text">An IT company providing the technology solutions that businesses use to sell, work and grow.</p>
          <a href={`mailto:${EMAIL}`} className="text-link">{EMAIL}</a>
        </div>
        <nav aria-label="Solutions">
          <p className="footer-title">Solutions</p>
          <Link to="/services#it-support">IT support</Link>
          <Link to="/services#web-development">Web development</Link>
          <Link to="/services#mobile-apps">Mobile apps</Link>
          <Link to="/services#online-shops">Online shops</Link>
        </nav>
        <nav aria-label="Company">
          <p className="footer-title">Company</p>
          <Link to="/">Home</Link>
          <Link to="/about">Why kmglobal</Link>
          <Link to="/services">Our solutions</Link>
          <Link to="/work">Our work</Link>
          <Link to="/contact">Contact us</Link>
        </nav>
      </div>
      <div className="container footer-bottom">&copy; 2026 kmglobal technologies. All rights reserved.</div>
    </footer>
  );
}
