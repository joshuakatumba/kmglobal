import { Hero } from './home/Hero';
import { Journey } from './home/Journey';
import { Lights } from './home/Lights';
import { Tips } from './home/Tips';
import { Link } from '../lib/router';
import founder from '../assets/founder.webp';

export function Home() {
  return (
    <>
      <Hero />
      <Journey />
      <section className="founder">
        <div className="container">
          <img className="founder-photo" src={founder} width="917" height="1024" loading="lazy" alt="kmglobal founder" />
          <div className="founder-copy">
            <h2 className="h2">Turn first impressions into loyal customers</h2>
            <p>Your business deserves to be the first choice, not overlooked. When customers search for what you offer, a sharp website and memorable brand turn interest into real bookings, orders, and walk-in visits.</p>
            <p>Whether you run a busy restaurant, a growing shop, or a local office, kmglobal gives your business the online presence, branding, and reliable everyday tech to stand out and win trust faster.</p>
            <Link to="/about" className="text-link">Why work with us</Link>
          </div>
        </div>
      </section>
      <Lights />
      <Tips />
    </>
  );
}
