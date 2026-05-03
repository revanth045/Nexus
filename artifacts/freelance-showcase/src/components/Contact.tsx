import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function Contact() {
  const headingLines = ["Let's Build", "Something", "Extraordinary."];

  return (
    <section id="contact" className="py-32 bg-background relative border-t border-white/5 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <div className="mb-10 section-heading-accent">
              {headingLines.map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6, ease: "easeOut" }}
                  className="text-5xl md:text-7xl font-bold leading-tight"
                >
                  {line === "Extraordinary." ? (
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#EC4899]">{line}</span>
                  ) : line}
                </motion.div>
              ))}
            </div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="text-muted-foreground text-xl mb-12 max-w-md font-light"
            >
              Ready to elevate your digital presence? Send a transmission and let's discuss your next project.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="flex gap-6"
            >
              <Tooltip>
                <TooltipTrigger asChild>
                  <a href="#" className="w-16 h-16 rounded-full bg-card border border-white/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:glow-box transition-all hover:-translate-y-2">
                    <Mail className="w-7 h-7" />
                  </a>
                </TooltipTrigger>
                <TooltipContent className="bg-primary text-white border-none">Email Me</TooltipContent>
              </Tooltip>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <a href="#" className="w-16 h-16 rounded-full bg-card border border-white/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:glow-box transition-all hover:-translate-y-2">
                    <Github className="w-7 h-7" />
                  </a>
                </TooltipTrigger>
                <TooltipContent className="bg-primary text-white border-none">GitHub Profile</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <a href="#" className="w-16 h-16 rounded-full bg-card border border-white/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:glow-box transition-all hover:-translate-y-2">
                    <Linkedin className="w-7 h-7" />
                  </a>
                </TooltipTrigger>
                <TooltipContent className="bg-primary text-white border-none">LinkedIn Profile</TooltipContent>
              </Tooltip>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-card p-10 md:p-12 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden"
          >
            {/* Inner subtle glow */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent/20 blur-[80px] rounded-full pointer-events-none" />

            <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-3">
                <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Name</label>
                <Input className="bg-background/50 border-white/10 rounded-2xl h-16 px-6 focus-visible:ring-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_2px_rgba(139,92,246,0.4)] transition-all text-lg" placeholder="John Doe" />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Email</label>
                <Input type="email" className="bg-background/50 border-white/10 rounded-2xl h-16 px-6 focus-visible:ring-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_2px_rgba(139,92,246,0.4)] transition-all text-lg" placeholder="john@example.com" />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Message</label>
                <Textarea className="bg-background/50 border-white/10 rounded-2xl p-6 min-h-[180px] focus-visible:ring-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_2px_rgba(139,92,246,0.4)] transition-all resize-none text-lg" placeholder="Project details..." />
              </div>
              <Button size="lg" className="w-full rounded-full h-16 text-xl mt-6 bg-primary hover:bg-primary shimmer-button shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-shadow">
                Send Transmission
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
