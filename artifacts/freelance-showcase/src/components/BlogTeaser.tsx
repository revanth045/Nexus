import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    num: "01",
    title: "The Architecture of Delight: Micro-interactions That Convert",
    excerpt: "How subtle motion and thoughtful feedback loops turn ordinary interfaces into memorable experiences that drive user engagement.",
    readTime: "2 min read",
    tag: "UI/UX",
    color: "#8B5CF6"
  },
  {
    num: "02",
    title: "Why TypeScript Saved My Startup's Backend at 3AM",
    excerpt: "A deep dive into type safety, robust architectures, and how catching errors at compile time prevents catastrophic production failures.",
    readTime: "4 min read",
    tag: "Development",
    color: "#F59E0B"
  },
  {
    num: "03",
    title: "Designing for Motion: Principles I Learned from Aerospace UI",
    excerpt: "Translating the clarity, precision, and performance of avionics displays into modern web application design.",
    readTime: "3 min read",
    tag: "Design",
    color: "#EC4899"
  }
];

export function BlogTeaser() {
  return (
    <section id="insights" className="py-32 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 section-heading-accent">Latest Thinking</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.2 }}
              className="group relative bg-card rounded-[24px] overflow-hidden flex flex-col h-full border border-white/5"
            >
              {/* Curtain Wipe Reveal */}
              <motion.div
                initial={{ y: 0 }}
                whileInView={{ y: "-100%" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: i * 0.2 }}
                className="absolute inset-0 z-50 pointer-events-none"
                style={{ backgroundColor: article.color }}
              />

              <div className="p-8 flex flex-col h-full relative z-10">
                <div className="text-7xl font-black text-white/[0.03] absolute top-4 right-4 pointer-events-none font-display group-hover:-translate-y-2 group-hover:text-white/[0.05] transition-all duration-500">
                  {article.num}
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-background" style={{ backgroundColor: article.color }}>
                    {article.tag}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-foreground leading-tight group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                
                <p className="text-muted-foreground mb-8 text-sm leading-relaxed flex-grow">
                  {article.excerpt}
                </p>

                <a href="#" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground group-hover:text-primary transition-colors mt-auto w-fit">
                  Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Bottom fill border on hover */}
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
