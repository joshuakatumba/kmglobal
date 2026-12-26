import { createRef, useEffect, useMemo, useRef } from 'react';
import { AnimatedBeam } from '@/components/magicui/animated-beam';
import { Button } from '../components/Button';
import { Icon } from '../components/Logo';
import { Photo } from '../components/Photo';
import { SolutionCard, TONES } from '../components/SolutionCard';
import { SERVICES } from '../content';
import { useRoute } from '../lib/router';

export function Services() {
  const { hash } = useRoute();

  // links such as /services#seo go to that card
  useEffect(() => {
    if (SERVICES.some((s) => s.id === hash)) document.getElementById(hash)?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [hash]);

  return (
    <>
      <section className="page-head">
        <div className="container split">
          <div>
            <h1 className="h1">Business technology solutions</h1>
            <p className="lede">Choose one, or let us look after all of it. Every solution is planned, built and supported by the same team.</p>
          </div>
          <Photo name="team" framed eager ratio={3 / 2} sizes="(min-width: 900px) 560px, 90vw" />
        </div>
      </section>

      <section className="container card-grid" aria-label="Our solutions">
        {SERVICES.map((s, i) => <div key={s.id} className={hash === s.id ? 'is-target' : undefined}><SolutionCard service={s} tone={TONES[i]} as="h2" to="/contact" action="Ask us about this" /></div>)}
      </section>

      <section className="band band-tint">
        <div className="container split">
          <div>
            <h2 className="h2">Not sure which one you need?</h2>
            <p className="lede">Tell us what is slowing your business down. We will suggest what fits.</p>
            <Button to="/contact">Talk to us</Button>
          </div>
          <Beams active={SERVICES.some((s) => s.id === hash) ? hash : null} />
        </div>
      </section>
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
            gradientStartColor={on || idle ? '#2e2aeb' : 'transparent'} gradientStopColor={on || idle ? '#d9213a' : 'transparent'}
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
      <figcaption>Every solution, one point of contact</figcaption>
    </figure>
  );
}
