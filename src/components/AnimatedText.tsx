import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useRef } from 'react';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-20 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className }: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  if (prefersReducedMotion) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(' ');
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={paragraphRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIdx) => {
          const chars = Array.from(word);
          const wordNode = (
            <span key={`w-${wordIdx}`} className="inline-block whitespace-nowrap">
              {chars.map((char, charIdx) => {
                const start = runningIndex / totalChars;
                const end = Math.min(1, (runningIndex + 1) / totalChars);
                runningIndex += 1;
                return (
                  <AnimatedChar
                    key={`c-${wordIdx}-${charIdx}`}
                    char={char}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
          );

          // Account for space between words
          if (wordIdx < words.length - 1) {
            runningIndex += 1;
          }

          return (
            <span key={`wg-${wordIdx}`}>
              {wordNode}
              {wordIdx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </span>
    </p>
  );
}
