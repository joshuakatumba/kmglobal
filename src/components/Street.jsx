import { useEffect, useRef } from 'react';
import { saveData } from '../lib/utils';

/** Loads the three.js scene when the page opens. The still image shows until then, and wherever 3D is not available. */
export function Street({ mode, className, image, alt, onReady }) {
  const box = useRef(null);
  const ready = useRef(onReady);
  ready.current = onReady;

  useEffect(() => {
    if (saveData()) return;
    let scene, gone = false;
    import('../scenes/street').then(async ({ createStreet }) => {
      if (gone) return;
      scene = await createStreet(box.current, mode);
      if (gone) scene?.destroy();
      else if (scene) ready.current?.(scene);
    }).catch(() => { /* the image stays */ });
    return () => { gone = true; scene?.destroy(); };
  }, [mode]);

  return <div ref={box} className={className}><img src={image.src} width={image.width} height={image.height} alt={alt} fetchPriority="high" /></div>;
}
