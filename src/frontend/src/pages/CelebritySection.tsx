import { Float, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Quote, Sparkles as SparklesIcon, Star } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import type * as THREE from "three";
import { celebrities } from "../data/content";

/* ─────────────────────────── 3D Elements ─────────────────────────── */

function RotatingDiamond({
  position,
  scale = 1,
}: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.7;
    ref.current.rotation.x = state.clock.elapsedTime * 0.3;
    ref.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.15;
  });
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={position} scale={scale}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#d4af37"
          roughness={0.05}
          metalness={0.95}
          emissive="#b8860b"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

function GoldCrown() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.2;
  });
  return (
    <group ref={ref} position={[0, 0, 0]}>
      {/* Base ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.9, 0.12, 16, 64]} />
        <meshStandardMaterial
          color="#d4af37"
          roughness={0.05}
          metalness={1}
          emissive="#b8860b"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Crown spikes */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        const x = Math.cos(angle) * 0.9;
        const z = Math.sin(angle) * 0.9;
        return (
          <mesh key={i} position={[x, i % 2 === 0 ? 0.8 : 0.5, z]}>
            <coneGeometry args={[0.08, i % 2 === 0 ? 0.7 : 0.45, 8]} />
            <meshStandardMaterial
              color="#d4af37"
              roughness={0.05}
              metalness={1}
              emissive="#d4af37"
              emissiveIntensity={0.25}
            />
          </mesh>
        );
      })}
      {/* Jewel on center spike */}
      <mesh position={[0, 1.3, 0]}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial
          color="#ff69b4"
          roughness={0}
          metalness={0.3}
          emissive="#ff69b4"
          emissiveIntensity={0.6}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Side jewels */}
      {[0, 2, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        const x = Math.cos(angle) * 0.9;
        const z = Math.sin(angle) * 0.9;
        return (
          <mesh key={i} position={[x, 0.9, z]}>
            <octahedronGeometry args={[0.08, 0]} />
            <meshStandardMaterial
              color="#e75480"
              roughness={0}
              metalness={0.3}
              emissive="#e75480"
              emissiveIntensity={0.5}
              transparent
              opacity={0.9}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function CrownCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={1.5} />
      <pointLight position={[3, 3, 3]} intensity={4} color="#ffe8a0" />
      <pointLight position={[-3, -2, 2]} intensity={2} color="#ffb6c1" />
      <pointLight position={[0, -3, 1]} intensity={1.5} color="#d4af37" />
      <GoldCrown />
    </Canvas>
  );
}

function BgCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[5, 5, 3]} intensity={3} color="#d4af37" />
      <pointLight position={[-5, -3, 2]} intensity={2} color="#ffd700" />
      <Sparkles
        count={80}
        scale={18}
        size={1.5}
        speed={0.15}
        color="#d4af37"
        opacity={0.4}
      />
      <Sparkles
        count={40}
        scale={14}
        size={0.8}
        speed={0.1}
        color="#ffb6c1"
        opacity={0.3}
      />
      <RotatingDiamond position={[-6, 2.5, -3]} scale={1.2} />
      <RotatingDiamond position={[6, -1.5, -2]} scale={0.8} />
      <RotatingDiamond position={[-4, -3, -4]} scale={0.6} />
      <RotatingDiamond position={[5, 3, -3]} scale={1.0} />
      <RotatingDiamond position={[0, 4, -5]} scale={0.7} />
    </Canvas>
  );
}

/* ─────────────────────────── Marquee ─────────────────────────── */

const marqueeNames = [
  "Divya Khosla Kumar",
  "★",
  "Neha Dhupia",
  "★",
  "Shweta Tiwari",
  "★",
  "Mahima Singh",
  "★",
  "Raveena Tandon",
  "★",
  "Malaika Arora",
  "★",
  "Hina Khan",
  "★",
  "Sophie Choudry",
  "★",
  "Surbhi Chandna",
  "★",
];

function CelebMarquee() {
  const doubled = [...marqueeNames, ...marqueeNames];
  return (
    <div className="overflow-hidden relative py-3">
      <motion.div
        className="flex gap-6 whitespace-nowrap w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 22,
          ease: "linear",
          repeat: Number.POSITIVE_INFINITY,
        }}
      >
        {doubled.map((name, i) => {
          const uid = `marquee-${name.replace(/\s/g, "-")}-${i < marqueeNames.length ? "a" : "b"}-${i % marqueeNames.length}`;
          return (
            <span
              key={uid}
              className={
                name === "★"
                  ? "text-amber-400 text-sm"
                  : "font-display italic text-base tracking-wide"
              }
              style={{
                color: name === "★" ? "#d4af37" : "oklch(0.32 0.04 320)",
              }}
            >
              {name}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ─────────────────────────── Celebrity Card ─────────────────────────── */

function CelebCard({
  celeb,
  index,
}: { celeb: (typeof celebrities)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="relative rounded-3xl p-7 overflow-hidden group cursor-default"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(255,248,240,0.88) 100%)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(212,175,55,0.25)",
        boxShadow:
          "0 8px 32px rgba(212,175,55,0.10), 0 2px 8px rgba(180,100,120,0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
      }}
    >
      {/* Gold shimmer top border */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl"
        style={{
          background:
            "linear-gradient(90deg, transparent, #d4af37 30%, #ffd700 50%, #d4af37 70%, transparent)",
        }}
      />

      {/* Quote icon */}
      <div className="flex items-start justify-between mb-5">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #d4af37, #ffd700)",
            boxShadow: "0 4px 12px rgba(212,175,55,0.4)",
          }}
        >
          <Quote className="w-4 h-4 text-white" />
        </div>
        <div className="flex gap-0.5">
          {[0, 1, 2, 3, 4].map((n) => (
            <Star key={n} className="w-3 h-3 fill-amber-400 text-amber-400" />
          ))}
        </div>
      </div>

      {/* Quote text */}
      <p
        className="font-body text-sm leading-relaxed italic mb-6"
        style={{ color: "oklch(0.28 0.025 310)" }}
      >
        "{celeb.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center text-xs font-body font-bold shrink-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.70 0.2 320), oklch(0.60 0.22 340))",
            color: "white",
            boxShadow: "0 4px 12px rgba(180,80,130,0.35)",
          }}
        >
          {celeb.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </div>
        <div>
          <p
            className="font-body font-semibold text-sm"
            style={{ color: "oklch(0.20 0.025 310)" }}
          >
            {celeb.name}
          </p>
          <p
            className="font-body text-xs"
            style={{ color: "oklch(0.55 0.08 320)" }}
          >
            {celeb.profession}
          </p>
        </div>
      </div>

      {/* Glow blob */}
      <div
        className="absolute -bottom-4 -right-4 w-28 h-28 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.18) 0%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}

/* ─────────────────────────── Gallery Image ─────────────────────────── */

const celebImages = [
  { src: "/assets/studio-team.png", label: "Studio Team" },
  { src: "/assets/owners-blue-saree.png", label: "Richa & Priya" },
  { src: "/assets/pink-bridal.png", label: "Bridal Glam" },
  { src: "/assets/champagne-lehenga.png", label: "Celebrity Look" },
];

function GalleryCard({
  item,
  index,
}: { item: (typeof celebImages)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
      className="relative shrink-0 rounded-2xl overflow-hidden group"
      style={{
        width: "min(180px, 42vw)",
        height: "min(240px, 56vw)",
        boxShadow:
          "0 12px 40px rgba(212,175,55,0.18), 0 4px 12px rgba(180,80,130,0.12)",
        border: "2px solid rgba(212,175,55,0.30)",
      }}
    >
      <img
        src={item.src}
        alt={item.label}
        className="w-full h-full object-cover group-hover:scale-108 transition-all duration-700"
        loading="lazy"
      />
      {/* Rose gold overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{
          background:
            "linear-gradient(to top, rgba(180,80,130,0.35) 0%, transparent 50%)",
        }}
      />
      {/* Label */}
      <div
        className="absolute bottom-0 left-0 right-0 px-3 py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-400"
        style={{
          background:
            "linear-gradient(to top, rgba(255,255,255,0.9), rgba(255,255,255,0.5))",
          backdropFilter: "blur(8px)",
        }}
      >
        <p
          className="font-body text-xs font-semibold text-center"
          style={{ color: "oklch(0.30 0.05 320)" }}
        >
          {item.label}
        </p>
      </div>
      {/* Gold corner accents */}
      <div
        className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 rounded-tl opacity-60"
        style={{ borderColor: "#d4af37" }}
      />
      <div
        className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 rounded-tr opacity-60"
        style={{ borderColor: "#d4af37" }}
      />
      <div
        className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 rounded-bl opacity-60"
        style={{ borderColor: "#d4af37" }}
      />
      <div
        className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 rounded-br opacity-60"
        style={{ borderColor: "#d4af37" }}
      />
    </motion.div>
  );
}

/* ─────────────────────────── Brand Badges ─────────────────────────── */

const brands = [
  { name: "Vogue India", icon: "✦" },
  { name: "Filmfare", icon: "🏆" },
  { name: "Zee TV", icon: "✦" },
  { name: "Star Plus", icon: "⭐" },
  { name: "Sony TV", icon: "✦" },
  { name: "Femina", icon: "✦" },
];

/* ─────────────────────────── Accolade Cards ─────────────────────────── */

const accolades = [
  { number: "50+", label: "Celebrities Served", icon: "👑" },
  { number: "500+", label: "Brides Transformed", icon: "💍" },
  { number: "10+", label: "Years of Artistry", icon: "✨" },
  { number: "5★", label: "Average Rating", icon: "⭐" },
];

/* ─────────────────────────── Main Section ─────────────────────────── */

export default function CelebritySection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <section
      id="celebrities"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.98 0.008 85) 0%, oklch(0.97 0.010 310) 40%, oklch(0.98 0.006 55) 100%)",
      }}
    >
      {/* ── 3D Sparkle Background Canvas ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.55 }}
      >
        <BgCanvas />
      </div>

      {/* ── Ambient light blobs ── */}
      <div
        className="absolute top-0 left-1/4 w-[500px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(212,175,55,0.12) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[600px] h-[350px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(180,80,130,0.08) 0%, transparent 65%)",
          filter: "blur(50px)",
        }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(255,215,0,0.05) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* ── Section Header ── */}
        <div ref={headingRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headingInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6"
            style={{
              background:
                "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(255,215,0,0.1))",
              border: "1px solid rgba(212,175,55,0.35)",
              backdropFilter: "blur(8px)",
            }}
          >
            <SparklesIcon
              className="w-3.5 h-3.5"
              style={{ color: "#d4af37" }}
            />
            <span
              className="text-xs font-body tracking-[0.2em] uppercase font-semibold"
              style={{ color: "#b8860b" }}
            >
              Celebrity Collaborations
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display italic text-5xl md:text-6xl lg:text-7xl mb-5 leading-tight"
          >
            <span style={{ color: "oklch(0.22 0.03 310)" }}>Trusted by </span>
            <span
              style={{
                background:
                  "linear-gradient(135deg, #b8860b 0%, #d4af37 30%, #ffd700 50%, #d4af37 70%, #c4a030 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Bollywood's Finest
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="font-body max-w-2xl mx-auto leading-relaxed text-base"
            style={{ color: "oklch(0.45 0.025 310)" }}
          >
            Richa & Priya have adorned some of India's most celebrated faces —
            from Bollywood blockbusters to prime-time television, award
            ceremonies, and luxury magazine editorials.
          </motion.p>
        </div>

        {/* ── Marquee strip ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 rounded-2xl overflow-hidden px-4"
          style={{
            background:
              "linear-gradient(90deg, rgba(212,175,55,0.08), rgba(255,215,0,0.12), rgba(212,175,55,0.08))",
            border: "1px solid rgba(212,175,55,0.20)",
            backdropFilter: "blur(8px)",
          }}
        >
          <CelebMarquee />
        </motion.div>

        {/* ── 3D Crown + Accolades ── */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          {/* Crown 3D */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="w-64 h-64 lg:w-72 lg:h-72 shrink-0 relative"
          >
            {/* Glow ring behind crown */}
            <div
              className="absolute inset-6 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(212,175,55,0.25) 0%, rgba(255,182,193,0.15) 50%, transparent 70%)",
                filter: "blur(16px)",
              }}
            />
            <CrownCanvas />
          </motion.div>

          {/* Accolade grid */}
          <div className="grid grid-cols-2 gap-5 flex-1 w-full">
            {accolades.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: i % 2 === 0 ? -25 : 25, y: 15 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: i * 0.1 }}
                className="rounded-2xl p-5 text-center group"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(255,255,255,0.90), rgba(255,250,235,0.85))",
                  border: "1px solid rgba(212,175,55,0.22)",
                  backdropFilter: "blur(12px)",
                  boxShadow:
                    "0 6px 24px rgba(212,175,55,0.10), inset 0 1px 0 rgba(255,255,255,0.7)",
                }}
              >
                <span className="text-3xl mb-2 block">{item.icon}</span>
                <p
                  className="font-display italic text-4xl font-bold mb-1"
                  style={{
                    background: "linear-gradient(135deg, #b8860b, #ffd700)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {item.number}
                </p>
                <p
                  className="font-body text-xs font-medium"
                  style={{ color: "oklch(0.45 0.03 320)" }}
                >
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Gallery Strip ── */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display italic text-2xl md:text-3xl text-center mb-8"
            style={{ color: "oklch(0.25 0.04 320)" }}
          >
            Our Celebrity{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #b8860b, #d4af37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Portfolio
            </span>
          </motion.h3>
          <div className="flex gap-5 justify-center flex-wrap md:flex-nowrap overflow-x-auto pb-2 px-2">
            {celebImages.map((item, i) => (
              <GalleryCard key={item.src} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* ── Celebrity Quote Cards ── */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display italic text-2xl md:text-3xl text-center mb-10"
            style={{ color: "oklch(0.25 0.04 320)" }}
          >
            Words from the{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #b8860b, #d4af37)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Stars
            </span>
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {celebrities.map((celeb, i) => (
              <CelebCard key={celeb.id} celeb={celeb} index={i} />
            ))}
          </div>
        </div>

        {/* ── Brand Badges ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p
            className="font-body text-xs tracking-[0.2em] uppercase font-semibold mb-6"
            style={{ color: "#b8860b" }}
          >
            Featured & Associated With
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {brands.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{
                  scale: 1.05,
                  y: -2,
                  transition: { duration: 0.2 },
                }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full cursor-default"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.88), rgba(255,248,220,0.80))",
                  border: "1px solid rgba(212,175,55,0.30)",
                  backdropFilter: "blur(10px)",
                  boxShadow:
                    "0 4px 16px rgba(212,175,55,0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
                }}
              >
                <span className="text-xs" style={{ color: "#d4af37" }}>
                  {brand.icon}
                </span>
                <span
                  className="font-display italic text-sm tracking-wide"
                  style={{ color: "oklch(0.28 0.04 320)" }}
                >
                  {brand.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Decorative gold line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="mt-12 mx-auto h-px max-w-xs"
            style={{
              background:
                "linear-gradient(90deg, transparent, #d4af37 30%, #ffd700 50%, #d4af37 70%, transparent)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
