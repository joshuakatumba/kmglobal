import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Button } from '../components/Button';
import { Street } from '../components/Street';
import { REASONS } from '../content';
import { reducedMotion } from '../lib/utils';
import still from '../assets/shop.webp';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function About() {
  const root = useRef(null);
  const [scene, setScene] = useState(null);

  // each reason changes the shop: it opens, gets its sign and awning, then its lights and Wi-Fi
  useGSAP(() => {
    if (!scene) return;
    if (reducedMotion()) { scene.setState(3); return; }
    gsap.utils.toArray('.why-item').forEach((el, i) => ScrollTrigger.create({
      trigger: el, start: 'top 62%', end: 'bottom 62%',
      onEnter: () => scene.setState(i + 1), onEnterBack: () => scene.setState(i + 1),
    }));
    gsap.to(scene.view, { az: -0.45, ease: 'none', scrollTrigger: { trigger: '.why-list', start: 'top 70%', end: 'bottom 60%', scrub: 0.8 } });
  }, { dependencies: [scene], scope: root });

  return (
    <section ref={root} className="why">
      <div className="container why-layout">
        <div>
          <h1 className="h1">Why work with us</h1>
          <ul className="why-list">
            {REASONS.map((r) => <li key={r.title} className="why-item"><h2>{r.title}</h2><p>{r.text}</p></li>)}
          </ul>
          <Button to="/contact" kind="light">Get in touch</Button>
        </div>
        <Street mode="single" className="why-shop" image={{ src: still, width: 1100, height: 1200 }} onReady={setScene}
          alt="A small shop with its shutter up, its sign lit and its Wi-Fi on" />
      </div>
    </section>
  );
}
