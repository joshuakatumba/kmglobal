import { Hero } from './home/Hero';
import { Journey } from './home/Journey';
import { Solutions } from './home/Solutions';
import { WorkPreview } from './home/WorkPreview';
import { Lights } from './home/Lights';
import { Tips } from './home/Tips';
import { Link } from '../lib/router';
import founder from '../assets/founder.webp';

export function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <WorkPreview />
      <Journey />
      <section className="founder">
        <div className="container">
          <div className="photo framed founder-photo"><img src={founder} width="917" height="1024" loading="lazy" alt="kmglobal founder" /></div>
          <div className="founder-copy">
            <h2 className="h2">A technology partner for your business</h2>
            <p>kmglobal technologies is an IT company and solution provider. We help you choose the right technology, put it in place, and keep it working.</p>
            <p>Whether you run an office, a shop, a restaurant or a growing company, you deal with one team for your website, apps, hosting, branding and IT support.</p>
            <Link to="/about" className="text-link">Why work with us</Link>
          </div>
        </div>
      </section>
      <Lights />
      <Tips />
    </>
  );
}
