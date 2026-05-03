import { motion } from "framer-motion";

const services = [
  {
    title: "Web Development",
    description: "High-performance, scalable web applications engineered for speed and stability. React, Next.js, TypeScript.",
    number: "01"
  },
  {
    title: "UI/UX Design",
    description: "Cinematic, aerospace-inspired digital interfaces that command attention and drive conversion.",
    number: "02"
  },
  {
    title: "Mobile Apps",
    description: "Native-feeling mobile experiences built with React Native. Fluid animations and perfect offline states.",
    number: "03"
  },
  {
    title: "API Architecture",
    description: "Robust, secure backend systems and APIs. Node.js, Postgres, Redis, GraphQL.",
    number: "04"
  }
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Capabilities</h2>
          <div className="w-20 h-1 bg-primary" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-20 md:gap-y-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="text-6xl font-display font-bold text-white/5 absolute -top-8 -left-4 select-none pointer-events-none group-hover:text-primary/10 transition-colors duration-500">
                {service.number}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg font-light">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
