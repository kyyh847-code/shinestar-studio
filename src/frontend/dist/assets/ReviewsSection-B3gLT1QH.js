import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, S as Star, A as AnimatePresence, d as reviews } from "./index-BgZc6Es3.js";
import { u as useInView } from "./use-in-view-vDFNd4O5.js";
import { Q as Quote } from "./quote-CPT9pCHP.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const PETALS = [
  { id: 1, x: 8, delay: 0, dur: 7 },
  { id: 2, x: 20, delay: 1.2, dur: 8.5 },
  { id: 3, x: 35, delay: 0.4, dur: 6.8 },
  { id: 4, x: 52, delay: 2.1, dur: 9 },
  { id: 5, x: 65, delay: 0.8, dur: 7.5 },
  { id: 6, x: 78, delay: 1.6, dur: 8 },
  { id: 7, x: 88, delay: 0.3, dur: 6.5 },
  { id: 8, x: 45, delay: 1.9, dur: 9.2 },
  { id: 9, x: 14, delay: 2.8, dur: 7.8 },
  { id: 10, x: 93, delay: 1.1, dur: 8.3 }
];
const AVATAR_COLORS = [
  "from-pink-200 to-rose-300",
  "from-rose-200 to-pink-300",
  "from-fuchsia-100 to-pink-200",
  "from-pink-100 to-rose-200",
  "from-rose-100 to-fuchsia-200",
  "from-pink-200 to-fuchsia-300",
  "from-rose-200 to-rose-300",
  "from-fuchsia-200 to-pink-300"
];
function StarRating({ count = 5 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: Array.from({ length: count }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { scale: 0, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { delay: n * 0.06, type: "spring", stiffness: 300 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          className: "w-4 h-4 fill-current",
          style: { color: "oklch(0.70 0.18 320)" }
        }
      )
    },
    `star-${n}`
  )) });
}
function ReviewCard({
  review,
  index
}) {
  const colorClass = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 40, scale: 0.96 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: -30, scale: 0.96 },
      transition: {
        duration: 0.45,
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1]
      },
      whileHover: { y: -6, transition: { duration: 0.25 } },
      className: "relative flex flex-col rounded-2xl p-6 h-full group",
      style: {
        background: "rgba(255,255,255,0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid oklch(0.85 0.06 320 / 0.35)",
        boxShadow: "0 4px 24px oklch(0.70 0.18 320 / 0.08), 0 1px 4px oklch(0.70 0.18 320 / 0.06)"
      },
      "data-ocid": `review-card-${review.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
            style: {
              background: "radial-gradient(ellipse at 50% 0%, oklch(0.70 0.18 320 / 0.07), transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-5 right-5 opacity-15", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Quote,
          {
            className: "w-10 h-10",
            style: { color: "oklch(0.70 0.18 320)" }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { count: review.rating }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-sm leading-relaxed flex-1 mb-5 italic",
            style: { color: "oklch(0.28 0.015 310)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-2xl leading-none mr-1 not-italic font-display",
                  style: { color: "oklch(0.70 0.18 320)" },
                  children: '"'
                }
              ),
              review.text,
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-2xl leading-none ml-1 not-italic font-display",
                  style: { color: "oklch(0.70 0.18 320)" },
                  children: '"'
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "inline-block px-3 py-1 rounded-full text-xs font-body font-medium tracking-wide",
            style: {
              background: "oklch(0.70 0.18 320 / 0.10)",
              color: "oklch(0.52 0.18 320)",
              border: "1px solid oklch(0.70 0.18 320 / 0.22)"
            },
            children: review.service
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-px w-full mb-4",
            style: {
              background: "linear-gradient(to right, transparent, oklch(0.70 0.18 320 / 0.20), transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-10 h-10 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center flex-shrink-0 text-xs font-body font-bold`,
              style: { color: "oklch(0.40 0.12 320)" },
              children: review.avatar
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-body font-semibold text-sm truncate",
                style: { color: "oklch(0.52 0.18 320)" },
                children: review.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs font-body truncate",
                style: { color: "oklch(0.55 0.015 310)" },
                children: [
                  review.location,
                  " · ",
                  review.date
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-6 h-6 rounded-full flex items-center justify-center",
              style: { background: "oklch(0.70 0.18 320 / 0.12)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  className: "w-3 h-3",
                  viewBox: "0 0 12 12",
                  fill: "none",
                  "aria-labelledby": "verified-icon-title",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("title", { id: "verified-icon-title", children: "Verified" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M2 6l3 3 5-5",
                        stroke: "oklch(0.52 0.18 320)",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    )
                  ]
                }
              )
            }
          ) })
        ] })
      ]
    },
    review.id
  );
}
function ReviewsSection() {
  const [current, setCurrent] = reactExports.useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = reactExports.useState(true);
  const sectionRef = reactExports.useRef(null);
  const headingRef = reactExports.useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });
  const statsRef = reactExports.useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-60px" });
  const total = reviews.length;
  const perPage = 3;
  const pages = Math.ceil(total / perPage);
  const prev = reactExports.useCallback(
    () => setCurrent((c) => c === 0 ? pages - 1 : c - 1),
    [pages]
  );
  const next = reactExports.useCallback(
    () => setCurrent((c) => c === pages - 1 ? 0 : c + 1),
    [pages]
  );
  reactExports.useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5e3);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);
  const visibleReviews = reviews.slice(
    current * perPage,
    current * perPage + perPage
  );
  const stats = [
    { value: "500+", label: "Happy Brides" },
    { value: "5.0★", label: "Average Rating" },
    { value: "10+", label: "Years of Excellence" },
    { value: "50+", label: "Celebrity Clients" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "reviews",
      ref: sectionRef,
      className: "relative py-24 overflow-hidden",
      style: {
        background: "linear-gradient(160deg, oklch(0.98 0.012 330) 0%, oklch(0.99 0.005 0) 40%, oklch(0.98 0.010 320) 75%, oklch(0.97 0.015 310) 100%)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-1/4 w-[600px] h-[400px] pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.70 0.18 320 / 0.08) 0%, transparent 70%)",
              filter: "blur(40px)",
              transform: "translateY(-30%)"
            },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 right-1/4 w-[500px] h-[350px] pointer-events-none",
            style: {
              background: "radial-gradient(circle, oklch(0.78 0.16 85 / 0.06) 0%, transparent 70%)",
              filter: "blur(40px)",
              transform: "translateY(20%)"
            },
            "aria-hidden": "true"
          }
        ),
        PETALS.map((petal) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute pointer-events-none select-none",
            style: { left: `${petal.x}%`, top: "-20px" },
            animate: {
              y: ["0px", "110vh"],
              rotate: [0, 360],
              x: ["0px", `${petal.id % 2 === 0 ? 40 : -40}px`],
              opacity: [0, 0.7, 0.7, 0]
            },
            transition: {
              duration: petal.dur,
              delay: petal.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear"
            },
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "svg",
              {
                width: "14",
                height: "16",
                viewBox: "0 0 14 16",
                fill: "none",
                "aria-hidden": "true",
                role: "presentation",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "petal" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "ellipse",
                    {
                      cx: "7",
                      cy: "8",
                      rx: "4",
                      ry: "6",
                      fill: "oklch(0.70 0.18 320 / 0.35)",
                      transform: "rotate(20 7 8)"
                    }
                  )
                ]
              }
            )
          },
          petal.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: headingRef, className: "text-center mb-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: headingInView ? { opacity: 1, y: 0 } : {},
                transition: { duration: 0.55 },
                className: "inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6",
                style: {
                  background: "oklch(0.70 0.18 320 / 0.10)",
                  border: "1px solid oklch(0.70 0.18 320 / 0.25)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: "w-3.5 h-3.5 fill-current",
                      style: { color: "oklch(0.70 0.18 320)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs font-body font-semibold tracking-widest uppercase",
                      style: { color: "oklch(0.52 0.18 320)" },
                      children: "Bride Stories"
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
                transition: { duration: 0.65, delay: 0.1 },
                className: "font-display italic text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight",
                style: { color: "oklch(0.20 0.015 310)" },
                children: [
                  "What Our",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        background: "linear-gradient(135deg, oklch(0.65 0.20 320), oklch(0.72 0.18 330))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text"
                      },
                      children: "Brides Say"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: headingInView ? { opacity: 1 } : {},
                transition: { duration: 0.6, delay: 0.3 },
                className: "font-body max-w-xl mx-auto text-base",
                style: { color: "oklch(0.50 0.010 310)" },
                children: "Real stories from our beloved brides — their radiance is our greatest achievement."
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              ref: statsRef,
              initial: { opacity: 0, y: 24 },
              animate: statsInView ? { opacity: 1, y: 0 } : {},
              transition: { duration: 0.6, delay: 0.15 },
              className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-14",
              children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, scale: 0.9 },
                  animate: statsInView ? { opacity: 1, scale: 1 } : {},
                  transition: { duration: 0.5, delay: 0.2 + i * 0.08 },
                  className: "text-center rounded-2xl py-5 px-4",
                  style: {
                    background: "rgba(255,255,255,0.75)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid oklch(0.70 0.18 320 / 0.20)",
                    boxShadow: "0 2px 16px oklch(0.70 0.18 320 / 0.07)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-display text-3xl font-bold mb-1",
                        style: {
                          background: "linear-gradient(135deg, oklch(0.65 0.20 320), oklch(0.72 0.18 340))",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: stat.value
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-body text-xs tracking-wide",
                        style: { color: "oklch(0.50 0.010 310)" },
                        children: stat.label
                      }
                    )
                  ]
                },
                stat.label
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative",
              onMouseEnter: () => setIsAutoPlaying(false),
              onMouseLeave: () => setIsAutoPlaying(true),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
                    children: visibleReviews.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ReviewCard,
                      {
                        review,
                        index: i
                      },
                      `${review.id}-${current}`
                    ))
                  },
                  `page-${current}`
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-5 mt-10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: prev,
                      className: "w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95",
                      style: {
                        background: "rgba(255,255,255,0.90)",
                        border: "1px solid oklch(0.70 0.18 320 / 0.30)",
                        boxShadow: "0 2px 12px oklch(0.70 0.18 320 / 0.12)",
                        color: "oklch(0.60 0.18 320)"
                      },
                      "aria-label": "Previous reviews",
                      "data-ocid": "reviews-prev",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 items-center", children: Array.from({ length: pages }, (_, i) => i).map((pageIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setCurrent(pageIdx),
                      "aria-label": `Go to page ${pageIdx + 1}`,
                      "data-ocid": `reviews-dot-${pageIdx}`,
                      className: "rounded-full transition-all duration-300",
                      style: {
                        width: pageIdx === current ? "24px" : "8px",
                        height: "8px",
                        background: pageIdx === current ? "oklch(0.65 0.20 320)" : "oklch(0.70 0.18 320 / 0.25)"
                      }
                    },
                    `dot-page-${pageIdx}`
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: next,
                      className: "w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95",
                      style: {
                        background: "rgba(255,255,255,0.90)",
                        border: "1px solid oklch(0.70 0.18 320 / 0.30)",
                        boxShadow: "0 2px 12px oklch(0.70 0.18 320 / 0.12)",
                        color: "oklch(0.60 0.18 320)"
                      },
                      "aria-label": "Next reviews",
                      "data-ocid": "reviews-next",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              className: "mt-16 text-center rounded-3xl py-10 px-8 relative overflow-hidden",
              style: {
                background: "linear-gradient(135deg, oklch(0.70 0.18 320 / 0.10), oklch(0.78 0.16 85 / 0.06))",
                border: "1px solid oklch(0.70 0.18 320 / 0.20)",
                boxShadow: "0 4px 32px oklch(0.70 0.18 320 / 0.08)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute inset-0 rounded-3xl pointer-events-none",
                    style: {
                      background: "radial-gradient(ellipse at 50% 0%, oklch(0.70 0.18 320 / 0.12) 0%, transparent 60%)"
                    },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-display italic text-2xl md:text-3xl mb-3 relative z-10",
                    style: { color: "oklch(0.20 0.015 310)" },
                    children: [
                      "Join Our",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            background: "linear-gradient(135deg, oklch(0.65 0.20 320), oklch(0.72 0.18 330))",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text"
                          },
                          children: "500+ Happy Brides"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-body text-sm mb-6 relative z-10",
                    style: { color: "oklch(0.50 0.010 310)" },
                    children: "Book your bridal consultation today and experience the ShineStar difference."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "tel:08076615435",
                    className: "inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 relative z-10",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.70 0.18 320), oklch(0.65 0.20 330))",
                      color: "oklch(0.98 0.006 320)",
                      boxShadow: "0 4px 20px oklch(0.70 0.18 320 / 0.30), 0 0 0 1px oklch(0.70 0.18 320 / 0.15) inset"
                    },
                    "data-ocid": "reviews-cta-call",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "✨" }),
                      "Book Your Bridal Consultation"
                    ]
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
  ReviewsSection as default
};
