import { Suspense, lazy } from "react";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

const HeroSection = lazy(() => import("./pages/HeroSection"));
const ServicesSection = lazy(() => import("./pages/ServicesSection"));
const CelebritySection = lazy(() => import("./pages/CelebritySection"));
const ReviewsSection = lazy(() => import("./pages/ReviewsSection"));
const WhyChooseUsSection = lazy(() => import("./pages/WhyChooseUsSection"));
const FAQSection = lazy(() => import("./pages/FAQSection"));
const ContactSection = lazy(() => import("./pages/ContactSection"));

function SectionLoader() {
  return (
    <div className="h-48 flex items-center justify-center bg-transparent">
      <div className="relative">
        <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
        <div className="absolute inset-0 rounded-full blur-md bg-primary/10 animate-glow-pulse" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div
      className="min-h-screen text-foreground overflow-x-hidden"
      style={{
        background: "oklch(0.98 0.006 320)",
        backgroundAttachment: "fixed",
      }}
    >
      {/* ── Rich blurry pink texture layer — watercolor wash effect ── */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      >
        {/* Base soft gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(150deg, oklch(0.97 0.010 320) 0%, oklch(0.95 0.016 330) 35%, oklch(0.97 0.010 345) 65%, oklch(0.96 0.012 50) 100%)",
          }}
        />
        {/* Deep rose blob — top-left large */}
        <div
          className="absolute"
          style={{
            top: "-15%",
            left: "-10%",
            width: "900px",
            height: "900px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.75 0.22 340 / 0.10) 0%, oklch(0.80 0.18 330 / 0.06) 40%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        {/* Soft pink blob — top-right */}
        <div
          className="absolute"
          style={{
            top: "5%",
            right: "-8%",
            width: "750px",
            height: "750px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.90 0.12 330 / 0.09) 0%, oklch(0.92 0.08 340 / 0.05) 45%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
        {/* Champagne gold blob — center */}
        <div
          className="absolute"
          style={{
            top: "30%",
            left: "25%",
            width: "800px",
            height: "700px",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, oklch(0.88 0.10 50 / 0.08) 0%, oklch(0.90 0.08 55 / 0.05) 40%, transparent 70%)",
            filter: "blur(90px)",
          }}
        />
        {/* Blush blob — lower left */}
        <div
          className="absolute"
          style={{
            bottom: "10%",
            left: "-5%",
            width: "700px",
            height: "700px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.92 0.08 355 / 0.10) 0%, oklch(0.90 0.10 340 / 0.06) 45%, transparent 70%)",
            filter: "blur(75px)",
          }}
        />
        {/* Deep rose blob — bottom-right */}
        <div
          className="absolute"
          style={{
            bottom: "-5%",
            right: "-5%",
            width: "800px",
            height: "800px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.75 0.22 340 / 0.08) 0%, oklch(0.82 0.16 330 / 0.05) 40%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />
        {/* Mid-page soft pink accent */}
        <div
          className="absolute"
          style={{
            top: "55%",
            right: "15%",
            width: "600px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, oklch(0.90 0.12 330 / 0.07) 0%, transparent 65%)",
            filter: "blur(65px)",
          }}
        />
        {/* SVG grain texture overlay — 3% opacity luxury feel */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
            opacity: 0.035,
            mixBlendMode: "multiply",
          }}
        />
        {/* Diagonal rose-gold woven lines — luxury fabric texture */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, oklch(0.72 0.16 340 / 0.06) 0px, oklch(0.72 0.16 340 / 0.06) 1px, transparent 1px, transparent 18px)",
            opacity: 0.5,
          }}
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Suspense fallback={<SectionLoader />}>
            <HeroSection />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <ServicesSection />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <CelebritySection />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <ReviewsSection />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <WhyChooseUsSection />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <FAQSection />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <ContactSection />
          </Suspense>
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </div>
  );
}
