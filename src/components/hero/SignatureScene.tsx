"use client";

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, Color } from "three";
import { useReducedMotion } from "framer-motion";

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

const rows = 32;
const columns = 80;

function waveHeight(x: number, z: number, time: number) {
  return Math.sin(x * 0.65 + time * 0.35) * 0.23 +
    Math.cos(z * 0.9 + x * 0.28 - time * 0.25) * 0.18;
}

function Wave({ reduced }: { reduced: boolean }) {
  const lastFrame = useRef(-1);
  const geometry = useMemo(() => {
    const points = new Float32Array(rows * columns * 2 * 3);
    let offset = 0;
    for (let row = 0; row < rows; row++) {
      const z = row / rows * 9 - 4.5;
      for (let col = 0; col < columns; col++) {
        for (const x of [(col / columns) * 26 - 13, ((col + 1) / columns) * 26 - 13]) {
          points[offset++] = x;
          points[offset++] = waveHeight(x, z, 0);
          points[offset++] = z;
        }
      }
    }
    const result = new BufferGeometry();
    result.setAttribute("position", new BufferAttribute(points, 3));
    result.computeBoundingSphere();
    return result;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(({ clock }) => {
    const time = reduced ? 0 : clock.elapsedTime;
    if (reduced || time - lastFrame.current < 1 / 30) return;
    lastFrame.current = time;
    const position = geometry.getAttribute("position");
    for (let i = 0; i < position.count; i++) {
      position.setY(i, waveHeight(position.getX(i), position.getZ(i), time));
    }
    position.needsUpdate = true;
  });
  return (
    <lineSegments geometry={geometry} position={[0, -1.25, -1.6]}>
      <lineBasicMaterial color={new Color("#ff473b")} transparent opacity={0.2} depthWrite={false} />
    </lineSegments>
  );
}

export default function SignatureScene() {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = !!useReducedMotion();
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const frame = requestAnimationFrame(() => {
      try {
        const context = document.createElement("canvas").getContext("webgl2");
        if (context) {
          context.getExtension("WEBGL_lose_context")?.loseContext();
          setEnabled(true);
        }
      } catch { /* CSS background remains available */ }
    });
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, []);
  return (
    <div ref={host} className="hero-wave" aria-hidden="true">
      {enabled && (
        <SceneBoundary>
          <Canvas
            camera={{ position: [0, 2.7, 7], fov: 46 }}
            dpr={[1, 1.25]}
            frameloop={visible && !reduced ? "always" : "demand"}
            gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
          >
            <Wave reduced={reduced} />
          </Canvas>
        </SceneBoundary>
      )}
    </div>
  );
}
