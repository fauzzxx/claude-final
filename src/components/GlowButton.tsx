import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  className?: string;
}

const GlowButton = ({ children, variant = "primary", onClick, className = "" }: GlowButtonProps) => {
  const isPrimary = variant === "primary";

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className={`
        relative px-8 py-4 rounded-xl font-display font-semibold text-base tracking-wide
        transition-all duration-300 cursor-pointer overflow-hidden
        ${isPrimary
          ? "gradient-primary text-primary-foreground btn-glow hover:btn-glow-hover"
          : "glass border border-glow-purple/30 text-foreground hover:border-glow-pink/50 hover:glow-border-hover"
        }
        ${className}
      `}
    >
      {isPrimary && (
        <motion.div
          className="absolute inset-0 gradient-primary opacity-0"
          whileHover={{ opacity: 0.3 }}
          style={{
            background: "linear-gradient(135deg, hsl(var(--accent)), hsl(var(--primary)))",
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default GlowButton;
