import { useState, useEffect } from 'react';

interface TypewriterTextProps {
  text: string;
  delay?: number;
  className?: string;
  startDelay?: number;
  loop?: boolean;
}

export default function TypewriterText({
  text,
  delay = 90,
  className = '',
  startDelay = 0,
  loop = false,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setStarted(true);
    }, startDelay);
    return () => window.clearTimeout(timeout);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;

    let timer: number;

    if (isDeleting) {
      if (displayedText.length === 0) {
        timer = window.setTimeout(() => setIsDeleting(false), 450);
      } else {
        timer = window.setTimeout(() => {
          setDisplayedText(text.substring(0, displayedText.length - 1));
        }, Math.max(35, delay / 2));
      }
    } else {
      if (displayedText.length >= text.length) {
        if (loop) {
          timer = window.setTimeout(() => setIsDeleting(true), 2400);
        } else {
          return;
        }
      } else {
        timer = window.setTimeout(() => {
          setDisplayedText(text.substring(0, displayedText.length + 1));
        }, delay);
      }
    }

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, started, text, delay, loop]);

  return (
    <span className={className}>
      {displayedText}
      <span className="inline-block w-[3px] h-[0.85em] bg-emerald-500 ml-1 align-middle animate-pulse rounded-full" />
    </span>
  );
}
