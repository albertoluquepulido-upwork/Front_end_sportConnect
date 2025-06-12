import React, { useEffect, useRef, useState, type ReactElement } from 'react';
import { gsap } from 'gsap';
import { useInView } from 'react-intersection-observer';

type Props = {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: 'chars' | 'words';
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: 'left' | 'center' | 'right';
  onLetterAnimationComplete?: () => void;
};

export default function SplitText({
  text,
  className,
  delay = 80,
  duration = 0.6,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'left',
  onLetterAnimationComplete,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold,
    rootMargin,
  });
  const [parsedContent, setParsedContent] = useState<ReactElement[] | null>(
    null
  );

  useEffect(() => {
    if (typeof window === 'undefined') return; // ensure we're on client

    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${text}</div>`, 'text/html');
    const spans = doc.body.firstChild?.childNodes;

    const result: ReactElement[] = [];

    spans?.forEach((node, i) => {
      if (node.nodeType === 1) {
        const innerText = node.textContent ?? '';
        const el = node as HTMLElement;

        const chars =
          splitType === 'chars'
            ? innerText.split('')
            : innerText.split(' ').map((w) => w + ' ');

        result.push(
          <span
            key={i}
            className={el.className}
            style={{ display: 'inline-block' }}
          >
            {chars.map((char, j) => (
              <span key={j} className="split-char inline-block opacity-0">
                {char}
              </span>
            ))}
          </span>
        );
      }
    });

    setParsedContent(result);
  }, [text, splitType]);

  useEffect(() => {
    if (!inView || !containerRef.current) return;

    const letters = containerRef.current.querySelectorAll('.split-char');

    gsap.fromTo(letters, from, {
      ...to,
      delay: 0,
      duration,
      ease,
      stagger: delay / 1000,
      onComplete: onLetterAnimationComplete,
    });
  }, [inView]);

  return (
    <div
      ref={(el) => {
        containerRef.current = el;
        ref(el);
      }}
      className={className}
      style={{ textAlign }}
    >
      {parsedContent}
    </div>
  );
}
