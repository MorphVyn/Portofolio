'use client';

import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/portfolio';

// Intro: pintu palka kokpit terbuka otomatis.
// Script kecil di <head> (app/layout.js) menambah class "intro" ke <html> sebelum halaman tampil,
// hanya kalau intro belum pernah diputar di tab ini dan pengguna tidak memilih "reduce motion".
// Tanpa class itu, overlay ini disembunyikan lewat CSS.
const OPEN_AT = 1300;  // ms: pintu mulai terbuka, scroll dibuka
const DONE_AT = 2600;  // ms: overlay dilepas

export default function CockpitGate() {
  const [done, setDone] = useState(false);
  const [live, setLive] = useState(false);
  const [skipping, setSkipping] = useState(false);
  // Dibaca sekali saja (effect bisa jalan dua kali di dev / Strict Mode).
  const play = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (play.current === null) play.current = root.classList.contains('intro');
    if (!play.current) {
      setDone(true);
      return;
    }
    setLive(true);
    try { sessionStorage.setItem('rsa-intro', '1'); } catch {}

    const finish = () => setDone(true);
    const open = setTimeout(() => root.classList.remove('intro'), OPEN_AT);
    const end = setTimeout(finish, DONE_AT);

    const skip = () => {
      clearTimeout(open);
      clearTimeout(end);
      root.classList.remove('intro');
      setSkipping(true);
      setTimeout(finish, 300);
    };
    window.addEventListener('keydown', skip, { once: true });

    return () => {
      clearTimeout(open);
      clearTimeout(end);
      window.removeEventListener('keydown', skip);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`gate${live ? ' gate--live' : ''}${skipping ? ' gate--skip' : ''}`}
      onClick={() => window.dispatchEvent(new KeyboardEvent('keydown'))}
    >
      <div className="gate-hud" aria-hidden="true">
        <i className="hud-c tl" /><i className="hud-c tr" /><i className="hud-c bl" /><i className="hud-c br" />
        <i className="hud-reticle" />
      </div>

      <div className="gate-bar top" aria-hidden="true" />
      <div className="gate-bar bottom" aria-hidden="true" />
      <div className="door left" aria-hidden="true"><span className="door-panel" /><span className="door-panel" /></div>
      <div className="door right" aria-hidden="true"><span className="door-panel" /><span className="door-panel" /></div>

      <div className="hub" aria-hidden="true">
        <div className="hub-half l"><div className="hub-face"><i className="hub-lock" /></div></div>
        <div className="hub-half r"><div className="hub-face"><i className="hub-lock" /></div></div>
      </div>

      <div className="gate-status" role="status">
        <div className="gate-name">{profile.name}</div>
        <div className="gate-msgs">
          <span className="m1">Verifying pilot</span>
          <span className="m2">Opening hatch</span>
        </div>
        <div className="gate-progress"><i /></div>
        <div className="gate-lamps" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => <i key={i} style={{ '--n': i }} />)}
        </div>
      </div>

      <button type="button" className="gate-skip" onClick={(e) => { e.stopPropagation(); window.dispatchEvent(new KeyboardEvent('keydown')); }}>
        Skip intro
      </button>
    </div>
  );
}
