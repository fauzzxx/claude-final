import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
  onClick?: () => void;
  href?: string;
}

const GlassCard = ({ icon, title, description, delay = 0, onClick, href }: GlassCardProps) => {
  const handleClick = () => {
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
    onClick?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      onClick={handleClick}
      className={`
        glass-card glow-border p-6 group
        transition-all duration-500
        hover:glow-border-hover
        ${href || onClick ? "cursor-pointer" : ""}
      `}
    >
      <motion.div
        className="animate-float"
        style={{ animationDelay: `${delay * 1000}ms` }}
      >
        <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4
          group-hover:btn-glow transition-shadow duration-500">
          {icon}
        </div>
        <h3 className="text-lg font-display font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </motion.div>
    </motion.div>
  );
};

export default GlassCard;
