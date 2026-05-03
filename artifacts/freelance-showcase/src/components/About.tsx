import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function Counter({ from, to, duration = 2 }: { from: number, to: number, duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let start = null;
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}

export function About() {
  const skillChips = [
    { label: "React", top: "10%", left: "-5%" },
    { label: "TypeScript", top: "20%", right: "-10%" },
    { label: "Node.js", bottom: "25%", left: "-15%" },
    { label: "UI/UX", bottom: "10%", right: "-5%" },
    { label: "WebGL", top: "-5%", left: "40%" },
  ];

  return (
    <section id="about" className="py-32 bg-card relative overflow-hidden">
      {/* Large ambient glows */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-accent/15 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[40px] overflow-hidden relative max-w-[450px] mx-auto lg:mx-0 p-3">
              {/* Rotating conic gradient border */}
              <div className="absolute inset-0 rounded-[40px] animate-[spin-slow_10s_linear_infinite]" style={{
                background: 'conic-gradient(from 0deg, #8B5CF6, #F59E0B, #EC4899, #8B5CF6)'
              }} />
              
              <div className="absolute inset-1 bg-background rounded-[36px]" />
              
              <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-background">
                <img 
                  src="/avatar.png" 
                  alt="Professional Avatar" 
                  className="w-full h-full object-cover grayscale mix-blend-luminosity opacity-80 hover:grayscale-0 hover:mix-blend-normal hover:opacity-100 transition-all duration-700"
                />
              </div>
            </div>

            {/* Floating Skill Chips (Desktop) */}
            <div className="hidden md:block absolute inset-0 pointer-events-none">
              {skillChips.map((chip, i) => (
                <motion.div
                  key={chip.label}
                  className="absolute bg-background/80 backdrop-blur-md border border-white/10 text-foreground px-4 py-2 rounded-full text-sm font-medium shadow-xl whitespace-nowrap"
                  style={{ top: chip.top, bottom: chip.bottom, left: chip.left, right: chip.right }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                >
                  {chip.label}
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 section-heading-accent">The Engineer</h2>
            </div>
            
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed">
              I am a multidisciplinary engineer and designer specializing in high-performance digital products. My approach merges rigorous software architecture with aerospace-inspired aesthetics to create applications that don't just function—<span className="text-primary font-medium">they perform.</span>
            </p>
            
            <div className="relative">
              <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-8 pt-10 border-t border-white/5 pb-8 hide-scrollbar">
                {[
                  { value: 5, label: "Years Exp" },
                  { value: 50, label: "Projects" },
                  { value: 30, label: "Clients" }
                ].map((stat, i) => (
                  <div key={i} className="snap-start shrink-0 min-w-[150px]">
                    <div className="text-5xl font-display font-bold text-foreground mb-2"><Counter from={0} to={stat.value} duration={1.5} />+</div>
                    <div className="text-sm text-primary uppercase tracking-widest font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="hidden md:grid grid-cols-3 gap-8 pt-10 border-t border-white/5 relative">
                <motion.div 
                  className="absolute top-[10px] left-0 right-0 h-px bg-gradient-to-r from-primary to-accent origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                />
                <div>
                  <div className="text-6xl font-display font-bold text-foreground mb-2 pt-4"><Counter from={0} to={5} duration={1.5} />+</div>
                  <div className="text-sm text-primary uppercase tracking-widest font-bold">Years Exp</div>
                </div>
                <div>
                  <div className="text-6xl font-display font-bold text-foreground mb-2 pt-4"><Counter from={0} to={50} duration={2} />+</div>
                  <div className="text-sm text-primary uppercase tracking-widest font-bold">Projects</div>
                </div>
                <div>
                  <div className="text-6xl font-display font-bold text-foreground mb-2 pt-4"><Counter from={0} to={30} duration={2} />+</div>
                  <div className="text-sm text-primary uppercase tracking-widest font-bold">Clients</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
