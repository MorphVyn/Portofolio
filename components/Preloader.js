'use client';

import { useEffect, useState } from 'react';
import { profile } from '@/data/portfolio';

// Opening preloader (±3 detik). Body diberi class "preloading" dari layout,
// dihapus di sini supaya scroll terkunci selama intro.
export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reduced ? 300 : 3000;
    let timer;

    const hide = () => {
      setHidden(true);
      document.body.classList.remove('preloading');
    };
    const start = () => { timer = setTimeout(hide, delay); };

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    // Fallback kalau event load tidak pernah datang
    const fallback = setTimeout(hide, delay + 1500);

    return () => {
      clearTimeout(timer);
      clearTimeout(fallback);
      window.removeEventListener('load', start);
    };
  }, []);

  return (
    <div id="preloader" className={hidden ? 'hide' : undefined} aria-hidden={hidden}>
      <div className="preloader-stage">
        <div className="pulsar-beam" />
        <div className="pulsar-ring r1" />
        <div className="pulsar-ring r2" />
        <div className="pulsar-ring r3" />
        <div className="preloader-inner">
          <div className="preloader-name">{profile.name}</div>
          <div className="preloader-bar"><span /></div>
          <div className="preloader-label">Loading portfolio</div>
        </div>
      </div>
    </div>
  );
}
