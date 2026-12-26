import { BrowserFrame } from '../../components/BrowserFrame';
import { Button } from '../../components/Button';
import { Link } from '../../lib/router';
import { PROJECTS } from '../../work';

export function WorkPreview() {
  return (
    <section className="work-preview">
      <div className="container">
        <div className="solutions-head">
          <h2 className="h2">See what we have built</h2>
          <Button to="/work" kind="light">See all our work</Button>
        </div>
        <div className="work-grid">
          {PROJECTS.map((p) => (
            <Link key={p.id} to={`/work#${p.id}`} className="work-card">
              <div className={`project-stage stage-${p.tone}`}><BrowserFrame project={p} /></div>
              <h3 className="h3">{p.name}</h3>
              <p>{p.short}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
