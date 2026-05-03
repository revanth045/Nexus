import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Initialize<br/>Sequence.</h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-md font-light">
              Ready to elevate your digital presence? Send a transmission and let's discuss your next project.
            </p>
            
            <div className="flex gap-4">
              <a href="#" className="w-14 h-14 rounded-full bg-card border border-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all hover:scale-110">
                <Mail className="w-6 h-6" />
              </a>
              <a href="#" className="w-14 h-14 rounded-full bg-card border border-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all hover:scale-110">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="w-14 h-14 rounded-full bg-card border border-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all hover:scale-110">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card p-8 md:p-10 rounded-[40px] border border-white/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Name</label>
                <Input className="bg-background border-white/10 rounded-2xl h-14 px-6 focus-visible:ring-primary" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Email</label>
                <Input type="email" className="bg-background border-white/10 rounded-2xl h-14 px-6 focus-visible:ring-primary" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Message</label>
                <Textarea className="bg-background border-white/10 rounded-2xl p-6 min-h-[160px] focus-visible:ring-primary resize-none" placeholder="Project details..." />
              </div>
              <Button size="lg" className="w-full rounded-full h-14 text-lg mt-4 hover:scale-[1.02] transition-transform">
                Send Transmission
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
