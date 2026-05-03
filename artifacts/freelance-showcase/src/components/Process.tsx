import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, PenTool, LayoutTemplate, Code, Rocket } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Understanding the problem, defining goals, and establishing the technical requirements for the project.",
    icon: Search,
    color: "#8B5CF6",
  },
  {
    num: "02",
    title: "Planning",
    desc: "Architecting the solution, selecting the tech stack, and mapping out the database and API structure.",
    icon: PenTool,
    color: "#F59E0B",
  },
  {
    num: "03",
    title: "Design",
    desc: "Creating high-fidelity mockups, establishing the visual language, and prototyping core interactions.",
    icon: LayoutTemplate,
    color: "#8B5CF6",
  },
  {
    num: "04",
    title: "Development",
    desc: "Engineering the frontend and backend, integrating APIs, and ensuring robust performance.",
    icon: Code,
    color: "#F59E0B",
  },
  {
    num: "05",
    title: "Launch",
    desc: "Thorough testing, performance optimization, and deploying to production infrastructure.",
    icon: Rocket,
    color: "#8B5CF6",
  },
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 section-heading-accent inline-block mx-auto border-l-0 border-b-4 border-primary pb-2 px-4">
            How I Work
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            A structured, transparent approach to turning complex requirements into elegant digital solutions.
          </p>
        </motion.div>

        <div className="relative" ref={containerRef}>
          {/* Desktop Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-white/5 -translate-x-1/2" />
          
          {/* Animated Line */}
          <motion.div 
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent -translate-x-1/2 origin-top rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)]"
            style={{ scaleY }}
          />

          {/* Mobile Left Line */}
          <div className="md:hidden absolute left-8 top-0 bottom-0 w-1 bg-white/5" />
          <motion.div 
            className="md:hidden absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent origin-top rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)]"
            style={{ scaleY }}
          />

          <div className="flex flex-col gap-16 md:gap-24 relative z-10">
            {steps.map((step, i) => {
              const isEven = i % 2 !== 0;
              return (
                <div key={i} className="flex flex-col md:flex-row items-center w-full relative">
                  {/* Timeline Node */}
                  <div className={`absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-background flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] z-20`} style={{ backgroundColor: step.color, boxShadow: `0 0 20px ${step.color}60` }}>
                    <step.icon className="text-background" size={20} />
                  </div>

                  {/* Content Card */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    className={`w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? 'md:pr-20 md:text-right' : 'md:pl-20 md:ml-auto'}`}
                  >
                    <div className="bg-card p-8 rounded-[24px] border border-white/5 relative group hover:border-white/10 transition-colors">
                      <div className="text-6xl font-black text-white/[0.03] absolute top-4 right-6 pointer-events-none group-hover:text-white/[0.05] transition-colors font-display">
                        {step.num}
                      </div>
                      <h3 className="text-2xl font-bold mb-3 text-foreground flex items-center gap-4 md:justify-start">
                        {isEven && <span className="hidden md:inline-block w-8 h-[2px]" style={{ backgroundColor: step.color }} />}
                        {step.title}
                        {!isEven && <span className="hidden md:inline-block w-8 h-[2px]" style={{ backgroundColor: step.color }} />}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed relative z-10">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
