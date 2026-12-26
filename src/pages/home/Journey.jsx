import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { STEPS } from '../../content';
import { reducedMotion } from '../../lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const QUERY = 'restaurant near me';

export function Journey() {
  const root = useRef(null), typed = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(0);

  useGSAP(() => { if (!reducedMotion()) setPinned(true); });

  // the phone follows the scrollbar: one unit of the timeline for each step
  useGSAP(() => {
    if (!pinned) return;
    const count = { n: 0 };
    const route = root.current.querySelector('.route'), len = route.getTotalLength();
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.to(count, { n: QUERY.length, duration: 0.4, onUpdate: () => { typed.current.textContent = QUERY.slice(0, Math.round(count.n)); } }, 0)
      .from('.result', { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.2, ease: 'power2.out' }, 0.38)
      .from('.site-hero > *', { y: 28, autoAlpha: 0, stagger: 0.08, duration: 0.25, ease: 'power2.out' }, 1)
      .from('.site-dish', { y: 40, autoAlpha: 0, stagger: 0.08, duration: 0.25, ease: 'power2.out' }, 1.3)
      .from('.ticket', { y: 60, autoAlpha: 0, stagger: 0.2, duration: 0.3, ease: 'back.out(1.6)' }, 2.05)
      .fromTo(route, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.6 }, 3.05)
      .from('.map-pin', { scale: 0, transformOrigin: '50% 100%', duration: 0.2, ease: 'back.out(2.5)' }, 3.6)
      .to({}, { duration: 0.2 }, 3.8);
    ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.4, animation: tl,
      onUpdate: ({ progress }) => {
        setStep(Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length)));
        root.current.style.setProperty('--progress', progress);
      },
    });
    ScrollTrigger.refresh();
  }, { dependencies: [pinned], scope: root });

  const screen = (i) => `screen ${step === i ? 'is-active' : ''}`;

  return (
    <section ref={root} className={`journey ${pinned ? 'is-pinned' : ''}`}>
      <div className="journey-stage">
        <div className="container journey-grid">
          <div>
            <h2 className="h2">How a search becomes a visit</h2>
            <ol className="journey-steps">
              {STEPS.map((s, i) => (
                <li key={s.title} className={`journey-step ${step === i ? 'is-active' : ''}`}><h3 className="h3">{s.title}</h3><p>{s.text}</p></li>
              ))}
            </ol>
          </div>

          <div className="phone" aria-hidden="true">
            <div className="phone-screen">
              <div className={`${screen(0)} screen-search`}>
                <div className="search-bar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
                  <span ref={typed}>{QUERY}</span>
                </div>
                <div className="result result-you"><strong>Your business</strong><span>Open now. Menu, bookings and directions.</span></div>
                {[0, 1, 2].map((i) => <div key={i} className="result"><i /><i /></div>)}
              </div>

              <div className={`${screen(1)} screen-site`}>
                <div className="site-hero"><strong>Your business</strong><span>Lunch and dinner, every day</span><b>Book a table</b></div>
                <div className="site-dishes">{[0, 1, 2, 3].map((i) => <div key={i} className="site-dish"><i /><u /></div>)}</div>
              </div>

              <div className={`${screen(2)} screen-book`}>
                <div className="ticket"><strong>Table for two</strong><span>Friday, 7:00 pm</span><em>Booked</em></div>
                <div className="ticket"><strong>Order to collect</strong><span>3 items, ready in 20 minutes</span><em>Received</em></div>
              </div>

              <div className={`${screen(3)} screen-map`}>
                <svg viewBox="0 0 280 560" preserveAspectRatio="xMidYMid slice">
                  <rect width="280" height="560" fill="#dcdbff" />
                  <g fill="#fff"><rect x="-10" y="-10" width="92" height="140" rx="8" /><rect x="104" y="-10" width="200" height="84" rx="8" /><rect x="104" y="96" width="80" height="150" rx="8" /><rect x="206" y="96" width="90" height="150" rx="8" /><rect x="-10" y="152" width="92" height="180" rx="8" /><rect x="104" y="268" width="190" height="96" rx="8" /><rect x="-10" y="354" width="92" height="220" rx="8" /><rect x="104" y="386" width="80" height="190" rx="8" /><rect x="206" y="386" width="90" height="190" rx="8" /></g>
                  <path className="route" d="M195 540 V375 H93 V257 H195 V170" fill="none" stroke="#2e2aeb" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
                  <g className="map-pin"><path d="M195 172c-6-14-24-26-24-46a24 24 0 0 1 48 0c0 20-18 32-24 46z" fill="#ffde56" stroke="#0f0c6b" strokeWidth="3" /><circle cx="195" cy="126" r="8" fill="#0f0c6b" /></g>
                </svg>
                <div className="map-card"><strong>Your business</strong><span>You have arrived</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
