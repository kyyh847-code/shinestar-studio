import { Menu, Star, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Celebrities", href: "#celebrities" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-nav shadow-subtle" : "bg-transparent"
      }`}
      data-ocid="navbar"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("#home")}
          className="flex items-center gap-2.5 group"
          aria-label="ShineStar Home"
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-primary/15 blur-md group-hover:bg-primary/25 transition-smooth" />
            <Star className="relative w-5 h-5 text-primary fill-primary" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display italic text-2xl text-gradient leading-none tracking-wide">
              ShineStar
            </span>
            <span className="text-[9px] font-body text-muted-foreground/80 tracking-[0.2em] uppercase leading-none mt-0.5">
              Studio & Academy
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-sm font-body font-medium text-foreground/65 hover:text-primary transition-smooth relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-400" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="px-6 py-2.5 rounded-full border border-primary/40 text-primary text-sm font-body font-semibold hover:bg-primary/10 hover:border-primary/60 hover:shadow-glow transition-smooth shadow-soft"
            style={{ background: "oklch(0.99 0.003 0 / 0.7)" }}
            data-ocid="navbar-book-btn"
          >
            ✦ Book Now
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden text-foreground/70 hover:text-primary transition-smooth p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          data-ocid="navbar-mobile-menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Animated glow line at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.62 0.20 340 / 0.50), oklch(0.75 0.14 60 / 0.40), transparent)",
        }}
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="md:hidden glass-strong border-b border-primary/20"
          >
            <nav className="container mx-auto px-6 py-6 flex flex-col gap-3">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-foreground/75 hover:text-primary transition-smooth py-2.5 border-b border-border/40 last:border-0 font-body font-medium"
                >
                  {link.label}
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="mt-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/40 text-primary font-semibold hover:bg-primary/20 transition-smooth text-sm"
              >
                ✦ Book Appointment
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
