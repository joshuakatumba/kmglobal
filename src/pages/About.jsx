import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Button } from '../components/Button';
import { Photo } from '../components/Photo';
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
    <>
    <section ref={root} className="why">
      <div className="container why-layout">
        <div>
          <h1 className="h1">Why work with us</h1>
          <ul className="why-list">
            {REASONS.map((r) => <li key={r.title} className="why-item"><span className="icon-chip"><r.icon aria-hidden="true" /></span><h2>{r.title}</h2><p>{r.text}</p></li>)}
          </ul>
          <Button to="/contact" kind="light">Talk to us</Button>
        </div>
        <Street mode="single" className="why-shop" image={{ src: still, width: 1100, height: 1200 }} onReady={setScene}
          alt="A business with its shutter up, its sign lit and its Wi-Fi on" />
      </div>
    </section>
    <section className="band">
      <div className="container split">
        <Photo name="laptops" framed ratio={4 / 3} sizes="(min-width: 900px) 560px, 90vw" />
        <div>
          <h2 className="h2">People first, then the technology</h2>
          <p className="lede">Good IT is not about buying more tools. It is about your staff getting through the day without fighting them.</p>
          <Button to="/services">See our solutions</Button>
        </div>
      </div>
    </section>
    </>
  );
}
