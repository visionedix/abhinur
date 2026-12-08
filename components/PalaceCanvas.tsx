"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function makePetalTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 180;
  const g = c.getContext("2d");
  if (!g) return new THREE.Texture();
  const shade = g.createLinearGradient(0, 0, 90, 180);
  shade.addColorStop(0, "#fff4f2");
  shade.addColorStop(0.45, "#e7a8ae");
  shade.addColorStop(1, "#f3ddb0");
  g.fillStyle = shade;
  g.beginPath();
  g.moveTo(64, 6);
  g.bezierCurveTo(124, 48, 108, 140, 64, 172);
  g.bezierCurveTo(20, 140, 4, 48, 64, 6);
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDoorTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 860;
  const g = c.getContext("2d");
  if (!g) return new THREE.Texture();
  g.fillStyle = "#6a2030";
  g.fillRect(0, 0, 512, 860);
  g.strokeStyle = "#e2c98a";
  g.lineWidth = 14;
  g.strokeRect(28, 28, 456, 804);
  g.lineWidth = 3;
  g.strokeRect(52, 52, 408, 756);
  g.beginPath();
  g.moveTo(90, 620);
  g.lineTo(90, 280);
  g.bezierCurveTo(90, 120, 422, 120, 422, 280);
  g.lineTo(422, 620);
  g.stroke();
  g.beginPath();
  g.arc(256, 430, 54, 0, Math.PI * 2);
  g.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.beginPath();
    g.ellipse(256 + Math.cos(a) * 92, 430 + Math.sin(a) * 92, 18, 34, a, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = "#e2c98a";
  g.beginPath();
  g.arc(256, 430, 10, 0, Math.PI * 2);
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function useArch() {
  return useMemo(() => {
    const w = 1.72;
    const h = 3.05;
    const shape = new THREE.Shape();
    shape.moveTo(-w, 0);
    shape.lineTo(-w, 1.55);
    shape.bezierCurveTo(-w, 2.72, -0.16, h, 0, h);
    shape.bezierCurveTo(0.16, h, w, 2.72, w, 1.55);
    shape.lineTo(w, 0);
    shape.lineTo(-w, 0);
    const hole = new THREE.Path();
    const iw = w - 0.28;
    const ih = h - 0.34;
    hole.moveTo(-iw, 0);
    hole.lineTo(-iw, 1.42);
    hole.bezierCurveTo(-iw, 2.42, -0.1, ih, 0, ih);
    hole.bezierCurveTo(0.1, ih, iw, 2.42, iw, 1.42);
    hole.lineTo(iw, 0);
    hole.lineTo(-iw, 0);
    shape.holes.push(hole);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 1,
      curveSegments: 18,
    });
  }, []);
}

function Garland() {
  const colors = ["#f7f1e8", "#e7a3ab", "#f0d48a", "#f4c7c4", "#fffaf3"];
  return (
    <group>
      {Array.from({ length: 11 }, (_, i) => {
        const t = i / 10;
        const x = (t - 0.5) * 2.15;
        const y = 2.72 - Math.pow(t - 0.5, 2) * 1.35;
        return (
          <mesh key={i} position={[x, y, 0.34]}>
            <sphereGeometry args={[0.035 + (i % 2) * 0.012, 10, 10]} />
            <meshStandardMaterial color={colors[i % colors.length]} roughness={0.45} />
          </mesh>
        );
      })}
    </group>
  );
}

function Petals({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const map = useMemo(() => makePetalTexture(), []);
  const bits = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 7.2,
        y: Math.random() * 5.2,
        z: Math.random() * 3.4 - 0.2,
        s: 0.08 + Math.random() * 0.11,
        sp: 0.18 + Math.random() * 0.38,
        r: Math.random() * Math.PI,
        rs: 0.4 + Math.random() * 1.1,
      })),
    [count],
  );

  useFrame((_, dt) => {
    const m = mesh.current;
    if (!m) return;
    const step = Math.min(dt, 0.05);
    bits.forEach((p, i) => {
      p.y -= p.sp * step;
      p.x += Math.sin(p.y * 1.4 + i) * step * 0.18;
      p.r += p.rs * step;
      if (p.y < -0.2) p.y = 4.8;
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.r, p.r * 0.3, p.x);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <planeGeometry args={[1, 1.35]} />
      <meshStandardMaterial map={map} transparent depthWrite={false} roughness={0.7} side={THREE.DoubleSide} />
    </instancedMesh>
  );
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = Math.random() * 4.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f3e0ae" size={0.028} transparent opacity={0.85} depthWrite={false} sizeAttenuation />
    </points>
  );
}

function Scene({ opening, mobile }: { opening: boolean; mobile: boolean }) {
  const arch = useArch();
  const doorMap = useMemo(() => makeDoorTexture(), []);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const key = useRef<THREE.SpotLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const warm = useRef<THREE.PointLight>(null);
  const anim = useRef({ reveal: 0, doors: 0, cam: 0 });

  useEffect(() => {
    const tl = gsap.timeline();
    tl.to(anim.current, { reveal: 1, duration: 3.6, ease: "power2.out" }, 0.15);
    tl.to(anim.current, { doors: 0.58, duration: 2.7, ease: "power3.inOut" }, 1.7);
    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (!opening) return;
    gsap.to(anim.current, { doors: 1, cam: 1, duration: 2.1, ease: "power2.inOut" });
  }, [opening]);

  useFrame((state) => {
    const a = anim.current;
    if (left.current) left.current.rotation.y = -a.doors * 1.28;
    if (right.current) right.current.rotation.y = a.doors * 1.28;
    if (key.current) key.current.intensity = 1.2 + a.reveal * 18;
    if (fill.current) fill.current.intensity = a.reveal * 6;
    if (warm.current) warm.current.intensity = a.reveal * 4.5;
    state.camera.position.z = 6.55 - a.cam * 4.5;
    state.camera.position.y = 1.48 + Math.sin(state.clock.elapsedTime * 0.35) * 0.025 + a.cam * 0.1;
    state.camera.lookAt(0, 1.38, 0);
  });

  const stone = <meshStandardMaterial color="#4a342c" roughness={0.78} metalness={0.08} />;
  const gold = <meshStandardMaterial color="#e2c98a" roughness={0.32} metalness={0.72} />;

  return (
    <>
      <color attach="background" args={["#12080c"]} />
      <fog attach="fog" args={["#12080c", 7.5, 16]} />
      <ambientLight intensity={0.18} />
      <hemisphereLight args={["#f0d7b0", "#2a1014", 0.35]} />
      <spotLight ref={key} position={[0.2, 5.4, 4.2]} angle={0.55} penumbra={0.85} color="#ffe0ad" intensity={0} />
      <pointLight ref={fill} position={[-2.4, 2.1, 2.2]} color="#f0c27a" intensity={0} />
      <pointLight ref={warm} position={[2.2, 1.5, 1.6]} color="#f3b7be" intensity={0} />
      <pointLight position={[0, 1.8, -0.8]} color="#ffc27a" intensity={2.4} distance={6} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.4]}>
        <circleGeometry args={[8, 48]} />
        <meshStandardMaterial color="#1a100e" roughness={0.62} metalness={0.22} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 1.7]}>
        <ringGeometry args={[1.05, 1.14, 64]} />
        {gold}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, 1.7]}>
        <ringGeometry args={[0.72, 0.78, 48]} />
        {gold}
      </mesh>

      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.05 + i * 0.07, 1.35 - i * 0.42]}>
          <boxGeometry args={[4.4 - i * 0.25, 0.07, 0.85]} />
          {stone}
        </mesh>
      ))}

      <mesh position={[0, 1.7, -1.55]}>
        <planeGeometry args={[9, 4.6]} />
        <meshStandardMaterial color="#241116" roughness={1} />
      </mesh>
      <mesh position={[0, 1.85, -1.48]}>
        <circleGeometry args={[0.62, 32]} />
        <meshBasicMaterial color="#ffb35c" />
      </mesh>
      {[-1.7, 1.7].map((x) => (
        <mesh key={x} position={[x, 1.55, -1.48]}>
          <circleGeometry args={[0.28, 24]} />
          <meshBasicMaterial color="#e7a15a" />
        </mesh>
      ))}

      <mesh geometry={arch} position={[0, 0.2, -0.15]} castShadow>
        {stone}
      </mesh>
      <mesh geometry={arch} position={[0, 0.2, -0.15]} scale={[1.04, 1.03, 0.4]}>
        {gold}
      </mesh>

      {[-1.95, 1.95].map((x) => (
        <group key={x} position={[x, 0.2, -0.2]}>
          <mesh position={[0, 1.15, 0]}>
            <cylinderGeometry args={[0.18, 0.22, 2.3, 16]} />
            {stone}
          </mesh>
          <mesh position={[0, 2.35, 0]}>
            <cylinderGeometry args={[0.24, 0.18, 0.12, 16]} />
            {gold}
          </mesh>
        </group>
      ))}

      <Garland />

      <group ref={left} position={[-0.02, 0.22, 0.22]}>
        <mesh position={[-0.7, 1.12, 0]}>
          <boxGeometry args={[1.4, 2.24, 0.07]} />
          <meshStandardMaterial map={doorMap} roughness={0.58} metalness={0.12} />
        </mesh>
      </group>
      <group ref={right} position={[0.02, 0.22, 0.22]}>
        <mesh position={[0.7, 1.12, 0]}>
          <boxGeometry args={[1.4, 2.24, 0.07]} />
          <meshStandardMaterial map={doorMap} roughness={0.58} metalness={0.12} />
        </mesh>
      </group>

      <Petals count={mobile ? 18 : 36} />
      <Dust count={mobile ? 70 : 160} />
    </>
  );
}

export function PalaceCanvas({ opening }: { opening: boolean }) {
  const mobile = typeof window !== "undefined" && window.innerWidth < 760;
  return (
    <Canvas
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      camera={{ position: [0, 1.45, 6.55], fov: 34, near: 0.1, far: 30 }}
      dpr={[1, mobile ? 1.25 : 1.6]}
      gl={{ antialias: !mobile, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
    >
      <Scene opening={opening} mobile={mobile} />
    </Canvas>
  );
}
