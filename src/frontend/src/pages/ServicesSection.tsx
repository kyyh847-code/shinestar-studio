import { Float, Torus } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import type * as THREE from "three";
import { services } from "../data/content";
import type { Service } from "../types";

// Override the academy card image to use available assets
const SERVICE_IMAGES: Record<string, string> = {
  bridal: "/assets/bridal-makeup.png",
  party: "/assets/pink-bridal.png",
  hd: "/assets/champagne-lehenga.png",
  hair: "/assets/red-lehenga.png",
  academy: "/assets/blue-gown.png",
  prebridal: "/assets/maroon-bridal.png",
};

function LuxuryRing() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const thirdRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (outerRef.current) {
      outerRef.current.rotation.x = state.clock.elapsedTime * 0.25;
      outerRef.current.rotation.y = state.clock.elapsedTime * 0.18;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -state.clock.elapsedTime * 0.3;
      innerRef.current.rotation.z = state.clock.elapsedTime * 0.22;
    }
    if (thirdRef.current) {
      thirdRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      thirdRef.current.rotation.z = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      {/* Outer rose-gold ring */}
      <Torus ref={outerRef} args={[2, 0.055, 24, 80]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#e8a0bf"
          roughness={0.05}
          metalness={0.95}
          transparent
          opacity={0.55}
        />
      </Torus>
      {/* Inner champagne ring */}
      <Torus
        ref={innerRef}
        args={[1.35, 0.04, 24, 80]}
        rotation={[Math.PI / 3, 0.4, 0]}
      >
        <meshStandardMaterial
          color="#d4af37"
          roughness={0.08}
          metalness={0.9}
          transparent
          opacity={0.45}
        />
      </Torus>
      {/* Accent thin ring */}
      <Torus
        ref={thirdRef}
        args={[0.75, 0.025, 24, 80]}
        rotation={[0, Math.PI / 4, Math.PI / 6]}
      >
        <meshStandardMaterial
          color="#f8c8d8"
          roughness={0.1}
          metalness={0.85}
          transparent
          opacity={0.6}
        />
      </Torus>
    </Float>
  );
}

function FloatingOrbs() {
  return (
    <>
      {[
        {
          pos: [-3, 2, -1] as [number, number, number],
          color: "#f4b8cc",
          size: 0.18,
        },
        {
          pos: [3, -1, -2] as [number, number, number],
          color: "#d4af37",
          size: 0.12,
        },
        {
          pos: [-2, -2, 0] as [number, number, number],
          color: "#e8a0bf",
          size: 0.14,
        },
        {
          pos: [2, 2.5, -1] as [number, number, number],
          color: "#f8c8d8",
          size: 0.1,
        },
      ].map((orb, i) => (
        <Float
          // biome-ignore lint/suspicious/noArrayIndexKey: stable decorative list
          key={i}
          speed={0.8 + i * 0.3}
          floatIntensity={0.6}
          rotationIntensity={0}
        >
          <mesh position={orb.pos}>
            <sphereGeometry args={[orb.size, 16, 16]} />
            <meshStandardMaterial
              color={orb.color}
              roughness={0.1}
              metalness={0.8}
              transparent
              opacity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  const imageSrc = SERVICE_IMAGES[service.id] ?? service.image;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.75,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative rounded-3xl overflow-hidden cursor-pointer flex flex-col"
      style={{
        background: "oklch(0.99 0.003 0 / 0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid oklch(0.88 0.012 310 / 0.35)",
        boxShadow: hovered
          ? "0 16px 48px oklch(0.70 0.18 320 / 0.18), 0 4px 12px oklch(0.78 0.16 85 / 0.10), inset 0 1px 0 oklch(0.99 0.003 0 / 0.6)"
          : "0 4px 24px oklch(0.15 0.015 310 / 0.07), 0 1px 4px oklch(0.70 0.18 320 / 0.06), inset 0 1px 0 oklch(0.99 0.003 0 / 0.6)",
        transition: "box-shadow 0.4s ease, transform 0.4s ease",
        transform: hovered
          ? "translateY(-8px) scale(1.01)"
          : "translateY(0) scale(1)",
      }}
      data-ocid={`service-card-${service.id}`}
    >
      {/* Rose-gold gradient top border */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.70 0.18 320), oklch(0.78 0.16 85), oklch(0.70 0.18 320))",
          opacity: hovered ? 1 : 0.7,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Image area */}
      <div className="relative h-56 overflow-hidden">
        <motion.img
          src={imageSrc}
          alt={service.title}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          loading="lazy"
        />

        {/* Gradient overlay on image */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, oklch(0.99 0.003 0 / 0.6) 0%, oklch(0.99 0.003 0 / 0.1) 50%, transparent 100%)",
          }}
        />

        {/* Rose-gold glow frame on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            boxShadow: "inset 0 0 30px oklch(0.70 0.18 320 / 0.2)",
          }}
        />

        {/* Icon badge */}
        <div
          className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-lg"
          style={{
            background: "oklch(0.99 0.003 0 / 0.85)",
            backdropFilter: "blur(8px)",
            border: "1px solid oklch(0.70 0.18 320 / 0.3)",
            boxShadow: "0 4px 12px oklch(0.70 0.18 320 / 0.15)",
          }}
        >
          {service.icon}
        </div>

        {/* Duration chip */}
        <div
          className="absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-body"
          style={{
            background: "oklch(0.99 0.003 0 / 0.9)",
            backdropFilter: "blur(8px)",
            border: "1px solid oklch(0.70 0.18 320 / 0.2)",
            color: "oklch(0.50 0.12 320)",
          }}
        >
          ⏱ {service.duration}
        </div>
      </div>

      {/* Card content */}
      <div className="p-6 flex flex-col flex-1">
        <h3
          className="font-display italic text-xl mb-2 transition-smooth"
          style={{
            color: hovered ? "oklch(0.62 0.18 320)" : "oklch(0.20 0.012 310)",
          }}
        >
          {service.title}
        </h3>

        <p
          className="text-sm font-body leading-relaxed mb-4 line-clamp-2 flex-1"
          style={{ color: "oklch(0.50 0.008 310)" }}
        >
          {service.description}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-5">
          {service.features.slice(0, 3).map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 text-xs font-body"
              style={{ color: "oklch(0.50 0.008 310)" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: "oklch(0.70 0.18 320)" }}
              />
              {f}
            </li>
          ))}
        </ul>

        {/* Price + CTA */}
        <div
          className="flex items-center justify-between pt-4"
          style={{ borderTop: "1px solid oklch(0.88 0.012 310 / 0.5)" }}
        >
          {/* Price pill */}
          <div
            className="px-3 py-1.5 rounded-full text-xs font-body font-semibold"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.12), oklch(0.78 0.16 85 / 0.08))",
              border: "1px solid oklch(0.70 0.18 320 / 0.25)",
              color: "oklch(0.55 0.18 320)",
            }}
          >
            {service.price}
          </div>

          {/* Book button */}
          <motion.button
            type="button"
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-2 rounded-full text-xs font-body font-semibold"
            style={{
              background: hovered
                ? "linear-gradient(135deg, oklch(0.70 0.18 320), oklch(0.65 0.2 320))"
                : "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.15), oklch(0.78 0.16 85 / 0.10))",
              border: "1px solid oklch(0.70 0.18 320 / 0.4)",
              color: hovered ? "oklch(0.98 0.006 320)" : "oklch(0.55 0.18 320)",
              boxShadow: hovered
                ? "0 4px 16px oklch(0.70 0.18 320 / 0.35)"
                : "none",
              transition: "all 0.3s ease",
            }}
            data-ocid={`service-book-${service.id}`}
          >
            Book Now
          </motion.button>
        </div>
      </div>

      {/* Inner glow overlay on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-3xl"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(0.70 0.18 320 / 0.06) 0%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}

export default function ServicesSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <section
      id="services"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.97 0.008 310) 0%, oklch(0.99 0.004 0) 40%, oklch(0.96 0.012 320) 100%)",
      }}
    >
      {/* Ambient glow blobs — light theme */}
      <div
        className="absolute -top-20 left-1/4 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.70 0.18 320 / 0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.78 0.16 85 / 0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute top-1/2 left-0 w-[300px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.70 0.18 320 / 0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* 3D Ring decoration — right side */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none opacity-50">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={1.5} color="#f8c8d8" />
          <pointLight position={[3, 3, 3]} intensity={2} color="#e8a0bf" />
          <pointLight position={[-2, -2, 2]} intensity={1.5} color="#d4af37" />
          <LuxuryRing />
          <FloatingOrbs />
        </Canvas>
      </div>

      {/* 3D Ring — left side (smaller) */}
      <div className="absolute left-0 top-1/4 w-48 h-48 pointer-events-none opacity-30">
        <Canvas camera={{ position: [0, 0, 4], fov: 60 }}>
          <ambientLight intensity={1.2} color="#f4b8cc" />
          <pointLight position={[2, 2, 2]} intensity={1.5} color="#e8a0bf" />
          <Float speed={0.8} floatIntensity={0.5} rotationIntensity={0.4}>
            <Torus args={[1.2, 0.05, 24, 80]} rotation={[0.5, 0.3, 0]}>
              <meshStandardMaterial
                color="#e8a0bf"
                roughness={0.05}
                metalness={0.95}
                transparent
                opacity={0.55}
              />
            </Torus>
          </Float>
        </Canvas>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section heading */}
        <div ref={headingRef} className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.1), oklch(0.78 0.16 85 / 0.07))",
              border: "1px solid oklch(0.70 0.18 320 / 0.25)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span
              className="text-xs font-body tracking-widest uppercase font-semibold"
              style={{ color: "oklch(0.55 0.18 320)" }}
            >
              ✦ Our Signature Services ✦
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-display italic text-4xl md:text-5xl lg:text-6xl mb-5"
            style={{ color: "oklch(0.20 0.012 310)" }}
          >
            Crafted for Your{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.18 320), oklch(0.72 0.2 340), oklch(0.68 0.16 85))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Most Beautiful
            </span>{" "}
            Moments
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={headingInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-body leading-relaxed text-lg"
            style={{ color: "oklch(0.50 0.008 310)" }}
          >
            From intimate bridal preparations to celebrity-level glam — every
            service is a personalized work of art designed to make you feel
            extraordinary.
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-px w-32 mx-auto mt-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.70 0.18 320), oklch(0.78 0.16 85), transparent)",
            }}
          />
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Bottom statistics bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6"
          style={{
            background: "oklch(0.99 0.003 0 / 0.85)",
            backdropFilter: "blur(16px)",
            border: "1px solid oklch(0.88 0.012 310 / 0.4)",
            boxShadow: "0 8px 32px oklch(0.15 0.015 310 / 0.06)",
          }}
        >
          {[
            { stat: "6", label: "Signature Services", icon: "💎" },
            { stat: "500+", label: "Happy Brides", icon: "👰" },
            { stat: "50+", label: "Celebrities Served", icon: "⭐" },
            { stat: "10+", label: "Years of Mastery", icon: "🏆" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <div
                className="font-display italic text-3xl mb-1"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.62 0.18 320), oklch(0.68 0.16 85))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {item.stat}
              </div>
              <div
                className="text-xs font-body tracking-wide uppercase"
                style={{ color: "oklch(0.55 0.008 310)" }}
              >
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            type="button"
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-body font-semibold text-sm"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.70 0.18 320), oklch(0.65 0.2 330))",
              color: "oklch(0.98 0.006 320)",
              boxShadow:
                "0 8px 32px oklch(0.70 0.18 320 / 0.35), 0 2px 8px oklch(0.70 0.18 320 / 0.2)",
              border: "1px solid oklch(0.72 0.2 320 / 0.4)",
            }}
            data-ocid="services-book-all-cta"
          >
            <span>Book a Consultation</span>
            <span className="text-base">✨</span>
          </motion.button>

          <p
            className="text-xs font-body mt-4"
            style={{ color: "oklch(0.60 0.008 310)" }}
          >
            Free consultation available · Home & venue visits across Delhi-NCR
          </p>
        </motion.div>
      </div>
    </section>
  );
}
