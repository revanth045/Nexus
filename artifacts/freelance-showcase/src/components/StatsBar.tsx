import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({ target, duration = 2 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let start: number | null = null;
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / (duration * 1000), 1);
        // easeOutQuart
        const ease = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(ease * target));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, target, duration]);

  return <span ref={ref}>{count}</span>;
}

export function StatsBar() {
  const stats = [
    { value: 150, suffix: "+", label: "Projects Delivered", color: "text-primary" },
    { value: 8, suffix: "+", label: "Years Experience", color: "text-accent" },
    { value: 98, suffix: "%", label: "Client Satisfaction", color: "text-primary" },
    { value: 40, suffix: "+", label: "Technologies Mastered", color: "text-accent" },
  ];

  return (
    <section className="relative w-full bg-[#101016] border-y border-white/5 overflow-hidden py-16">
      {/* Scanning Line */}
      <div className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-primary to-transparent opacity-50 shadow-[0_0_15px_rgba(139,92,246,0.8)] animate-[scan_4s_linear_infinite]" style={{ left: '-10%' }} />

      <style>{`
        @keyframes scan {
          0% { left: -10%; }
          100% { left: 110%; }
        }
      `}</style>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/5">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex flex-col items-center justify-center py-8 lg:py-0 px-4"
            >
              <div className={`text-6xl md:text-7xl font-display font-black tracking-tighter mb-2 ${stat.color}`}>
                <AnimatedCounter target={stat.value} duration={2.5} />
                <span className="text-4xl md:text-5xl">{stat.suffix}</span>
              </div>
              <div className="text-muted-foreground font-medium uppercase tracking-widest text-sm text-center">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
