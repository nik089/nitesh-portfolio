"use client";

import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";

/**
 * Loads only the animation features the site uses (animate, exit, in-view, hover/tap),
 * instead of the full framer-motion bundle. `strict` throws if a full `motion.*`
 * component sneaks back in, so the bundle stays small.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
    </MotionConfig>
  );
}
