import { r as reactExports, j as jsxRuntimeExports, m as motion, s as services } from "./index-BgZc6Es3.js";
import { G as Canvas, y as useFrame } from "./react-three-fiber.esm-BlXKexKH.js";
import { u as useInView } from "./use-in-view-vDFNd4O5.js";
import { _ as _extends, F as Float } from "./Float-mF177sFj.js";
function create(type, effect) {
  const El = type + "Geometry";
  return /* @__PURE__ */ reactExports.forwardRef(({
    args,
    children,
    ...props
  }, fref) => {
    const ref = reactExports.useRef(null);
    reactExports.useImperativeHandle(fref, () => ref.current);
    reactExports.useLayoutEffect(() => void (effect == null ? void 0 : effect(ref.current)));
    return /* @__PURE__ */ reactExports.createElement("mesh", _extends({
      ref
    }, props), /* @__PURE__ */ reactExports.createElement(El, {
      attach: "geometry",
      args
    }), children);
  });
}
const Torus = /* @__PURE__ */ create("torus");
const SERVICE_IMAGES = {
  bridal: "/assets/bridal-makeup.png",
  party: "/assets/pink-bridal.png",
  hd: "/assets/champagne-lehenga.png",
  hair: "/assets/red-lehenga.png",
  academy: "/assets/blue-gown.png",
  prebridal: "/assets/maroon-bridal.png"
};
function LuxuryRing() {
  const outerRef = reactExports.useRef(null);
  const innerRef = reactExports.useRef(null);
  const thirdRef = reactExports.useRef(null);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Float, { speed: 1.2, rotationIntensity: 0.2, floatIntensity: 0.4, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Torus, { ref: outerRef, args: [2, 0.055, 24, 80], position: [0, 0, 0], children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshStandardMaterial",
      {
        color: "#e8a0bf",
        roughness: 0.05,
        metalness: 0.95,
        transparent: true,
        opacity: 0.55
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Torus,
      {
        ref: innerRef,
        args: [1.35, 0.04, 24, 80],
        rotation: [Math.PI / 3, 0.4, 0],
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshStandardMaterial",
          {
            color: "#d4af37",
            roughness: 0.08,
            metalness: 0.9,
            transparent: true,
            opacity: 0.45
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Torus,
      {
        ref: thirdRef,
        args: [0.75, 0.025, 24, 80],
        rotation: [0, Math.PI / 4, Math.PI / 6],
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshStandardMaterial",
          {
            color: "#f8c8d8",
            roughness: 0.1,
            metalness: 0.85,
            transparent: true,
            opacity: 0.6
          }
        )
      }
    )
  ] });
}
function FloatingOrbs() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: [
    {
      pos: [-3, 2, -1],
      color: "#f4b8cc",
      size: 0.18
    },
    {
      pos: [3, -1, -2],
      color: "#d4af37",
      size: 0.12
    },
    {
      pos: [-2, -2, 0],
      color: "#e8a0bf",
      size: 0.14
    },
    {
      pos: [2, 2.5, -1],
      color: "#f8c8d8",
      size: 0.1
    }
  ].map((orb, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Float,
    {
      speed: 0.8 + i * 0.3,
      floatIntensity: 0.6,
      rotationIntensity: 0,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: orb.pos, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("sphereGeometry", { args: [orb.size, 16, 16] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshStandardMaterial",
          {
            color: orb.color,
            roughness: 0.1,
            metalness: 0.8,
            transparent: true,
            opacity: 0.5
          }
        )
      ] })
    },
    i
  )) });
}
function ServiceCard({ service, index }) {
  const ref = reactExports.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = reactExports.useState(false);
  const imageSrc = SERVICE_IMAGES[service.id] ?? service.image;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      ref,
      initial: { opacity: 0, y: 50 },
      animate: inView ? { opacity: 1, y: 0 } : {},
      transition: {
        duration: 0.75,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      },
      onHoverStart: () => setHovered(true),
      onHoverEnd: () => setHovered(false),
      className: "group relative rounded-3xl overflow-hidden cursor-pointer flex flex-col",
      style: {
        background: "oklch(0.99 0.003 0 / 0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid oklch(0.88 0.012 310 / 0.35)",
        boxShadow: hovered ? "0 16px 48px oklch(0.70 0.18 320 / 0.18), 0 4px 12px oklch(0.78 0.16 85 / 0.10), inset 0 1px 0 oklch(0.99 0.003 0 / 0.6)" : "0 4px 24px oklch(0.15 0.015 310 / 0.07), 0 1px 4px oklch(0.70 0.18 320 / 0.06), inset 0 1px 0 oklch(0.99 0.003 0 / 0.6)",
        transition: "box-shadow 0.4s ease, transform 0.4s ease",
        transform: hovered ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)"
      },
      "data-ocid": `service-card-${service.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl",
            style: {
              background: "linear-gradient(90deg, oklch(0.70 0.18 320), oklch(0.78 0.16 85), oklch(0.70 0.18 320))",
              opacity: hovered ? 1 : 0.7,
              transition: "opacity 0.3s ease"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-56 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.img,
            {
              src: imageSrc,
              alt: service.title,
              className: "w-full h-full object-cover",
              animate: { scale: hovered ? 1.08 : 1 },
              transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "linear-gradient(to top, oklch(0.99 0.003 0 / 0.6) 0%, oklch(0.99 0.003 0 / 0.1) 50%, transparent 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 pointer-events-none",
              animate: { opacity: hovered ? 1 : 0 },
              transition: { duration: 0.3 },
              style: {
                boxShadow: "inset 0 0 30px oklch(0.70 0.18 320 / 0.2)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-lg",
              style: {
                background: "oklch(0.99 0.003 0 / 0.85)",
                backdropFilter: "blur(8px)",
                border: "1px solid oklch(0.70 0.18 320 / 0.3)",
                boxShadow: "0 4px 12px oklch(0.70 0.18 320 / 0.15)"
              },
              children: service.icon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-body",
              style: {
                background: "oklch(0.99 0.003 0 / 0.9)",
                backdropFilter: "blur(8px)",
                border: "1px solid oklch(0.70 0.18 320 / 0.2)",
                color: "oklch(0.50 0.12 320)"
              },
              children: [
                "⏱ ",
                service.duration
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-display italic text-xl mb-2 transition-smooth",
              style: {
                color: hovered ? "oklch(0.62 0.18 320)" : "oklch(0.20 0.012 310)"
              },
              children: service.title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm font-body leading-relaxed mb-4 line-clamp-2 flex-1",
              style: { color: "oklch(0.50 0.008 310)" },
              children: service.description
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5 mb-5", children: service.features.slice(0, 3).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center gap-2 text-xs font-body",
              style: { color: "oklch(0.50 0.008 310)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "w-1.5 h-1.5 rounded-full flex-shrink-0",
                    style: { background: "oklch(0.70 0.18 320)" }
                  }
                ),
                f
              ]
            },
            f
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between pt-4",
              style: { borderTop: "1px solid oklch(0.88 0.012 310 / 0.5)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "px-3 py-1.5 rounded-full text-xs font-body font-semibold",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.12), oklch(0.78 0.16 85 / 0.08))",
                      border: "1px solid oklch(0.70 0.18 320 / 0.25)",
                      color: "oklch(0.55 0.18 320)"
                    },
                    children: service.price
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.button,
                  {
                    type: "button",
                    onClick: () => {
                      const el = document.querySelector("#contact");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    },
                    whileHover: { scale: 1.05 },
                    whileTap: { scale: 0.97 },
                    className: "px-5 py-2 rounded-full text-xs font-body font-semibold",
                    style: {
                      background: hovered ? "linear-gradient(135deg, oklch(0.70 0.18 320), oklch(0.65 0.2 320))" : "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.15), oklch(0.78 0.16 85 / 0.10))",
                      border: "1px solid oklch(0.70 0.18 320 / 0.4)",
                      color: hovered ? "oklch(0.98 0.006 320)" : "oklch(0.55 0.18 320)",
                      boxShadow: hovered ? "0 4px 16px oklch(0.70 0.18 320 / 0.35)" : "none",
                      transition: "all 0.3s ease"
                    },
                    "data-ocid": `service-book-${service.id}`,
                    children: "Book Now"
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-0 pointer-events-none rounded-3xl",
            animate: { opacity: hovered ? 1 : 0 },
            transition: { duration: 0.3 },
            style: {
              background: "radial-gradient(ellipse at 50% 0%, oklch(0.70 0.18 320 / 0.06) 0%, transparent 70%)"
            }
          }
        )
      ]
    }
  );
}
function ServicesSection() {
  const headingRef = reactExports.useRef(null);
  const headingInView = useInView(headingRef, { once: true });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "services",
      className: "relative py-28 overflow-hidden",
      style: {
        background: "linear-gradient(180deg, oklch(0.97 0.008 310) 0%, oklch(0.99 0.004 0) 40%, oklch(0.96 0.012 320) 100%)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute -top-20 left-1/4 w-[600px] h-[400px] pointer-events-none",
            style: {
              background: "radial-gradient(ellipse, oklch(0.70 0.18 320 / 0.07) 0%, transparent 70%)",
              filter: "blur(40px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 right-1/4 w-[500px] h-[300px] pointer-events-none",
            style: {
              background: "radial-gradient(ellipse, oklch(0.78 0.16 85 / 0.07) 0%, transparent 70%)",
              filter: "blur(40px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-1/2 left-0 w-[300px] h-[300px] pointer-events-none",
            style: {
              background: "radial-gradient(ellipse, oklch(0.70 0.18 320 / 0.05) 0%, transparent 70%)",
              filter: "blur(60px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none opacity-50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Canvas, { camera: { position: [0, 0, 5], fov: 50 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("ambientLight", { intensity: 1.5, color: "#f8c8d8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [3, 3, 3], intensity: 2, color: "#e8a0bf" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [-2, -2, 2], intensity: 1.5, color: "#d4af37" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LuxuryRing, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingOrbs, {})
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-1/4 w-48 h-48 pointer-events-none opacity-30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Canvas, { camera: { position: [0, 0, 4], fov: 60 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("ambientLight", { intensity: 1.2, color: "#f4b8cc" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [2, 2, 2], intensity: 1.5, color: "#e8a0bf" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Float, { speed: 0.8, floatIntensity: 0.5, rotationIntensity: 0.4, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Torus, { args: [1.2, 0.05, 24, 80], rotation: [0.5, 0.3, 0], children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshStandardMaterial",
            {
              color: "#e8a0bf",
              roughness: 0.05,
              metalness: 0.95,
              transparent: true,
              opacity: 0.55
            }
          ) }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: headingRef, className: "text-center mb-16 max-w-3xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.6 },
                className: "inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6",
                style: {
                  background: "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.1), oklch(0.78 0.16 85 / 0.07))",
                  border: "1px solid oklch(0.70 0.18 320 / 0.25)",
                  backdropFilter: "blur(8px)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs font-body tracking-widest uppercase font-semibold",
                    style: { color: "oklch(0.55 0.18 320)" },
                    children: "✦ Our Signature Services ✦"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h2,
              {
                initial: { opacity: 0, y: 30 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.75, delay: 0.1 },
                className: "font-display italic text-4xl md:text-5xl lg:text-6xl mb-5",
                style: { color: "oklch(0.20 0.012 310)" },
                children: [
                  "Crafted for Your",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        background: "linear-gradient(135deg, oklch(0.62 0.18 320), oklch(0.72 0.2 340), oklch(0.68 0.16 85))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text"
                      },
                      children: "Most Beautiful"
                    }
                  ),
                  " ",
                  "Moments"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: headingInView ? { opacity: 1 } : {},
                transition: { duration: 0.6, delay: 0.3 },
                className: "font-body leading-relaxed text-lg",
                style: { color: "oklch(0.50 0.008 310)" },
                children: "From intimate bridal preparations to celebrity-level glam — every service is a personalized work of art designed to make you feel extraordinary."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scaleX: 0 },
                animate: headingInView ? { scaleX: 1 } : {},
                transition: { duration: 0.8, delay: 0.4 },
                className: "h-px w-32 mx-auto mt-8",
                style: {
                  background: "linear-gradient(90deg, transparent, oklch(0.70 0.18 320), oklch(0.78 0.16 85), transparent)"
                }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7", children: services.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceCard, { service, index: i }, service.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.7 },
              className: "mt-16 rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-6",
              style: {
                background: "oklch(0.99 0.003 0 / 0.85)",
                backdropFilter: "blur(16px)",
                border: "1px solid oklch(0.88 0.012 310 / 0.4)",
                boxShadow: "0 8px 32px oklch(0.15 0.015 310 / 0.06)"
              },
              children: [
                { stat: "6", label: "Signature Services", icon: "💎" },
                { stat: "500+", label: "Happy Brides", icon: "👰" },
                { stat: "50+", label: "Celebrities Served", icon: "⭐" },
                { stat: "10+", label: "Years of Mastery", icon: "🏆" }
              ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, scale: 0.9 },
                  whileInView: { opacity: 1, scale: 1 },
                  viewport: { once: true },
                  transition: { duration: 0.5, delay: i * 0.1 },
                  className: "text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl mb-2", children: item.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "font-display italic text-3xl mb-1",
                        style: {
                          background: "linear-gradient(135deg, oklch(0.62 0.18 320), oklch(0.68 0.16 85))",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: item.stat
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "text-xs font-body tracking-wide uppercase",
                        style: { color: "oklch(0.55 0.008 310)" },
                        children: item.label
                      }
                    )
                  ]
                },
                item.label
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              className: "text-center mt-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.button,
                  {
                    type: "button",
                    onClick: () => {
                      const el = document.querySelector("#contact");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    },
                    whileHover: { scale: 1.04 },
                    whileTap: { scale: 0.97 },
                    className: "inline-flex items-center gap-3 px-10 py-4 rounded-full font-body font-semibold text-sm",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.70 0.18 320), oklch(0.65 0.2 330))",
                      color: "oklch(0.98 0.006 320)",
                      boxShadow: "0 8px 32px oklch(0.70 0.18 320 / 0.35), 0 2px 8px oklch(0.70 0.18 320 / 0.2)",
                      border: "1px solid oklch(0.72 0.2 320 / 0.4)"
                    },
                    "data-ocid": "services-book-all-cta",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Book a Consultation" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: "✨" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-body mt-4",
                    style: { color: "oklch(0.60 0.008 310)" },
                    children: "Free consultation available · Home & venue visits across Delhi-NCR"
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
  ServicesSection as default
};
