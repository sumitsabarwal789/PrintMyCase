"use client";

import { cn } from "@/lib/utils";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Turns motion off for visitors who ask their system for reduced motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE },
  },
};

/** Fades and lifts its content in when it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={itemVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

type StaggerTag = "div" | "ul" | "ol";

/**
 * Reveals its StaggerItem children one after another, on scroll by default
 * or as soon as it mounts with `onMount`.
 */
export function Stagger({
  children,
  className,
  as = "div",
  gap = 0.12,
  delay = 0,
  onMount = false,
}: {
  children: ReactNode;
  className?: string;
  as?: StaggerTag;
  gap?: number;
  delay?: number;
  onMount?: boolean;
}) {
  const Comp = motion[as] as typeof motion.div;
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: gap, delayChildren: delay } },
  };
  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      {...(onMount
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, amount: 0.25 } })}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp className={className} variants={itemVariants}>
      {children}
    </Comp>
  );
}

const UNDERLINE =
  "M20 118c27-13.3333333 54-20 81-20 40.5 0 40.5 20 81 20s40.626917-20 81-20 40.123083 20 80.5 20 40.5-20 81-20 40.5 20 81 20 40.626917-20 81-20c26.915389 0 53.748722 6.6666667 80.5 20";

/** The hand-drawn underline, drawn on like a pen stroke. */
export function DrawUnderline({
  className,
  delay = 0.6,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <svg viewBox="0 0 687 155" aria-hidden="true" className={className}>
      <motion.path
        d={UNDERLINE}
        stroke="currentColor"
        strokeWidth={9}
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, delay, ease: "easeInOut" }}
      />
    </svg>
  );
}

/** Counts up to `to` once it is on screen, e.g. "1.250". */
export function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const value = useMotionValue(0);
  const text = useTransform(value, (v) =>
    Math.round(v).toLocaleString("de-DE")
  );

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, { duration: 1.8, ease: EASE });
    return () => controls.stop();
  }, [inView, to, value]);

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}

/** An endless, edge-faded strip that scrolls its children sideways. */
export function Ticker({
  children,
  className,
  duration = 28,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
}) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
      }}
    >
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** A line that draws across, used to join the how-it-works steps. */
export function DrawLine({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn("origin-left", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
    />
  );
}

/**
 * Photo -> arrow -> phone: the photo drops in, the arrow draws, then the
 * case "prints" with a scan line sweeping down, and repeats.
 */
export function PrintShowcase({
  photo,
  photoAlt,
}: {
  photo: string;
  photoAlt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div
      ref={ref}
      className="relative flex items-center justify-center gap-4 sm:gap-8"
    >
      <motion.div
        className="w-36 sm:w-48 aspect-[3/4] overflow-hidden rounded-2xl bg-card shadow-xl ring-1 ring-border"
        initial={{ opacity: 0, x: -40, rotate: -12 }}
        animate={inView ? { opacity: 1, x: 0, rotate: -4 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <img src={photo} alt={photoAlt} className="h-full w-full object-cover" />
      </motion.div>

      <svg
        viewBox="0 0 80 24"
        aria-hidden="true"
        className="w-12 sm:w-16 shrink-0 text-foreground/70"
      >
        <motion.path
          d="M2 12 H66 M58 4 L70 12 L58 20"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1 0"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : undefined}
          transition={{ duration: 0.7, delay: 0.6, ease: "easeInOut" }}
        />
      </svg>

      <motion.div
        animate={inView ? { y: [0, -10, 0] } : undefined}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2.6 }}
      >
        <motion.div
          className="relative w-32 sm:w-44 overflow-hidden rounded-[20px] sm:rounded-[28px] shadow-2xl rotate-3"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.6, delay: 1, ease: EASE }}
        >
          <img
            src={photo}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Blank case that wipes away as the print sweeps down */}
          <motion.div
            className="absolute inset-0 origin-bottom bg-card"
            initial={{ scaleY: 1 }}
            animate={inView ? { scaleY: [1, 0] } : undefined}
            transition={{
              duration: 1.6,
              delay: 1.3,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 3.5,
            }}
          />
          {/* Scan line */}
          <motion.div
            className="absolute inset-x-0 h-1 bg-primary shadow-[0_0_16px_4px] shadow-primary/60"
            initial={{ top: "0%", opacity: 0 }}
            animate={
              inView ? { top: ["0%", "100%"], opacity: [1, 1, 0] } : undefined
            }
            transition={{
              duration: 1.6,
              delay: 1.3,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 3.5,
            }}
          />
          <img
            src="/phone-template-white-edges.png"
            alt="Your photo printed on a phone case"
            className="relative z-10 pointer-events-none select-none"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Slow drifting glows behind the closing call to action. */
export function GlowBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <motion.div
        className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-primary/40 blur-3xl"
        animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-highlight/30 blur-3xl"
        animate={{ x: [0, -70, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
