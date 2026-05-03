import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function Counter({ from, to, duration = 2 }: { from: number, to: number, duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let start: number | null = null;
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

const skillChips = [
  { label: "React",      style: { top: "4%",   left: "8px"  } },
  { label: "TypeScript", style: { top: "22%",  right: "8px" } },
  { label: "Node.js",    style: { bottom: "28%", left: "8px" } },
  { label: "UI/UX",     style: { bottom: "6%", right: "8px" } },
  { label: "WebGL",     style: { top: "-18px", left: "50%", transform: "translateX(-50%)" } },
];

export function About() {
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
            {/* Skill chips — positioned relative to this wrapper, with enough padding so they're visible */}
            <div className="relative max-w-[450px] mx-auto lg:mx-0 pt-8 pb-8">
              {/* Floating skill chips */}
              {skillChips.map((chip, i) => (
                <motion.div
                  key={chip.label}
                  className="absolute z-20 bg-background/90 backdrop-blur-md border border-primary/30 text-foreground px-4 py-2 rounded-full text-sm font-semibold shadow-[0_0_16px_rgba(139,92,246,0.25)] whitespace-nowrap"
                  style={chip.style}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                >
                  <span className="text-primary mr-1.5">◆</span>{chip.label}
                </motion.div>
              ))}

              {/* Avatar with rotating gradient border */}
              <div className="aspect-square rounded-[40px] overflow-hidden relative p-3">
                <div
                  className="absolute inset-0 rounded-[40px]"
                  style={{
                    background: "conic-gradient(from 0deg, #8B5CF6, #F59E0B, #EC4899, #8B5CF6)",
                    animation: "spin 10s linear infinite",
                  }}
                />
                <div className="absolute inset-1 bg-background rounded-[36px]" />
                <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-background">
                  <img
                    src="/avatar.png"
                    alt="Professional Avatar"
                    className="w-full h-full object-cover grayscale mix-blend-luminosity opacity-80 hover:grayscale-0 hover:mix-blend-normal hover:opacity-100 transition-all duration-700"
                  />
                </div>
              </div>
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
              {/* Mobile: horizontal scroll */}
              <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-8 pt-10 border-t border-white/5 pb-8 hide-scrollbar">
                {[
                  { value: 5, label: "Years Exp" },
                  { value: 50, label: "Projects" },
                  { value: 30, label: "Clients" },
                ].map((stat, i) => (
                  <div key={i} className="snap-start shrink-0 min-w-[150px]">
                    <div className="text-5xl font-bold text-foreground mb-2"><Counter from={0} to={stat.value} duration={1.5} />+</div>
                    <div className="text-sm text-primary uppercase tracking-widest font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Desktop: 3-column grid with animated divider */}
              <div className="hidden md:grid grid-cols-3 gap-8 pt-10 border-t border-white/5 relative">
                <motion.div
                  className="absolute top-[10px] left-0 right-0 h-px bg-gradient-to-r from-primary to-accent origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                />
                {[
                  { value: 5, label: "Years Exp", duration: 1.5 },
                  { value: 50, label: "Projects", duration: 2 },
                  { value: 30, label: "Clients", duration: 2 },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-6xl font-bold text-foreground mb-2 pt-4">
                      <Counter from={0} to={stat.value} duration={stat.duration} />+
                    </div>
                    <div className="text-sm text-primary uppercase tracking-widest font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
