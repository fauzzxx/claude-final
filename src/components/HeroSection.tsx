import { motion } from "framer-motion";
import GlowButton from "./GlowButton";
import FloatingOrbs from "./FloatingOrbs";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToFeatures = () => {
    const section = document.getElementById("features");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div
          className="absolute inset-0 animate-gradient-shift opacity-40"
          style={{
            background: "linear-gradient(135deg, hsl(320 80% 58% / 0.2), hsl(270 50% 6% / 0.1), hsl(280 70% 50% / 0.2), hsl(270 50% 6% / 0.1))",
            backgroundSize: "200% 200%",
          }}
        />
      </div>

      <FloatingOrbs />

      <div className="relative z-10 container mx-auto px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-glow-pink/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full gradient-primary animate-pulse" />
            <span className="text-sm text-muted-foreground font-medium">Powered by Advanced AI</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-6 max-w-5xl mx-auto">
            <span className="text-foreground">Automate Tasks.</span>
            <br />
            <span className="text-gradient glow-text">Text to 3D Image</span>
            <br />
            <span className="text-foreground">Generation.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Turn ideas into intelligent automation. Generate 3D from text, convert images to 3D,
            and let AI agents automate emails and LinkedIn posts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <GlowButton variant="primary" onClick={scrollToFeatures}>
              Get Started
            </GlowButton>
            <GlowButton variant="secondary">Explore Demo</GlowButton>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full gradient-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
