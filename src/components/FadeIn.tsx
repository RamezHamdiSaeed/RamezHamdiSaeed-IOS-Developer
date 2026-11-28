import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';
import type { ComponentType, ReactNode } from 'react';

type SupportedTag =
  | 'div'
  | 'section'
  | 'article'
  | 'header'
  | 'nav'
  | 'footer'
  | 'p'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'span'
  | 'li';

const motionElements = {
  div: motion.create('div'),
  section: motion.create('section'),
  article: motion.create('article'),
  header: motion.create('header'),
  nav: motion.create('nav'),
  footer: motion.create('footer'),
  p: motion.create('p'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  h3: motion.create('h3'),
  span: motion.create('span'),
  li: motion.create('li'),
};

interface FadeInProps {
  children: ReactNode;
  as?: SupportedTag;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}

export function FadeIn({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const Component = motionElements[as] as ComponentType<HTMLMotionProps<'div'>>;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </Component>
  );
}
