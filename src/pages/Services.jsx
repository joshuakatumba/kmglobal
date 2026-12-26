import { createRef, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AnimatedBeam } from '@/components/magicui/animated-beam';
import { Button } from '../components/Button';
import { Icon } from '../components/Logo';
import { SERVICES } from '../content';
import { Link, useRoute } from '../lib/router';

export function Services() {
  const { hash } = useRoute();
  const [open, setOpen] = useState(null);

  // links such as /services#seo open that service
  useEffect(() => {
    if (!SERVICES.some((s) => s.id === hash)) return;
    setOpen(hash);
    document.getElementById(hash)?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [hash]);

  return (
    <>
      <section className="page-head"><div className="container"><h1 className="h1">Practical services for growing businesses</h1></div></section>
      <div className="container services">
        <section aria-label="What we do">
          <ul className="menu-board">
            {SERVICES.map((s) => {
              const isOpen = open === s.id;
              return (
                <li key={s.id} id={s.id} className="menu-item">
                  <h2>
                    <button type="button" aria-expanded={isOpen} aria-controls={`${s.id}-text`} onClick={() => setOpen(isOpen ? null : s.id)}>
                      <span>{s.name}</span>
                      <span className="leader" aria-hidden="true" />
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <path d="M5 12h14" /><motion.path d="M12 5v14" initial={false} animate={{ scaleY: isOpen ? 0 : 1 }} />
                      </svg>
                    </button>
                  </h2>
                  {/* always in the page, so that Google reads it */}
                  <motion.div id={`${s.id}-text`} className="menu-panel" inert={!isOpen} initial={false} animate={{ height: isOpen ? 'auto' : 0 }} transition={{ type: 'spring', bounce: 0, duration: 0.45 }}>
                    <div><p>{s.text}</p><Link to="/contact" className="text-link">Ask us about this</Link></div>
                  </motion.div>
                </li>
              );
            })}
          </ul>
          <div className="menu-foot"><p>Not sure which one you need?</p><Button to="/contact">Talk to us</Button></div>
        </section>
        <Beams active={open} />
      </div>
    </>
  );
}

/** Every service runs through kmglobal to your business. The open service sends its beam. */
function Beams({ active }) {
  const box = useRef(null), hub = useRef(null), you = useRef(null);
  const chips = useMemo(() => SERVICES.map(() => createRef()), []);
  const mid = (SERVICES.length - 1) / 2;

  return (
    <figure ref={box} className="beams">
      {chips.map((ref, i) => {
        const on = active === SERVICES[i].id, idle = active === null;
        return (
          <AnimatedBeam key={`${i}-${on}-${idle}`} containerRef={box} fromRef={ref} toRef={hub} curvature={(mid - i) * 14}
            pathColor="#2e2aeb" pathOpacity={0.18} pathWidth={on ? 5 : 3}
            gradientStartColor={on || idle ? '#2e2aeb' : 'transparent'} gradientStopColor={on || idle ? '#ffc81e' : 'transparent'}
            duration={on ? 2.2 : 5} delay={on ? 0 : i * 0.5} repeatDelay={on ? 0.3 : 1} />
        );
      })}
      <ul className="beam-chips" aria-hidden="true">
        {SERVICES.map((s, i) => <li key={s.id} ref={chips[i]} className={active === s.id ? 'is-active' : ''}>{s.short ?? s.name}</li>)}
      </ul>
      <div className="beam-core" aria-hidden="true">
        <Icon ref={hub} className="beam-hub" />
        <span className="beam-line" />
        <span ref={you} className="beam-you">Your business</span>
      </div>
      <figcaption>Every service, one point of contact</figcaption>
    </figure>
  );
}
