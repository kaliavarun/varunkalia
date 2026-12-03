import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Hairline scroll progress indicator pinned to the bottom of the sticky topbar.
 * Scrubs forward on scroll down and reverses on scroll up.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <div className="h-[2px] w-full bg-transparent overflow-hidden">
      <motion.div
        className="h-full w-full bg-accent origin-left"
        style={{ scaleX }}
      />
    </div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  distance?: number;
  disableTopExit?: boolean;
}

/**
 * Continuous scroll-linked container that smoothly enters when scrolling down,
 * recedes at the top edge, and symmetrically reverses both transitions when scrolling up.
 */
export function ScrollReveal({
  children,
  className = '',
  direction = 'up',
  distance = 34,
  disableTopExit = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'end 6%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    mass: 0.35,
  });

  const opacity = useTransform(
    smooth,
    disableTopExit ? [0, 0.2, 1] : [0, 0.18, 0.84, 1],
    disableTopExit ? [0, 1, 1] : [0, 1, 1, 0.14]
  );

  const y = useTransform(
    smooth,
    disableTopExit ? [0, 0.22, 1] : [0, 0.2, 0.82, 1],
    direction === 'up'
      ? disableTopExit
        ? [distance, 0, 0]
        : [distance, 0, 0, -Math.round(distance * 0.75)]
      : [0, 0, 0, 0]
  );

  const x = useTransform(
    smooth,
    disableTopExit ? [0, 0.22, 1] : [0, 0.2, 0.82, 1],
    direction === 'left'
      ? disableTopExit
        ? [-distance, 0, 0]
        : [-distance, 0, 0, Math.round(distance * 0.5)]
      : direction === 'right'
      ? disableTopExit
        ? [distance, 0, 0]
        : [distance, 0, 0, -Math.round(distance * 0.5)]
      : [0, 0, 0, 0]
  );

  const scale = useTransform(
    smooth,
    disableTopExit ? [0, 0.2, 1] : [0, 0.18, 0.84, 1],
    disableTopExit ? [0.975, 1, 1] : [0.975, 1, 1, 0.985]
  );

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, x, scale }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Section header hairline divider with an accent bar that draws left-to-right
 * as the section scrolls into view and retracts when scrolling back up.
 */
export function ScrollSectionHeader({
  index,
  eyebrow,
  title,
  rightSlot,
}: {
  index: string;
  eyebrow: string;
  title: string;
  rightSlot?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'start 45%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
  });
  const headerY = useTransform(lineScale, [0, 1], [18, 0]);
  const headerOpacity = useTransform(lineScale, [0, 0.5, 1], [0.15, 0.85, 1]);

  return (
    <div ref={ref} className="mb-7">
      <motion.div
        style={{ y: headerY, opacity: headerOpacity }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3.5"
      >
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="badge badge-info">{index}</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted font-semibold">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-ink m-0 leading-tight">
            {title}
          </h2>
        </div>
        {rightSlot && <div>{rightSlot}</div>}
      </motion.div>

      {/* Hairline base + reversible accent draw rule */}
      <div className="relative h-[1px] w-full bg-edge">
        <motion.div
          className="absolute inset-y-0 left-0 w-44 bg-accent origin-left h-[2px] -top-[0.5px]"
          style={{ scaleX: lineScale }}
        />
      </div>
    </div>
  );
}

/**
 * 5-segment flat precision meter that powers up when scrolled into view
 * and reverses back down when scrolled out of view (in either direction).
 */
export function SegmentedSkillMeter({ activeBlocks }: { activeBlocks: 3 | 4 | 5 }) {
  return (
    <motion.div
      initial="inactive"
      whileInView="active"
      viewport={{ once: false, amount: 0.5 }}
      className="inline-flex items-center gap-1"
      aria-label={`Proficiency ${activeBlocks} of 5`}
    >
      {[1, 2, 3, 4, 5].map((idx) => {
        const filled = idx <= activeBlocks;
        return (
          <motion.span
            key={idx}
            variants={{
              inactive: {
                scaleY: 0.45,
                opacity: filled ? 0.25 : 0.18,
              },
              active: {
                scaleY: 1,
                opacity: 1,
                transition: {
                  duration: 0.24,
                  delay: idx * 0.045,
                  ease: 'easeOut',
                },
              },
            }}
            className={`w-2.5 h-3 rounded-[1px] border ${
              filled
                ? 'bg-accent border-accent'
                : 'bg-card-alt border-edge'
            }`}
          />
        );
      })}
    </motion.div>
  );
}
