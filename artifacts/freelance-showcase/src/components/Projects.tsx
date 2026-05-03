import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Quantum Framework",
    description: "Next-gen computing dashboard for aerospace analytics.",
    tags: ["React", "WebGL", "TypeScript"],
    image: "/project-1.png",
    link: "#",
    featured: true
  },
  {
    title: "Aero Dynamics",
    description: "Real-time telemetry tracking interface for VTOL aircraft.",
    tags: ["Next.js", "GraphQL", "Tailwind"],
    image: "/project-2.png",
    link: "#",
    featured: true
  },
  {
    title: "Cyber Vault",
    description: "Enterprise security monitoring platform.",
    tags: ["Vue", "Node.js", "Redis"],
    image: "/project-3.png",
    link: "#",
    featured: false
  },
  {
    title: "Neural Mesh",
    description: "AI training visualization environment.",
    tags: ["Python", "React", "D3.js"],
    image: "/project-4.png",
    link: "#",
    featured: false
  },
  {
    title: "Orbital Command",
    description: "Mission control software for satellite deployments.",
    tags: ["TypeScript", "Rust", "WebSockets"],
    image: "/project-5.png",
    link: "#",
    featured: false
  },
  {
    title: "Flux Capacitor",
    description: "Energy distribution management system.",
    tags: ["React", "Framer Motion", "Go"],
    image: "/project-6.png",
    link: "#",
    featured: false
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 bg-card relative">
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 section-heading-accent">Selected Work</h2>
          </div>
          <p className="text-muted-foreground max-w-md text-lg font-light">
            A showcase of engineered precision. Each project represents a unique solution to a complex problem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-[32px] overflow-hidden bg-background border border-white/5 transition-all duration-500 hover:glow-border"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                {/* Gradient overlay sliding up */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 translate-y-full group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-10" />
                
                {project.featured && (
                  <div className="absolute top-4 left-4 z-20 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                    Featured
                  </div>
                )}
                
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="object-cover w-full h-full transform group-hover:scale-[1.15] transition-transform duration-700 ease-out"
                />
              </div>
              
              <div className="p-8 relative z-20 bg-background group-hover:bg-background/95 transition-colors">
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-primary bg-primary/10 group-hover:text-accent group-hover:bg-accent/10 px-3 py-1.5 rounded-full transition-colors duration-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-2">{project.description}</p>
                
                <div className="overflow-hidden h-0 group-hover:h-auto group-hover:mt-6 transition-all duration-300">
                  <Button className="w-full rounded-full bg-white text-black hover:bg-white/90 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100" asChild>
                    <a href={project.link} target="_blank" rel="noreferrer">View Project</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
