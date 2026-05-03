import { motion } from "framer-motion";

const categories = [
  {
    name: "Frontend",
    color: "#8B5CF6",
    direction: { x: -50, y: -50 },
    tech: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Zustand"]
  },
  {
    name: "Backend",
    color: "#EC4899",
    direction: { x: 50, y: -50 },
    tech: ["Node.js", "Express", "PostgreSQL", "Redis", "GraphQL", "Prisma"]
  },
  {
    name: "Mobile",
    color: "#F59E0B",
    direction: { x: -50, y: 50 },
    tech: ["React Native", "Expo", "Reanimated", "Skia"]
  },
  {
    name: "Tools",
    color: "#10B981",
    direction: { x: 50, y: 50 },
    tech: ["Git", "Docker", "Figma", "Vercel", "AWS", "Jest"]
  }
];

const allTech = [...new Set(categories.flatMap(c => c.tech))];

export function TechStack() {
  return (
    <section id="tech" className="py-32 bg-[#0d0d12] relative overflow-hidden border-t border-white/5">
      {/* Background Tickers */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex flex-col justify-center gap-12 rotate-[-5deg] scale-125 overflow-hidden">
        <motion.div 
          className="flex whitespace-nowrap gap-8 text-[120px] font-black font-display uppercase leading-none text-white"
          animate={{ x: [0, -2000] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        >
          {Array(4).fill(allTech.join(" • ")).map((text, i) => <span key={i}>{text}</span>)}
        </motion.div>
        <motion.div 
          className="flex whitespace-nowrap gap-8 text-[120px] font-black font-display uppercase leading-none text-white"
          animate={{ x: [-2000, 0] }}
          transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
        >
          {Array(4).fill(allTech.join(" • ")).map((text, i) => <span key={i}>{text}</span>)}
        </motion.div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 section-heading-accent">Tech Arsenal</h2>
          <p className="text-muted-foreground text-lg max-w-2xl font-light">
            Modern tools for modern problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, x: category.direction.x, y: category.direction.y }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", damping: 20, stiffness: 100, delay: i * 0.1 }}
              className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: category.color, color: category.color }} />
                <h3 className="text-2xl font-bold font-display">{category.name}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.tech.map((tech, j) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (j * 0.05), type: "spring" }}
                    className="relative group cursor-default"
                  >
                    <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md" style={{ backgroundColor: category.color }} />
                    <div className="relative z-10 px-4 py-2 bg-background border border-white/5 rounded-full text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors overflow-hidden">
                      <span className="relative z-10">{tech}</span>
                      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}
