import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-32 bg-card relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-square rounded-[40px] overflow-hidden relative max-w-md mx-auto lg:mx-0 border border-white/10 p-2 bg-background/50 backdrop-blur">
              <div className="w-full h-full rounded-[32px] overflow-hidden">
                <img 
                  src="/avatar.png" 
                  alt="Professional Avatar" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">The Engineer</h2>
              <div className="w-20 h-1 bg-primary" />
            </div>
            
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              I am a multidisciplinary engineer and designer specializing in high-performance digital products. My approach merges rigorous software architecture with aerospace-inspired aesthetics to create applications that don't just function—they perform.
            </p>
            
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5">
              <div>
                <div className="text-4xl font-display font-bold text-foreground mb-1">5+</div>
                <div className="text-sm text-primary uppercase tracking-wider font-semibold">Years Exp</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-foreground mb-1">50+</div>
                <div className="text-sm text-primary uppercase tracking-wider font-semibold">Projects</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-foreground mb-1">30+</div>
                <div className="text-sm text-primary uppercase tracking-wider font-semibold">Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
