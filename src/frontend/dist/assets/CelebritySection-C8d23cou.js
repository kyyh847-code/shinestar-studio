import { r as reactExports, j as jsxRuntimeExports, m as motion, a as Sparkles, b as celebrities, S as Star } from "./index-BgZc6Es3.js";
import { G as Canvas, y as useFrame } from "./react-three-fiber.esm-BlXKexKH.js";
import { u as useInView } from "./use-in-view-vDFNd4O5.js";
import { S as Sparkles$1 } from "./Sparkles-BF0hPM8d.js";
import { Q as Quote } from "./quote-CPT9pCHP.js";
import { F as Float } from "./Float-mF177sFj.js";
function RotatingDiamond({
  position,
  scale = 1
}) {
  const ref = reactExports.useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.7;
    ref.current.rotation.x = state.clock.elapsedTime * 0.3;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.15;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Float, { speed: 1.5, rotationIntensity: 0.5, floatIntensity: 1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref, position, scale, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("octahedronGeometry", { args: [0.3, 0] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshStandardMaterial",
      {
        color: "#d4af37",
        roughness: 0.05,
        metalness: 0.95,
        emissive: "#b8860b",
        emissiveIntensity: 0.2
      }
    )
  ] }) });
}
function GoldCrown() {
  const ref = reactExports.useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.2;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref, position: [0, 0, 0], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { rotation: [Math.PI / 2, 0, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("torusGeometry", { args: [0.9, 0.12, 16, 64] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshStandardMaterial",
        {
          color: "#d4af37",
          roughness: 0.05,
          metalness: 1,
          emissive: "#b8860b",
          emissiveIntensity: 0.3
        }
      )
    ] }),
    [0, 1, 2, 3, 4].map((i) => {
      const angle = i / 5 * Math.PI * 2;
      const x = Math.cos(angle) * 0.9;
      const z = Math.sin(angle) * 0.9;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [x, i % 2 === 0 ? 0.8 : 0.5, z], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("coneGeometry", { args: [0.08, i % 2 === 0 ? 0.7 : 0.45, 8] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshStandardMaterial",
          {
            color: "#d4af37",
            roughness: 0.05,
            metalness: 1,
            emissive: "#d4af37",
            emissiveIntensity: 0.25
          }
        )
      ] }, i);
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 1.3, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("octahedronGeometry", { args: [0.12, 0] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshStandardMaterial",
        {
          color: "#ff69b4",
          roughness: 0,
          metalness: 0.3,
          emissive: "#ff69b4",
          emissiveIntensity: 0.6,
          transparent: true,
          opacity: 0.9
        }
      )
    ] }),
    [0, 2, 4].map((i) => {
      const angle = i / 5 * Math.PI * 2;
      const x = Math.cos(angle) * 0.9;
      const z = Math.sin(angle) * 0.9;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [x, 0.9, z], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("octahedronGeometry", { args: [0.08, 0] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshStandardMaterial",
          {
            color: "#e75480",
            roughness: 0,
            metalness: 0.3,
            emissive: "#e75480",
            emissiveIntensity: 0.5,
            transparent: true,
            opacity: 0.9
          }
        )
      ] }, i);
    })
  ] });
}
function CrownCanvas() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Canvas,
    {
      camera: { position: [0, 0, 4], fov: 50 },
      style: { width: "100%", height: "100%" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("ambientLight", { intensity: 1.5 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [3, 3, 3], intensity: 4, color: "#ffe8a0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [-3, -2, 2], intensity: 2, color: "#ffb6c1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [0, -3, 1], intensity: 1.5, color: "#d4af37" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(GoldCrown, {})
      ]
    }
  );
}
function BgCanvas() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Canvas,
    {
      camera: { position: [0, 0, 10], fov: 60 },
      style: { width: "100%", height: "100%" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("ambientLight", { intensity: 0.8 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [5, 5, 3], intensity: 3, color: "#d4af37" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [-5, -3, 2], intensity: 2, color: "#ffd700" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Sparkles$1,
          {
            count: 80,
            scale: 18,
            size: 1.5,
            speed: 0.15,
            color: "#d4af37",
            opacity: 0.4
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Sparkles$1,
          {
            count: 40,
            scale: 14,
            size: 0.8,
            speed: 0.1,
            color: "#ffb6c1",
            opacity: 0.3
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RotatingDiamond, { position: [-6, 2.5, -3], scale: 1.2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RotatingDiamond, { position: [6, -1.5, -2], scale: 0.8 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RotatingDiamond, { position: [-4, -3, -4], scale: 0.6 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RotatingDiamond, { position: [5, 3, -3], scale: 1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RotatingDiamond, { position: [0, 4, -5], scale: 0.7 })
      ]
    }
  );
}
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
  "★"
];
function CelebMarquee() {
  const doubled = [...marqueeNames, ...marqueeNames];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden relative py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "flex gap-6 whitespace-nowrap w-max",
      animate: { x: ["0%", "-50%"] },
      transition: {
        duration: 22,
        ease: "linear",
        repeat: Number.POSITIVE_INFINITY
      },
      children: doubled.map((name, i) => {
        const uid = `marquee-${name.replace(/\s/g, "-")}-${i < marqueeNames.length ? "a" : "b"}-${i % marqueeNames.length}`;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: name === "★" ? "text-amber-400 text-sm" : "font-display italic text-base tracking-wide",
            style: {
              color: name === "★" ? "#d4af37" : "oklch(0.32 0.04 320)"
            },
            children: name
          },
          uid
        );
      })
    }
  ) });
}
function CelebCard({
  celeb,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 40, scale: 0.95 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      viewport: { once: true, margin: "-40px" },
      transition: {
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1]
      },
      whileHover: { y: -6, transition: { duration: 0.3 } },
      className: "relative rounded-3xl p-7 overflow-hidden group cursor-default",
      style: {
        background: "linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(255,248,240,0.88) 100%)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(212,175,55,0.25)",
        boxShadow: "0 8px 32px rgba(212,175,55,0.10), 0 2px 8px rgba(180,100,120,0.08), inset 0 1px 0 rgba(255,255,255,0.8)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl",
            style: {
              background: "linear-gradient(90deg, transparent, #d4af37 30%, #ffd700 50%, #d4af37 70%, transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-10 h-10 rounded-2xl flex items-center justify-center",
              style: {
                background: "linear-gradient(135deg, #d4af37, #ffd700)",
                boxShadow: "0 4px 12px rgba(212,175,55,0.4)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "w-4 h-4 text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [0, 1, 2, 3, 4].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-amber-400 text-amber-400" }, n)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "font-body text-sm leading-relaxed italic mb-6",
            style: { color: "oklch(0.28 0.025 310)" },
            children: [
              '"',
              celeb.quote,
              '"'
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-11 h-11 rounded-full flex items-center justify-center text-xs font-body font-bold shrink-0",
              style: {
                background: "linear-gradient(135deg, oklch(0.70 0.2 320), oklch(0.60 0.22 340))",
                color: "white",
                boxShadow: "0 4px 12px rgba(180,80,130,0.35)"
              },
              children: celeb.name.split(" ").map((w) => w[0]).join("").slice(0, 2)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-body font-semibold text-sm",
                style: { color: "oklch(0.20 0.025 310)" },
                children: celeb.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-body text-xs",
                style: { color: "oklch(0.55 0.08 320)" },
                children: celeb.profession
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute -bottom-4 -right-4 w-28 h-28 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none",
            style: {
              background: "radial-gradient(circle, rgba(212,175,55,0.18) 0%, transparent 70%)"
            }
          }
        )
      ]
    }
  );
}
const celebImages = [
  { src: "/assets/studio-team.png", label: "Studio Team" },
  { src: "/assets/owners-blue-saree.png", label: "Richa & Priya" },
  { src: "/assets/pink-bridal.png", label: "Bridal Glam" },
  { src: "/assets/champagne-lehenga.png", label: "Celebrity Look" }
];
function GalleryCard({
  item,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.88, y: 30 },
      whileInView: { opacity: 1, scale: 1, y: 0 },
      viewport: { once: true, margin: "-30px" },
      transition: {
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      },
      whileHover: { y: -8, scale: 1.02, transition: { duration: 0.3 } },
      className: "relative shrink-0 rounded-2xl overflow-hidden group",
      style: {
        width: "min(180px, 42vw)",
        height: "min(240px, 56vw)",
        boxShadow: "0 12px 40px rgba(212,175,55,0.18), 0 4px 12px rgba(180,80,130,0.12)",
        border: "2px solid rgba(212,175,55,0.30)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: item.src,
            alt: item.label,
            className: "w-full h-full object-cover group-hover:scale-108 transition-all duration-700",
            loading: "lazy"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500",
            style: {
              background: "linear-gradient(to top, rgba(180,80,130,0.35) 0%, transparent 50%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 left-0 right-0 px-3 py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-400",
            style: {
              background: "linear-gradient(to top, rgba(255,255,255,0.9), rgba(255,255,255,0.5))",
              backdropFilter: "blur(8px)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-body text-xs font-semibold text-center",
                style: { color: "oklch(0.30 0.05 320)" },
                children: item.label
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 rounded-tl opacity-60",
            style: { borderColor: "#d4af37" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 rounded-tr opacity-60",
            style: { borderColor: "#d4af37" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 rounded-bl opacity-60",
            style: { borderColor: "#d4af37" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 rounded-br opacity-60",
            style: { borderColor: "#d4af37" }
          }
        )
      ]
    }
  );
}
const brands = [
  { name: "Vogue India", icon: "✦" },
  { name: "Filmfare", icon: "🏆" },
  { name: "Zee TV", icon: "✦" },
  { name: "Star Plus", icon: "⭐" },
  { name: "Sony TV", icon: "✦" },
  { name: "Femina", icon: "✦" }
];
const accolades = [
  { number: "50+", label: "Celebrities Served", icon: "👑" },
  { number: "500+", label: "Brides Transformed", icon: "💍" },
  { number: "10+", label: "Years of Artistry", icon: "✨" },
  { number: "5★", label: "Average Rating", icon: "⭐" }
];
function CelebritySection() {
  const headingRef = reactExports.useRef(null);
  const headingInView = useInView(headingRef, { once: true });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "celebrities",
      className: "relative py-28 overflow-hidden",
      style: {
        background: "linear-gradient(160deg, oklch(0.98 0.008 85) 0%, oklch(0.97 0.010 310) 40%, oklch(0.98 0.006 55) 100%)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none",
            style: { opacity: 0.55 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(BgCanvas, {})
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-1/4 w-[500px] h-[300px] rounded-full pointer-events-none",
            style: {
              background: "radial-gradient(ellipse, rgba(212,175,55,0.12) 0%, transparent 65%)",
              filter: "blur(40px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 right-1/4 w-[600px] h-[350px] rounded-full pointer-events-none",
            style: {
              background: "radial-gradient(ellipse, rgba(180,80,130,0.08) 0%, transparent 65%)",
              filter: "blur(50px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full pointer-events-none",
            style: {
              background: "radial-gradient(ellipse, rgba(255,215,0,0.05) 0%, transparent 60%)",
              filter: "blur(60px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: headingRef, className: "text-center mb-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.8 },
                animate: headingInView ? { opacity: 1, scale: 1 } : {},
                transition: { duration: 0.5 },
                className: "inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6",
                style: {
                  background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(255,215,0,0.1))",
                  border: "1px solid rgba(212,175,55,0.35)",
                  backdropFilter: "blur(8px)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Sparkles,
                    {
                      className: "w-3.5 h-3.5",
                      style: { color: "#d4af37" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs font-body tracking-[0.2em] uppercase font-semibold",
                      style: { color: "#b8860b" },
                      children: "Celebrity Collaborations"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h2,
              {
                initial: { opacity: 0, y: 30 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
                className: "font-display italic text-5xl md:text-6xl lg:text-7xl mb-5 leading-tight",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.22 0.03 310)" }, children: "Trusted by " }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        background: "linear-gradient(135deg, #b8860b 0%, #d4af37 30%, #ffd700 50%, #d4af37 70%, #c4a030 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text"
                      },
                      children: "Bollywood's Finest"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 15 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.7, delay: 0.25 },
                className: "font-body max-w-2xl mx-auto leading-relaxed text-base",
                style: { color: "oklch(0.45 0.025 310)" },
                children: "Richa & Priya have adorned some of India's most celebrated faces — from Bollywood blockbusters to prime-time television, award ceremonies, and luxury magazine editorials."
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: true },
              transition: { duration: 0.8 },
              className: "mb-16 rounded-2xl overflow-hidden px-4",
              style: {
                background: "linear-gradient(90deg, rgba(212,175,55,0.08), rgba(255,215,0,0.12), rgba(212,175,55,0.08))",
                border: "1px solid rgba(212,175,55,0.20)",
                backdropFilter: "blur(8px)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CelebMarquee, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row items-center gap-12 mb-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.8, rotate: -10 },
                whileInView: { opacity: 1, scale: 1, rotate: 0 },
                viewport: { once: true },
                transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
                className: "w-64 h-64 lg:w-72 lg:h-72 shrink-0 relative",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-6 rounded-full",
                      style: {
                        background: "radial-gradient(circle, rgba(212,175,55,0.25) 0%, rgba(255,182,193,0.15) 50%, transparent 70%)",
                        filter: "blur(16px)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CrownCanvas, {})
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-5 flex-1 w-full", children: accolades.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: i % 2 === 0 ? -25 : 25, y: 15 },
                whileInView: { opacity: 1, x: 0, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.65, delay: i * 0.1 },
                className: "rounded-2xl p-5 text-center group",
                style: {
                  background: "linear-gradient(145deg, rgba(255,255,255,0.90), rgba(255,250,235,0.85))",
                  border: "1px solid rgba(212,175,55,0.22)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 6px 24px rgba(212,175,55,0.10), inset 0 1px 0 rgba(255,255,255,0.7)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl mb-2 block", children: item.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display italic text-4xl font-bold mb-1",
                      style: {
                        background: "linear-gradient(135deg, #b8860b, #ffd700)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text"
                      },
                      children: item.number
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-body text-xs font-medium",
                      style: { color: "oklch(0.45 0.03 320)" },
                      children: item.label
                    }
                  )
                ]
              },
              item.label
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h3,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.6 },
                className: "font-display italic text-2xl md:text-3xl text-center mb-8",
                style: { color: "oklch(0.25 0.04 320)" },
                children: [
                  "Our Celebrity",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        background: "linear-gradient(135deg, #b8860b, #d4af37)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text"
                      },
                      children: "Portfolio"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-5 justify-center flex-wrap md:flex-nowrap overflow-x-auto pb-2 px-2", children: celebImages.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(GalleryCard, { item, index: i }, item.src)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h3,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.6 },
                className: "font-display italic text-2xl md:text-3xl text-center mb-10",
                style: { color: "oklch(0.25 0.04 320)" },
                children: [
                  "Words from the",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        background: "linear-gradient(135deg, #b8860b, #d4af37)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text"
                      },
                      children: "Stars"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto", children: celebrities.map((celeb, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CelebCard, { celeb, index: i }, celeb.id)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.8 },
              className: "text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-body text-xs tracking-[0.2em] uppercase font-semibold mb-6",
                    style: { color: "#b8860b" },
                    children: "Featured & Associated With"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-3", children: brands.map((brand, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, scale: 0.85 },
                    whileInView: { opacity: 1, scale: 1 },
                    viewport: { once: true },
                    transition: { duration: 0.5, delay: i * 0.07 },
                    whileHover: {
                      scale: 1.05,
                      y: -2,
                      transition: { duration: 0.2 }
                    },
                    className: "flex items-center gap-2 px-5 py-2.5 rounded-full cursor-default",
                    style: {
                      background: "linear-gradient(135deg, rgba(255,255,255,0.88), rgba(255,248,220,0.80))",
                      border: "1px solid rgba(212,175,55,0.30)",
                      backdropFilter: "blur(10px)",
                      boxShadow: "0 4px 16px rgba(212,175,55,0.12), inset 0 1px 0 rgba(255,255,255,0.6)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#d4af37" }, children: brand.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-display italic text-sm tracking-wide",
                          style: { color: "oklch(0.28 0.04 320)" },
                          children: brand.name
                        }
                      )
                    ]
                  },
                  brand.name
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { scaleX: 0 },
                    whileInView: { scaleX: 1 },
                    viewport: { once: true },
                    transition: { duration: 1.2, delay: 0.3 },
                    className: "mt-12 mx-auto h-px max-w-xs",
                    style: {
                      background: "linear-gradient(90deg, transparent, #d4af37 30%, #ffd700 50%, #d4af37 70%, transparent)"
                    }
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  CelebritySection as default
};
