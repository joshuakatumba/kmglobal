import { useEffect } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BrowserFrame } from '../components/BrowserFrame';
import { Button } from '../components/Button';
import { useRoute } from '../lib/router';
import { PROJECTS } from '../work';

export function Work() {
  const { hash } = useRoute();

  // links such as /work#ticket-yo go to that project
  useEffect(() => {
    if (PROJECTS.some((p) => p.id === hash)) document.getElementById(hash)?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [hash]);

  return (
    <>
      <section className="page-head work-head">
        <div className="container">
          <h1 className="h1">Our work</h1>
          <p className="lede">Marketplaces, booking systems and websites we have built. Open one and look around.</p>
        </div>
      </section>

      {PROJECTS.map((p, i) => (
        <section key={p.id} id={p.id} className="project" aria-labelledby={`${p.id}-name`}>
          <div className="container project-row">
            <div className={`project-stage stage-${p.tone}`}><BrowserFrame project={p} eager={i === 0} /></div>
            <div className="project-copy">
              <p className="project-kind">{p.kind}</p>
              <h2 className="h2" id={`${p.id}-name`}>{p.name}</h2>
              <p>{p.text}</p>
              <ul className="ticks">{p.points.map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}</ul>
              {p.link
                ? <a className="btn btn-blue" href={p.link} target="_blank" rel="noopener">Open {p.name}<ArrowUpRight aria-hidden="true" /></a>
                : <Button to="/contact">Ask for a demo</Button>}
            </div>
          </div>
        </section>
      ))}

      <section className="work-end">
        <div className="container">
          <h2 className="h2">Want something like this for your business?</h2>
          <Button to="/contact" kind="light">Tell us what you need</Button>
        </div>
      </section>
    </>
  );
}
