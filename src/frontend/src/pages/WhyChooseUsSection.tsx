import { Float, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type * as THREE from "three";
import { whyChooseUs } from "../data/content";

/* ── 3D Diamond Icosahedron ─────────────────────────────────────── */
function RoseGoldDiamond({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.35;
    ref.current.rotation.y = state.clock.elapsedTime * 0.55;
  });
  return (
    <Float speed={1.8} rotationIntensity={0.6} floatIntensity={2}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#f4a8c7"
          roughness={0.05}
          metalness={0.92}
          transparent
          opacity={0.75}
        />
      </mesh>
    </Float>
  );
}

function SmallOrb({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.8;
  });
  return (
    <Float speed={2.2} floatIntensity={1.2}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial
          color="#e8a0bf"
          roughness={0.1}
          metalness={0.85}
          transparent
          opacity={0.55}
        />
      </mesh>
    </Float>
  );
}

/* ── Animated Counter ───────────────────────────────────────────── */
function AnimatedCounter({
  target,
  suffix = "",
  duration = 2000,
  trigger,
}: {
  target: number;
  suffix?: string;
  duration?: number;
  trigger: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

/* ── Main Section ───────────────────────────────────────────────── */
const stats = [
  { value: 500, suffix: "+", label: "Happy Brides" },
  { value: 50, suffix: "+", label: "Celebrities Served" },
  { value: 10, suffix: "+", label: "Years of Excellence" },
  { value: 100, suffix: "%", label: "Satisfaction Rate" },
];

const trustBadges = [
  { icon: "🏆", label: "Award Winning Studio" },
  { icon: "⭐", label: "ISO Certified" },
  { icon: "🎬", label: "Celebrity Artist" },
  { icon: "💎", label: "Luxury Bridal Specialist" },
];

const iconMap: Record<string, string> = {
  w1: "💄",
  w2: "👰",
  w3: "⭐",
  w4: "🎓",
  w5: "✨",
  w6: "📍",
};

export default function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.97 0.012 310) 0%, oklch(0.995 0.004 30) 40%, oklch(0.97 0.012 320) 100%)",
      }}
    >
      {/* Soft ambient blobs */}
      <div
        className="absolute top-0 left-0 w-[700px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 20%, oklch(0.70 0.18 320 / 0.10) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 80%, oklch(0.78 0.16 85 / 0.08) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.70 0.18 320 / 0.05) 0%, transparent 70%)",
        }}
      />

      {/* 3D Canvas */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <Canvas camera={{ position: [0, 0, 9], fov: 55 }}>
          <ambientLight intensity={1.2} color="#fff5f8" />
          <pointLight position={[5, 5, 4]} intensity={2.5} color="#f4a8c7" />
          <pointLight position={[-5, -3, 3]} intensity={1.5} color="#e8a0bf" />
          <directionalLight
            position={[0, 5, 5]}
            intensity={1}
            color="#ffd4e8"
          />
          <Sparkles
            count={60}
            scale={12}
            size={1.2}
            speed={0.15}
            color="#f4a8c7"
            opacity={0.6}
          />
          <RoseGoldDiamond position={[-5, 2, -2]} />
          <RoseGoldDiamond position={[5, -1.5, -2.5]} />
          <SmallOrb position={[-3, -2.5, -1]} />
          <SmallOrb position={[3, 2.5, -1]} />
          <SmallOrb position={[0, 3.5, -3]} />
        </Canvas>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* ── Heading ─────────────────────────────────────────────── */}
        <div ref={headingRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.12), oklch(0.78 0.16 85 / 0.08))",
              border: "1px solid oklch(0.70 0.18 320 / 0.25)",
              boxShadow: "0 2px 12px oklch(0.70 0.18 320 / 0.10)",
            }}
          >
            <span
              className="text-xs font-body tracking-[0.2em] uppercase font-medium"
              style={{ color: "oklch(0.55 0.18 320)" }}
            >
              ✦ The ShineStar Promise ✦
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display italic text-5xl md:text-6xl mb-5 leading-tight"
            style={{ color: "oklch(0.20 0.015 310)" }}
          >
            Why Choose{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.20 320), oklch(0.70 0.18 320), oklch(0.68 0.16 355))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ShineStar?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={headingInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-body text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "oklch(0.45 0.010 310)" }}
          >
            A decade of artistry, hundreds of radiant brides, and a legacy of
            celebrity trust — discover what makes ShineStar Delhi's most
            sought-after makeup studio.
          </motion.p>
        </div>

        {/* ── Animated Stats Banner ───────────────────────────────── */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl p-8 md:p-10 mb-16 overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(1.0 0.003 0 / 0.95), oklch(0.99 0.008 320 / 0.90))",
            border: "1px solid oklch(0.70 0.18 320 / 0.20)",
            boxShadow:
              "0 8px 40px oklch(0.70 0.18 320 / 0.12), 0 2px 8px oklch(0.15 0.015 310 / 0.06)",
            backdropFilter: "blur(16px)",
          }}
        >
          {/* Decorative rose gold border line */}
          <div
            className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.70 0.18 320), oklch(0.78 0.16 85), oklch(0.70 0.18 320), transparent)",
            }}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="text-center"
                data-ocid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <p
                  className="font-display italic text-5xl md:text-6xl leading-none mb-2"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.58 0.22 320), oklch(0.68 0.18 340))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    trigger={statsInView}
                  />
                </p>
                <p
                  className="font-body text-sm font-medium tracking-wide"
                  style={{ color: "oklch(0.50 0.010 310)" }}
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Reason Cards Grid ───────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.55, delay: i * 0.09 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative rounded-2xl p-7 cursor-default overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, oklch(1.0 0.002 0 / 0.97), oklch(0.99 0.006 320 / 0.92))",
                border: "1px solid oklch(0.88 0.012 310 / 0.6)",
                boxShadow:
                  "0 4px 20px oklch(0.15 0.015 310 / 0.06), 0 1px 4px oklch(0.70 0.18 320 / 0.04)",
                backdropFilter: "blur(8px)",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              data-ocid={`why-card-${item.id}`}
              onMouseEnter={(e) => {
                e.currentTarget.style.border =
                  "1px solid oklch(0.70 0.18 320 / 0.45)";
                e.currentTarget.style.boxShadow =
                  "0 12px 48px oklch(0.70 0.18 320 / 0.18), 0 4px 16px oklch(0.15 0.015 310 / 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border =
                  "1px solid oklch(0.88 0.012 310 / 0.6)";
                e.currentTarget.style.boxShadow =
                  "0 4px 20px oklch(0.15 0.015 310 / 0.06), 0 1px 4px oklch(0.70 0.18 320 / 0.04)";
              }}
            >
              {/* Hover glow spot */}
              <div
                className="absolute top-0 right-0 w-36 h-36 rounded-full opacity-0 group-hover:opacity-100 pointer-events-none transition-smooth"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.70 0.18 320 / 0.10) 0%, transparent 70%)",
                  transform: "translate(30%, -30%)",
                }}
              />

              {/* Icon container — rose-gold gradient */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-smooth"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.15), oklch(0.78 0.16 85 / 0.10))",
                  border: "1.5px solid oklch(0.70 0.18 320 / 0.30)",
                  boxShadow:
                    "0 4px 16px oklch(0.70 0.18 320 / 0.12), inset 0 1px 0 oklch(1.0 0 0 / 0.5)",
                }}
              >
                <span className="drop-shadow-sm">
                  {iconMap[item.id] ?? item.icon}
                </span>
              </div>

              <h3
                className="font-display italic text-xl mb-3 group-hover:transition-smooth"
                style={{ color: "oklch(0.22 0.015 310)" }}
              >
                {item.title}
              </h3>
              <p
                className="font-body text-sm leading-relaxed mb-5"
                style={{ color: "oklch(0.48 0.010 310)" }}
              >
                {item.description}
              </p>

              {item.stat && (
                <div
                  className="flex items-baseline gap-2 pt-4"
                  style={{
                    borderTop: "1px solid oklch(0.88 0.012 310 / 0.5)",
                  }}
                >
                  <span
                    className="font-display italic text-3xl leading-none"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.60 0.20 320), oklch(0.68 0.18 340))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {item.stat}
                  </span>
                  <span
                    className="font-body text-xs font-medium tracking-wide"
                    style={{ color: "oklch(0.55 0.010 310)" }}
                  >
                    {item.statLabel}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* ── Trust Badges ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {trustBadges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, oklch(1.0 0.003 0 / 0.95), oklch(0.99 0.008 320 / 0.88))",
                border: "1px solid oklch(0.70 0.18 320 / 0.25)",
                boxShadow:
                  "0 4px 16px oklch(0.70 0.18 320 / 0.10), inset 0 1px 0 oklch(1.0 0 0 / 0.7)",
                backdropFilter: "blur(8px)",
                cursor: "default",
              }}
              data-ocid={`trust-badge-${i}`}
            >
              <span className="text-lg">{badge.icon}</span>
              <span
                className="font-body text-sm font-semibold tracking-wide"
                style={{ color: "oklch(0.50 0.15 320)" }}
              >
                {badge.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Bottom CTA strip ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-14"
        >
          <p
            className="font-display italic text-2xl mb-6"
            style={{ color: "oklch(0.30 0.015 310)" }}
          >
            Ready to experience the ShineStar difference?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-semibold text-sm tracking-widest uppercase transition-smooth hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.68 0.20 320), oklch(0.62 0.18 340))",
              color: "oklch(0.98 0.005 320)",
              boxShadow:
                "0 8px 32px oklch(0.68 0.20 320 / 0.35), 0 2px 8px oklch(0.68 0.20 320 / 0.20)",
            }}
            data-ocid="why-us-cta"
          >
            ✦ Book Your Appointment ✦
          </a>
        </motion.div>
      </div>
    </section>
  );
}
