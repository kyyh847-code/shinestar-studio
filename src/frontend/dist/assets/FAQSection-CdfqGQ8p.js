import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, a as Sparkles, f as faqs, A as AnimatePresence } from "./index-BgZc6Es3.js";
import { u as useInView } from "./use-in-view-vDFNd4O5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
const categoryColors = {
  Booking: "oklch(0.62 0.20 340)",
  Services: "oklch(0.65 0.18 20)",
  Products: "oklch(0.70 0.16 50)",
  "Celebrity Work": "oklch(0.68 0.18 340)",
  Academy: "oklch(0.60 0.20 310)"
};
function FAQItem({
  faq,
  index
}) {
  const [open, setOpen] = reactExports.useState(false);
  const ref = reactExports.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const isEven = index % 2 === 0;
  const accentColor = categoryColors[faq.category] ?? "oklch(0.62 0.20 340)";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      ref,
      initial: { opacity: 0, y: 24, scale: 0.98 },
      animate: inView ? { opacity: 1, y: 0, scale: 1 } : {},
      transition: {
        duration: 0.55,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1]
      },
      "data-ocid": `faq-item-${faq.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `
          relative rounded-2xl overflow-hidden transition-all duration-400
          ${open ? "shadow-medium" : "hover:shadow-soft"}
        `,
          style: {
            background: isEven ? "oklch(0.99 0.003 0 / 0.90)" : "oklch(0.98 0.008 330 / 0.85)",
            backdropFilter: "blur(12px) saturate(1.4)",
            WebkitBackdropFilter: "blur(12px) saturate(1.4)",
            border: open ? `1.5px solid ${accentColor}40` : "1.5px solid oklch(0.88 0.018 330 / 0.40)",
            boxShadow: open ? `0 4px 20px ${accentColor}18, 0 2px 8px oklch(0.62 0.20 340 / 0.08)` : void 0
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scaleX: 0 },
                animate: { scaleX: 1 },
                exit: { scaleX: 0 },
                transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                className: "absolute top-0 left-0 right-0 h-[2.5px] origin-left",
                style: {
                  background: `linear-gradient(90deg, ${accentColor}, oklch(0.75 0.14 60), ${accentColor})`
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setOpen((p) => !p),
                "aria-expanded": open,
                className: "w-full flex items-start gap-4 px-6 py-5 text-left group",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "shrink-0 mt-0.5 w-7 h-7 rounded-full flex items-center justify-center text-xs font-body font-semibold",
                      style: {
                        background: `${accentColor}15`,
                        color: accentColor,
                        border: `1px solid ${accentColor}30`
                      },
                      children: String(index + 1).padStart(2, "0")
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 font-body font-semibold text-foreground text-[0.95rem] leading-snug pr-2", children: faq.question }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      animate: { rotate: open ? 180 : 0, scale: open ? 1.1 : 1 },
                      transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] },
                      className: "shrink-0 mt-0.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                      style: {
                        background: open ? `${accentColor}18` : "oklch(0.95 0.010 330 / 0.8)",
                        border: `1.5px solid ${open ? `${accentColor}50` : "oklch(0.85 0.018 330 / 0.5)"}`
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", initial: false, children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          initial: { opacity: 0, rotate: -90, scale: 0.6 },
                          animate: { opacity: 1, rotate: 0, scale: 1 },
                          exit: { opacity: 0, rotate: 90, scale: 0.6 },
                          transition: { duration: 0.2 },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Minus,
                            {
                              className: "w-3.5 h-3.5",
                              style: { color: accentColor }
                            }
                          )
                        },
                        "minus"
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          initial: { opacity: 0, rotate: 90, scale: 0.6 },
                          animate: { opacity: 1, rotate: 0, scale: 1 },
                          exit: { opacity: 0, rotate: -90, scale: 0.6 },
                          transition: { duration: 0.2 },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Plus,
                            {
                              className: "w-3.5 h-3.5",
                              style: { color: accentColor }
                            }
                          )
                        },
                        "plus"
                      ) })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { height: 0, opacity: 0 },
                animate: { height: "auto", opacity: 1 },
                exit: { height: 0, opacity: 0 },
                transition: {
                  height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.25, delay: 0.08 }
                },
                style: { overflow: "hidden" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-6 pt-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px mb-4 rounded-full",
                      style: {
                        background: `linear-gradient(90deg, transparent, ${accentColor}35, transparent)`
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-body font-medium mb-3",
                      style: {
                        background: `${accentColor}12`,
                        color: accentColor,
                        border: `1px solid ${accentColor}25`
                      },
                      children: faq.category
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 font-body text-[0.88rem] leading-relaxed", children: faq.answer })
                ] })
              }
            ) })
          ]
        }
      )
    }
  );
}
function FAQSection() {
  const headingRef = reactExports.useRef(null);
  const headingInView = useInView(headingRef, { once: true });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "faq",
      className: "relative py-28 overflow-hidden",
      style: {
        background: "linear-gradient(180deg, oklch(0.97 0.012 325), oklch(0.98 0.006 310) 50%, oklch(0.96 0.015 330))"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none",
            style: {
              background: "radial-gradient(ellipse at top right, oklch(0.88 0.10 340 / 0.18) 0%, transparent 65%)",
              filter: "blur(40px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none",
            style: {
              background: "radial-gradient(ellipse at bottom left, oklch(0.85 0.12 60 / 0.14) 0%, transparent 65%)",
              filter: "blur(40px)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none opacity-40",
            style: {
              backgroundImage: "radial-gradient(oklch(0.62 0.20 340 / 0.08) 1px, transparent 1px)",
              backgroundSize: "28px 28px"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: headingRef, className: "text-center mb-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.85 },
                animate: headingInView ? { opacity: 1, scale: 1 } : {},
                transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
                className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-6",
                style: {
                  background: "linear-gradient(135deg, oklch(0.62 0.20 340 / 0.10), oklch(0.75 0.14 60 / 0.08))",
                  border: "1px solid oklch(0.72 0.16 340 / 0.30)",
                  backdropFilter: "blur(8px)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xs font-body tracking-[0.18em] uppercase font-semibold", children: "Have Questions?" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h2,
              {
                initial: { opacity: 0, y: 28 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: {
                  duration: 0.65,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1]
                },
                className: "font-display italic text-4xl md:text-5xl lg:text-6xl text-foreground mb-5",
                children: [
                  "Frequently Asked ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient", children: "Questions" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 16 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.55, delay: 0.22 },
                className: "text-foreground/55 font-body text-base max-w-lg mx-auto leading-relaxed",
                children: "Everything you need to know before booking — bridal services, academy courses, celebrity experience & more."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scaleX: 0, opacity: 0 },
                animate: headingInView ? { scaleX: 1, opacity: 1 } : {},
                transition: { duration: 0.7, delay: 0.35 },
                className: "mx-auto mt-8 w-24 h-[2px] rounded-full",
                style: {
                  background: "linear-gradient(90deg, transparent, oklch(0.62 0.20 340), oklch(0.75 0.14 60), transparent)"
                }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-3", children: faqs.slice(0, 4).map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FAQItem, { faq, index: i }, faq.id)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-3 mt-3", children: faqs.slice(4).map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FAQItem, { faq, index: i + 4 }, faq.id)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.55, delay: 0.1 },
              className: "text-center mt-16",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "inline-block rounded-2xl px-10 py-8",
                  style: {
                    background: "oklch(0.99 0.003 0 / 0.88)",
                    backdropFilter: "blur(16px) saturate(1.5)",
                    border: "1px solid oklch(0.88 0.018 330 / 0.40)",
                    boxShadow: "0 4px 24px oklch(0.62 0.20 340 / 0.10), 0 2px 8px oklch(0.40 0.08 330 / 0.06)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-2xl text-foreground mb-2", children: "Still have questions?" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/55 font-body text-sm mb-6", children: "Our team is available Mon–Sun, 9 AM – 8 PM" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          const el = document.querySelector("#contact");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        },
                        className: "px-8 py-3 rounded-full font-body font-semibold text-sm transition-smooth hover:scale-105 active:scale-95",
                        style: {
                          background: "linear-gradient(135deg, oklch(0.62 0.20 340), oklch(0.68 0.18 10))",
                          color: "oklch(0.99 0.003 0)",
                          boxShadow: "0 4px 20px oklch(0.62 0.20 340 / 0.30), 0 2px 8px oklch(0.62 0.20 340 / 0.15)"
                        },
                        "data-ocid": "faq-contact-cta",
                        children: "Contact Us Directly →"
                      }
                    )
                  ]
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
  FAQSection as default
};
