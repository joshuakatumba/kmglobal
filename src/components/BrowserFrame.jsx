import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { reducedMotion } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** A project screenshot in a browser window. Long pages scroll by themselves as the visitor moves down. */
export function BrowserFrame({ project, eager }) {
  const view = useRef(null);

  useGSAP(() => {
    if (reducedMotion()) return;
    const img = view.current.firstElementChild;
    gsap.fromTo(img, { y: 0 }, {
      y: () => Math.min(0, view.current.clientHeight - view.current.clientWidth * project.height / 1000), ease: 'none',
      scrollTrigger: { trigger: view.current, start: 'top 55%', end: 'bottom 12%', scrub: 0.5, invalidateOnRefresh: true },
    });
  }, { scope: view });

  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{project.address}</span></div>
      <div className="browser-view" ref={view}>
        <img src={project.image} width="1000" height={project.height} loading={eager ? 'eager' : 'lazy'} alt={`Screenshot of ${project.name}`} />
      </div>
    </div>
  );
}
