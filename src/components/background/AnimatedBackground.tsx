"use client";

import { m } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="aurora absolute inset-0" />
      <div className="absolute inset-0 grid-bg opacity-50" />
      <m.div
        className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[rgba(0,212,255,0.05)] blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        className="absolute right-[-8rem] top-[45%] h-[28rem] w-[28rem] rounded-full bg-[rgba(0,212,255,0.03)] blur-[140px]"
        animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
