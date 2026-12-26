import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { STEPS } from '../../content';
import { reducedMotion } from '../../lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const QUERY = 'office supplies near me';

export function Journey() {
  const root = useRef(null), typed = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(0);

  useGSAP(() => { if (!reducedMotion()) setPinned(true); });

  // the phone follows the scrollbar: one unit of the timeline for each step
  useGSAP(() => {
    if (!pinned) return;
    const count = { n: 0 };
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.to(count, { n: QUERY.length, duration: 0.4, onUpdate: () => { typed.current.textContent = QUERY.slice(0, Math.round(count.n)); } }, 0)
      .from('.result', { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.2, ease: 'power2.out' }, 0.38)
      .from('.ticket', { y: 60, autoAlpha: 0, stagger: 0.25, duration: 0.3, ease: 'back.out(1.6)' }, 1.05)
      .from('.task', { x: 40, autoAlpha: 0, stagger: 0.1, duration: 0.2, ease: 'power2.out' }, 2.02)
      .from('.bar', { scaleX: 0, transformOrigin: '0 50%', stagger: 0.1, duration: 0.4, ease: 'power2.out' }, 2.2)
      .from('.chat', { y: 30, autoAlpha: 0, stagger: 0.18, duration: 0.2, ease: 'back.out(1.6)' }, 3.05)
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
            <h2 className="h2">One partner for all your business technology</h2>
            <ul className="journey-steps">
              {STEPS.map((s, i) => (
                <li key={s.title} className={`journey-step ${step === i ? 'is-active' : ''}`}><span className="icon-chip"><s.icon aria-hidden="true" /></span><div><h3 className="h3">{s.title}</h3><p>{s.text}</p></div></li>
              ))}
            </ul>
          </div>

          <div className="phone" aria-hidden="true">
            <div className="phone-screen">
              <div className={`${screen(0)} screen-search`}>
                <div className="search-bar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
                  <span ref={typed}>{QUERY}</span>
                </div>
                <div className="result result-you"><strong>Your business</strong><span>Open now. Products, prices and directions.</span></div>
                {[0, 1, 2].map((i) => <div key={i} className="result"><i /><i /></div>)}
              </div>

              <div className={`${screen(1)} screen-book`}>
                <strong>Orders</strong>
                <div className="ticket"><strong>Order 1</strong><span>3 items, pick up today</span><em>Paid online</em></div>
                <div className="ticket"><strong>Order 2</strong><span>1 item, deliver tomorrow</span><em>Paid online</em></div>
              </div>

              <div className={`${screen(2)} screen-app`}>
                <strong>Today</strong>
                {[['Stock count', 82], ['Deliveries', 55], ['Staff on shift', 100]].map(([name, done]) => (
                  <div key={name} className="task"><span>{name}</span><b><i className="bar" style={{ width: `${done}%` }} /></b></div>
                ))}
                <div className="task-add">Add a task</div>
              </div>

              <div className={`${screen(3)} screen-chat`}>
                <strong>kmglobal support</strong>
                <p className="chat me">The office Wi-Fi has stopped working.</p>
                <p className="chat">We are looking at it now.</p>
                <p className="chat">Fixed. Please try again.</p>
                <p className="chat me">It works. Thank you!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
