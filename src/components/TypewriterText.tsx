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
  delay = 100, 
  className = '', 
  startDelay = 0,
  loop = false 
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  // Initial delay
  useEffect(() => {
    const timeout = setTimeout(() => {
      setStarted(true);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;

    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      const currentLength = displayedText.length;
      const fullTextLength = text.length;

      if (isDeleting) {
        // Deleting
        setDisplayedText(text.substring(0, currentLength - 1));
        
        if (currentLength <= 0) {
          setIsDeleting(false);
          // Pause before typing again
          timer = setTimeout(handleTyping, 500); 
          return;
        }
      } else {
        // Typing
        setDisplayedText(text.substring(0, currentLength + 1));
        
        if (currentLength >= fullTextLength) {
          if (loop) {
            // Finished typing, pause then delete
            timer = setTimeout(() => setIsDeleting(true), 2000); // Wait 2s before deleting
            return;
          }
        }
      }

      // Randomize typing speed slightly for realism
      const typingSpeed = isDeleting ? delay / 2 : delay;
      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, delay);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, started, text, delay, loop]);

  return (
    <span className={className}>
      {displayedText.split('\n').map((line, i) => (
        <span key={i} className="block md:inline">
           {/* If it's not the first line, we assume a break is needed if strictly blocking, 
               but here we use 'block md:inline' or similar? 
               User requested specific break: "Engineer" AND "Mudachi Shaban".
               If we render as blocks, they break. */}
           {i > 0 && <br className="block" />}
           {line}
        </span>
      ))}
      <span className="animate-pulse ml-1 opacity-70">|</span>
    </span>
  );
}
