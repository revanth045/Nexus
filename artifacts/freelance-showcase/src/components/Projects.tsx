import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Quantum Framework",
    description: "Next-gen computing dashboard for aerospace analytics.",
    tags: ["React", "WebGL", "TypeScript"],
    image: "/project-1.png",
    link: "#"
  },
  {
    title: "Aero Dynamics",
    description: "Real-time telemetry tracking interface for VTOL aircraft.",
    tags: ["Next.js", "GraphQL", "Tailwind"],
    image: "/project-2.png",
    link: "#"
  },
  {
    title: "Cyber Vault",
    description: "Enterprise security monitoring platform.",
    tags: ["Vue", "Node.js", "Redis"],
    image: "/project-3.png",
    link: "#"
  },
  {
    title: "Neural Mesh",
    description: "AI training visualization environment.",
    tags: ["Python", "React", "D3.js"],
    image: "/project-4.png",
    link: "#"
  },
  {
    title: "Orbital Command",
    description: "Mission control software for satellite deployments.",
    tags: ["TypeScript", "Rust", "WebSockets"],
    image: "/project-5.png",
    link: "#"
  },
  {
    title: "Flux Capacitor",
    description: "Energy distribution management system.",
    tags: ["React", "Framer Motion", "Go"],
    image: "/project-6.png",
    link: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 bg-card relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected Work</h2>
            <div className="w-20 h-1 bg-primary" />
          </div>
          <p className="text-muted-foreground max-w-md">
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
              className="group relative rounded-3xl overflow-hidden bg-background border border-white/5"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="p-8 relative z-20">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6">{project.description}</p>
                <Button variant="outline" className="w-full rounded-full border-white/10 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all" asChild>
                  <a href={project.link} target="_blank" rel="noreferrer">View Project</a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
