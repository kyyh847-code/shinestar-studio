import { Environment, Float, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { ChevronDown, Star } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import type * as THREE from "three";

// ── 3D Components ────────────────────────────────────────────────────────────

function RoseGoldOrb({
  position,
  size,
  speed = 1.5,
  emissiveIntensity = 0.4,
}: {
  position: [number, number, number];
  size: number;
  speed?: number;
  emissiveIntensity?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15 * speed;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
  });
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.8}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial
          color="#f4c4d4"
          emissive="#e8a0bf"
          emissiveIntensity={emissiveIntensity}
          roughness={0.05}
          metalness={0.95}
          transparent
          opacity={0.75}
        />
      </mesh>
    </Float>
  );
}

function PinkCrystal({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.3;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color="#f9d5e5"
          emissive="#e8a0bf"
          emissiveIntensity={0.6}
          roughness={0}
          metalness={0.8}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function ChampagneDiamond({
  position,
}: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#f5e6c0"
          emissive="#d4af37"
          emissiveIntensity={0.7}
          roughness={0}
          metalness={0.9}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

function PetalRing() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z = state.clock.elapsedTime * 0.08;
  });
  const petals = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    return {
      x: Math.cos(angle) * 3.0,
      y: Math.sin(angle) * 3.0,
      angle,
      key: `petal-${i}`,
    };
  });
  return (
    <group ref={groupRef} position={[1.5, 0, -3]}>
      {petals.map(({ x, y, angle, key }) => (
        <mesh key={key} position={[x, y, 0]} rotation={[0, 0, angle]}>
          <circleGeometry args={[0.09, 6]} />
          <meshStandardMaterial
            color="#f9c8d9"
            emissive="#e8a0bf"
            emissiveIntensity={0.8}
            roughness={0.1}
            metalness={0.6}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

function InnerRing() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.z = -state.clock.elapsedTime * 0.12;
  });
  const dots = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    return {
      x: Math.cos(angle) * 1.8,
      y: Math.sin(angle) * 1.8,
      key: `dot-${i}`,
    };
  });
  return (
    <group ref={groupRef} position={[-1.5, 0.5, -2]}>
      {dots.map(({ x, y, key }) => (
        <mesh key={key} position={[x, y, 0]}>
          <circleGeometry args={[0.04, 8]} />
          <meshStandardMaterial
            color="#f5e6c0"
            emissive="#d4af37"
            emissiveIntensity={1.0}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={1.8} color="#fff5f8" />
      <pointLight position={[4, 6, 4]} intensity={2.5} color="#fce4ec" />
      <pointLight position={[-4, -2, 2]} intensity={1.5} color="#fff8e1" />
      <pointLight position={[0, 0, 6]} intensity={1.0} color="#fdf0f5" />
      <Environment preset="dawn" />
      <Sparkles
        count={60}
        scale={9}
        size={1.0}
        speed={0.15}
        color="#e8a0bf"
        opacity={0.35}
      />
      <Sparkles
        count={30}
        scale={6}
        size={0.6}
        speed={0.1}
        color="#d4af37"
        opacity={0.2}
      />
      <PetalRing />
      <InnerRing />
      <RoseGoldOrb
        position={[-3.5, 1.2, -2]}
        size={0.45}
        speed={1.0}
        emissiveIntensity={0.35}
      />
      <RoseGoldOrb
        position={[3.2, -0.8, -3]}
        size={0.32}
        speed={1.8}
        emissiveIntensity={0.45}
      />
      <RoseGoldOrb
        position={[0.5, 2.8, -4]}
        size={0.22}
        speed={2.2}
        emissiveIntensity={0.5}
      />
      <RoseGoldOrb
        position={[-1.0, -2.5, -2.5]}
        size={0.18}
        speed={1.5}
        emissiveIntensity={0.4}
      />
      <PinkCrystal position={[2.2, 1.8, -1]} />
      <PinkCrystal position={[-2.5, -1.0, -2]} />
      <PinkCrystal position={[0, -2.5, -1.5]} />
      <ChampagneDiamond position={[-1.5, 2.5, -1.5]} />
      <ChampagneDiamond position={[3.5, 0.5, -2.5]} />
      <ChampagneDiamond position={[-3.0, -2.0, -3]} />
    </>
  );
}

// ── Stats ────────────────────────────────────────────────────────────────────

const STATS = [
  { value: "500+", label: "Happy Brides", key: "stat-brides" },
  { value: "50+", label: "Celebrity Clients", key: "stat-celebs" },
  { value: "10+", label: "Years Artistry", key: "stat-years" },
];

// ── Ambient floating CSS petals ──────────────────────────────────────────────

const PETALS = [
  { top: "8%", left: "5%", size: 28, delay: 0, dur: 8 },
  { top: "15%", left: "85%", size: 20, delay: 1.2, dur: 10 },
  { top: "55%", left: "90%", size: 32, delay: 0.6, dur: 7 },
  { top: "72%", left: "3%", size: 22, delay: 2, dur: 9 },
  { top: "35%", left: "92%", size: 18, delay: 3, dur: 11 },
  { top: "80%", left: "78%", size: 26, delay: 1.5, dur: 8.5 },
];

// ── Photo Frame Component ─────────────────────────────────────────────────────

function ArtistPhotoFrame({ mobile = false }: { mobile?: boolean }) {
  const w = mobile ? 260 : 400;
  const h = mobile ? 340 : 520;

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.88,
        x: mobile ? 0 : 48,
        y: mobile ? 20 : 0,
      }}
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      transition={{
        duration: 1.1,
        delay: mobile ? 0.5 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex items-center justify-center"
      style={{ width: `${w}px`, height: `${h + 60}px` }}
    >
      {/* Outermost glow — deep rose */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          inset: "-80px",
          background:
            "radial-gradient(circle, oklch(0.75 0.22 340 / 0.22) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      {/* Middle gold glow */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          inset: "-60px",
          background:
            "radial-gradient(circle, oklch(0.88 0.10 50 / 0.28) 0%, transparent 65%)",
          filter: "blur(45px)",
        }}
      />
      {/* Inner pink glow */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          inset: "-30px",
          background:
            "radial-gradient(circle, oklch(0.75 0.22 340 / 0.32) 0%, transparent 60%)",
          filter: "blur(22px)",
        }}
      />

      {/* Outer spinning dashed ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 22,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute pointer-events-none"
        style={{
          inset: mobile ? "-20px" : "-26px",
          border: "1.5px dashed oklch(0.75 0.18 320 / 0.45)",
          borderRadius: "40% 40% 50% 50% / 30% 30% 45% 45%",
        }}
      />
      {/* Inner counter-spin ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 34,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute pointer-events-none"
        style={{
          inset: mobile ? "-36px" : "-44px",
          border: "1px dashed oklch(0.78 0.14 85 / 0.32)",
          borderRadius: "42% 42% 52% 52% / 32% 32% 48% 48%",
        }}
      />

      {/* Gentle float animation on the entire frame */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 0.8, -0.8, 0] }}
        transition={{
          duration: 5.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="relative"
        style={{ width: `${w}px`, height: `${h}px` }}
      >
        {/* Rose-gold gradient border shell */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: "40% 40% 50% 50% / 30% 30% 45% 45%",
            padding: "3px",
            background:
              "linear-gradient(135deg, oklch(0.75 0.22 340), oklch(0.80 0.18 320), oklch(0.78 0.16 85), oklch(0.75 0.22 340))",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "40% 40% 50% 50% / 30% 30% 45% 45%",
              background: "oklch(0.97 0.015 310)",
            }}
          />
        </div>

        {/* Photo frame */}
        <div
          className="relative overflow-hidden w-full h-full"
          style={{
            borderRadius: "40% 40% 50% 50% / 30% 30% 45% 45%",
            boxShadow:
              "0 0 80px oklch(0.75 0.22 340 / 0.25), 0 0 50px oklch(0.88 0.10 50 / 0.28), 0 0 25px oklch(0.75 0.22 340 / 0.35), 0 30px 100px oklch(0.65 0.22 320 / 0.25), 0 50px 140px oklch(0.78 0.14 85 / 0.15), inset 0 0 50px oklch(0.75 0.18 320 / 0.08)",
            zIndex: 2,
          }}
        >
          <img
            src="/assets/images/artist-hero.png"
            alt="ShineStar Makeup Artist — Richa & Priya"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              display: "block",
            }}
            loading="eager"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/generated/artist-hero-light.dim_600x750.jpg";
            }}
          />
          {/* Soft bottom vignette — very light */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, oklch(0.94 0.03 320 / 0.28) 0%, transparent 45%)",
              zIndex: 3,
            }}
          />
        </div>
      </motion.div>

      {/* Celebrity Artist badge — top center */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 2.8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full z-10 whitespace-nowrap"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.65 0.22 320), oklch(0.72 0.18 340), oklch(0.68 0.20 310))",
          boxShadow:
            "0 3px 16px oklch(0.65 0.22 320 / 0.40), 0 6px 32px oklch(0.65 0.22 320 / 0.20)",
        }}
      >
        <span
          className="font-body text-[11px] font-bold tracking-[0.18em] uppercase"
          style={{ color: "oklch(0.98 0.005 0)" }}
        >
          ✦ Celebrity Artist
        </span>
      </motion.div>

      {/* Bollywood Stars badge — floating below frame */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 3.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute -bottom-2 -left-8 px-4 py-3 rounded-2xl z-10"
        style={{
          background: "oklch(0.99 0.003 0 / 0.92)",
          backdropFilter: "blur(18px)",
          border: "1px solid oklch(0.80 0.14 85 / 0.38)",
          boxShadow:
            "0 4px 24px oklch(0.70 0.16 85 / 0.22), 0 8px 40px oklch(0.70 0.16 85 / 0.12)",
        }}
      >
        <p
          className="font-body text-xs"
          style={{ color: "oklch(0.58 0.012 310)" }}
        >
          Trusted by
        </p>
        <p
          className="font-body text-sm font-semibold"
          style={{ color: "oklch(0.28 0.025 310)" }}
        >
          Bollywood Stars ⭐
        </p>
      </motion.div>

      {/* Sparkle orb — top right */}
      <motion.div
        animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.15, 0.9, 1] }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute top-2 -right-6 w-14 h-14 flex items-center justify-center rounded-full text-xl z-10"
        style={{
          background: "oklch(0.96 0.05 85 / 0.85)",
          backdropFilter: "blur(10px)",
          border: "1.5px solid oklch(0.78 0.16 85 / 0.45)",
          boxShadow:
            "0 4px 20px oklch(0.78 0.16 85 / 0.30), 0 8px 32px oklch(0.78 0.16 85 / 0.15)",
        }}
      >
        ✨
      </motion.div>

      {/* Stars rating — floating right center */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{
          duration: 4.2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute -right-10 top-1/3 px-3 py-2.5 rounded-xl z-10"
        style={{
          background: "oklch(0.99 0.003 0 / 0.88)",
          backdropFilter: "blur(14px)",
          border: "1px solid oklch(0.82 0.14 320 / 0.28)",
          boxShadow: "0 4px 18px oklch(0.70 0.18 320 / 0.14)",
        }}
      >
        <div className="flex gap-0.5 mb-1">
          {[0, 1, 2, 3, 4].map((s) => (
            <Star
              key={s}
              className="w-3 h-3"
              style={{
                fill: "oklch(0.78 0.16 85)",
                color: "oklch(0.78 0.16 85)",
              }}
            />
          ))}
        </div>
        <p
          className="font-body text-[10px] font-semibold"
          style={{ color: "oklch(0.30 0.020 310)" }}
        >
          5.0 Rating
        </p>
      </motion.div>
    </motion.div>
  );
}

// ── Hero Section ─────────────────────────────────────────────────────────────

export default function HeroSection() {
  const scrollNext = () => {
    const el = document.querySelector("#services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, oklch(0.98 0.01 310) 0%, oklch(0.96 0.03 320) 40%, oklch(0.97 0.015 60) 100%)",
      }}
    >
      {/* ── 3D Canvas ── */}
      <div className="absolute inset-0 z-0 opacity-80">
        <Canvas camera={{ position: [0, 0, 7], fov: 55 }}>
          <Scene3D />
        </Canvas>
      </div>

      {/* ── Soft ambient glows ── */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[700px] h-[700px] rounded-full pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(circle, oklch(0.85 0.12 320 / 0.12) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(circle, oklch(0.88 0.10 60 / 0.10) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-[40%] left-[35%] w-[500px] h-[500px] rounded-full pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(circle, oklch(0.82 0.14 320 / 0.06) 0%, transparent 70%)",
        }}
      />

      {/* ── Floating CSS petals ── */}
      {PETALS.map((p) => (
        <motion.div
          key={`${p.top}-${p.left}`}
          className="absolute pointer-events-none z-10"
          style={{ top: p.top, left: p.left }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 20, -10, 0],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <svg
            width={p.size}
            height={p.size}
            viewBox="0 0 30 30"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="15"
              cy="15"
              rx="7"
              ry="13"
              fill="oklch(0.82 0.15 320 / 0.45)"
            />
          </svg>
        </motion.div>
      ))}

      {/* ── Main content ── */}
      <div className="relative z-20 container mx-auto px-6 pt-28 pb-20 flex flex-col lg:flex-row items-center gap-10 xl:gap-16">
        {/* ── Mobile photo — centered above text ── */}
        <div className="lg:hidden flex justify-center w-full">
          <ArtistPhotoFrame mobile />
        </div>

        {/* ── Left: Text ── */}
        <div className="flex-1 max-w-2xl">
          {/* Celebrity badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-8"
            style={{
              background: "oklch(0.99 0.003 0 / 0.85)",
              backdropFilter: "blur(16px)",
              border: "1px solid oklch(0.82 0.15 320 / 0.35)",
              boxShadow: "0 2px 16px oklch(0.70 0.18 320 / 0.12)",
            }}
          >
            <Star
              className="w-3.5 h-3.5"
              style={{
                fill: "oklch(0.78 0.16 85)",
                color: "oklch(0.78 0.16 85)",
              }}
            />
            <span
              className="text-xs font-body font-semibold tracking-[0.15em] uppercase"
              style={{ color: "oklch(0.45 0.15 320)" }}
            >
              Delhi's #1 Celebrity Makeup Studio
            </span>
            <Star
              className="w-3.5 h-3.5"
              style={{
                fill: "oklch(0.78 0.16 85)",
                color: "oklch(0.78 0.16 85)",
              }}
            />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28 }}
            className="font-display leading-[1.08] mb-6"
            style={{
              fontSize: "clamp(2.8rem, 6vw, 5rem)",
              color: "oklch(0.18 0.025 310)",
            }}
          >
            Where{" "}
            <em
              className="not-italic"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.22 320), oklch(0.72 0.20 350), oklch(0.70 0.18 85))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Beauty
            </em>
            <br />
            Meets{" "}
            <em
              className="not-italic"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.22 320), oklch(0.72 0.20 350), oklch(0.70 0.18 85))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Artistry
            </em>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44 }}
            className="font-body text-lg leading-relaxed mb-3 max-w-lg"
            style={{ color: "oklch(0.38 0.018 310)" }}
          >
            Trusted by{" "}
            <strong style={{ color: "oklch(0.55 0.20 320)", fontWeight: 600 }}>
              500+ Brides
            </strong>{" "}
            &{" "}
            <strong style={{ color: "oklch(0.55 0.20 320)", fontWeight: 600 }}>
              50+ Bollywood & TV Stars
            </strong>
            . Luxury bridal makeup and expert training by <em>Richa & Priya</em>
            .
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="font-body text-sm italic mb-8"
            style={{ color: "oklch(0.60 0.012 310)" }}
          >
            Sant Nagar, Burari, Delhi · Open Mon–Sun, 9 AM–8 PM
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68 }}
            className="flex flex-wrap gap-4"
          >
            <button
              type="button"
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="group px-8 py-4 rounded-full font-body font-semibold text-sm tracking-wide transition-smooth hover:scale-105 active:scale-95"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.65 0.22 320), oklch(0.72 0.18 340), oklch(0.68 0.20 310))",
                color: "oklch(0.98 0.005 0)",
                boxShadow:
                  "0 4px 24px oklch(0.65 0.22 320 / 0.35), 0 8px 48px oklch(0.65 0.22 320 / 0.18)",
              }}
              data-ocid="hero-book-cta"
            >
              ✨ Book Your Bridal Look
            </button>
            <button
              type="button"
              onClick={() => {
                const el = document.querySelector("#services");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-4 rounded-full font-body text-sm transition-smooth hover:scale-105 active:scale-95"
              style={{
                background: "oklch(0.99 0.003 0 / 0.8)",
                backdropFilter: "blur(12px)",
                border: "1.5px solid oklch(0.75 0.18 320 / 0.35)",
                color: "oklch(0.45 0.15 320)",
                boxShadow: "0 2px 12px oklch(0.70 0.18 320 / 0.10)",
              }}
              data-ocid="hero-services-cta"
            >
              Explore Services →
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-12 flex gap-6 flex-wrap"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.12, duration: 0.5 }}
                className="flex flex-col items-start px-5 py-4 rounded-2xl"
                style={{
                  background: "oklch(0.99 0.003 0 / 0.75)",
                  backdropFilter: "blur(14px)",
                  border: "1px solid oklch(0.82 0.14 320 / 0.25)",
                  boxShadow: "0 2px 16px oklch(0.70 0.18 320 / 0.08)",
                }}
                data-ocid={stat.key}
              >
                <span
                  className="font-display text-3xl leading-none"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.55 0.22 320), oklch(0.65 0.18 85))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="font-body text-xs mt-1 tracking-wide"
                  style={{ color: "oklch(0.55 0.012 310)" }}
                >
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── Desktop: Large hero photo RIGHT side ── */}
        <div className="relative shrink-0 hidden lg:flex items-center justify-center">
          <ArtistPhotoFrame mobile={false} />
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.button
        type="button"
        onClick={scrollNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 transition-smooth hover:scale-110"
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 2.2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        aria-label="Scroll to services"
      >
        <span
          className="font-body text-xs tracking-[0.18em] uppercase"
          style={{ color: "oklch(0.60 0.10 320)" }}
        >
          Explore
        </span>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            background: "oklch(0.99 0.003 0 / 0.75)",
            backdropFilter: "blur(8px)",
            border: "1px solid oklch(0.75 0.18 320 / 0.3)",
            boxShadow: "0 2px 12px oklch(0.70 0.18 320 / 0.15)",
          }}
        >
          <ChevronDown
            className="w-4 h-4"
            style={{ color: "oklch(0.60 0.18 320)" }}
          />
        </div>
      </motion.button>
    </section>
  );
}
