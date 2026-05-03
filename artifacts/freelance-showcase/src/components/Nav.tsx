import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = ["Services", "Process", "Projects", "Tech", "Testimonials", "Insights", "About"];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-background/70 backdrop-blur-xl border-b border-primary/20 py-3 shadow-[0_4px_30px_rgba(139,92,246,0.1)]" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="text-2xl font-display font-bold tracking-tighter text-foreground flex items-center gap-3 group relative z-50">
          <motion.div 
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary via-[#EC4899] to-accent flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.4)]"
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="w-4 h-4 bg-background rounded-full" />
          </motion.div>
          NEXUS
        </a>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-widest uppercase group py-2"
            >
              {item}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-primary transition-all duration-300 ease-out group-hover:w-full" />
            </a>
          ))}
        </nav>
        
        <div className="hidden md:block">
          <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] transition-all" asChild>
            <a href="#contact">Hire Me</a>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden relative z-50 p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-background/95 backdrop-blur-3xl z-40 flex flex-col items-center justify-center gap-8"
            >
              <nav className="flex flex-col items-center gap-8">
                {navLinks.map((item, i) => (
                  <motion.a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="text-3xl font-display font-bold text-foreground hover:text-primary transition-colors uppercase tracking-widest"
                  >
                    {item}
                  </motion.a>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + navLinks.length * 0.1 }}
                  className="mt-8"
                >
                  <Button size="lg" className="rounded-full px-12 py-6 text-lg bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(139,92,246,0.5)]" onClick={() => setMobileMenuOpen(false)} asChild>
                    <a href="#contact">Hire Me</a>
                  </Button>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
