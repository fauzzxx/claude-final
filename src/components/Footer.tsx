import { Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative border-t border-border/20 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-display font-bold text-foreground">AutomateAI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 AutomateAI. Built for the future.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
