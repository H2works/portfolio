'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import DynamicText from './DynamicText';

interface HeroPhrase {
  line1: string;
  line2: string;
}

const PHRASES: HeroPhrase[] = [
  {
    line1: 'AI実装とWeb設計で、',
    line2: '事業の骨格をつくる。',
  },
  {
    line1: '提案書ではなく、',
    line2: '動く仕組みで応える。',
  },
  {
    line1: '速く、安全に続く',
    line2: 'Web基盤を設計する。',
  },
];

const HOLD_MS = 2600;

export default function HeroDynamicHeadline() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    let inView = false;
    const sync = () => setRunning(inView && document.visibilityState === 'visible');
    const observer = new IntersectionObserver((entries) => {
      inView = entries.some((e) => e.isIntersecting);
      sync();
    });
    observer.observe(el);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % PHRASES.length);
    }, HOLD_MS);
    return () => window.clearTimeout(id);
  }, [running, index]);

  const advance = useCallback(() => {
    setIndex((prev) => (prev + 1) % PHRASES.length);
  }, []);

  const current = PHRASES[index] ?? PHRASES[0];

  return (
    <h1
      ref={headingRef}
      className="studio-hero-title hero-dynamic-stage hero-dynamic-interactive"
      onClick={advance}
    >
      <span className="visually-hidden">
        {current.line1}
        {current.line2}
      </span>
      <span className="hero-dynamic-row" aria-hidden="true">
        <DynamicText mode="morph" text={current.line1} />
      </span>
      <span className="hero-dynamic-row" aria-hidden="true">
        <DynamicText mode="morph" text={current.line2} />
      </span>
    </h1>
  );
}
