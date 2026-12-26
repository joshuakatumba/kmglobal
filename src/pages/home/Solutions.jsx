import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SolutionCard, TONES } from '../../components/SolutionCard';
import { SERVICES } from '../../content';

/** A row of picture cards that you swipe, or move with the arrows. */
export function Solutions() {
  const row = useRef(null);
  const move = (dir) => {
    const step = row.current.firstElementChild.getBoundingClientRect().width + 20;
    row.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };
  return (
    <section className="solutions">
      <div className="container solutions-head">
        <h2 className="h2">Solutions for every part of your business</h2>
        <div className="arrows">
          <button type="button" aria-label="Previous solutions" onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" aria-label="More solutions" onClick={() => move(1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
      <div className="card-row" ref={row} role="group" aria-label="Our solutions" tabIndex={0}>
        {SERVICES.map((s, i) => <SolutionCard key={s.id} service={s} tone={TONES[i]} to={`/services#${s.id}`} action="Learn more" />)}
      </div>
    </section>
  );
}
