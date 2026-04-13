import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, a as Sparkles, S as Star, P as Phone, e as contactInfo, I as Instagram, M as MapPin, C as Clock } from "./index-BgZc6Es3.js";
import { G as Canvas, y as useFrame } from "./react-three-fiber.esm-BlXKexKH.js";
import { u as useInView } from "./use-in-view-vDFNd4O5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function FloatingOrb({
  position,
  color,
  scale
}) {
  const ref = reactExports.useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7 + position[0]) * 0.4;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref, position, scale, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("sphereGeometry", { args: [1, 32, 32] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshStandardMaterial",
      {
        color,
        roughness: 0.1,
        metalness: 0.7,
        transparent: true,
        opacity: 0.45
      }
    )
  ] });
}
function FloatingRing({ position }) {
  const ref = reactExports.useRef(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.5;
    ref.current.rotation.z = state.clock.elapsedTime * 0.3;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref, position, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("torusGeometry", { args: [0.6, 0.08, 16, 64] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshStandardMaterial",
      {
        color: "#e8829a",
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.6
      }
    )
  ] });
}
const PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + Math.random() * 84}%`,
  delay: `${i * 0.2}s`,
  duration: `${2.5 + Math.random() * 2}s`,
  emoji: ["🌸", "✨", "💕", "🌹", "💫"][i % 5]
}));
function ContactInfoItem({
  icon,
  label,
  children,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -20 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: true },
      transition: { duration: 0.5, delay },
      className: "flex items-start gap-4 group",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-soft transition-bounce group-hover:scale-110",
            style: {
              background: "linear-gradient(135deg, oklch(0.62 0.20 340 / 0.18), oklch(0.72 0.16 10 / 0.12))",
              border: "1.5px solid oklch(0.72 0.16 340 / 0.30)"
            },
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-[10px] font-body tracking-widest uppercase mb-1",
              style: { color: "oklch(0.55 0.12 330)" },
              children: label
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-sm font-body font-medium leading-relaxed",
              style: { color: "oklch(0.22 0.02 310)" },
              children
            }
          )
        ] })
      ]
    }
  );
}
function FloatingInput({
  id,
  name,
  type = "text",
  label,
  required,
  value,
  onChange,
  placeholder,
  "data-ocid": dataOcid
}) {
  const [focused, setFocused] = reactExports.useState(false);
  const active = focused || value.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "label",
      {
        htmlFor: id,
        className: "absolute left-4 transition-all duration-200 pointer-events-none font-body",
        style: {
          top: active ? "8px" : "50%",
          transform: active ? "translateY(0) scale(0.75)" : "translateY(-50%) scale(1)",
          transformOrigin: "left",
          color: focused ? "oklch(0.62 0.20 340)" : "oklch(0.55 0.10 320)",
          fontSize: "0.875rem"
        },
        children: [
          label,
          required && " *"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id,
        name,
        type,
        required,
        value,
        onChange,
        placeholder: active ? placeholder : "",
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        "data-ocid": dataOcid,
        className: "w-full px-4 pb-3 pt-6 rounded-2xl font-body text-sm transition-all duration-200 outline-none",
        style: {
          background: "oklch(0.99 0.003 0 / 0.85)",
          border: focused ? "1.5px solid oklch(0.62 0.20 340 / 0.7)" : "1.5px solid oklch(0.85 0.018 330 / 0.5)",
          boxShadow: focused ? "0 0 0 3px oklch(0.62 0.20 340 / 0.10), 0 2px 8px oklch(0.62 0.20 340 / 0.08)" : "0 2px 8px oklch(0.40 0.08 330 / 0.05)",
          color: "oklch(0.18 0.018 310)"
        }
      }
    )
  ] });
}
function ContactSection() {
  const headingRef = reactExports.useRef(null);
  const headingInView = useInView(headingRef, { once: true });
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [focusedSelect, setFocusedSelect] = reactExports.useState(false);
  const [focusedTextarea, setFocusedTextarea] = reactExports.useState(false);
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "contact",
      className: "relative py-24 overflow-hidden",
      style: {
        background: "linear-gradient(160deg, oklch(0.97 0.012 325), oklch(0.96 0.018 335), oklch(0.97 0.010 310), oklch(0.98 0.008 50 / 0.5))"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full",
              style: {
                background: "radial-gradient(ellipse, oklch(0.80 0.14 340 / 0.18) 0%, transparent 70%)",
                filter: "blur(60px)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full",
              style: {
                background: "radial-gradient(ellipse, oklch(0.82 0.12 60 / 0.14) 0%, transparent 70%)",
                filter: "blur(50px)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full",
              style: {
                background: "radial-gradient(ellipse, oklch(0.78 0.16 355 / 0.12) 0%, transparent 70%)",
                filter: "blur(50px)"
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none opacity-30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Canvas, { camera: { position: [0, 0, 8], fov: 55 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("ambientLight", { intensity: 0.6 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [5, 5, 5], intensity: 1.5, color: "#f06292" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pointLight", { position: [-5, -3, 3], intensity: 0.8, color: "#ffd700" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingOrb, { position: [-5, 2, -2], color: "#f48fb1", scale: 0.5 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingOrb, { position: [5, -2, -3], color: "#e8829a", scale: 0.35 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingOrb, { position: [2, 3, -4], color: "#ffd700", scale: 0.25 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingRing, { position: [-3, -1, -2] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FloatingRing, { position: [4, 2, -3] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: headingRef, className: "text-center mb-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.55 },
                className: "inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6",
                style: {
                  background: "linear-gradient(135deg, oklch(0.62 0.20 340 / 0.12), oklch(0.75 0.14 60 / 0.08))",
                  border: "1px solid oklch(0.72 0.16 340 / 0.30)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Sparkles,
                    {
                      className: "w-3.5 h-3.5",
                      style: { color: "oklch(0.62 0.20 340)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[11px] font-body tracking-[0.18em] uppercase font-semibold",
                      style: { color: "oklch(0.50 0.16 340)" },
                      children: "Book Your Appointment"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h2,
              {
                initial: { opacity: 0, y: 28 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.65, delay: 0.1 },
                className: "font-display italic text-4xl md:text-5xl lg:text-6xl mb-5",
                style: { color: "oklch(0.18 0.018 310)" },
                children: [
                  "Book Your ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "Dream Bridal" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Look Today" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: headingInView ? { opacity: 1 } : {},
                transition: { duration: 0.6, delay: 0.25 },
                className: "font-body text-base max-w-lg mx-auto leading-relaxed",
                style: { color: "oklch(0.48 0.010 315)" },
                children: "Let Richa & Priya transform you into the most radiant version of yourself. Your dream look is just one message away."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: headingInView ? { opacity: 1 } : {},
                transition: { duration: 0.6, delay: 0.35 },
                className: "flex items-center justify-center gap-1 mt-4",
                children: [
                  [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: "w-4 h-4 fill-current",
                      style: { color: "oklch(0.72 0.18 55)" }
                    },
                    s
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-body text-sm ml-2",
                      style: { color: "oklch(0.48 0.010 315)" },
                      children: "500+ Happy Brides"
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -35 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.7 },
                className: "flex flex-col gap-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-3xl p-8 shadow-medium",
                      style: {
                        background: "oklch(0.99 0.003 0 / 0.88)",
                        backdropFilter: "blur(20px) saturate(1.6)",
                        border: "1.5px solid oklch(0.85 0.020 330 / 0.40)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "w-1 h-8 rounded-full",
                              style: {
                                background: "linear-gradient(180deg, oklch(0.62 0.20 340), oklch(0.72 0.16 10))"
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "h3",
                            {
                              className: "font-display italic text-xl",
                              style: { color: "oklch(0.18 0.018 310)" },
                              children: "Studio Details"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            ContactInfoItem,
                            {
                              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Phone,
                                {
                                  className: "w-4.5 h-4.5",
                                  style: { color: "oklch(0.62 0.20 340)" }
                                }
                              ),
                              label: "Call / WhatsApp",
                              delay: 0.1,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "a",
                                  {
                                    href: "tel:08076615435",
                                    className: "hover:text-primary transition-smooth block",
                                    style: { color: "oklch(0.22 0.02 310)" },
                                    "data-ocid": "contact-phone-link",
                                    children: "+91 80766 15435"
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "a",
                                  {
                                    href: "https://wa.me/918076615435?text=Hi%20ShineStar%2C%20I'm%20interested%20in%20booking%20a%20makeup%20appointment.",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "text-xs mt-1 inline-flex items-center gap-1 transition-smooth",
                                    style: { color: "oklch(0.55 0.14 155)" },
                                    "data-ocid": "contact-whatsapp-link",
                                    children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3 h-3" }),
                                      "Chat on WhatsApp"
                                    ]
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            ContactInfoItem,
                            {
                              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Instagram,
                                {
                                  className: "w-4.5 h-4.5",
                                  style: { color: "oklch(0.62 0.20 340)" }
                                }
                              ),
                              label: "Instagram",
                              delay: 0.2,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "a",
                                {
                                  href: "https://instagram.com/shinestar_richa_priya",
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  className: "transition-smooth",
                                  style: { color: "oklch(0.22 0.02 310)" },
                                  children: contactInfo.instagram
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            ContactInfoItem,
                            {
                              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                MapPin,
                                {
                                  className: "w-4.5 h-4.5",
                                  style: { color: "oklch(0.62 0.20 340)" }
                                }
                              ),
                              label: "Studio Address",
                              delay: 0.3,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                "2, 1st floor, Main 100, 137/5, Futa St,",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                                "Block B, Sant Nagar, Burari,",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                                "Delhi – 110084"
                              ] })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            ContactInfoItem,
                            {
                              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Clock,
                                {
                                  className: "w-4.5 h-4.5",
                                  style: { color: "oklch(0.62 0.20 340)" }
                                }
                              ),
                              label: "Studio Hours",
                              delay: 0.4,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mon–Sat: 8:00 AM – 9:00 PM" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: "block text-xs mt-0.5",
                                    style: { color: "oklch(0.55 0.10 320)" },
                                    children: "Sunday by appointment only"
                                  }
                                )
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex gap-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "a",
                            {
                              href: "https://wa.me/918076615435?text=Hi%20ShineStar%2C%20I'd%20like%20to%20book%20a%20bridal%20makeup%20appointment.",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              "data-ocid": "contact-whatsapp-cta",
                              className: "flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-body text-sm font-semibold transition-bounce hover:scale-105",
                              style: {
                                background: "linear-gradient(135deg, oklch(0.55 0.18 155 / 0.12), oklch(0.65 0.16 160 / 0.08))",
                                border: "1.5px solid oklch(0.55 0.18 155 / 0.30)",
                                color: "oklch(0.35 0.15 155)"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                                "WhatsApp"
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "a",
                            {
                              href: "https://instagram.com/shinestar_richa_priya",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              "data-ocid": "contact-instagram-cta",
                              className: "flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-body text-sm font-semibold transition-bounce hover:scale-105",
                              style: {
                                background: "linear-gradient(135deg, oklch(0.62 0.20 340 / 0.10), oklch(0.68 0.22 10 / 0.08))",
                                border: "1.5px solid oklch(0.62 0.20 340 / 0.28)",
                                color: "oklch(0.48 0.18 340)"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "w-4 h-4" }),
                                "Instagram DM"
                              ]
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 20 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true },
                      transition: { duration: 0.65, delay: 0.2 },
                      className: "rounded-3xl overflow-hidden shadow-medium relative",
                      style: {
                        border: "1.5px solid oklch(0.85 0.020 330 / 0.40)",
                        height: "240px"
                      },
                      "data-ocid": "contact-map",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "iframe",
                          {
                            title: "ShineStar Makeup Studio — Sant Nagar, Burari, Delhi",
                            src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.8!2d77.1875!3d28.7265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSant+Nagar+Burari+Delhi!5e0!3m2!1sen!2sin!4v1700000000000",
                            className: "w-full h-full border-0",
                            loading: "lazy",
                            referrerPolicy: "no-referrer-when-downgrade",
                            style: { filter: "saturate(1.1) brightness(1.05)" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "absolute bottom-4 left-4 px-3 py-2 rounded-xl shadow-medium flex items-center gap-2",
                            style: {
                              background: "oklch(0.99 0.003 0 / 0.92)",
                              border: "1px solid oklch(0.85 0.018 330 / 0.40)",
                              backdropFilter: "blur(12px)"
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                MapPin,
                                {
                                  className: "w-3.5 h-3.5",
                                  style: { color: "oklch(0.62 0.20 340)" }
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: "font-body text-xs font-medium",
                                  style: { color: "oklch(0.22 0.02 310)" },
                                  children: "Sant Nagar, Burari, Delhi"
                                }
                              )
                            ]
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: 35 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.7, delay: 0.1 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-3xl p-8 shadow-strong relative overflow-hidden",
                    style: {
                      background: "oklch(0.995 0.003 0 / 0.92)",
                      backdropFilter: "blur(24px) saturate(1.8)",
                      border: "1.5px solid oklch(0.82 0.022 330 / 0.35)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none",
                          style: {
                            background: "radial-gradient(ellipse, oklch(0.80 0.14 340 / 0.10) 0%, transparent 70%)",
                            transform: "translate(30%, -30%)",
                            filter: "blur(20px)"
                          }
                        }
                      ),
                      submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.div,
                        {
                          initial: { opacity: 0, scale: 0.88 },
                          animate: { opacity: 1, scale: 1 },
                          transition: { duration: 0.5, type: "spring", bounce: 0.4 },
                          className: "text-center py-14 relative",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: PETALS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "absolute text-lg petal-fall",
                                style: {
                                  left: p.left,
                                  top: "-20px",
                                  animationDelay: p.delay,
                                  animationDuration: p.duration
                                },
                                children: p.emoji
                              },
                              p.id
                            )) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              motion.div,
                              {
                                initial: { scale: 0 },
                                animate: { scale: 1 },
                                transition: { delay: 0.2, type: "spring", bounce: 0.6 },
                                className: "text-6xl mb-5",
                                children: "💖"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "h3",
                              {
                                className: "font-display italic text-2xl mb-3",
                                style: { color: "oklch(0.18 0.018 310)" },
                                children: "Booking Received!"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "p",
                              {
                                className: "font-body text-sm leading-relaxed max-w-xs mx-auto",
                                style: { color: "oklch(0.48 0.010 315)" },
                                children: "Richa & Priya will personally reach out to you within a few hours to confirm your stunning transformation."
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-1 mt-5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Star,
                              {
                                className: "w-4 h-4 fill-current",
                                style: { color: "oklch(0.72 0.18 55)" }
                              },
                              s
                            )) })
                          ]
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "form",
                        {
                          onSubmit: handleSubmit,
                          className: "space-y-5",
                          "data-ocid": "contact-form",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-7", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  className: "w-1 h-8 rounded-full",
                                  style: {
                                    background: "linear-gradient(180deg, oklch(0.62 0.20 340), oklch(0.75 0.14 60))"
                                  }
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "h3",
                                {
                                  className: "font-display italic text-xl",
                                  style: { color: "oklch(0.18 0.018 310)" },
                                  children: "Book an Appointment"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                FloatingInput,
                                {
                                  id: "name",
                                  name: "name",
                                  label: "Your Name",
                                  required: true,
                                  value: form.name,
                                  onChange: handleChange,
                                  placeholder: "Priya Sharma",
                                  "data-ocid": "contact-name-input"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                FloatingInput,
                                {
                                  id: "phone",
                                  name: "phone",
                                  type: "tel",
                                  label: "Phone / WhatsApp",
                                  required: true,
                                  value: form.phone,
                                  onChange: handleChange,
                                  placeholder: "9876543210",
                                  "data-ocid": "contact-phone-input"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "label",
                                {
                                  htmlFor: "service",
                                  className: "block text-[11px] font-body tracking-widest uppercase mb-2 font-semibold",
                                  style: { color: "oklch(0.55 0.10 320)" },
                                  children: "Service Interested In"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "select",
                                {
                                  id: "service",
                                  name: "service",
                                  value: form.service,
                                  onChange: handleChange,
                                  onFocus: () => setFocusedSelect(true),
                                  onBlur: () => setFocusedSelect(false),
                                  className: "w-full px-4 py-3.5 rounded-2xl font-body text-sm transition-all duration-200 outline-none appearance-none",
                                  style: {
                                    background: "oklch(0.99 0.003 0 / 0.85)",
                                    border: focusedSelect ? "1.5px solid oklch(0.62 0.20 340 / 0.7)" : "1.5px solid oklch(0.85 0.018 330 / 0.5)",
                                    boxShadow: focusedSelect ? "0 0 0 3px oklch(0.62 0.20 340 / 0.10)" : "none",
                                    color: form.service ? "oklch(0.18 0.018 310)" : "oklch(0.60 0.008 315)"
                                  },
                                  "data-ocid": "contact-service-select",
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a service..." }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "bridal", children: "💍 Bridal Makeup" }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "party", children: "✨ Party & Occasion Makeup" }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "hd", children: "🎬 HD & Airbrush Makeup" }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "hair", children: "💇 Bridal Hair Styling" }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "academy", children: "🎓 Makeup Academy Course" }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "prebridal", children: "🌸 Pre-Bridal Package" }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "celebrity", children: "⭐ Celebrity / Event Makeup" })
                                  ]
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  className: "absolute right-4 top-1/2 translate-y-1 pointer-events-none",
                                  style: { color: "oklch(0.62 0.20 340)" },
                                  children: "▾"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              FloatingInput,
                              {
                                id: "date",
                                name: "date",
                                type: "date",
                                label: "Preferred Date",
                                value: form.date,
                                onChange: handleChange,
                                "data-ocid": "contact-date-input"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "label",
                                {
                                  htmlFor: "message",
                                  className: "block text-[11px] font-body tracking-widest uppercase mb-2 font-semibold",
                                  style: { color: "oklch(0.55 0.10 320)" },
                                  children: "Special Requests"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "textarea",
                                {
                                  id: "message",
                                  name: "message",
                                  rows: 3,
                                  value: form.message,
                                  onChange: handleChange,
                                  onFocus: () => setFocusedTextarea(true),
                                  onBlur: () => setFocusedTextarea(false),
                                  placeholder: "Your wedding date, occasion, skin type, or any special requirements…",
                                  className: "w-full px-4 py-3.5 rounded-2xl font-body text-sm resize-none transition-all duration-200 outline-none",
                                  style: {
                                    background: "oklch(0.99 0.003 0 / 0.85)",
                                    border: focusedTextarea ? "1.5px solid oklch(0.62 0.20 340 / 0.7)" : "1.5px solid oklch(0.85 0.018 330 / 0.5)",
                                    boxShadow: focusedTextarea ? "0 0 0 3px oklch(0.62 0.20 340 / 0.10)" : "none",
                                    color: "oklch(0.18 0.018 310)"
                                  },
                                  "data-ocid": "contact-message-input"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "button",
                              {
                                type: "submit",
                                className: "w-full py-4 rounded-2xl font-body font-bold text-sm tracking-wide transition-bounce hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2.5 relative overflow-hidden group shadow-strong",
                                style: {
                                  background: "linear-gradient(135deg, oklch(0.62 0.20 340), oklch(0.68 0.22 10), oklch(0.72 0.18 30))",
                                  color: "oklch(0.99 0.003 0)"
                                },
                                "data-ocid": "contact-submit-btn",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth",
                                      style: {
                                        background: "linear-gradient(135deg, oklch(0.65 0.22 340), oklch(0.72 0.20 10), oklch(0.75 0.18 40))",
                                        boxShadow: "0 0 30px oklch(0.62 0.20 340 / 0.35)"
                                      }
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4 relative z-10" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: "Send My Booking Request" })
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "p",
                              {
                                className: "text-center font-body text-xs",
                                style: { color: "oklch(0.58 0.008 315)" },
                                children: "We respond within 2–4 hours · No spam, ever"
                              }
                            )
                          ]
                        }
                      )
                    ]
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6, delay: 0.3 },
              className: "mt-14 max-w-3xl mx-auto",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-around gap-5 text-center shadow-soft",
                  style: {
                    background: "oklch(0.99 0.003 0 / 0.72)",
                    backdropFilter: "blur(14px) saturate(1.4)",
                    border: "1px solid oklch(0.85 0.018 330 / 0.35)"
                  },
                  children: [
                    { number: "500+", label: "Brides Transformed" },
                    { number: "12+", label: "Years of Artistry" },
                    { number: "50+", label: "Celebrity Clients" },
                    { number: "4.9★", label: "Average Rating" }
                  ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, scale: 0.85 },
                      whileInView: { opacity: 1, scale: 1 },
                      viewport: { once: true },
                      transition: { duration: 0.4, delay: i * 0.08 },
                      className: "flex flex-col items-center",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "font-display italic text-2xl font-bold",
                            style: {
                              background: "linear-gradient(135deg, oklch(0.62 0.20 340), oklch(0.72 0.16 10), oklch(0.75 0.18 55))",
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                              backgroundClip: "text"
                            },
                            children: stat.number
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "font-body text-xs mt-0.5",
                            style: { color: "oklch(0.52 0.010 315)" },
                            children: stat.label
                          }
                        )
                      ]
                    },
                    stat.label
                  ))
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
export {
  ContactSection as default
};
