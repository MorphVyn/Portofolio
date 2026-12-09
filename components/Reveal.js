'use client';

import { useEffect, useRef } from 'react';

const KEEP = new Set([' ', ':', '’', "'"]);

// Efek "binary decode": teks diacak jadi 0/1 lalu terungkap bertahap.
// Mengubah nodeValue dari text node yang sama, jadi aman terhadap React
// (node yang dipegang React tidak diganti).
function decodeText(el, frameDuration = 60, totalFrames = 22) {
  const node = el.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE) return;
  const final = node.nodeValue;
  const len = final.length;
  let frame = 0;
  el.classList.add('decoding');
  const interval = setInterval(() => {
    frame++;
    const revealed = Math.min(len, Math.round((frame / totalFrames) * len));
    let out = '';
    for (let i = 0; i < len; i++) {
      const ch = final[i];
      out += i < revealed || KEEP.has(ch) ? ch : Math.random() < 0.5 ? '0' : '1';
    }
    node.nodeValue = out;
    if (revealed >= len) {
      clearInterval(interval);
      node.nodeValue = final;
      el.classList.remove('decoding');
    }
  }, frameDuration);
}

// Wrapper section: fade-in saat discroll + jalankan decode pada elemen .decode-target di dalamnya.
export default function Reveal({ as: Tag = 'section', className = '', children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      el.classList.add('in-view');
      return;
    }

    const timers = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add('in-view');
        el.querySelectorAll('.decode-target').forEach((target, i) => {
          timers.push(setTimeout(() => decodeText(target), 200 + i * 260));
        });
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
