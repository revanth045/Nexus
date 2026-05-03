import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "The precision and attention to detail delivered was nothing short of aerospace-grade. A truly exceptional technical partner.",
    author: "Sarah Jenkins",
    role: "CTO, Horizon Tech"
  },
  {
    quote: "Transformed our entire digital presence. The new application doesn't just work flawlessly—it commands respect.",
    author: "David Chen",
    role: "Founder, Velocity Dynamics"
  },
  {
    quote: "Unparalleled technical execution combined with an incredible eye for cinematic design. The best freelance experience we've had.",
    author: "Elena Rostova",
    role: "Director of Product, Nexus Systems"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-background border-y border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Client Feedback</h2>
          <div className="w-20 h-1 bg-primary" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-8 rounded-[32px] border border-white/5 relative"
            >
              <div className="text-primary text-6xl font-serif absolute top-6 left-6 opacity-20">"</div>
              <p className="text-foreground/90 text-lg relative z-10 mb-8 pt-4 font-light italic">
                "{t.quote}"
              </p>
              <div>
                <div className="font-bold text-foreground">{t.author}</div>
                <div className="text-sm text-primary">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
