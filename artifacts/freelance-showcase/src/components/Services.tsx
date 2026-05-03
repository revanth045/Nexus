import { motion } from "framer-motion";
import { Code2, MonitorPlay, Smartphone, Database } from "lucide-react";

const services = [
  {
    title: "Web Development",
    description: "High-performance, scalable web applications engineered for speed and stability. React, Next.js, TypeScript.",
    number: "01",
    icon: Code2,
    color: "#8B5CF6"
  },
  {
    title: "UI/UX Design",
    description: "Cinematic, aerospace-inspired digital interfaces that command attention and drive conversion.",
    number: "02",
    icon: MonitorPlay,
    color: "#EC4899"
  },
  {
    title: "Mobile Apps",
    description: "Native-feeling mobile experiences built with React Native. Fluid animations and perfect offline states.",
    number: "03",
    icon: Smartphone,
    color: "#F59E0B"
  },
  {
    title: "API Architecture",
    description: "Robust, secure backend systems and APIs. Node.js, Postgres, Redis, GraphQL.",
    number: "04",
    icon: Database,
    color: "#8B5CF6"
  }
];

const keywords = [
  "React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "Framer Motion", "GraphQL", "Rust", "WebGL",
  "React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "Framer Motion", "GraphQL", "Rust", "WebGL"
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-background relative border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 section-heading-accent">Capabilities</h2>
        </motion.div>

        {/* Ticker / Marquee */}
        <div className="w-full overflow-hidden border-y border-white/5 py-4 mb-20 bg-card/30">
          <motion.div 
            className="flex whitespace-nowrap gap-8 text-muted-foreground font-mono text-sm tracking-wider uppercase"
            animate={{ x: [0, -1035] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          >
            {keywords.map((word, i) => (
              <span key={i} className="flex items-center gap-8">
                <span>{word}</span>
                <span className="text-primary/50">•</span>
              </span>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" style={{ perspective: 1000 }}>
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8, ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
              className="relative group bg-card p-10 rounded-[32px] border border-white/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(139,92,246,0.3)] overflow-hidden"
            >
              {/* Gradient Top Border on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Ghost Number */}
              <div className="text-[120px] font-display font-black text-white/[0.02] absolute -top-4 right-4 select-none pointer-events-none group-hover:text-primary/[0.05] transition-colors duration-500 leading-none">
                {service.number}
              </div>
              
              <div className="relative z-10">
                <div 
                  className="w-14 h-14 rounded-2xl mb-8 flex items-center justify-center bg-background border border-white/10 shadow-lg"
                  style={{ color: service.color }}
                >
                  <service.icon size={28} />
                </div>
                
                <h3 className="text-3xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg font-light">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
