"use client";

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { BoxGeometry, CanvasTexture, InstancedMesh, Matrix4, SRGBColorSpace, Vector3 } from "three";

class LaptopBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <LaptopFallback /> : this.props.children; }
}

function LaptopFallback() {
  return <div className="laptop-fallback"><div>Projects<span>Nitesh Yadav</span></div></div>;
}

function Screen() {
  const invalidate = useThree(state => state.invalidate);
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 760;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#10151E";
    ctx.fillRect(0, 0, 1200, 760);
    ctx.strokeStyle = "#24272e";
    ctx.lineWidth = 1;
    for (let x = 0; x < 1200; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 760); ctx.stroke();
    }
    for (let y = 0; y < 760; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1200, y); ctx.stroke();
    }
    ctx.fillStyle = "#91B8DF";
    ctx.fillRect(70, 105, 74, 6);
    ctx.fillStyle = "#F7FAFD";
    ctx.font = "bold 110px system-ui, sans-serif";
    ctx.fillText("Current Projects", 65, 270);
    ctx.fillStyle = "#9EAFBF";
    ctx.font = "30px system-ui, sans-serif";
    ctx.fillText("Nitesh Yadav", 72, 330);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = "#1c1f25";
      ctx.fillRect(72 + i * 354, 418, 324, 210);
      ctx.fillStyle = "#91B8DF";
      ctx.fillRect(72 + i * 354, 418, 324, 3);
    }
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    return result;
  }, []);
  useEffect(() => {
    const canvas = texture.image as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    const image = new window.Image();
    image.onload = () => {
      if (!ctx) return;
      ctx.fillStyle = "#171E29";
      ctx.fillRect(72, 390, 1056, 310);
      const scale = Math.max(1056 / image.width, 255 / image.height);
      ctx.save();
      ctx.beginPath(); ctx.rect(72, 390, 1056, 255); ctx.clip();
      ctx.drawImage(image, 72, 390, image.width * scale, image.height * scale);
      ctx.restore();
      ctx.fillStyle = "#F7FAFD";
      ctx.font = "bold 26px system-ui, sans-serif";
      ctx.fillText("UX4G Design System 3.0", 90, 682);
      texture.needsUpdate = true;
      invalidate();
    };
    image.src = "/projects/ux4g-design-system.png";
    return () => { image.onload = null; };
  }, [texture, invalidate]);
  useEffect(() => () => texture.dispose(), [texture]);
  return <mesh position={[0, .89, .031]}>
    <planeGeometry args={[2.72, 1.72]} />
    <meshBasicMaterial map={texture} toneMapped={false} />
  </mesh>;
}

function Keyboard() {
  const keys = useRef<InstancedMesh>(null);
  const geometry = useMemo(() => new BoxGeometry(.164, .023, .125), []);
  const placements = useMemo(() => {
    const points: [number, number, number][] = [];
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 14; col++) {
        if (row === 4 && col > 3 && col < 9) continue;
        points.push([(col - 6.5) * .195, -.67, -.69 + row * .165]);
      }
    }
    return points;
  }, []);
  useEffect(() => {
    if (!keys.current) return;
    const matrix = new Matrix4();
    placements.forEach(([x, y, z], index) => {
      matrix.makeTranslation(x, y, z);
      keys.current!.setMatrixAt(index, matrix);
    });
    keys.current.instanceMatrix.needsUpdate = true;
  }, [placements]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <>
    <instancedMesh ref={keys} args={[geometry, undefined, placements.length]}>
      <meshStandardMaterial color="#292b31" roughness={.55} metalness={.22} />
    </instancedMesh>
    <mesh position={[-.08, -.67, -.03]}>
      <boxGeometry args={[1.1, .025, .125]} />
      <meshStandardMaterial color="#292b31" roughness={.55} />
    </mesh>
    <mesh position={[0, -.68, .61]}>
      <boxGeometry args={[.95, .012, .49]} />
      <meshStandardMaterial color="#535760" metalness={.65} roughness={.34} />
    </mesh>
  </>;
}

function Laptop({ reduced }: { reduced: boolean }) {
  const invalidate = useThree(state => state.invalidate);
  const lid = useRef<import("three").Group>(null);
  const body = useRef<import("three").Group>(null);
  const position = useMemo(() => new Vector3(), []);
  const look = useMemo(() => new Vector3(), []);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (reduced || event.pointerType !== "mouse") return;
      pointer.current = { x: (event.clientX / innerWidth - .5) * 2, y: (event.clientY / innerHeight - .5) * 2 };
      invalidate();
    };
    const reset = () => { pointer.current = { x: 0, y: 0 }; invalidate(); };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", reset); };
  }, [reduced, invalidate]);
  useFrame(({ camera, size }, delta) => {
    if (lid.current) lid.current.rotation.x = -.16;
    if (body.current) {
      body.current.rotation.y += (pointer.current.x * .045 - body.current.rotation.y) * Math.min(1, delta * 4);
      body.current.rotation.x += (pointer.current.y * .025 - body.current.rotation.x) * Math.min(1, delta * 4);
      if (Math.abs(pointer.current.x * .045 - body.current.rotation.y) > .0001 ||
          Math.abs(pointer.current.y * .025 - body.current.rotation.x) > .0001) invalidate();
    }
    const distance = Math.max(5.1, 1 + 4.9 / (size.width / size.height));
    position.set(0, 1.1, distance);
    look.set(0, -.12, 0);
    camera.position.copy(position);
    camera.lookAt(look);
  });
  return <group ref={body}>
    <RoundedBox position={[0, -.74, 0]} args={[2.98, .105, 1.98]} radius={.045} smoothness={3}>
      <meshStandardMaterial color="#777d88" metalness={.76} roughness={.29} />
    </RoundedBox>
    <Keyboard />
    <group ref={lid} position={[0, -.68, -.91]} rotation={[-.38, 0, 0]}>
      <RoundedBox position={[0, .89, 0]} args={[2.9, 1.84, .055]} radius={.025} smoothness={3}>
        <meshStandardMaterial color="#333740" metalness={.72} roughness={.25} />
      </RoundedBox>
      <Screen />
    </group>
  </group>;
}

export default function PortfolioLaptop({ reduced }: { reduced: boolean }) {
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const gl = document.createElement("canvas").getContext("webgl2");
        if (gl) { gl.getExtension("WEBGL_lose_context")?.loseContext(); setSupported(true); }
      } catch { /* The CSS screen remains available. */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return <div className="laptop-stage" aria-hidden="true">
    {!supported && <LaptopFallback />}
    {supported && <LaptopBoundary>
      <Canvas camera={{ position: [0, 1.28, 6.1], fov: 40 }} dpr={[1, 1.5]}
        frameloop="demand" gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.8} />
        <directionalLight position={[1, 4, 4]} intensity={3.5} color="#e2e8ff" />
        <directionalLight position={[-4, 2, -2]} intensity={2.5} color="#91B8DF" />
        <directionalLight position={[3, 1, -4]} intensity={2} color="#F7FAFD" />
        <Laptop reduced={reduced} />
      </Canvas>
    </LaptopBoundary>}
  </div>;
}


