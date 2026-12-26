import { useEffect, useRef, useState } from 'react';
import { Button } from '../../components/Button';
import { useRoute } from '../../lib/router';
import { saveData, store } from '../../lib/utils';

export function Lights() {
  const { go } = useRoute();
  const box = useRef(null), sign = useRef(null);
  const [name, setName] = useState('');
  const shown = name.trim() || 'Your business';
  const latest = useRef(shown);
  latest.current = shown;

  // p5.js is large, so it is only fetched when the sign is close to view
  useEffect(() => {
    if (saveData()) return;
    let gone = false;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      try {
        const [{ default: P5 }, { createSign }] = await Promise.all([import('p5'), import('../../scenes/sign'), document.fonts.load('700 40px "Figtree Variable"')]);
        if (!gone) sign.current = createSign(P5, box.current, latest.current);
      } catch { /* the plain text sign stays */ }
    }, { rootMargin: '600px' });
    io.observe(box.current);
    return () => { gone = true; io.disconnect(); sign.current?.destroy(); };
  }, []);

  useEffect(() => { sign.current?.write(shown); }, [shown]);

  return (
    <section className="lights">
      <div className="container split">
        <h2 className="h2">See your name in lights</h2>
        <form onSubmit={(e) => { e.preventDefault(); store.set('km-business', name.trim()); go('/contact'); }}>
          <label htmlFor="sign-name">Your business name</label>
          <div className="field-row">
            <input id="sign-name" className="field" type="text" maxLength={28} autoComplete="organization" placeholder="Your business" value={name} onChange={(e) => setName(e.target.value)} />
            <Button type="submit" kind="light">Ask us about branding</Button>
          </div>
        </form>
      </div>
      <div ref={box} className="sign"><span>{shown}</span></div>
    </section>
  );
}
