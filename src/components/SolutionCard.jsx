import { Link } from '../lib/router';
import { Photo } from './Photo';

/** One service: photo, icon, what it is, and a link. */
export function SolutionCard({ service, tone, as: Tag = 'h3', to, action }) {
  const { icon: Icon } = service;
  return (
    <article className={`card card-${tone}`} id={Tag === 'h2' ? service.id : undefined}>
      <Photo name={service.photo} sizes="(min-width: 1100px) 300px, (min-width: 640px) 45vw, 85vw" />
      <div className="card-body">
        <span className="icon-chip"><Icon aria-hidden="true" /></span>
        <Tag className="h3">{service.name}</Tag>
        <p>{service.text}</p>
        <Link to={to} className="card-link">{action}<span className="sr-only">: {service.name}</span></Link>
      </div>
    </article>
  );
}

// the order of card colours
export const TONES = ['blue', 'sun', 'tint', 'night', 'tint', 'night', 'blue', 'sun'];
