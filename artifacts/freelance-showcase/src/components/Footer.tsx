import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background py-16 relative border-t-0">
      {/* Animated gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-glow" />
              <div className="w-4 h-4 bg-primary rounded-full relative z-10" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tighter">NEXUS</span>
          </div>

          <nav className="flex gap-8">
            {['Services', 'Projects', 'About', 'Contact'].map(link => (
              <a 
                key={link}
                href={`#${link.toLowerCase()}`} 
                className="text-muted-foreground hover:text-primary text-sm font-medium tracking-widest uppercase transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all hover:-translate-y-2 group"
          >
            <ArrowUp className="group-hover:animate-bounce" />
          </button>
        </div>

        <div className="pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Nexus Engineering. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Engineered with <span className="text-accent">precision</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
