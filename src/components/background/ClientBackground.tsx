"use client";

import dynamic from "next/dynamic";

// Decorative only: load on the client after hydration so it never blocks first paint.
const AnimatedBackground = dynamic(() => import("./AnimatedBackground"), { ssr: false });

export default function ClientBackground() {
  return <AnimatedBackground />;
}
