import { ChevronUp, Instagram, Phone } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* WhatsApp floating button — left side */}
      <motion.a
        href="https://wa.me/918076615435?text=Hi%20ShineStar%2C%20I'm%20interested%20in%20booking%20a%20makeup%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-5 bottom-24 z-50 flex flex-col items-center gap-1.5 group"
        aria-label="WhatsApp ShineStar"
        data-ocid="float-whatsapp"
      >
        <div
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-medium group-hover:scale-110 transition-bounce overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.50 0.18 145), oklch(0.42 0.20 145))",
          }}
        >
          {/* Glow ring */}
          <div
            className="absolute inset-0 rounded-full animate-glow-pulse"
            style={{
              boxShadow:
                "0 0 16px oklch(0.50 0.18 145 / 0.40), 0 0 32px oklch(0.50 0.18 145 / 0.20)",
            }}
          />
          {/* Inner gloss */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/20 to-transparent" />
          <Phone className="relative w-6 h-6 text-white" />
        </div>
        <span
          className="text-[9px] font-body font-semibold tracking-wide uppercase text-muted-foreground group-hover:text-primary transition-smooth"
          style={{ textShadow: "0 1px 4px oklch(0.99 0 0 / 0.8)" }}
        >
          WhatsApp
        </span>
      </motion.a>

      {/* Instagram floating button — right side */}
      <motion.a
        href="https://instagram.com/shinestar_richa_priya"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed right-5 bottom-24 z-50 flex flex-col items-center gap-1.5 group"
        aria-label="Instagram @shinestar_richa_priya"
        data-ocid="float-instagram"
      >
        <div
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-medium group-hover:scale-110 transition-bounce overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.22 330), oklch(0.62 0.24 5), oklch(0.78 0.20 50))",
          }}
        >
          {/* Glow ring */}
          <div
            className="absolute inset-0 rounded-full animate-glow-pulse"
            style={{
              boxShadow:
                "0 0 16px oklch(0.62 0.20 340 / 0.45), 0 0 32px oklch(0.62 0.20 340 / 0.22)",
            }}
          />
          {/* Inner gloss */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/20 to-transparent" />
          <Instagram className="relative w-6 h-6 text-white" />
        </div>
        <span
          className="text-[9px] font-body font-semibold tracking-wide uppercase text-muted-foreground group-hover:text-primary transition-smooth"
          style={{ textShadow: "0 1px 4px oklch(0.99 0 0 / 0.8)" }}
        >
          Instagram
        </span>
      </motion.a>

      {/* Scroll to top — appears after scrolling */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3 }}
            onClick={scrollTop}
            className="fixed right-5 bottom-8 z-50 w-10 h-10 rounded-full flex items-center justify-center text-primary hover:shadow-glow transition-smooth shadow-soft"
            style={{
              background: "oklch(0.99 0.003 0 / 0.90)",
              border: "1px solid oklch(0.62 0.20 340 / 0.30)",
              backdropFilter: "blur(12px)",
            }}
            aria-label="Scroll to top"
            data-ocid="float-scroll-top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
