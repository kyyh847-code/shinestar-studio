import { Clock, Instagram, MapPin, Phone, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";
import { contactInfo } from "../data/content";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Celebrity Work", href: "#celebrities" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const scrollTo = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative pt-20 pb-8 overflow-hidden border-t border-primary/20"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.95 0.016 328), oklch(0.93 0.022 330))",
      }}
    >
      {/* Decorative blobs */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.62 0.20 340 / 0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[400px] h-[200px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.75 0.14 60 / 0.06) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <div className="container mx-auto px-6 relative">
        {/* Top ornament */}
        <div className="flex items-center justify-center mb-14">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/30" />
          <div className="mx-4 flex items-center gap-2 px-5 py-2 rounded-full glass-card shadow-soft">
            <Star className="w-3.5 h-3.5 text-primary fill-primary" />
            <span className="font-display italic text-sm text-gradient">
              ShineStar
            </span>
            <Star className="w-3.5 h-3.5 text-primary fill-primary" />
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2.5 mb-5">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-primary/15 blur-md" />
                <Star className="relative w-5 h-5 text-primary fill-primary" />
              </div>
              <div>
                <span className="font-display italic text-2xl text-gradient leading-none">
                  ShineStar
                </span>
                <div className="text-[9px] font-body text-muted-foreground tracking-[0.18em] uppercase mt-0.5">
                  Studio & Academy
                </div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5 font-body">
              {contactInfo.tagline}
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-subtle text-muted-foreground/70 text-xs font-body mb-5">
              <Sparkles className="w-3 h-3 text-primary" />
              Makeup Studio & Academy by Richa & Priya
            </div>
            <div className="mt-2">
              <a
                href="https://instagram.com/shinestar_richa_priya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-primary/25 text-primary hover:border-primary/50 hover:shadow-glow transition-smooth text-sm font-body font-medium"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
                <span>{contactInfo.instagram}</span>
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <h3 className="text-foreground/80 font-body font-semibold text-xs uppercase tracking-[0.18em] mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-muted-foreground hover:text-primary transition-smooth text-sm font-body flex items-center gap-2.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary group-hover:shadow-glow transition-smooth" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.24 }}
          >
            <h3 className="text-foreground/80 font-body font-semibold text-xs uppercase tracking-[0.18em] mb-6">
              Visit Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3.5">
                <div className="mt-0.5 w-7 h-7 rounded-full glass-subtle flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-muted-foreground text-sm font-body leading-relaxed">
                  {contactInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-3.5">
                <div className="w-7 h-7 rounded-full glass-subtle flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                </div>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-muted-foreground hover:text-primary text-sm font-body transition-smooth"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3.5">
                <div className="w-7 h-7 rounded-full glass-subtle flex items-center justify-center shrink-0">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-muted-foreground text-sm font-body">
                  {contactInfo.hours}
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider with rose-gold shimmer */}
        <div
          className="relative h-px mb-8"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.62 0.20 340 / 0.40), oklch(0.75 0.14 60 / 0.35), oklch(0.62 0.20 340 / 0.40), transparent)",
          }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-body">
          <p>
            © {year} ShineStar Makeup Studio & Academy. All rights reserved.
          </p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/70 hover:text-primary transition-smooth font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
