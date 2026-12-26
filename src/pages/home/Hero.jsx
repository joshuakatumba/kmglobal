import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { Button } from '../../components/Button';
import { Street } from '../../components/Street';
import { isSmall, reducedMotion } from '../../lib/utils';
import still from '../../assets/street.webp';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export function Hero() {
  const root = useRef(null), title = useRef(null);
  const [scene, setScene] = useState(null);

  // the headline rises line by line; on phones it is simply there, so the page reads at once
  useGSAP(() => {
    if (reducedMotion() || isSmall()) { title.current.classList.add('is-ready'); return; }
    let split, gone = false;
    document.fonts.ready.then(() => {
      if (gone) return;
      split = SplitText.create(title.current, {
        type: 'lines', mask: 'lines', linesClass: 'hero-line', autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 1, stagger: 0.12, ease: 'power4.out' }),
      });
      title.current.classList.add('is-ready');
    });
    return () => { gone = true; split?.revert(); };
  }, { scope: root });

  // scrolling walks along the street; partway down, evening falls
  useGSAP(() => {
    if (!scene) return;
    // on a slow connection the visitor has already seen the open shops, so don't close them again
    scene.openAll({ instant: performance.now() > 2500 });
    if (reducedMotion()) return;
    gsap.to(scene.view, {
      az: 0.12, x: 2.4, zoom: 1.22, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
    });
    ScrollTrigger.create({
      trigger: root.current, start: '22% top', end: 'max',
      onToggle: (self) => { root.current.classList.toggle('is-night', self.isActive); scene.setNight(self.isActive); },
    });
  }, { dependencies: [scene], scope: root });

  return (
    <section ref={root} className="hero">
      <div className="container hero-content">
        <h1 ref={title} className="hero-title">Simple tech and branding for your business</h1>
        <div className="hero-side">
          <p className="lede">Websites, online shops and everyday IT for restaurants, shops and local offices.</p>
          <div className="actions">
            <Button to="/services" kind="light">See our services</Button>
            <Button to="/contact" kind="line">Get in touch</Button>
          </div>
        </div>
      </div>
      <Street mode="street" className="street" image={{ src: still, width: 1920, height: 560 }} onReady={setScene}
        alt="A street of small businesses with their shutters up, and the kmglobal office in the middle" />
      {scene && <p className="street-hint" aria-hidden="true">Tap a shop to close or open it</p>}
    </section>
  );
}
