import { motion } from "framer-motion";
import {
  Zap,
  Box,
  Image,
  Mail,
  Linkedin,
  Hexagon,
  Inbox,
} from "lucide-react";
import GlassCard from "./GlassCard";

const CLAUDE_URL = "https://claude.ai";

const features = [
  {
    icon: <Zap className="w-6 h-6 text-primary-foreground" />,
    title: "Automate Tasks",
    description: "Let AI handle repetitive tasks so you can focus on what matters most.",
    href: CLAUDE_URL,
  },
  {
    icon: <Box className="w-6 h-6 text-primary-foreground" />,
    title: "Text to 3D",
    description: "Generate stunning 3D models from simple text descriptions in seconds.",
    href: CLAUDE_URL,
  },
  {
    icon: <Image className="w-6 h-6 text-primary-foreground" />,
    title: "Image to 3D",
    description: "Transform 2D images into detailed 3D renders with one click.",
    href: CLAUDE_URL,
  },
  {
    icon: <Linkedin className="w-6 h-6 text-primary-foreground" />,
    title: "Automate LinkedIn Posts",
    description: "Schedule and publish engaging LinkedIn content automatically.",
    href: CLAUDE_URL,
  },
  {
    icon: <Hexagon className="w-6 h-6 text-primary-foreground" />,
    title: "Blender Integration",
    description: "Seamlessly connect with Blender for professional 3D workflows.",
    href: CLAUDE_URL,
  },
  {
    icon: <Inbox className="w-6 h-6 text-primary-foreground" />,
    title: "Gmail Integration",
    description: "Connect your Gmail for AI-powered email automation at scale.",
    href: CLAUDE_URL,
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-glow-purple/5 blur-3xl" />

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-gradient">Powerful Features</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Everything you need to supercharge your workflow with AI-driven automation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <GlassCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={i * 0.1}
              href={feature.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
